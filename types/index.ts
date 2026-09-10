export interface ProductImage {
    id: string;
    image_url: string;
    is_primary: boolean;
    sort_order: number;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    is_available: boolean;
    shopee_url: string | null;
    tokopedia_url: string | null;
    whatsapp_url: string | null;
    category?: Category | null;
    categories?: Category | null;
    product_images: ProductImage[];
}

export interface Banner {
    id: string;
    title: string | null;
    media_url: string;
    media_type: "image" | "video";
    target_url: string | null;
    is_active: boolean;
    display_order: number;
}