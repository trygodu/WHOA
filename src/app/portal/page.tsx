import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Ambassador Portal",
  description:
    "Log in to your WHOA Ambassador portal to see your link, code, stats, and commission.",
};

export default function PortalIndexPage() {
  return (
    <section className="py-24">
      <Container className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
          Ambassador Portal
        </p>
        <h1 className="mt-3 font-display text-5xl text-bone-50">
          Your link, your code, your commission.
        </h1>
        <p className="mt-4 text-bone-200/70">
          Enter your promo code or the email you applied with to see your
          live stats and payout settings.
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

        <p className="mt-6 text-xs text-bone-200/40">
          Just exploring? Try the seeded preview code{" "}
          <span className="font-mono text-bone-200/60">WHOA-DEMO15</span>.
        </p>
      </Container>
    </section>
  );
}
