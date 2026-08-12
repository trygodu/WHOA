import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your WHOA Ambassador portal.",
};

export default function LoginPage() {
  return (
    <section className="py-24">
      <Container className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
          Ambassador Log In
        </p>
        <h1 className="mt-3 font-display text-5xl text-bone-50">
          Welcome back.
        </h1>
        <p className="mt-4 text-bone-200/70">
          Enter your promo code or the email you applied with to open your
          portal.
        </p>

        <div className="relative mt-10">
          <LoginForm />
        </div>

        <p className="mt-10 text-sm text-bone-200/50">
          Not an ambassador yet?{" "}
          <Button href="/apply" variant="ghost" size="sm" className="ml-1">
            Apply now
          </Button>
        </p>
      </Container>
    </section>
  );
}
