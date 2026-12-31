import React, { Suspense } from "react";
import RegisterForm from "./_components/RegisterForm";
import { redirectIfAuthenticated } from "@/lib/dal";

async function GuestOnly() {
  await redirectIfAuthenticated();
  return <RegisterForm />;
}
function RegisterPage() {
  return (
    <Suspense>
      <GuestOnly />
    </Suspense>
  );
}

export default RegisterPage;
