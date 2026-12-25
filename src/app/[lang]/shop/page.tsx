import { Metadata } from "next";
import { buildShopMetadata, renderShopPage } from "./_shop-page-shared";

export const revalidate = 2592000; // 30 days ISR (on-demand revalidation handles edits)

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { lang } = await params;
    return buildShopMetadata(lang, 1);
}

export default async function ShopPage({ params }: { params: Params }) {
    const { lang } = await params;
    return renderShopPage(lang, 1);
}
