"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "./public/BrandMark";

type AuthPanelProps = {
  mode: "login" | "register";
};

export function AuthPanel({ mode }: AuthPanelProps) {
  const router = useRouter();

  function openDashboard() {
    const existingUser = localStorage.getItem("lwc_demo_user");

    if (!existingUser) {
      localStorage.setItem(
        "lwc_demo_user",
        JSON.stringify({
          firstName: "LWC Member",
          email: "member@lwc.com",
          role: "member",
          accessStatus: "Free Member",
          referralCode: "LWC-MEMBER"
        })
      );
    }

    router.push("/dashboard");
  }

  return (
    <main className="auth-layout">
      <section className="panel auth-card">
        <BrandMark />
        <h1>{mode === "login" ? "Welcome back." : "Create your free LWC account."}</h1>
        <p className="muted">
          {mode === "login"
            ? "Log in to access your LWC Terminal dashboard."
            : "Create your free LWC account to access the LWC Terminal dashboard."}
        </p>
        <button className="btn btn-primary" type="button" onClick={openDashboard}>
          {mode === "login" ? "Open LWC dashboard" : "Create LWC account"} <ArrowRight size={16} />
        </button>
        <p className="muted">
          {mode === "login" ? "Need an account? " : "Already registered? "}
          <Link href={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? "Register free" : "Login"}
          </Link>
        </p>
      </section>
    </main>
  );
}
