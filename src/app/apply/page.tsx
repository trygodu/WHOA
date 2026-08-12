import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ApplyForm from "@/components/ApplyForm";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to the WHOA Ambassador Program — get your promo code and special link instantly.",
};

export default function ApplyPage() {
  return (
    <section className="py-20">
      <Container className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
          Apply
        </p>
        <h1 className="mt-3 font-display text-5xl text-bone-50">
          Become a WHOA Ambassador
        </h1>
        <p className="mt-4 text-bone-200/70">
          Free to join, no minimum following. Approved applicants get an
          instant promo code, a special link, and portal access.
        </p>

        <div className="mt-12">
          <ApplyForm />
        </div>
      </Container>
    </section>
  );
}
