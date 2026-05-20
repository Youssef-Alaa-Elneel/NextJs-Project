import { redirect } from 'next/navigation';

export default function Root() {
  // We redirect the user to the games page by default.
  // The middleware will catch this and bounce unauthenticated users to /login instead.
  redirect('/games');
}
