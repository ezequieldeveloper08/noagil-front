import { redirect } from 'next/navigation';

// Root redirects to login; middleware will send authenticated users to /dashboard/resumo
export default function RootPage(): never {
  redirect('/auth/login');
}
