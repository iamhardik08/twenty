import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { render, screen } from '@testing-library/react';
import { FormProvider, useForm } from 'react-hook-form';
import { SOURCE_LOCALE } from 'twenty-shared/translations';

import { SignInUpPasswordField } from '@/auth/sign-in-up/components/internal/SignInUpPasswordField';
import { type Form } from '@/auth/sign-in-up/hooks/useSignInUpForm';
import { SignInUpMode } from '@/auth/types/SignInUpMode';
import { dynamicActivate } from '~/utils/i18n/dynamicActivate';

jest.mock('@/ui/input/components/SettingsTextInput', () => ({
  SettingsTextInput: ({
    autoComplete,
    type,
  }: {
    autoComplete?: string;
    type?: string;
  }) => <input aria-label="Password" autoComplete={autoComplete} type={type} />,
}));

dynamicActivate(SOURCE_LOCALE);

const TestForm = ({ signInUpMode }: { signInUpMode: SignInUpMode }) => {
  const form = useForm<Form>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <I18nProvider i18n={i18n}>
      <FormProvider {...form}>
        <SignInUpPasswordField
          showErrors={false}
          signInUpMode={signInUpMode}
        />
      </FormProvider>
    </I18nProvider>
  );
};

describe('SignInUpPasswordField', () => {
  it('enables saved-password autofill when signing in', () => {
    render(<TestForm signInUpMode={SignInUpMode.SignIn} />);

    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'autocomplete',
      'current-password',
    );
  });

  it('marks sign-up passwords as new passwords', () => {
    render(<TestForm signInUpMode={SignInUpMode.SignUp} />);

    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'autocomplete',
      'new-password',
    );
  });
});
