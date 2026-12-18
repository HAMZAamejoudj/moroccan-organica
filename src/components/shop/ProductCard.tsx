"use client";

import { Button } from "@/components/ui/button";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "@/components/shop/CartContext";
import type { ShopProduct } from "@/data/shop-products";
import { getLocalizedHref, getValidImageUrl } from "@/lib/utils";
import { TiltCard } from "@/components/ui/tilt-card";
import { CursorSpotlight } from "@/components/ui/cursor-spotlight";

interface ProductCardProps {
  image: string | StaticImageData;
  title: string;
  description: string;
  badge: string;
  badgeVariant?: "organic" | "bulk" | "premium";
  id?: string;
  price?: number;
  volume?: string;
  category?: string;
  slug?: string;
  name?: string;
  nameAr?: string;
  descriptionAr?: string;
  addToCartText?: string;
  showAddToCart?: boolean;
  basePath?: string;
}

const ProductCard = ({
  image,
  title,
  description,
  id,
  price,
  volume,
  category,
  slug,
  name,
  nameAr,
  descriptionAr,
  addToCartText,
  showAddToCart = true,
  basePath = "organica"
}: ProductCardProps) => {
  const params = useParams();
  const lang = params?.lang || 'en';
  const { addItem } = useCart();
  const imageSrc = getValidImageUrl(
    typeof image === "string" ? image : (image as StaticImageData).src
  );
  const seoAlt = lang === 'ar'
    ? `${title} بالجملة - موروكان أورغانيكا`
    : lang === 'fr'
    ? `${title} en Gros - Moroccan Organica`
    : `${title} Wholesale - Moroccan Organica`;

  const handleAddToCart = () => {
    if (!id || price === undefined) return;

    const product: ShopProduct = {
      id,
      slug: slug || "",
      category: category || "General",
      image: imageSrc,
      volume: volume || "Standard",
      name: name || title,
      nameAr: nameAr || title,
      description: description,
      descriptionAr: descriptionAr || description,
      price: price,
      notes: [],
    };
    addItem(product);
  };

  return (
    <TiltCard maxRotateX={10} maxRotateY={5} className="h-full">
      <CursorSpotlight radiusClass="rounded-lg" className="h-full">
        <div className="group flex flex-col h-full bg-card rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
      {/* Image - Aspect Ratio */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-muted/20">
        {slug ? (
          <Link prefetch={false} 
            href={getLocalizedHref(`/${basePath}/${slug}`, lang as string)} 
            className="absolute inset-0 z-0"
            aria-label={title}
          >
            <Image
              src={imageSrc}
              alt={seoAlt}
              title={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        ) : (
          <Image
            src={imageSrc}
            alt={title}
            title={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {/* Badge intentionally hidden per request */}

        {/* Add to Cart - appears on hover with slide up */}
        {showAddToCart && (
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out p-4">
            <Button
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground cursor-pointer"
              onClick={handleAddToCart}
              disabled={!id || price === undefined}
            >
              {addToCartText || "Add to Cart"}
              {price !== undefined && <span className="ml-2">(${price})</span>}
            </Button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col grow relative z-10 bg-card">
        {slug ? (
          <Link prefetch={false} 
            href={getLocalizedHref(`/${basePath}/${slug}`, lang as string)}
            aria-label={title}
          >
            <p className="heading-card text-foreground font-bold mb-2 hover:text-primary transition-colors">{title}</p>
          </Link>
        ) : (
          <p className="heading-card text-foreground font-bold mb-2">{title}</p>
        )}
        <p className="text-sm text-muted-foreground font-sans h-[2.8em] leading-[1.4] overflow-hidden">
          {description}
        </p>
      </div>
        </div>
      </CursorSpotlight>
    </TiltCard>
  );
};

export default ProductCard;
