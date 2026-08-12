import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Apply in two minutes",
    description:
      "Tell us who you are and where you post. No minimum follower count — we care about taste, not just reach.",
  },
  {
    number: "02",
    title: "Get your code & link",
    description:
      "Approved ambassadors get an instant promo code and a special link that auto-applies 15% off at checkout.",
  },
  {
    number: "03",
    title: "Post it your way",
    description:
      "Drop your link in bio, story, or a full review. Every sale it drives is tracked and attributed to you.",
  },
  {
    number: "04",
    title: "Get paid",
    description:
      "Watch commission roll in live in your portal — 10% of every sale, paid out to PayPal, Venmo, or bank.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-ink-700 py-24">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Four steps. Zero catch."
          description="The whole program in one loop: apply, share, sell, get paid — repeat every drop."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.number} className="bg-ink-950 p-6">
              <p className="font-display text-3xl text-flame-500">
                {step.number}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-bone-50">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-bone-200/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
