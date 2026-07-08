import Link from "next/link";

type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-forest text-bone border border-forest hover:bg-deep hover:border-deep",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone",
  light:
    "border border-bone/40 text-bone hover:bg-bone hover:text-deep hover:border-bone",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const className = `group/btn inline-flex items-center gap-3 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest motion-reduce:transform-none ${styles[variant]}`;

  const inner = (
    <>
      {children}
      <span
        aria-hidden
        className="inline-block transition-transform duration-500 group-hover/btn:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
