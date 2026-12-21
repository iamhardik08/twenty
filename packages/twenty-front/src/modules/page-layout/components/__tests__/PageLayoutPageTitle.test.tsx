import { PageLayoutPageTitle } from '@/page-layout/components/PageLayoutPageTitle';
import { render, screen } from '@testing-library/react';
import { PageLayoutType } from '~/generated-metadata/graphql';

const mockUseCurrentPageLayout = jest.fn();
const mockUseLayoutRenderingContext = jest.fn();

jest.mock('@/page-layout/hooks/useCurrentPageLayout', () => ({
  useCurrentPageLayout: () => mockUseCurrentPageLayout(),
}));

jest.mock('@/ui/layout/contexts/LayoutRenderingContext', () => ({
  useLayoutRenderingContext: () => mockUseLayoutRenderingContext(),
}));

jest.mock('@/ui/utilities/page-title/components/PageTitle', () => ({
  PageTitle: ({ title }: { title: string }) => <div>{title}</div>,
}));

describe('PageLayoutPageTitle', () => {
  beforeEach(() => {
    mockUseCurrentPageLayout.mockReturnValue({
      currentPageLayout: { name: 'Quarterly Planning' },
    });
  });

  it('uses the custom name for standalone pages', () => {
    mockUseLayoutRenderingContext.mockReturnValue({
      layoutType: PageLayoutType.STANDALONE_PAGE,
    });

    render(<PageLayoutPageTitle />);

    expect(screen.getByText('Quarterly Planning')).toBeInTheDocument();
  });

  it('does not override the title for other layout types', () => {
    mockUseLayoutRenderingContext.mockReturnValue({
      layoutType: PageLayoutType.DASHBOARD,
    });

    render(<PageLayoutPageTitle />);

    expect(screen.queryByText('Quarterly Planning')).not.toBeInTheDocument();
  });
});
