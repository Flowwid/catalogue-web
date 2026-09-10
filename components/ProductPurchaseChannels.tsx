import Image from "next/image";

interface ProductPurchaseChannelsProps {
  shopeeUrl: string | null;
  tokopediaUrl: string | null;
  whatsappUrl: string | null;
  productName: string;
}

export default function ProductPurchaseChannels({
  shopeeUrl,
  tokopediaUrl,
  whatsappUrl,
  productName,
}: ProductPurchaseChannelsProps) {
  const shopeeLink = shopeeUrl ? (shopeeUrl.startsWith('http') ? shopeeUrl : `https://${shopeeUrl}`) : 'https://shopee.co.id';
  const tokopediaLink = tokopediaUrl ? (tokopediaUrl.startsWith('http') ? tokopediaUrl : `https://${tokopediaUrl}`) : 'https://tokopedia.com';
  const whatsappLink = whatsappUrl ? (whatsappUrl.startsWith('http') ? whatsappUrl : `https://${whatsappUrl}`) : `https://wa.me/?text=${encodeURIComponent(`Hello EQUALS, I would like to order: ${productName}`)}`;

  return (
    <div className="w-full">
      {/* Editorial Section Label */}
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-graphite pb-3 mb-4 border-b border-smoke">
        <span>Verified Purchase Channels</span>
        <span className="text-ash-gray">Instant Checkout</span>
      </div>

      <div className="flex flex-col gap-3.5 w-full">
        {/* Shopee Channel */}
        <a
          href={shopeeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between px-6 py-5 bg-carbon text-paper border border-carbon hover:bg-carbon/90 active:scale-[0.99] transition-all min-h-[76px] focus-visible:outline-1 focus-visible:outline-carbon focus-visible:outline-offset-2"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-9 h-9 flex-shrink-0 flex items-center justify-center ">
              <Image
                src="/shopee.png"
                alt="Shopee"
                width={26}
                height={26}
                style={{ width: "auto", height: "auto" }}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div className="text-left">
              <div className="text-[13px] sm:text-[14px] font-medium tracking-[0.08em] uppercase leading-snug text-paper">
                Order on Shopee
              </div>
              <div className="text-[11px] text-ash-gray font-regular mt-0.5 leading-tight">
                Official Store &middot; Voucher & Free Shipping
              </div>
            </div>
          </div>
          <span className="text-[16px] font-regular text-paper transition-transform duration-300 group-hover:translate-x-1.5">
            &rarr;
          </span>
        </a>

        {/* Tokopedia Channel */}
        <a
          href={tokopediaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between px-6 py-5 bg-paper text-carbon border border-carbon hover:bg-stone active:scale-[0.99] transition-all min-h-[76px] focus-visible:outline-1 focus-visible:outline-carbon focus-visible:outline-offset-2"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-9 h-9 flex-shrink-0 flex items-center justify-center ">
              <Image
                src="/tokopedia.png"
                alt="Tokopedia"
                width={26}
                height={26}
                style={{ width: "auto", height: "auto" }}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div className="text-left">
              <div className="text-[13px] sm:text-[14px] font-medium tracking-[0.08em] uppercase leading-snug text-carbon">
                Order on Tokopedia
              </div>
              <div className="text-[11px] text-graphite font-regular mt-0.5 leading-tight">
                Official Store &middot; PayLater & Protection
              </div>
            </div>
          </div>
          <span className="text-[16px] font-regular text-carbon transition-transform duration-300 group-hover:translate-x-1.5">
            &rarr;
          </span>
        </a>

        {/* WhatsApp Concierge Channel */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between px-6 py-5 bg-stone text-carbon border border-smoke hover:border-carbon/50 hover:bg-smoke/50 active:scale-[0.99] transition-all min-h-[76px] focus-visible:outline-1 focus-visible:outline-carbon focus-visible:outline-offset-2"
        >
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center text-carbon">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="text-[13px] sm:text-[14px] font-medium tracking-[0.08em] uppercase leading-snug text-carbon">
                Order via WhatsApp Concierge
              </div>
              <div className="text-[11px] text-graphite font-regular mt-0.5 leading-tight">
                Direct styling assistance &middot; Custom sizing inquiry
              </div>
            </div>
          </div>
          <span className="text-[16px] font-regular text-graphite transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-carbon">
            &rarr;
          </span>
        </a>
      </div>
    </div>
  );
}
