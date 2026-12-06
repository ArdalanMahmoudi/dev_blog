"use client";

import { registerSchema } from "@/app/schema";
import { InputInlineStart } from "@/components/common/InputGroup";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { registerUser } from "@/lib/actions/auth";
import { RegisterFormValues } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

function RegisterForm() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });


  const onSubmit = async (data: RegisterFormValues) => {
    const result = await registerUser(data);

    if (!result.success) {
      switch (result.error) {
        case "EMAIL_EXIST":
          toast.add({
            type: "error",
            title: "Registration Failed",
            description: "This email is already registered.",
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
      title: "Registration Successful",
      description: "Your account has been created successfully.",
    });

    router.push("/login")
  };

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="absolute -left-32 top-1/4 size-80 rounded-full bg-primary/10 blur-[120px]" />

        <div className="absolute -bottom-32 -right-20 size-96 rounded-full bg-primary/10 blur-[130px]" />
      </div>

      {/* Register Card */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-border/70 bg-card/90 px-6 py-9 shadow-[0_25px_80px_-20px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:px-10 sm:py-11">
        {/* Top Accent */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

        {/* Header */}
        <div className="mb-9 text-center">
          <span className="mb-3 inline-block text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Get Started
          </span>

          <h1 className="text-3xl font-semibold tracking-tight text-primary">
            Create Account
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Create your account and join us today.
          </p>
        </div>

        {/* Form */}
        <form
          className="flex w-full flex-col gap-y-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <InputInlineStart
            {...register("name")}
            error={errors.name?.message}
            caption={errors.name?.message}
            element="input"
            label="Name"
          />

          <InputInlineStart
            {...register("email")}
            error={errors.email?.message}
            caption={errors.email?.message}
            element="input"
            label="Email"
            required
          />

          <InputInlineStart
            {...register("password")}
            error={errors.password?.message}
            caption={errors.password?.message}
            element="input"
            label="Password"
            required
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 h-12 w-full cursor-pointer rounded-lg text-sm font-semibold tracking-wide shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        {/* Footer */}
        {/* Footer */}
        <div className="mt-8 border-t border-border/70 pt-5 text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary transition-colors hover:text-primary/70"
            >
              Login
            </Link>
          </p>

          <p className="mt-3 text-xs text-muted-foreground">
            Your information is securely protected.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
