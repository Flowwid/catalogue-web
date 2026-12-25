import { supabase } from "@/lib/supabase";
import { Product, Category, Banner } from "@/types";
import HeroBanner from "@/components/HeroBanner";
import ProductCatalogue from "@/components/ProductCatalogue";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getHomeData(): Promise<{
  products: Product[];
  categories: Category[];
  banners: Banner[];
}> {
  try {
    const [productsRes, categoriesRes, bannersRes] = await Promise.all([
      supabase
        .from("products")
        .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
        .order("created_at", { ascending: false }),
      supabase
        .from("categories")
        .select("id, name, slug")
        .order("name", { ascending: true }),
      supabase
        .from("banners")
        .select("id, title, media_url, media_type, target_url, is_active, display_order")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
    ]);

    return {
      products: (productsRes.data as unknown as Product[]) || [],
      categories: (categoriesRes.data as unknown as Category[]) || [],
      banners: (bannersRes.data as unknown as Banner[]) || [],
    };
  } catch (error) {
    console.error("Error fetching homepage data:", error);
    return {
      products: [],
      categories: [],
      banners: [],
    };
  }
}

export default async function HomePage() {
  const { products, categories, banners } = await getHomeData();

  // Find representative editorial photography from products if banners are absent
  const spotlightProduct = products.find((p) => p.product_images && p.product_images.length > 0);
  const spotlightImage = spotlightProduct?.product_images?.[0]?.image_url;

  // Secondary promo product for the 50/50 lower prices box
  const promoProduct =
    products.find(
      (p) => p.id !== spotlightProduct?.id && p.product_images && p.product_images.length > 0
    ) || spotlightProduct;
  const promoImage = promoProduct?.product_images?.[0]?.image_url;

  return (
    <div className="w-full pb-20">
      {/* 1. Hero Section: Dynamic Banners or Architectural Fallback Hero */}
      {banners.length > 0 ? (
        <section className="w-full">
          <HeroBanner initialBanners={banners} />
        </section>
      ) : (
        /* Bolder Architectural Editorial Hero */
        <section className="w-full border-b border-smoke">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px] lg:min-h-[580px]">
            {/* Left Column: Visual Stage with Real Product Imagery */}
            <div className="lg:col-span-7 relative bg-stone overflow-hidden aspect-[2/3] lg:aspect-auto border-b lg:border-b-0 lg:border-r border-smoke">
              {spotlightImage ? (
                <Image
                  src={spotlightImage}
                  alt={spotlightProduct?.name || "EQUALS Signature Silhouette"}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-stone">
                  <span className="font-sans text-[28px] md:text-[44px] font-bold text-carbon/20 uppercase tracking-[0.25em] select-none">
                    EQUALS
                  </span>
                </div>
              )}
            </div>

            {/* Right Column: Confident Editorial Typographic Panel */}
            <div className="lg:col-span-5 p-8 md:p-14 flex flex-col justify-between bg-paper">
              <div>
                <h1 className="font-sans text-[30px] md:text-[42px] font-bold text-carbon leading-[1.15] tracking-[-0.5px] mb-6">
                  Silhouettes Distilled to Pure Restraint
                </h1>
                <p className="text-[13px] text-graphite leading-relaxed max-w-[380px] font-regular">
                  Essential contemporary apparel designed with architectural clarity. Unencumbered by excess, made for everyday movement and focus.
                </p>
              </div>

              {/* Direct Architectural Category Portal */}
              <div className="mt-10 pt-8 border-t border-smoke">
                <nav className="space-y-4">
                  <Link
                    href="/#catalogue"
                    className="flex items-center justify-between text-[13px] font-regular text-carbon uppercase tracking-wider py-1 border-b border-transparent hover:border-carbon transition-colors group"
                  >
                    <span>Explore Complete Drops</span>
                    <span className="text-graphite group-hover:text-carbon transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  {categories.slice(0, 3).map((cat, idx) => (
                    <Link
                      key={cat.id}
                      href="/#catalogue"
                      className="flex items-center justify-between text-[13px] font-regular text-graphite uppercase tracking-wider py-1 hover:text-carbon transition-colors"
                    >
                      <span>
                        0{idx + 1} / {cat.name}
                      </span>
                      <span>↗</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Amplified Editorial Statement Strip */}
      <section className="py-[64px] md:py-[88px] px-6 text-center max-w-[880px] mx-auto">
        <blockquote className="font-sans text-[20px] md:text-[28px] font-normal text-carbon leading-[1.4] tracking-[-0.2px]">
          &ldquo;The interface is the frame, never the picture. Every texture, tone, and visual weight belongs entirely to the garments.&rdquo;
        </blockquote>
      </section>

      {/* 3. Main Product Catalogue (Search, Filter, Distilled Grid, Pagination) */}
      <ProductCatalogue
        products={products}
        categories={categories}
        promoImageUrl={promoImage}
      />
    </div>
  );
}