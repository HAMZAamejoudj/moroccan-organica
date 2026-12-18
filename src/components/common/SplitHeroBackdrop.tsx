import React from "react";

export const HERO_IMAGE_CARD_CLASS =
  "relative w-full max-w-[480px] mx-auto aspect-square overflow-hidden border-[1.5px] border-[#DDB64D]/85 bg-[#142519] rounded-2xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45),0_0_28px_rgba(221,182,77,0.14)]";

export const HERO_BOTANICAL_BG_STYLE: React.CSSProperties = {
  background:
    "radial-gradient(ellipse at 35% 45%, #F3F6DF 0%, transparent 55%), radial-gradient(ellipse at 90% 10%, #A7C982 0%, transparent 45%), radial-gradient(ellipse at 10% 100%, #91B66D 0%, transparent 45%), linear-gradient(135deg, #D4E5B5 0%, #EAF2D0 45%, #A9C98A 100%)",
};

export function SplitHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <img
        src="/images/catalog-botanical-top-left.webp"
        alt=""
        style={{ width: "clamp(90px, 16vw, 270px)" }}
        className="select-none absolute top-[72px] sm:top-[80px] -left-2 h-auto object-contain opacity-90 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-top-right.webp"
        alt=""
        style={{ width: "clamp(85px, 15vw, 250px)" }}
        className="select-none absolute top-[72px] sm:top-[80px] -right-2 h-auto object-contain opacity-90 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-bottom-left.webp"
        alt=""
        style={{ width: "clamp(90px, 16vw, 280px)" }}
        className="select-none absolute -bottom-2 -left-2 h-auto object-contain opacity-85 sm:opacity-95"
      />
      <img
        src="/images/catalog-botanical-bottom-right.webp"
        alt=""
        style={{ width: "clamp(90px, 15vw, 260px)" }}
        className="select-none absolute -bottom-2 -right-2 h-auto object-contain opacity-85 sm:opacity-95"
      />
    </div>
  );
}
