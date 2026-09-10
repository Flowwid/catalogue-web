import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";
import { formatRupiah } from "@/lib/utils";
import ProductGallery from "@/components/ProductGallery";
import ProductPurchaseChannels from "@/components/ProductPurchaseChannels";
import ProductAccordion from "@/components/ProductAccordion";
import ProductCard from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const targetSlug = decodeURIComponent(slug || "").trim();

  let { data: product } = await supabase
    .from("products")
    .select("name, description, product_images(image_url, is_primary)")
    .ilike("slug", targetSlug)
    .maybeSingle();

  if (!product) {
    const res = await supabase
      .from("products")
      .select("name, description, product_images(image_url, is_primary)")
      .eq("slug", targetSlug)
      .maybeSingle();
    product = res.data;
  }

  if (!product) {
    return {
      title: "Product Not Found | EQUALS",
    };
  }

  const primaryImage =
    product.product_images?.find((img: { is_primary: boolean; image_url: string }) => img.is_primary)?.image_url ||
    product.product_images?.[0]?.image_url;

  return {
    title: `${product.name} | EQUALS`,
    description:
      product.description ||
      "Contemporary casual apparel distilled to pure form and architectural restraint.",
    openGraph: {
      title: `${product.name} | EQUALS`,
      description:
        product.description ||
        "Contemporary casual apparel distilled to pure form and architectural restraint.",
      images: primaryImage ? [{ url: primaryImage }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const targetSlug = decodeURIComponent(slug || "").trim();

  // 1. Try matching by slug (case-insensitive)
  let { data: product, error } = await supabase
    .from("products")
    .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
    .ilike("slug", targetSlug)
    .maybeSingle();

  // 2. If not found, try exact eq slug
  if (!product) {
    const res = await supabase
      .from("products")
      .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
      .eq("slug", targetSlug)
      .maybeSingle();
    product = res.data;
    if (res.error) error = res.error;
  }

  // 3. Fallback: try matching by id if slug didn't match
  if (!product) {
    const res = await supabase
      .from("products")
      .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
      .eq("id", targetSlug)
      .maybeSingle();
    product = res.data;
  }

  if (!product) {
    console.error("ProductDetailPage: No product found for slug:", targetSlug, "error:", error);
    notFound();
  }

  const typedProduct = product as unknown as Product;
  const images = typedProduct.product_images || [];
  const sortedImages = [...images].sort(
    (a, b) => (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0) || a.sort_order - b.sort_order
  );

  const formattedPrice = formatRupiah(typedProduct.price);
  const categoryName = typedProduct.categories?.name || typedProduct.category?.name;
  const categoryId = typedProduct.categories?.id || typedProduct.category?.id;

  // Fetch related/curated pieces
  let relatedProducts: Product[] = [];
  try {
    let query = supabase
      .from("products")
      .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
      .neq("id", typedProduct.id)
      .limit(4);

    if (categoryId) {
      query = query.eq("category_id", categoryId);
    }

    const { data: relatedData } = await query;
    if (relatedData && relatedData.length > 0) {
      relatedProducts = relatedData as unknown as Product[];
    } else {
      // Fallback: any other products
      const { data: fallbackData } = await supabase
        .from("products")
        .select("*, categories(id, name, slug), product_images(id, image_url, is_primary, sort_order)")
        .neq("id", typedProduct.id)
        .limit(4);
      if (fallbackData) {
        relatedProducts = fallbackData as unknown as Product[];
      }
    }
  } catch (err) {
    console.error("Error fetching related products:", err);
  }

  return (
    <div className="w-full py-8 md:py-14">
      {/* Top Utility & Breadcrumb Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-smoke gap-4 text-[13px]">
        {/* Breadcrumb Path */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-graphite flex-wrap">
          <Link href="/" className="hover:text-carbon transition-colors">
            Home
          </Link>
          <span className="text-ash-gray">/</span>
          <Link href="/#catalogue" className="hover:text-carbon transition-colors">
            Catalogue
          </Link>
          {categoryName && (
            <>
              <span className="text-ash-gray">/</span>
              <span className="text-graphite">{categoryName}</span>
            </>
          )}
          <span className="text-ash-gray">/</span>
          <span className="text-carbon font-medium uppercase">{typedProduct.name}</span>
        </nav>

        {/* Back Link */}
        <Link
          href="/#catalogue"
          className="inline-flex items-center gap-2 text-graphite hover:text-carbon transition-colors uppercase tracking-wider text-[11px]"
        >
          <span>&larr;</span>
          <span>Back to Collection</span>
        </Link>
      </div>

      {/* Main Product Layout: 2 Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Interactive Luxury Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={sortedImages}
            productName={typedProduct.name}
          />
        </div>

        {/* Right Column: Editorial Details & Action (5 cols, sticky on desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
          {/* Header & Pricing */}
          <div className="space-y-3 pb-6 border-b border-smoke">
            <div className="flex items-center justify-between">
              {categoryName && (
                <span className="text-[11px] uppercase tracking-[0.2em] text-graphite font-regular">
                  {categoryName}
                </span>
              )}
              
            </div>

            <h1 className="font-sans text-[26px] sm:text-[30px] md:text-[34px] font-bold uppercase tracking-tight text-carbon leading-[1.12]">
              {typedProduct.name}
            </h1>

            <div className="text-[20px] md:text-[22px] font-medium text-carbon tracking-tight">
              {formattedPrice}
            </div>
          </div>

          {/* Official Purchase Channels with Platform Badges */}
          <ProductPurchaseChannels
            shopeeUrl={typedProduct.shopee_url}
            tokopediaUrl={typedProduct.tokopedia_url}
            whatsappUrl={typedProduct.whatsapp_url}
            productName={typedProduct.name}
          />

          {/* Editorial Accordion (Description, Care, Dispatch) */}
          <ProductAccordion description={typedProduct.description} />

          {/* Brand Assurance Footnote */}
          <div className="pt-2 text-[11px] text-ash-gray uppercase tracking-wider flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-1 h-1 bg-ash-gray" />
              <span>100% Guaranteed Authentic EQUALS Garment</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1 h-1 bg-ash-gray" />
              <span>Complimentary Exchange Support via WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Recommendations Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-[80px] md:mt-[112px] pt-[48px] border-t border-smoke">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-sans text-[20px] md:text-[24px] font-bold uppercase tracking-tight text-carbon">
              Curated Silhouettes
            </h2>
            <Link
              href="/#catalogue"
              className="text-[12px] uppercase tracking-wider text-graphite hover:text-carbon transition-colors"
            >
              View Full Drop &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-[24px] gap-y-[40px]">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
