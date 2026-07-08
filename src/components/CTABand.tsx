import Container from "./Container";
import Button from "./Button";

export default function CTABand({
  title = "Partner with Arvaana",
  lede = "Whether you are a retailer, distributor or strategic partner, let's explore how we can collaborate to build better brands.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="bg-deep">
      <Container className="py-28 text-center sm:py-40" data-stagger>
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sage">
          Work With Us
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-5xl leading-[1.05] text-bone sm:text-7xl">
          {title}
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-bone/65">
          {lede}
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button href="/contact" variant="light">
            Get in Touch
          </Button>
          <Button href="/downloads" variant="light">
            Download Profile
          </Button>
        </div>
      </Container>
    </section>
  );
}
