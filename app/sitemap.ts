import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://equalsactive.com"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  try {
    const { data: products } = await supabase
      .from("products")
      .select("slug, updated_at, created_at");

    const productRoutes: MetadataRoute.Sitemap = (products || [])
      .filter((p) => Boolean(p.slug))
      .map((product) => ({
        url: `${siteUrl}/products/${encodeURIComponent(product.slug)}`,
        lastModified: product.updated_at || product.created_at || new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      }));

    return [...staticRoutes, ...productRoutes];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return staticRoutes;
  }
}
