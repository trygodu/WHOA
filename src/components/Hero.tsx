import Container from "./ui/Container";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-700 bg-ink-950 grain">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-flame-gradient opacity-20 blur-3xl"
      />
      <Container className="relative py-24 sm:py-32">
        <div className="mb-6 flex flex-wrap gap-2">
          <Badge tone="flame">Wearable Art</Badge>
          <Badge tone="magenta">Sacred Streetwear</Badge>
          <Badge tone="acid">Upcycled Drops</Badge>
        </div>

        <h1 className="font-display max-w-4xl text-balance text-6xl leading-[0.92] text-bone-50 sm:text-7xl lg:text-8xl">
          Wear it. <span className="text-flame-gradient">Share it.</span> Get
          paid for it.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-bone-200/70">
          Join the WHOA Ambassador Program. Get a special link that gives your
          crew 15% off one-of-a-kind wearable art — and puts 10% of every
          sale back in your pocket.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/apply" size="lg">
            Apply Now
          </Button>
          <Button href="/#how-it-works" variant="outline" size="lg">
            How It Works
          </Button>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-ink-700 pt-8">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
              Your crew saves
            </dt>
            <dd className="mt-1 font-display text-4xl text-flame-400">15%</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
              You earn
            </dt>
            <dd className="mt-1 font-display text-4xl text-magenta-400">10%</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bone-200/50">
              Cost to join
            </dt>
            <dd className="mt-1 font-display text-4xl text-acid-400">$0</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
