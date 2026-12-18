import type { Metadata } from "next";
import Link from "next/link";
import { Package, Truck, FileCheck2, Info } from "lucide-react";
import { VerifiedBadgeIcon } from "@/components/common/VerifiedBadgeIcon";
import InnerHero from "@/components/common/InnerHero";
import { FreeSampleForm } from "./FreeSampleForm";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { webPageSchema, breadcrumbSchema, faqPageSchema, renderSchemas } from "@/lib/seo/schemas";

export const revalidate = 2592000;

const SLUG = "free-sample";

const META = {
  en: {
    title: "Request Wholesale & Private Label Samples | Moroccan Organica",
    description: "Order certified organic Moroccan argan oil, prickly pear seed oil & skincare evaluation samples direct from Marrakech. Ships worldwide in 3–7 business days.",
    keywords: "free sample argan oil wholesale, private label cosmetics sample kit Morocco, bulk prickly pear oil sample, Moroccan skincare B2B samples",
  },
  fr: {
    title: "Demander des Échantillons Grossiste & Marque Blanche | Organica",
    description: "Commandez vos échantillons d'huile d'argan bio, figue de barbarie et soins marocains certifiés depuis Marrakech. Expédition mondiale sous 3 à 7 jours ouvrés.",
    keywords: "échantillon huile d'argan grossiste, kit échantillons marque blanche Maroc, fournisseur cosmétiques bio échantillon",
  },
  ar: {
    title: "طلب عينات الجملة والعلامة الخاصة | موروكان أورغانيكا",
    description: "اطلب عينات تقييم لزيت الأركان المغربي العضوي وزيت التين الشوكي ومستحضرات التجميل مباشرة من مصنعنا في مراكش مع شحن عالمي خلال 3 إلى 7 أيام عمل.",
    keywords: "عينات زيت الأركان بالجملة، طلب عينة علامة خاصة المغرب، مورد مستحضرات تجميل مغربية عضوية",
  },
} as const;

const COPY = {
  en: {
    home: "Home",
    crumb: "Free Sample Program",
    heroTitle: "Wholesale & Private Label Sample Program",
    heroDesc: "Evaluate the aroma, absorption, and certified organic purity of our Moroccan ingredients before confirming your bulk or OEM order.",
    summaryBadge: "How Our B2B Sample Program Works",
    summaryTitle: "Fast Worldwide Sample Dispatch from Marrakech (3–7 Business Days)",
    summaryBody: "Moroccan Organica (Organica Group SARL, Marrakech) provides qualified beauty brands, spas, retailers, and distributors with product evaluation samples prior to bulk or private-label orders. Up to 4 product samples are complimentary (client covers courier shipping); if more than 4 samples are requested, any additional samples beyond 4 are billed to the client. Sample kits include 30 ml–100 ml bottles or jars accompanied by batch COA and MSDS sheets, with sample fees credited back on your first confirmed wholesale order (MOQ 50 pieces or 5 L bulk).",
    sampleLimitNoteTitle: "Sample Allowance Policy",
    sampleLimitNote: "Up to 4 product samples are provided free of charge (client covers express shipping). If your request exceeds 4 samples, additional samples beyond 4 are billed to the client.",
    kitsTitle: "Available Evaluation Sample Kits",
    tableHeaders: ["Sample Kit", "Included Products", "Sample Sizes", "Documentation", "Dispatch Window"],
    tableRows: [
      ["Organic Oils Discovery Kit", "Cosmetic Argan Oil, Prickly Pear Seed Oil, Black Seed Oil", "3 × 50 ml amber glass", "Batch COA + MSDS", "3–7 business days"],
      ["Moroccan Hammam & Spa Kit", "Black Soap (Beldi), Rhassoul Clay, Rose Water, Nila Powder", "4 × 100 g / 100 ml", "Batch COA + MSDS", "3–7 business days"],
      ["Private Label Brand Kit", "Custom selection + packaging & dropper/pump samples", "Up to 4 free (extra billed)", "COA + MSDS + Spec Sheet", "3–7 business days"],
    ],
    highlights: [
      { icon: Package, title: "Direct from Marrakech", desc: "Freshly filled from current production batches at our Sidi Ghanem facility." },
      { icon: FileCheck2, title: "Lab Docs Included", desc: "Every sample kit ships with COA, MSDS/SDS, and wholesale price list." },
      { icon: Truck, title: "3–7 Business Days Worldwide", desc: "Express DHL / FedEx air delivery to USA, Europe, UK, UAE, KSA, and Asia." },
    ],
    faqTitle: "Frequently Asked Questions — B2B Samples",
    faqs: [
      { question: "Are wholesale product samples completely free?", answer: "Up to 4 product samples are free for qualified B2B buyers (clients only cover express DHL/FedEx shipping from Marrakech). If more than 4 samples are requested, any samples beyond 4 are billed to the client — and sample charges can be credited toward your first bulk or private-label order." },
      { question: "How long does it take to receive a sample kit from Morocco?", answer: "Sample kits are dispatched from our Marrakech facility and delivered worldwide within 3–7 business days via express air courier with tracking." },
      { question: "Can we test private-label bottles and packaging with our sample order?", answer: "Yes. You can request amber glass dropper bottles, airless pumps, or spa jars alongside your oil and clay samples to evaluate packaging feel before placing your MOQ 50-piece order." },
      { question: "Do samples come with COA and organic certification documents?", answer: "Yes. All sample shipments include batch COA, MSDS/SDS, and verification details for our USDA Organic, ECOCERT, and ISO 22716 standards." },
    ],
    qcLinkLabel: "View Our Quality Control & Lab Certifications",
  },
  fr: {
    home: "Accueil",
    crumb: "Programme d'Échantillons",
    heroTitle: "Échantillons Grossiste & Marque Blanche",
    heroDesc: "Évaluez la pureté, la texture et les certificats bio de nos ingrédients marocains avant de valider votre commande en gros ou OEM.",
    summaryBadge: "Fonctionnement du Programme B2B",
    summaryTitle: "Expédition mondiale d'échantillons depuis Marrakech (3 à 7 jours ouvrés)",
    summaryBody: "Moroccan Organica (Organica Group SARL, Marrakech) met à disposition des marques cosmétiques, spas et distributeurs des kits d'échantillons avant toute commande en vrac ou marque blanche. Jusqu'à 4 échantillons produits sont offerts (frais d'expédition à la charge du client) ; au-delà de 4 échantillons, les échantillons supplémentaires sont facturés au client. Chaque kit contient des formats de 30 ml à 100 ml accompagnés des fiches COA et MSDS, avec déduction sur votre première commande confirmée (MOQ 50 pièces ou 5 L en vrac).",
    sampleLimitNoteTitle: "Politique d'Échantillons",
    sampleLimitNote: "Jusqu'à 4 échantillons produits sont gratuits (frais de livraison express à la charge du client). Si la demande dépasse 4 échantillons, les échantillons supplémentaires sont facturés au client.",
    kitsTitle: "Kits d'Échantillons Disponibles",
    tableHeaders: ["Kit d'Échantillons", "Produits Inclus", "Formats", "Documents", "Délai de Livraison"],
    tableRows: [
      ["Kit Découverte Huiles Bio", "Huile d'Argan Cosmétique, Figue de Barbarie, Nigelle", "3 × 50 ml verre ambré", "COA + MSDS", "3 à 7 jours ouvrés"],
      ["Kit Hammam & Spa Marocain", "Savon Noir Beldi, Ghassoul, Eau de Rose, Nila Bleu", "4 × 100 g / 100 ml", "COA + MSDS", "3 à 7 jours ouvrés"],
      ["Kit Marque Blanche / OEM", "Sélection sur mesure + exemples flacons & pompes", "Jusqu'à 4 gratuits (suppl. facturés)", "COA + MSDS + Fiche Tech.", "3 à 7 jours ouvrés"],
    ],
    highlights: [
      { icon: Package, title: "Direct de Marrakech", desc: "Conditionné à partir de nos lots récents dans notre unité de Sidi Ghanem." },
      { icon: FileCheck2, title: "Fiches Labo Incluses", desc: "Chaque kit comprend les documents COA, MSDS/FDS et la grille tarifaire grossiste." },
      { icon: Truck, title: "3 à 7 jours ouvrés", desc: "Livraison express DHL / FedEx vers l'Europe, les USA, le Royaume-Uni et le Moyen-Orient." },
    ],
    faqTitle: "Questions Fréquentes — Échantillons B2B",
    faqs: [
      { question: "Les échantillons grossistes sont-ils gratuits ?", answer: "Jusqu'à 4 échantillons produits sont offerts aux acheteurs professionnels qualifiés (seuls les frais de transport express DHL/FedEx depuis Marrakech s'appliquent). Au-delà de 4 échantillons, les échantillons supplémentaires sont facturés au client et peuvent être crédités sur votre première commande." },
      { question: "Quel est le délai de réception d'un kit d'échantillons ?", answer: "Les kits sont expédiés depuis Marrakech et livrés dans le monde entier en 3 à 7 jours ouvrés avec numéro de suivi." },
      { question: "Peut-on tester les flacons de marque blanche avec les échantillons ?", answer: "Oui, vous pouvez inclure des flacons compte-gouttes en verre ambré, pompes ou pots spa afin de valider le packaging avant votre commande (MOQ 50 pièces)." },
      { question: "Les échantillons incluent-ils les certificats COA et MSDS ?", answer: "Oui, chaque kit est accompagné des fiches COA, MSDS et de nos références de certification USDA Organic, ECOCERT et ISO 22716." },
    ],
    qcLinkLabel: "Consulter notre Contrôle Qualité & Certifications",
  },
  ar: {
    home: "الصفحة الرئيسية",
    crumb: "برنامج العينات",
    heroTitle: "برنامج عينات الجملة والعلامة الخاصة",
    heroDesc: "اختبر جودة ونقاء زيوتنا ومنتجاتنا المغربية العضوية المعتمدة قبل تأكيد طلبية الجملة أو العلامة الخاصة.",
    summaryBadge: "كيف يعمل برنامج العينات للشركات",
    summaryTitle: "شحن دولي سريع للعينات من مراكش خلال 3 إلى 7 أيام عمل",
    summaryBody: "توفر شركة Organica Group SARL بمراكش للعلامات التجارية والسبا والموزعين حزم عينات تقييم قبل اعتماد طلبيات الجملة أو التصنيع بالعلامة الخاصة. نوفر ما يصل إلى 4 عينات مجانية (مع تحمل العميل لتكلفة الشحن الدولي السريع)، وفي حال تجاوز الطلب 4 عينات يتم احتساب تكلفة العينات الإضافية على العميل. تشمل الحزم عبوات (30 مل إلى 100 مل) مرفقة بشهادات التحليل COA و MSDS، مع خصم قيمة العينات من أول طلبية جملة مؤكدة (الحد الأدنى 50 قطعة أو 5 لتر).",
    sampleLimitNoteTitle: "ملاحظة هامة حول عدد العينات",
    sampleLimitNote: "نوفر ما يصل إلى 4 عينات مجانية لكل طلب (مع تحمل العميل لتكلفة الشحن السريع). في حال تجاوز الطلب 4 عينات، يتم احتساب تكلفة العينات الإضافية على العميل.",
    kitsTitle: "حزم العينات المتوفرة للتقييم",
    tableHeaders: ["حزمة العينات", "المنتجات المشمولة", "الأحجام", "الوثائق المرفقة", "مدة التوصيل"],
    tableRows: [
      ["حزمة الزيوت العضوية", "زيت الأركان التجميلي، زيت التين الشوكي، زيت الحبة السوداء", "3 × 50 مل زجاج كهرماني", "COA + MSDS", "3–7 أيام عمل"],
      ["حزمة الحمام والسبا المغربي", "الصابون البلدي، الغاسول، ماء الورد، النيلة الزرقاء", "4 × 100 غ / 100 مل", "COA + MSDS", "3–7 أيام عمل"],
      ["حزمة العلامة الخاصة (OEM)", "اختيار مخصص + عينات العبوات والقطارات", "حتى 4 مجانية (وما زاد يُحتسب على العميل)", "COA + MSDS + مواصفات", "3–7 أيام عمل"],
    ],
    highlights: [
      { icon: Package, title: "مباشرة من مصنعنا بمراكش", desc: "تعبئة طازجة من أحدث دفعات الإنتاج في المنطقة الصناعية سيدي غانم." },
      { icon: FileCheck2, title: "وثائق المختبر مرفقة", desc: "كل حزمة عينات تأتي مع COA و MSDS ولائحة أسعار الجملة." },
      { icon: Truck, title: "توصيل خلال 3–7 أيام عمل", desc: "شحن جوي سريع عبر DHL / FedEx إلى الخليج، أوروبا، أمريكا، وآسيا." },
    ],
    faqTitle: "الأسئلة الشائعة حول العينات",
    faqs: [
      { question: "هل عينات الجملة مجانية؟", answer: "نوفر ما يصل إلى 4 عينات منتجات مجانية للمشترين المهنيين المؤهلين (مع تحمل العميل لتكلفة الشحن الدولي السريع من مراكش فقط). وفي حال تجاوز الطلب 4 عينات، يتم احتساب تكلفة العينات الإضافية على العميل، مع إمكانية خصمها من أول طلبية جملة مؤكدة." },
      { question: "كم تستغرق مدة وصول العينات من المغرب؟", answer: "يتم شحن العينات من مراكش وتصل إلى جميع أنحاء العالم خلال 3 إلى 7 أيام عمل عبر الشحن الجوي السريع مع رقم تتبع." },
      { question: "هل يمكن تجربة عبوات العلامة الخاصة مع العينات؟", answer: "نعم، يمكنك طلب عينات الزجاجات والقطارات والعبوات الفاخرة لتقييم التغليف قبل بدء الإنتاج (الحد الأدنى 50 قطعة)." },
      { question: "هل ترفق العينات بشهادات COA والاعتماد العضوي؟", answer: "نعم، جميع شحنات العينات مرفقة بشهادات التحليل COA وورقة السلامة MSDS وبيانات اعتمادات USDA Organic و ECOCERT و ISO 22716." },
    ],
    qcLinkLabel: "اطلع على صفحة مراقبة الجودة والشهادات",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const m = META[(lang as keyof typeof META)] || META.en;
  const url = `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${SLUG}`, lang)}`;

  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      type: "website",
      images: ["https://www.moroccanorganica.com/images/private-label-argan.webp"],
    },
    alternates: buildAlternates(`/organica/${SLUG}`, lang),
  };
}

export default async function FreeSamplePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = COPY[(lang as keyof typeof COPY)] || COPY.en;
  const m = META[(lang as keyof typeof META)] || META.en;
  const isRTL = lang === "ar";
  const pageUrl = `https://www.moroccanorganica.com${getLocalizedHref(`/organica/${SLUG}`, lang)}`;

  const faqSchema = faqPageSchema(t.faqs.map((f) => ({ question: f.question, answer: f.answer })));
  const schemas: object[] = [
    webPageSchema(m.title, m.description, pageUrl, "WebPage"),
    breadcrumbSchema([
      { name: t.home, url: `https://www.moroccanorganica.com${getLocalizedHref("/", lang)}` },
      { name: t.crumb, url: pageUrl },
    ]),
  ];
  if (faqSchema) schemas.push(faqSchema);

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemas(...schemas) }}
      />

      <InnerHero
        title={t.heroTitle}
        description={t.heroDesc}
        backgroundImage="/images/private-label-argan.webp"
        breadcrumbs={[
          { label: t.home, href: getLocalizedHref("/", lang) },
          { label: t.crumb },
        ]}
      />

      {/* Key Takeaways Summary */}
      <section className="py-12 md:py-16 bg-[#f8f7f3] border-b border-emerald-950/10">
        <div className="container-main max-w-5xl mx-auto px-4 space-y-8">
          <div className="rounded-2xl bg-white border border-emerald-900/10 p-6 md:p-10 shadow-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14332a]/10 text-[#14332a] text-xs font-bold uppercase tracking-wider mb-4">
              <VerifiedBadgeIcon className="w-4 h-4 shrink-0" />
              {t.summaryBadge}
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#14332a] mb-4">
              {t.summaryTitle}
            </h2>
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">
              {t.summaryBody}
            </p>
            <div className="mt-6 rounded-xl bg-amber-50 border border-amber-300/70 p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#b87717] shrink-0 mt-0.5" />
              <div className="text-sm text-amber-950">
                <span className="font-bold">{t.sampleLimitNoteTitle}: </span>
                <span>{t.sampleLimitNote}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#14332a]/10 text-[#14332a] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#14332a]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sample Kits Table + Interactive Form */}
      <section className="py-14 md:py-20">
        <div className="container-main max-w-5xl mx-auto px-4 space-y-14">
          <div>
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#14332a] text-center mb-8">
              {t.kitsTitle}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
              <table className="w-full text-sm text-left rtl:text-right border-collapse">
                <thead className="bg-[#14332a] text-white">
                  <tr>
                    {t.tableHeaders.map((h) => (
                      <th key={h} className="px-4 py-3.5 font-semibold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {t.tableRows.map((row) => (
                    <tr key={row[0]} className="hover:bg-slate-50/80 transition-colors">
                      {row.map((cell, idx) => (
                        <td
                          key={idx}
                          className={`px-4 py-3.5 ${idx === 0 ? "font-semibold text-[#14332a]" : "text-slate-600"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <FreeSampleForm lang={lang} />

          <div className="text-center">
            <Link prefetch={false}
              href={getLocalizedHref("/organica/quality-control", lang)}
              className="text-[#14332a] font-semibold underline underline-offset-4 hover:text-[#b87717] transition-colors"
            >
              {t.qcLinkLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section matching FAQPage Schema */}
      <section className="py-14 md:py-20 bg-[#f8f7f3]">
        <div className="container-main max-w-4xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#14332a] text-center mb-10">
            {t.faqTitle}
          </h2>
          <div className="space-y-4">
            {t.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs"
              >
                <h3 className="font-serif text-lg font-bold text-[#14332a] mb-2">
                  {faq.question}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
