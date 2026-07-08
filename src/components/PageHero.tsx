import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

export default function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="border-b border-line bg-ivory">
      <Container className="py-20 sm:py-32">
        <div className="max-w-3xl" data-hero>
          <div data-hero-item>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            className="mt-5 font-serif text-5xl leading-[1.05] text-forest sm:text-7xl"
            data-hero-item
          >
            {title}
          </h1>
          {lede && (
            <p
              className="mt-6 max-w-2xl text-base leading-relaxed text-stone sm:text-lg"
              data-hero-item
            >
              {lede}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
