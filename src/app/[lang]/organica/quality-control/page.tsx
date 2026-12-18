import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, FileCheck2, FlaskConical, PackageCheck, ArrowRight } from "lucide-react";
import { VerifiedBadgeIcon } from "@/components/common/VerifiedBadgeIcon";
import InnerHero from "@/components/common/InnerHero";
import { getLocalizedHref } from "@/lib/utils";
import { buildAlternates } from "@/lib/seo/alternates";
import { webPageSchema, breadcrumbSchema, faqPageSchema, renderSchemas } from "@/lib/seo/schemas";

export const revalidate = 2592000;

const SLUG = "quality-control";

const META = {
  en: {
    title: "Quality Control, COA & Organic Certifications | Moroccan Organica",
    description: "Explore Organica Group's quality control in Marrakech: USDA Organic, ECOCERT, ISO 22716 GMP, FDA compliance, batch COA, MSDS & GC-MS lab testing.",
    keywords: "organic argan oil COA, Moroccan cosmetics quality control, USDA ECOCERT argan oil supplier, ISO 22716 cosmetics Morocco, MSDS GC-MS argan oil",
  },
  fr: {
    title: "Contrôle Qualité, COA & Certifications Bio | Moroccan Organica",
    description: "Découvrez notre contrôle qualité à Marrakech : certifications USDA Organic, ECOCERT, ISO 22716 BPF, FDA, fiches COA, MSDS et analyses laboratoire GC-MS.",
    keywords: "contrôle qualité huile d'argan, COA huile d'argan bio, ISO 22716 cosmétiques Maroc, ECOCERT USDA grossiste",
  },
  ar: {
    title: "مراقبة الجودة وشهادات COA والاعتماد العضوي | موروكان أورغانيكا",
    description: "تعرف على معايير مراقبة الجودة في مصنعنا بمراكش: شهادات USDA العضوية، ECOCERT، ISO 22716، FDA، وتقارير المختبر COA و MSDS و GC-MS لكل دفعة.",
    keywords: "شهادة COA زيت الأركان، مراقبة الجودة مستحضرات التجميل المغرب، شهادات ECOCERT USDA، تصدير زيت الأركان",
  },
} as const;

const COPY = {
  en: {
    home: "Home",
    crumb: "Quality Control & Lab Testing",
    heroTitle: "Quality Control & Organic Certifications",
    heroDesc: "Batch-level laboratory verification, full traceability, and international cosmetic compliance from our Marrakech production facility.",
    summaryBadge: "Key Takeaways",
    summaryTitle: "How Organica Group Guarantees 100% Pure, Export-Ready Moroccan Ingredients",
    summaryBody: "Every wholesale and private-label batch produced at Organica Group SARL in Marrakech (Sidi Ghanem Industrial Zone) undergoes a strict 4-stage quality assurance workflow. We supply certified organic argan oil, prickly pear seed oil, hydrosols, Moroccan black soap, and ghassoul clay backed by USDA Organic, ECOCERT, ISO 22716 GMP, FDA registration, and EACCE export approvals. Each shipment includes a lot-specific Certificate of Analysis (COA), Material Safety Data Sheet (MSDS/SDS), and GC-MS / fatty-acid profile upon request, with worldwide dispatch in 3–7 business days.",
    certsTitle: "International Certifications & Regulatory Standards",
    certs: [
      { name: "USDA Organic", desc: "Certified organic sourcing and cold-pressed processing compliant with US National Organic Program standards.", logo: "/images/slider/usda-organic-certified.webp" },
      { name: "AB — Agriculture Biologique", desc: "European organic agricultural certification verifying chemical-free harvesting and traceability.", logo: "/images/slider/ab-agriculture-biologique-certified.webp" },
      { name: "FDA Registered Facility", desc: "Export documentation and facility compliance supporting US cosmetic and personal-care market entry.", logo: "/images/slider/fda-certified.webp" },
      { name: "Marrakech Chamber of Commerce", desc: "Registered Moroccan manufacturer & exporter (Organica Group SARL, Sidi Ghanem Industrial Zone, Marrakech).", logo: "/images/slider/ccis-marrakech-certified.webp" },
      { name: "EACCE Export Approved", desc: "Moroccan official export quality control clearance for international air and sea freight.", logo: "/images/slider/eacce-morocco-certified.webp" },
      { name: "ECOCERT & ISO 22716 GMP", desc: "Good Manufacturing Practices for cosmetics ensuring hygienic filling, batch coding, and stability testing.", logo: "/images/slider/morocco-organic-certified.webp" },
    ],
    stepsTitle: "Our 4-Stage Marrakech Quality Control Process",
    steps: [
      { title: "1. Direct Cooperative Sourcing", desc: "Raw argan kernels, cactus seeds, Damask rose petals, and Atlas mineral clays are inspected for moisture, purity, and origin before entering our Marrakech facility." },
      { title: "2. Cold-Pressing & Micro-Filtration", desc: "First cold-press extraction at controlled temperatures preserves tocopherols (Vitamin E), sterols, and essential fatty acids without solvents or heat degradation." },
      { title: "3. Laboratory Testing (COA & GC-MS)", desc: "Every lot is verified for acid value, peroxide value, refractive index, microbiological safety, and fatty-acid composition before release." },
      { title: "4. Batch Coding & Export Documentation", desc: "Nitrogen-flushed bulk drums or private-label bottles receive lot numbers, expiry dates, COA, MSDS/SDS, and Certificate of Origin for customs clearance." },
    ],
    specsTitle: "Technical Specifications & Export Documentation Matrix",
    specsHeaders: ["Product", "INCI Name", "Extraction / Origin", "Included Lab Docs", "Shelf Life", "Wholesale / PL MOQ"],
    specsRows: [
      ["Organic Cosmetic Argan Oil", "Argania Spinosa Kernel Oil", "Unroasted First Cold-Press (Morocco)", "COA · MSDS · GC-MS · Organic Cert", "24 Months", "5L Bulk / 50 Pcs PL"],
      ["Organic Prickly Pear Seed Oil", "Opuntia Ficus-Indica Seed Oil", "Cold-Pressed Seeds (Morocco)", "COA · MSDS · Fatty Acid Profile", "24 Months", "1L Bulk / 50 Pcs PL"],
      ["Moroccan Black Soap (Beldi)", "Olea Europaea Fruit Oil, Aqua, Potassium Hydroxide", "Traditional Saponification (Marrakech)", "COA · MSDS · Micro Test", "24 Months", "25 kg Bulk / 50 Pcs PL"],
      ["Moroccan Rhassoul (Ghassoul) Clay", "Moroccan Lava Clay", "Sun-Dried & Micro-Sifted (Middle Atlas)", "COA · MSDS · Heavy Metals Test", "36 Months", "25 kg Bulk / 50 Pcs PL"],
      ["Pure Damask Rose Water", "Rosa Damascena Flower Water", "Steam Distillation (Dadès Valley)", "COA · MSDS · pH & Micro Test", "18 Months", "5L Bulk / 50 Pcs PL"],
    ],
    faqTitle: "Frequently Asked Questions — Quality Control & Documentation",
    faqs: [
      { question: "Do you provide a Certificate of Analysis (COA) and MSDS with every wholesale order?", answer: "Yes. Every bulk and private-label shipment from our Marrakech facility includes a batch-specific Certificate of Analysis (COA) and Material Safety Data Sheet (MSDS/SDS) matching the lot number printed on your packaging." },
      { question: "Are your Moroccan argan oil and prickly pear seed oil certified USDA Organic and ECOCERT?", answer: "Yes. Our organic cosmetic oils are certified under USDA Organic and ECOCERT standards, manufactured in compliance with ISO 22716 Good Manufacturing Practices (GMP)." },
      { question: "How do you prevent oxidation and adulteration during bulk export?", answer: "We cold-press unroasted kernels in small batches, perform double micro-filtration, pack bulk oils in UV-protected food/cosmetic-grade HDPE jerrycans or steel drums, and test peroxide and acid values on every batch prior to dispatch." },
      { question: "Can we request lab documents and product samples before placing a bulk order?", answer: "Yes. B2B brands, spas, and distributors can request evaluation samples together with sample COA and MSDS documentation before confirming wholesale or private-label production." },
      { question: "Where is Organica Group's manufacturing and quality control facility located?", answer: "Our office, production lines, and quality control operations are located in the Sidi Ghanem Industrial Zone, Lot 377 N°3/6, 40110 Marrakech, Morocco." },
    ],
    ctaTitle: "Need Sample COAs, MSDS, or a Product Evaluation Kit?",
    ctaDesc: "Test our certified organic Moroccan oils and skincare directly in your lab before scaling your wholesale or private-label order.",
    ctaPrimary: "Request Sample Kit & Docs",
    ctaSecondary: "Contact Export Team",
  },
  fr: {
    home: "Accueil",
    crumb: "Contrôle Qualité & Certifications",
    heroTitle: "Contrôle Qualité & Certifications Bio",
    heroDesc: "Analyses en laboratoire par lot, traçabilité complète et conformité cosmétique internationale depuis notre unité de Marrakech.",
    summaryBadge: "Points Clés",
    summaryTitle: "Comment Organica Group garantit des ingrédients marocains 100% purs et prêts à l'export",
    summaryBody: "Chaque lot en vrac ou en marque blanche fabriqué par Organica Group SARL à Marrakech (Zone Industrielle Sidi Ghanem) suit un protocole qualité en 4 étapes. Nos huiles d'argan bio, huiles de pépins de figue de barbarie, hydrolats, savon noir et ghassoul bénéficient des certifications USDA Organic, ECOCERT, ISO 22716 BPF, enregistrement FDA et agrément EACCE. Chaque expédition est accompagnée d'un Certificat d'Analyse (COA), d'une Fiche de Données de Sécurité (MSDS/FDS) et d'un profil GC-MS sur demande, avec expédition internationale en 3 à 7 jours ouvrés.",
    certsTitle: "Certifications Internationales & Normes Réglementaires",
    certs: [
      { name: "USDA Organic", desc: "Approvisionnement biologique et pression à froid conformes aux normes américaines NOP.", logo: "/images/slider/usda-organic-certified.webp" },
      { name: "AB — Agriculture Biologique", desc: "Certification européenne garantissant des récoltes sans produits chimiques et une traçabilité stricte.", logo: "/images/slider/ab-agriculture-biologique-certified.webp" },
      { name: "Enregistrement FDA", desc: "Conformité documentaire et réglementaire pour l'exportation cosmétique vers les États-Unis.", logo: "/images/slider/fda-certified.webp" },
      { name: "Chambre de Commerce de Marrakech", desc: "Fabricant et exportateur marocain enregistré (Organica Group SARL, Sidi Ghanem, Marrakech).", logo: "/images/slider/ccis-marrakech-certified.webp" },
      { name: "Agrément Export EACCE", desc: "Contrôle officiel marocain à l'exportation pour le fret aérien et maritime international.", logo: "/images/slider/eacce-morocco-certified.webp" },
      { name: "ECOCERT & ISO 22716 BPF", desc: "Bonnes Pratiques de Fabrication cosmétique assurant hygiène, numérotation de lots et stabilité.", logo: "/images/slider/morocco-organic-certified.webp" },
    ],
    stepsTitle: "Notre Processus de Contrôle Qualité en 4 Étapes à Marrakech",
    steps: [
      { title: "1. Sélection Directe auprès des Coopératives", desc: "Contrôle de l'humidité, de la pureté et de l'origine des amandons d'argan, pépins de figue de barbarie, roses de Damas et argiles de l'Atlas." },
      { title: "2. Première Pression à Froid & Micro-Filtration", desc: "Extraction mécanique douce préservant la vitamine E, les stérols et acides gras essentiels, sans solvants chimiques." },
      { title: "3. Analyses Laboratoire (COA & GC-MS)", desc: "Vérification systématique de l'indice d'acide, indice de peroxyde, microbiologie et composition en acides gras avant libération du lot." },
      { title: "4. Traçabilité & Documents d'Exportation", desc: "Numéro de lot, DLUO, COA, MSDS/FDS et Certificat d'Origine fournis pour un dédouanement fluide dans plus de 50 pays." },
    ],
    specsTitle: "Matrice des Spécifications Techniques & Documents Export",
    specsHeaders: ["Produit", "Nom INCI", "Extraction / Origine", "Documents Inclus", "Conservation", "MOQ Vrac / Marque Blanche"],
    specsRows: [
      ["Huile d'Argan Cosmétique Bio", "Argania Spinosa Kernel Oil", "1ère pression à froid non torréfiée (Maroc)", "COA · MSDS · GC-MS · Cert. Bio", "24 mois", "5 L Vrac / 50 pièces PL"],
      ["Huile de Figue de Barbarie Bio", "Opuntia Ficus-Indica Seed Oil", "Pépins pressés à froid (Maroc)", "COA · MSDS · Profil Acides Gras", "24 mois", "1 L Vrac / 50 pièces PL"],
      ["Savon Noir Marocain (Beldi)", "Olea Europaea Fruit Oil, Aqua, Potassium Hydroxide", "Saponification traditionnelle (Marrakech)", "COA · MSDS · Test Microbio", "24 mois", "25 kg Vrac / 50 pièces PL"],
      ["Argile Ghassoul en Poudre", "Moroccan Lava Clay", "Séchée au soleil & tamisée (Moyen Atlas)", "COA · MSDS · Métaux Lourds", "36 mois", "25 kg Vrac / 50 pièces PL"],
      ["Eau de Rose de Damas Pure", "Rosa Damascena Flower Water", "Distillation vapeur (Vallée du Dadès)", "COA · MSDS · pH & Microbio", "18 mois", "5 L Vrac / 50 pièces PL"],
    ],
    faqTitle: "Questions Fréquentes — Contrôle Qualité & Documents",
    faqs: [
      { question: "Fournissez-vous un Certificat d'Analyse (COA) et une FDS/MSDS avec chaque commande ?", answer: "Oui. Chaque expédition en gros ou en marque blanche depuis notre usine de Marrakech inclut le COA spécifique au numéro de lot et la Fiche de Données de Sécurité (MSDS/FDS)." },
      { question: "Vos huiles d'argan et de figue de barbarie sont-elles certifiées USDA Organic et ECOCERT ?", answer: "Oui. Nos huiles cosmétiques biologiques sont certifiées USDA Organic et ECOCERT et conditionnées conformément à la norme ISO 22716 (BPF cosmétiques)." },
      { question: "Comment garantissez-vous la fraîcheur des huiles pendant le transport international ?", answer: "Nous pressons à froid par petits lots, effectuons une double micro-filtration et conditionnons dans des contenants opaques anti-UV adaptés au fret aérien et maritime." },
      { question: "Puis-je recevoir des échantillons et des fiches COA avant une commande en gros ?", answer: "Oui. Les marques, spas et distributeurs peuvent commander un kit d'échantillons accompagné des fiches COA et MSDS pour validation en laboratoire." },
      { question: "Où se situe l'unité de production et de contrôle qualité d'Organica Group ?", answer: "Nos bureaux, lignes de production et notre contrôle qualité sont situés dans la Zone Industrielle Sidi Ghanem, Lot 377 N°3/6, 40110 Marrakech, Maroc." },
    ],
    ctaTitle: "Besoin de fiches COA, MSDS ou d'un kit d'échantillons ?",
    ctaDesc: "Évaluez nos huiles et soins bio marocains certifiés avant de lancer votre commande en gros ou marque blanche.",
    ctaPrimary: "Demander un échantillon",
    ctaSecondary: "Contacter l'équipe export",
  },
  ar: {
    home: "الصفحة الرئيسية",
    crumb: "مراقبة الجودة والشهادات",
    heroTitle: "مراقبة الجودة والشهادات العضوية",
    heroDesc: "فحوصات مخبرية لكل دفعة، تتبع كامل للمصدر، ومطابقة للمعايير التجميلية الدولية من مصنعنا في مراكش.",
    summaryBadge: "الخلاصة السريعة",
    summaryTitle: "كيف تضمن مجموعة أورغانيكا نقاء 100% ومطابقة التصدير الدولي",
    summaryBody: "تخضع كل دفعة جملة أو علامة خاصة (Private Label) يتم إنتاجها في مصنع Organica Group SARL بالمنطقة الصناعية سيدي غانم في مراكش لمسار مراقبة جودة من 4 مراحل. نوفر زيت الأركان العضوي، زيت بذور التين الشوكي، الهيدرولات، الصابون البلدي والغاسول بدعم من شهادات USDA Organic و ECOCERT و ISO 22716 GMP وتسجيل FDA واعتماد التصدير EACCE. كل شحنة ترفق بشهادة تحليل مخبري (COA) وورقة بيانات السلامة (MSDS/SDS) وتحليل GC-MS عند الطلب، مع شحن عالمي خلال 3 إلى 7 أيام عمل.",
    certsTitle: "الشهادات الدولية والمعايير التنظيمية",
    certs: [
      { name: "شهادة USDA Organic", desc: "توريد عضوي معتمد وعصر على البارد مطابق لمعايير البرنامج العضوي الأمريكي NOP.", logo: "/images/slider/usda-organic-certified.webp" },
      { name: "شهادة AB الأوروبية", desc: "اعتماد الزراعة العضوية الأوروبية لضمان خامات طبيعية 100% خالية من المواد الكيميائية.", logo: "/images/slider/ab-agriculture-biologique-certified.webp" },
      { name: "تسجيل FDA", desc: "وثائق ومطابقة تنظيمية تسهّل دخول مستحضرات التجميل والزيوت إلى السوق الأمريكية.", logo: "/images/slider/fda-certified.webp" },
      { name: "غرفة التجارة والصناعة بمراكش", desc: "شركة تصنيع وتصدير مغربية مسجلة (Organica Group SARL، سيدي غانم، مراكش).", logo: "/images/slider/ccis-marrakech-certified.webp" },
      { name: "اعتماد التصدير EACCE", desc: "مراقبة رسمية مغربية للجودة عند التصدير للشحن الجوي والبحري نحو أكثر من 50 دولة.", logo: "/images/slider/eacce-morocco-certified.webp" },
      { name: "ECOCERT و ISO 22716 GMP", desc: "ممارسات التصنيع الجيد لمستحضرات التجميل لضمان النظافة، ترميز الدفعات، وثبات الجودة.", logo: "/images/slider/morocco-organic-certified.webp" },
    ],
    stepsTitle: "مراحل مراقبة الجودة الأربع في مصنعنا بمراكش",
    steps: [
      { title: "1. التوريد المباشر من التعاونيات", desc: "فحص الرطوبة والنقاء ومصدر لوز الأركان، بذور التين الشوكي، الورد الدمشقي، وطين الغاسول قبل دخوله المصنع." },
      { title: "2. العصر الأول على البارد والفلترة الدقيقة", desc: "استخلاص ميكانيكي بارد يحافظ على فيتامين E والأحماض الدهنية الأساسية دون مذيبات أو حرارة." },
      { title: "3. التحليل المخبري (COA و GC-MS)", desc: "فحص معامل الحموضة، معامل البيروكسيد، السلامة الميكروبيولوجية، وبصمة الأحماض الدهنية لكل دفعة." },
      { title: "4. ترميز الدفعات ووثائق التصدير", desc: "تعبئة محمية من الأشعة فوق البنفسجية مع رقم الدفعة وتاريخ الصلاحية وشهادات COA و MSDS وشهادة المنشأ." },
    ],
    specsTitle: "جدول المواصفات التقنية ووثائق التصدير",
    specsHeaders: ["المنتج", "الاسم العلمي (INCI)", "طريقة الاستخلاص / المصدر", "الوثائق المخبرية", "مدة الصلاحية", "الحد الأدنى للجملة / العلامة الخاصة"],
    specsRows: [
      ["زيت الأركان التجميلي العضوي", "Argania Spinosa Kernel Oil", "عصر أول على البارد غير محمص (المغرب)", "COA · MSDS · GC-MS · شهادة عضوية", "24 شهراً", "5 لتر جملة / 50 قطعة علامة خاصة"],
      ["زيت بذور التين الشوكي العضوي", "Opuntia Ficus-Indica Seed Oil", "عصر على البارد للبذور (المغرب)", "COA · MSDS · تحليل الأحماض الدهنية", "24 شهراً", "1 لتر جملة / 50 قطعة علامة خاصة"],
      ["الصابون البلدي المغربي", "Olea Europaea Fruit Oil, Aqua, Potassium Hydroxide", "تصبين تقليدي بزيت الزيتون (مراكش)", "COA · MSDS · فحص ميكروبيولوجي", "24 شهراً", "25 كغ جملة / 50 قطعة علامة خاصة"],
      ["طين الغاسول المغربي", "Moroccan Lava Clay", "مجفف بالشمس ومنخول بدقة (الأطلس المتوسط)", "COA · MSDS · فحص المعادن الثقيلة", "36 شهراً", "25 كغ جملة / 50 قطعة علامة خاصة"],
      ["ماء الورد الدمشقي النقي", "Rosa Damascena Flower Water", "تقطير بالبخار (وادي دادس)", "COA · MSDS · فحص pH وميكروبيولوجي", "18 شهراً", "5 لتر جملة / 50 قطعة علامة خاصة"],
    ],
    faqTitle: "الأسئلة الشائعة حول مراقبة الجودة والوثائق",
    faqs: [
      { question: "هل توفرون شهادة التحليل (COA) وورقة السلامة (MSDS) مع كل طلبية جملة؟", answer: "نعم، كل شحنة جملة أو علامة خاصة من مصنعنا في مراكش ترفق بشهادة تحليل مخبري (COA) مطابقة لرقم الدفعة وورقة بيانات السلامة (MSDS/SDS)." },
      { question: "هل زيوت الأركان والتين الشوكي حاصلة على شهادات USDA Organic و ECOCERT؟", answer: "نعم، زيوتنا العضوية معتمدة وفق معايير USDA Organic و ECOCERT ويتم تصنيعها وتعبئتها وفق معيار ISO 22716 GMP." },
      { question: "كيف تضمنون عدم تأكسد الزيوت أثناء الشحن الدولي؟", answer: "نعصر البذور على البارد بكميات مضبوطة، نفلترها بدقة، ونعبئها في عبوات محمية من الأشعة فوق البنفسجية مع فحص معامل البيروكسيد والحموضة قبل الشحن." },
      { question: "هل يمكن طلب عينات ونماذج من وثائق COA قبل تأكيد الطلبية الكبرى؟", answer: "نعم، يمكن للعلامات التجارية والسبا والموزعين طلب حزمة عينات للتقييم مع نماذج COA و MSDS قبل بدء الإنتاج." },
      { question: "أين يقع مصنع ومختبر مراقبة الجودة الخاص بكم؟", answer: "يقع مقرنا ومصنعنا في المنطقة الصناعية سيدي غانم، قطعة 377 رقم 3/6، 40110 مراكش، المغرب." },
    ],
    ctaTitle: "هل تحتاج إلى نماذج COA أو MSDS أو حزمة عينات للتقييم؟",
    ctaDesc: "اختبر جودة زيوتنا ومنتجاتنا المغربية العضوية مباشرة قبل اعتماد طلبية الجملة أو العلامة الخاصة.",
    ctaPrimary: "اطلب حزمة عينات الآن",
    ctaSecondary: "تواصل مع فريق التصدير",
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
      images: ["https://www.moroccanorganica.com/images/about/about-organic-manufacturing-facility.webp"],
    },
    alternates: buildAlternates(`/organica/${SLUG}`, lang),
  };
}

export default async function QualityControlPage({ params }: { params: Promise<{ lang: string }> }) {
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

  const stepIcons = [ShieldCheck, FlaskConical, FileCheck2, PackageCheck];

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderSchemas(...schemas) }}
      />

      <InnerHero
        title={t.heroTitle}
        description={t.heroDesc}
        backgroundImage="/images/about/about-organic-manufacturing-facility.webp"
        breadcrumbs={[
          { label: t.home, href: getLocalizedHref("/", lang) },
          { label: t.crumb },
        ]}
      />

      {/* Key Takeaways — AI Overview / GEO Extractable Summary */}
      <section className="py-12 md:py-16 bg-[#f8f7f3] border-b border-emerald-950/10">
        <div className="container-main max-w-5xl mx-auto px-4">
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
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-14 md:py-20">
        <div className="container-main max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#14332a] text-center mb-12">
            {t.certsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.certs.map((cert) => (
              <div
                key={cert.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col gap-4"
              >
                <div className="relative h-16 w-32">
                  <Image
                    src={cert.logo}
                    alt={`${cert.name} — Moroccan Organica`}
                    fill
                    sizes="128px"
                    className="object-contain object-left"
                  />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#14332a]">{cert.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage QC Process */}
      <section className="py-14 md:py-20 bg-[#14332a] text-white">
        <div className="container-main max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-center text-white mb-12">
            {t.stepsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <div
                  key={step.title}
                  className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F9E28B]/15 text-[#F9E28B] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#F9E28B]">{step.title}</h3>
                  <p className="text-sm text-white/85 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Specifications HTML Table */}
      <section className="py-14 md:py-20">
        <div className="container-main max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#14332a] text-center mb-10">
            {t.specsTitle}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-sm text-left rtl:text-right border-collapse">
              <thead className="bg-[#14332a] text-white">
                <tr>
                  {t.specsHeaders.map((h) => (
                    <th key={h} className="px-4 py-3.5 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {t.specsRows.map((row) => (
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

      {/* B2B CTA */}
      <section className="py-16 bg-white">
        <div className="container-main max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-[#14332a]">
            {t.ctaTitle}
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto">
            {t.ctaDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link prefetch={false}
              href={getLocalizedHref("/organica/free-sample", lang)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#14332a] text-white font-semibold hover:bg-[#1b463a] transition-colors"
            >
              {t.ctaPrimary}
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
            <Link prefetch={false}
              href={getLocalizedHref("/contact", lang)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#14332a]/25 text-[#14332a] font-semibold hover:border-[#14332a] transition-colors"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
