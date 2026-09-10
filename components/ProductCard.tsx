import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const images = product.product_images || [];
  const primaryImage =
    images.find((img) => img.is_primary)?.image_url ||
    images[0]?.image_url;

  // Secondary image for subtle editorial hover reveal
  const secondaryImage =
    images.find((img) => !img.is_primary)?.image_url ||
    (images.length > 1 ? images[1]?.image_url : null);

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(product.price);

  const categoryName = product.categories?.name || product.category?.name;
  const productHref = `/products/${product.slug || product.id}`;

  return (
    <Link
      href={productHref}
      className="group flex flex-col w-full focus-visible:outline-1 focus-visible:outline-carbon focus-visible:outline-offset-4"
      aria-label={`${product.name} - ${formattedPrice}`}
      suppressHydrationWarning
    >
      {/* Primary Product Image Stage (Large 3:4 Frame) */}
      <div className="relative aspect-[3/4] w-full bg-stone overflow-hidden block border border-smoke min-h-[320px]">
        {primaryImage ? (
          <>
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              loading="eager"
              sizes="(max-width: 768px) 50vw, 25vw"
              className={`object-cover transition-all duration-700 ease-out ${
                secondaryImage
                  ? "group-hover:opacity-0"
                  : "group-hover:scale-[1.03]"
              }`}
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={`${product.name} alternate angle`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.03]"
              />
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-graphite text-[13px]">
            No image
          </div>
        )}

        {/* Availability Badge */}
        {product.is_available === false && (
          <div className="absolute top-2 left-2 bg-paper/95 px-2 py-1 text-[11px] uppercase tracking-wider text-carbon border border-smoke">
            Sold Out
          </div>
        )}
      </div>

      {/* Metadata & Typography */}
      <div className="mt-[12px] flex flex-col">
        {categoryName && (
          <span className="text-[11px] uppercase tracking-wider text-graphite">
            {categoryName}
          </span>
        )}

        <h3 className="text-[13px] font-regular text-carbon uppercase tracking-normal line-clamp-1 group-hover:underline underline-offset-2 decoration-1 mt-[2px]">
          {product.name}
        </h3>

        <p className="text-[13px] font-regular text-graphite mt-[2px]" suppressHydrationWarning>
          {formattedPrice}
        </p>
      </div>
    </Link>
  );
}
