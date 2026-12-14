"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import ProductCard from "@/components/shop/ProductCard";
import { useParams, useSearchParams } from "next/navigation";
import { MAIN_CATEGORIES, getCategoryAndSubcategory } from "@/data/categories";
import {
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

type ProductBadge = "organic" | "bulk" | "premium";

interface ProductItem {
  title: string;
  desc?: string;
  badge?: string;
  image: string;
  badgeVariant?: ProductBadge;
  description?: string;
  id?: string;
  price?: number;
  volume?: string;
  name?: string;
  nameAr?: string;
  descriptionAr?: string;
  slug?: string;
  badgeLabel?: string;
  categoryId?: string;
  category?: string;
  basePath?: string;
  placement?: string;
}

interface ProductsContent {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  cta: string;
  subtitle?: string;
  ctaButton?: string;
  items: ProductItem[];
}

interface ProductsSectionProps {
  data: ProductsContent;
  showCategories?: boolean;
  layout?: "sidebar" | "tabs" | "none";
  transparentBackground?: boolean;
}

function ProductsSectionInner({
  data,
  showCategories = true,
  layout = "sidebar",
  transparentBackground = false,
}: ProductsSectionProps) {
  const content = data;
  const params = useParams();
  const searchParams = useSearchParams();
  const lang = (params?.lang as string) || "en";
  const isRTL = lang === "ar";
  const currentLang = (lang === "ar" ? "ar" : lang === "fr" ? "fr" : "en") as
    | "en"
    | "ar"
    | "fr";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Read URL search parameter ?category=...
  useEffect(() => {
    const catQuery = searchParams.get("category");
    if (catQuery) {
      const match = MAIN_CATEGORIES.find(
        (c) => c.slug === catQuery || c.id === catQuery
      );
      if (match) {
        setSelectedCategory(match.id);
      }
    }
  }, [searchParams]);

  // Enrich products with category info
  const enrichedProducts = useMemo(() => {
    return content.items.map((item) => {
      const badgeKey = item.badge || "organic";
      const badgeVariant: ProductBadge =
        badgeKey.toLowerCase() === "bulk"
          ? "bulk"
          : badgeKey.toLowerCase() === "premium"
          ? "premium"
          : "organic";

      const slug =
        item.slug ||
        item.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");

      const { category } = getCategoryAndSubcategory(
        slug,
        item.categoryId
      );

      const categoryName = category
        ? category.name[currentLang] || category.name.en
        : item.category || "Category";

      const basePath = item.basePath || "organica";

      return {
        ...item,
        description:
          (item.desc as string) ?? (item.description as string) ?? "",
        badgeVariant,
        badge: item.badgeLabel || item.badge || "Organic",
        slug,
        title: item.name || item.title,
        categoryId: category?.id || item.categoryId,
        categorySlug: category?.slug,
        category: categoryName,
        basePath,
      };
    });
  }, [content.items, currentLang]);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    return enrichedProducts.filter((product) => {
      if (selectedCategory !== "all") {
        if (product.categoryId !== selectedCategory) return false;
      }
      return true;
    });
  }, [enrichedProducts, selectedCategory]);

  // Active category object
  const activeCategoryObj = useMemo(() => {
    return MAIN_CATEGORIES.find((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  const allLabel =
    lang === "ar"
      ? "جميع المنتجات"
      : lang === "fr"
      ? "Tous les Produits"
      : "All Products";

  const categoriesTitle =
    lang === "ar"
      ? "فئات المنتجات"
      : lang === "fr"
      ? "Catégories"
      : "Product Categories";

  const isSidebarLayout = showCategories && layout === "sidebar";

  return (
    <section
      id="products"
      className={`section-padding pt-6 md:pt-10 ${
        transparentBackground ? "bg-transparent relative z-[2]" : "bg-muted"
      }`}
    >
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
          <span className="inline-block text-primary font-semibold text-lg md:text-xl uppercase tracking-wider mb-3">
            {content.badge}
          </span>
          <h2 className="heading-section text-foreground mb-4">
            {data.title}{" "}
            <span className="text-primary italic font-serif">
              {data.highlight}
            </span>
          </h2>
          {content.subtitle && (
            <p className="text-xl md:text-2xl font-serif text-primary italic">
              {content.subtitle}
            </p>
          )}
          {content.description && (
            <p className="text-lg md:text-xl leading-8 text-muted-foreground">
              {content.description}
            </p>
          )}
        </div>

        {/* If NO categories requested (e.g. Home page) */}
        {!showCategories || layout === "none" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {enrichedProducts.map((product, index) => (
              <div
                key={product.slug || product.title}
                className="animate-fade-in"
                style={{ animationDelay: `${0.05 * (index + 1)}s` }}
              >
                <ProductCard
                  {...product}
                  basePath={product.basePath}
                  category={product.category}
                  addToCartText={content.ctaButton}
                  showAddToCart={false}
                />
              </div>
            ))}
          </div>
        ) : isSidebarLayout ? (
          /* VERTICAL LEFT SIDEBAR LAYOUT (Products Page) */
          <div
            className={`flex flex-col lg:flex-row gap-8 lg:gap-10 items-start ${
              isRTL ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Left Vertical Sidebar */}
            <aside className="w-full lg:w-72 xl:w-80 flex-shrink-0 lg:sticky lg:top-28 z-20">
              <div className="bg-card border border-border/30 rounded-2xl p-4 md:p-5 shadow-sm space-y-3">
                {/* Sidebar Header */}
                <div
                  className={`flex items-center justify-between pb-3 border-b border-border/20 ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 font-bold text-sm tracking-wide text-foreground ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <SlidersHorizontal className="w-4 h-4 text-primary" />
                    <span>{categoriesTitle}</span>
                  </div>

                  {selectedCategory !== "all" && (
                    <button
                      onClick={() => {
                        setSelectedCategory("all");
                      }}
                      className="text-xs text-primary hover:underline font-medium cursor-pointer"
                    >
                      {lang === "ar"
                        ? "إعادة ضبط"
                        : lang === "fr"
                        ? "Réinitialiser"
                        : "Reset"}
                    </button>
                  )}
                </div>

                {/* Vertical Categories List */}
                <div className="space-y-1.5">
                  {/* "All Products" Button */}
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      selectedCategory === "all"
                        ? "bg-primary text-secondary shadow-sm font-bold"
                        : "text-foreground/80 hover:bg-muted/80 hover:text-foreground"
                    } ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}
                  >
                    <span>{allLabel}</span>
                  </button>

                  {/* 6 Main Categories */}
                  {MAIN_CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    const catName = cat.name[currentLang] || cat.name.en;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(isSelected ? "all" : cat.id);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-primary/15 text-primary border border-primary/35 shadow-sm font-bold"
                            : "text-foreground/80 hover:bg-muted/80 hover:text-foreground border border-transparent"
                        } ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}
                      >
                        <span className="leading-tight text-left rtl:text-right">
                          {catName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Product Grid Column */}
            <main className="flex-1 w-full min-w-0">
              {/* Active Filter Bar */}
              <div
                className={`flex items-center justify-between pb-4 mb-6 border-b border-border/20 ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex items-center gap-2 flex-wrap ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <h3 className="text-base md:text-lg font-bold text-foreground">
                    {selectedCategory === "all"
                      ? allLabel
                      : activeCategoryObj
                      ? activeCategoryObj.name[currentLang] ||
                        activeCategoryObj.name.en
                      : allLabel}
                  </h3>
                </div>

                {selectedCategory !== "all" && (
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                    }}
                    className="text-xs font-medium text-primary hover:underline cursor-pointer"
                  >
                    {lang === "ar"
                      ? "عرض الكل"
                      : lang === "fr"
                      ? "Voir tout"
                      : "View all"}
                  </button>
                )}
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <div
                      key={product.slug || product.title}
                      className="animate-fade-in"
                      style={{ animationDelay: `${0.03 * (index + 1)}s` }}
                    >
                      <ProductCard
                        {...product}
                        basePath={product.basePath}
                        category={product.category}
                        addToCartText={content.ctaButton}
                        showAddToCart={false}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-card/40 rounded-2xl border border-dashed border-border/30">
                  <Sparkles className="w-10 h-10 text-primary/40 mx-auto mb-3" />
                  <p className="text-base text-muted-foreground mb-3">
                    {lang === "ar"
                      ? "لا توجد منتجات متطابقة في هذه الفئة حالياً"
                      : lang === "fr"
                      ? "Aucun produit trouvé dans cette sélection"
                      : "No products found in this selection"}
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                    }}
                    className="px-4 py-2 bg-primary text-secondary rounded-lg text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    {allLabel}
                  </button>
                </div>
              )}
            </main>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default function ProductsSection(props: ProductsSectionProps) {
  return (
    <Suspense fallback={null}>
      <ProductsSectionInner {...props} />
    </Suspense>
  );
}
