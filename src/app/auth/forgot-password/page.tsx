import type { Metadata } from 'next';
import { ForgotPasswordForm } from './ForgotPasswordForm';

export const metadata: Metadata = { title: 'Recuperar senha' };

export default function ForgotPasswordPage(): React.JSX.Element {
  return <ForgotPasswordForm />;
}
