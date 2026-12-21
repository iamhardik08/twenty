import { useCurrentPageLayout } from '@/page-layout/hooks/useCurrentPageLayout';
import { useLayoutRenderingContext } from '@/ui/layout/contexts/LayoutRenderingContext';
import { PageTitle } from '@/ui/utilities/page-title/components/PageTitle';
import { PageLayoutType } from '~/generated-metadata/graphql';

export const PageLayoutPageTitle = () => {
  const { layoutType } = useLayoutRenderingContext();
  const { currentPageLayout } = useCurrentPageLayout();

  const pageTitle =
    layoutType === PageLayoutType.STANDALONE_PAGE
      ? currentPageLayout?.name
      : undefined;

  return pageTitle ? <PageTitle title={pageTitle} /> : null;
};
