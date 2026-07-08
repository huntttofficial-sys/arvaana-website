import Image from "next/image";
import type { ProductItem } from "@/lib/products";

export default function ProductCard({ item }: { item: ProductItem }) {
  return (
    <div className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        {item.image ? (
          <Image
            src={item.image}
            alt={`${item.brand} ${item.name}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={`transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
              item.image.endsWith(".png")
                ? "object-contain p-7"
                : "object-cover"
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-bone to-sage/25 p-6">
            <span className="text-center font-serif text-2xl italic text-forest/50">
              {item.name}
            </span>
          </div>
        )}
      </div>
      <div className="pt-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-forest/70">
          {item.tag}
        </p>
        <h3 className="mt-1 font-serif text-xl leading-snug text-forest sm:text-2xl">
          {item.name}
        </h3>
      </div>
    </div>
  );
}
