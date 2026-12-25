import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildShopMetadata, loadShopCatalogData, renderShopPage } from "../../_shop-page-shared";

export const revalidate = 2592000; // 30 days ISR (on-demand revalidation handles edits)
export const dynamicParams = true;

type Params = Promise<{ lang: string; page: string }>;

export async function generateStaticParams() {
    const { totalPages } = await loadShopCatalogData('en');
    const langs = ['en', 'fr', 'ar'];
    const params: { lang: string; page: string }[] = [];
    for (const lang of langs) {
        for (let p = 2; p <= totalPages; p++) {
            params.push({ lang, page: String(p) });
        }
    }
    return params;
}

function parseStrictPage(raw: string): number | null {
    if (!/^[2-9]$|^1[0-9]$|^20$/.test(raw)) return null;
    const n = parseInt(raw, 10);
    return Number.isInteger(n) && n >= 2 ? n : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang, page } = await params;
    const pageNumber = parseStrictPage(page);
    if (!pageNumber) return buildShopMetadata(lang, 1);
    return buildShopMetadata(lang, pageNumber);
}

export default async function PaginatedShopPage({ params }: { params: Params }) {
    const { lang, page } = await params;
    const pageNumber = parseStrictPage(page);
    if (!pageNumber) {
        notFound();
    }
    return renderShopPage(lang, pageNumber);
}
