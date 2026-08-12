import Container from "./ui/Container";
import Button from "./ui/Button";

export default function CtaBand() {
  return (
    <section className="bg-flame-gradient py-20">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 className="font-display text-4xl text-ink-950 sm:text-5xl">
          Your closet already sells this. Get paid for it.
        </h2>
        <p className="max-w-xl text-ink-950/80">
          Applications are reviewed instantly — get your code and start
          sharing today.
        </p>
        <Button href="/apply" variant="secondary" size="lg">
          Apply Now
        </Button>
      </Container>
    </section>
  );
}
