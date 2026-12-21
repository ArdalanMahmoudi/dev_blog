"use client";

import { loginSchema } from "@/app/schema";
import { InputInlineStart } from "@/components/common/InputGroup";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { loginUser } from "@/lib/actions/auth";
import { LoginFormValues } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

function LoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
  });
  const [isRedirecting, setIsRedirecting] = React.useState(false);

  const onSubmit = async (data: LoginFormValues) => {
    const result = await loginUser(data);

    if (!result.success) {
      switch (result.error) {
        case "EMAIL_OR_PASSWORD_INVALID":
          toast.add({
            type: "error",
            title: "Login Failed",
            description: "Email or password incorrect.",
          });
          break;

        case "NETWORK_ERROR":
          toast.add({
            type: "error",
            title: "Connection Error",
            description: "Could not connect to the server.",
          });
          break;

        default:
          toast.add({
            type: "error",
            title: "Something went wrong",
            description: "please try again later.",
          });
          break;
      }
      return;
    }

    toast.add({
      type: "success",
      title: "Welcome Back!",
      description: "You have successfully logged in.",
    });
    setIsRedirecting(true);

    router.push("/");
  };

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[40px_40px]" />

        <div className="absolute -left-32 top-1/4 size-80 rounded-full bg-primary/10 blur-[120px]" />

        <div className="absolute -bottom-32 -right-20 size-96 rounded-full bg-primary/10 blur-[130px]" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-border/70 bg-card/90 px-6 py-9 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:px-10 sm:py-11">
        {/* Top Accent */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-primary/70 to-transparent" />

        {/* Header */}
        <div className="mb-9 text-center">
          <span className="mb-3 inline-block text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Welcome Back
          </span>

          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            Login
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Sign in to your account to continue.
          </p>
        </div>

        {/* Form */}
        <form
          className="flex w-full flex-col gap-y-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <InputInlineStart
            {...register("email")}
            error={errors.email?.message}
            caption={errors.email?.message}
            element="input"
            label="Email"
            type="email"
            required
          />

          <InputInlineStart
            {...register("password")}
            error={errors.password?.message}
            caption={errors.password?.message}
            element="input"
            label="Password"
            type="password"
            required
          />

          <Button
            type="submit"
            disabled={isRedirecting}
            className="mt-2 h-12 w-full cursor-pointer rounded-lg text-sm font-semibold tracking-wide shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            {isRedirecting ? "LoggedIn..." : "Login"}
          </Button>
        </form>

        {/* Footer */}
        {/* Footer */}
        <div className="mt-8 border-t border-border/70 pt-5 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-primary transition-colors hover:text-primary/70"
            >
              Register
            </Link>
          </p>

          <p className="mt-3 text-xs text-muted-foreground">
            Secure access to your account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
