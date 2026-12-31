import React, { Suspense } from 'react'
import LoginForm from './_components/LoginForm'
import { redirectIfAuthenticated } from '@/lib/dal';

async function GuestOnly() {
  await redirectIfAuthenticated();
  return <LoginForm />;
}
function page() {
  return (
    <Suspense>
      <GuestOnly />
    </Suspense>
  )
}

export default page