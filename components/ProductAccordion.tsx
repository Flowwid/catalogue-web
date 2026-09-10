"use client";

import { useState } from "react";

interface ProductAccordionProps {
  description: string;
}

export default function ProductAccordion({ description }: ProductAccordionProps) {
  const [openSection, setOpenSection] = useState<string | null>("description");

  const toggle = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="border-t border-smoke divide-y divide-smoke w-full text-[13px]">
      {/* 1. Description & Silhouette */}
      <div>
        <button
          type="button"
          onClick={() => toggle("description")}
          className="w-full py-4 flex items-center justify-between text-left uppercase tracking-wider font-medium text-carbon hover:text-graphite transition-colors"
          aria-expanded={openSection === "description"}
        >
          <span>Description & Silhouette</span>
          <span className="text-graphite text-[16px]">
            {openSection === "description" ? "−" : "+"}
          </span>
        </button>
        {openSection === "description" && (
          <div className="pb-5 pt-1 text-graphite leading-relaxed font-regular whitespace-pre-line">
            {description || "Distilled everyday silhouette designed for effortless focus and movement."}
          </div>
        )}
      </div>

      {/* 2. Composition & Care */}
      <div>
        <button
          type="button"
          onClick={() => toggle("care")}
          className="w-full py-4 flex items-center justify-between text-left uppercase tracking-wider font-medium text-carbon hover:text-graphite transition-colors"
          aria-expanded={openSection === "care"}
        >
          <span>Composition & Care</span>
          <span className="text-graphite text-[16px]">
            {openSection === "care" ? "−" : "+"}
          </span>
        </button>
        {openSection === "care" && (
          <div className="pb-5 pt-1 text-graphite leading-relaxed font-regular space-y-2">
            <p>Premium heavyweight combed fabric. Form-stable, breathable construction.</p>
            <ul className="list-disc list-inside space-y-1 text-graphite">
              <li>Machine wash cold with like colors</li>
              <li>Gentle cycle; do not bleach</li>
              <li>Hang dry inside-out in shade to preserve fabric texture</li>
              <li>Warm iron if needed; do not dry clean</li>
            </ul>
          </div>
        )}
      </div>

      {/* 3. Official Ordering & Authenticity */}
      <div>
        <button
          type="button"
          onClick={() => toggle("shipping")}
          className="w-full py-4 flex items-center justify-between text-left uppercase tracking-wider font-medium text-carbon hover:text-graphite transition-colors"
          aria-expanded={openSection === "shipping"}
        >
          <span>Official Dispatch & Authenticity</span>
          <span className="text-graphite text-[16px]">
            {openSection === "shipping" ? "−" : "+"}
          </span>
        </button>
        {openSection === "shipping" && (
          <div className="pb-5 pt-1 text-graphite leading-relaxed font-regular space-y-2">
            <p>
              All pieces are dispatched directly from our central Jakarta studio within 24–48 hours of order confirmation.
            </p>
            <p>
              Official purchase channels guarantee brand authenticity, buyer protection, and direct concierge service for sizing inquiries.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
