"use client";

import { motion } from "framer-motion";
import {
    Globe,
    Clock,
    Truck,
    Plane,
    DollarSign,
    ShieldAlert,
    PackageSearch,
    AlertTriangle,
    Camera,
    MapPin,
    Phone,
    Mail,
    CheckCircle2,
} from "lucide-react";
import InnerHero from "@/components/common/InnerHero";
import CertificationSlider from "@/components/common/CertificationSlider";
import { getLocalizedHref } from "@/lib/utils";

interface DeliveryInformationClientProps {
    lang: string;
}

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
};

export default function DeliveryInformationClient({ lang }: DeliveryInformationClientProps) {
    const isAr = lang === "ar";
    const isFr = lang === "fr";
    const homeLabel = isAr ? "الصفحة الرئيسية" : isFr ? "Accueil" : "Home";

    const content = {
        en: {
            heroTitle: "Delivery Information",
            heroDesc: "Worldwide shipping locations, processing timelines, couriers, customs, and delivery support.",
            breadcrumbCurrent: "Delivery Information",
            s1Title: "1. Shipping Locations",
            s1Intro: "We ship to customers worldwide, including but not limited to:",
            s1Items: [
                "United States of America",
                "European Union countries",
                "Gulf Cooperation Council (GCC) countries",
                "United Kingdom",
                "Africa & Asia",
                "Other international destinations — contact us to confirm availability for your country",
            ],
            s2Title: "2. Processing Time",
            s2Headers: ["Order Type", "Processing Time"],
            s2Rows: [
                ["Sample orders", "1–3 business days"],
                ["Bulk orders", "3–10 business days"],
                ["Private label orders", "7–15 business days (after design approval)"],
            ],
            s3Title: "3. Shipping Methods",
            s3Intro: "We work with reliable international couriers to ensure your order arrives safely and on time:",
            s3Items: [
                "DHL Express",
                "FedEx International",
                "UPS",
                "Aramex",
                "EMS (Express Mail Service)",
                "Local Freight Forwarders (for large bulk orders)",
            ],
            s4Title: "4. Estimated Delivery Times",
            s4Headers: ["Destination", "Estimated Delivery"],
            s4Rows: [
                ["Morocco (domestic)", "1–3 business days"],
                ["Europe", "3–7 business days"],
                ["USA & Canada", "5–9 business days"],
                ["GCC & Middle East", "4–8 business days"],
                ["Asia & Australia", "6–12 business days"],
            ],
            s4Note: "Note: Delivery times are estimates and may vary due to customs clearance, local postal services, or carrier delays. We will always provide you with tracking information so you can monitor your shipment.",
            s5Title: "5. Shipping Costs",
            s5Intro: "Shipping costs depend on:",
            s5Items: [
                "Destination country and city",
                "Total weight and volume of the order",
                "Preferred shipping speed (standard vs. express)",
                "Courier service selected",
            ],
            s5Footer: "Exact shipping costs are calculated at checkout or quoted in your proforma invoice. For large bulk orders, we can negotiate freight forwarding rates on your behalf.",
            s6Title: "6. Customs, Duties & Import Taxes",
            s6Text: "International orders may be subject to customs duties, VAT, or import taxes imposed by the destination country. These charges are NOT included in our product prices or shipping fees and are the buyer's responsibility. We recommend checking your country's import regulations before placing an order.",
            s7Title: "7. Tracking Your Order",
            s7Intro: "Once your order is shipped, you will receive:",
            s7Items: [
                "A tracking number from the courier",
                "The courier's name and website link",
                "An estimated delivery date",
            ],
            s7Footer: "You can use this information to monitor your delivery progress online at any time.",
            s8Title: "8. Lost or Delayed Shipments",
            s8Intro: "We are not responsible for delays caused by:",
            s8Items: [
                "Courier-related delays or strikes",
                "Customs delays or inspections",
                "Lost packages due to incorrect shipping addresses provided by the customer",
            ],
            s8FooterPrefix: "If your shipment is lost, please contact us at ",
            s8FooterSuffix: " and we will work with the courier to resolve the issue.",
            s9Title: "9. Damaged Goods",
            s9Intro: "If your order arrives damaged:",
            s9Items: [
                "Take photos of the damaged goods and packaging within 48 hours of receipt",
                "Contact us by email with the photos and your order number, or reach us on WhatsApp at +212 648-273228",
                "We will assess the situation and offer a replacement or partial refund where applicable",
            ],
            s10Title: "10. Local Pickup",
            s10Text: "Local pickup is available at our facility in Marrakech, Morocco, by appointment only. Please contact us in advance to arrange a pickup time.",
            supportTitle: "Need Help With Your Shipment?",
            supportDesc: "Our export & logistics team in Marrakech is ready to assist you with shipping quotes, tracking, or urgent delivery inquiries.",
            whatsappLabel: "WhatsApp / Phone",
            emailLabel: "Email Support",
        },
        fr: {
            heroTitle: "Informations de livraison",
            heroDesc: "Zones d'expédition mondiale, délais de traitement, transporteurs, douanes et suivi.",
            breadcrumbCurrent: "Informations de livraison",
            s1Title: "1. Zones d'expédition",
            s1Intro: "Nous expédions à nos clients dans le monde entier, notamment vers :",
            s1Items: [
                "États-Unis d'Amérique",
                "Pays de l'Union européenne",
                "Pays du Conseil de coopération du Golfe (CCG)",
                "Royaume-Uni",
                "Afrique et Asie",
                "Autres destinations internationales — contactez-nous pour confirmer la disponibilité pour votre pays",
            ],
            s2Title: "2. Délais de traitement",
            s2Headers: ["Type de commande", "Délai de traitement"],
            s2Rows: [
                ["Commandes d'échantillons", "1 à 3 jours ouvrés"],
                ["Commandes en gros (Bulk)", "3 à 10 jours ouvrés"],
                ["Commandes Private Label", "7 à 15 jours ouvrés (après validation du design)"],
            ],
            s3Title: "3. Modes d'expédition",
            s3Intro: "Nous collaborons avec des transporteurs internationaux fiables pour garantir une livraison sûre et ponctuelle :",
            s3Items: [
                "DHL Express",
                "FedEx International",
                "UPS",
                "Aramex",
                "EMS (Express Mail Service)",
                "Transitaires locaux (pour les grandes commandes en gros)",
            ],
            s4Title: "4. Délais de livraison estimés",
            s4Headers: ["Destination", "Livraison estimée"],
            s4Rows: [
                ["Maroc (national)", "1 à 3 jours ouvrés"],
                ["Europe", "3 à 7 jours ouvrés"],
                ["États-Unis et Canada", "5 à 9 jours ouvrés"],
                ["CCG et Moyen-Orient", "4 à 8 jours ouvrés"],
                ["Asie et Australie", "6 à 12 jours ouvrés"],
            ],
            s4Note: "Remarque : Les délais de livraison sont estimatifs et peuvent varier selon le dédouanement, les services postaux locaux ou les retards des transporteurs. Nous vous fournirons toujours un numéro de suivi pour contrôler votre envoi.",
            s5Title: "5. Frais d'expédition",
            s5Intro: "Les frais d'expédition dépendent de :",
            s5Items: [
                "Pays et ville de destination",
                "Poids total et volume de la commande",
                "Rapidité souhaitée (standard ou express)",
                "Service de messagerie sélectionné",
            ],
            s5Footer: "Les frais exacts sont calculés lors du paiement ou indiqués sur votre facture proforma. Pour les grandes commandes en gros, nous pouvons négocier les tarifs de fret pour vous.",
            s6Title: "6. Douanes, droits et taxes d'importation",
            s6Text: "Les commandes internationales peuvent être soumises à des droits de douane, TVA ou taxes d'importation imposés par le pays de destination. Ces frais ne sont PAS inclus dans nos prix produits ou frais d'expédition et restent à la charge de l'acheteur. Nous recommandons de vérifier la réglementation locale avant de commander.",
            s7Title: "7. Suivi de votre commande",
            s7Intro: "Une fois votre commande expédiée, vous recevrez :",
            s7Items: [
                "Un numéro de suivi fourni par le transporteur",
                "Le nom du transporteur et le lien vers son site web",
                "Une date de livraison estimée",
            ],
            s7Footer: "Vous pouvez utiliser ces informations pour suivre l'acheminement de votre colis en ligne à tout moment.",
            s8Title: "8. Colis perdus ou retardés",
            s8Intro: "Nous ne sommes pas responsables des retards causés par :",
            s8Items: [
                "Les retards ou grèves liés aux transporteurs",
                "Les retards ou inspections douanières",
                "Les colis perdus en raison d'une adresse de livraison erronée fournie par le client",
            ],
            s8FooterPrefix: "Si votre colis est perdu, veuillez nous contacter à ",
            s8FooterSuffix: " et nous travaillerons avec le transporteur pour résoudre le problème.",
            s9Title: "9. Marchandises endommagées",
            s9Intro: "Si votre commande arrive endommagée :",
            s9Items: [
                "Prenez des photos des produits endommagés et de l'emballage dans les 48 heures suivant la réception",
                "Contactez-nous par e-mail avec les photos et votre numéro de commande, ou sur WhatsApp au +212 648-273228",
                "Nous évaluerons la situation et proposerons un remplacement ou un remboursement partiel le cas échéant",
            ],
            s10Title: "10. Retrait sur place",
            s10Text: "Le retrait sur place est disponible à notre entrepôt de Marrakech, Maroc, uniquement sur rendez-vous. Veuillez nous contacter à l'avance pour convenir d'un créneau.",
            supportTitle: "Besoin d'aide pour votre expédition ?",
            supportDesc: "Notre équipe export et logistique à Marrakech est à votre disposition pour tout devis de transport, suivi ou question urgente.",
            whatsappLabel: "WhatsApp / Téléphone",
            emailLabel: "Support par e-mail",
        },
        ar: {
            heroTitle: "معلومات التسليم والشحن",
            heroDesc: "مناطق الشحن العالمية، مدة التجهيز، شركات النقل، الجمارك وتتبع الطلبات.",
            breadcrumbCurrent: "معلومات التسليم",
            s1Title: "1. مناطق الشحن",
            s1Intro: "نشحن لعملائنا في جميع أنحاء العالم، بما في ذلك على سبيل المثال لا الحصر:",
            s1Items: [
                "الولايات المتحدة الأمريكية",
                "دول الاتحاد الأوروبي",
                "دول مجلس التعاون الخليجي",
                "المملكة المتحدة",
                "إفريقيا وآسيا",
                "وجهات دولية أخرى — تواصلوا معنا لتأكيد التوصيل لبلدكم",
            ],
            s2Title: "2. مدة تجهيز الطلبات",
            s2Headers: ["نوع الطلب", "مدة التجهيز"],
            s2Rows: [
                ["طلبات العينات", "1 إلى 3 أيام عمل"],
                ["طلبات الجملة (Bulk)", "3 إلى 10 أيام عمل"],
                ["طلبات العلامة الخاصة (Private Label)", "7 إلى 15 يوم عمل (بعد اعتماد التصميم)"],
            ],
            s3Title: "3. طرق وشركات الشحن",
            s3Intro: "نتعامل مع شركات شحن دولية موثوقة لضمان وصول طلبكم بأمان وفي الوقت المحدد:",
            s3Items: [
                "DHL Express",
                "FedEx International",
                "UPS",
                "Aramex",
                "EMS (البريد السريع الدولي)",
                "وكلاء الشحن المحليون (للطلبات الكبيرة بالجملة)",
            ],
            s4Title: "4. أوقات التسليم التقديرية",
            s4Headers: ["الوجهة", "مدة التسليم التقديرية"],
            s4Rows: [
                ["المغرب (داخل البلاد)", "1 إلى 3 أيام عمل"],
                ["أوروبا", "3 إلى 7 أيام عمل"],
                ["الولايات المتحدة وكندا", "5 إلى 9 أيام عمل"],
                ["دول الخليج والشرق الأوسط", "4 إلى 8 أيام عمل"],
                ["آسيا وأستراليا", "6 إلى 12 يوم عمل"],
            ],
            s4Note: "ملاحظة: أوقات التسليم تقديرية وقد تختلف بسبب إجراءات التخليص الجمركي أو البريد المحلي أو تأخيرات شركة النقل. سنزودكم دائماً بمعلومات التتبع لمراقبة شحنتكم.",
            s5Title: "5. تكاليف الشحن",
            s5Intro: "تعتمد تكاليف الشحن على:",
            s5Items: [
                "بلد ومدينة الوجهة",
                "الوزن الإجمالي وحجم الطلبية",
                "سرعة الشحن المفضلة (العادي مقابل السريع)",
                "شركة الشحن المختارة",
            ],
            s5Footer: "يتم احتساب تكاليف الشحن الدقيقة عند إتمام الطلب أو توضيحها في الفاتورة الأولية (Proforma Invoice). بالنسبة للطلبيات الكبيرة، يمكننا التفاوض على أسعار الشحن نيابة عنكم.",
            s6Title: "6. الجمارك والرسوم وضرائب الاستيراد",
            s6Text: "قد تخضع الطلبات الدولية لرسوم جمركية أو ضريبة القيمة المضافة أو ضرائب استيراد يفرضها بلد الوجهة. هذه الرسوم غير مشمولة في أسعار المنتجات أو رسوم الشحن وتقع على عاتق المشتري. ننصح بالتحقق من لوائح الاستيراد في بلدكم قبل تقديم الطلب.",
            s7Title: "7. تتبع طلبك",
            s7Intro: "بمجرد شحن طلبك، ستتلقى:",
            s7Items: [
                "رقم التتبع من شركة الشحن",
                "اسم شركة الشحن ورابط موقعها الإلكتروني",
                "تاريخ التسليم المتوقع",
            ],
            s7Footer: "يمكنك استخدام هذه المعلومات لمتابعة حالة التوصيل عبر الإنترنت في أي وقت.",
            s8Title: "8. الشحنات المفقودة أو المتأخرة",
            s8Intro: "نحن غير مسؤولين عن التأخيرات الناتجة عن:",
            s8Items: [
                "تأخيرات أو إضرابات شركات الشحن",
                "تأخيرات الجمارك أو الفحوصات",
                "فقدان الطرود بسبب عنوان شحن غير صحيح قدمه العميل",
            ],
            s8FooterPrefix: "في حال فقدان شحنتك، يرجى مراسلتنا على ",
            s8FooterSuffix: " وسنعمل مع شركة الشحن لحل المشكلة.",
            s9Title: "9. البضائع المتضررة",
            s9Intro: "إذا وصل طلبك متضرراً:",
            s9Items: [
                "التقط صوراً للبضائع المتضررة والتغليف خلال 48 ساعة من الاستلام",
                "تواصل معنا عبر البريد الإلكتروني مرفقاً الصور ورقم الطلب، أو عبر واتساب على الرقم 273228-648 212+",
                "سنقوم بتقييم الحالة وتقديم بديل أو استرداد جزئي عند الاقتضاء",
            ],
            s10Title: "10. الاستلام المحلي",
            s10Text: "الاستلام المحلي متاح في مقرنا بمدينة مراكش، المغرب، عن طريق حجز موعد مسبق فقط. يرجى التواصل معنا مسبقاً لتحديد وقت الاستلام.",
            supportTitle: "هل تحتاج مساعدة بخصوص الشحن؟",
            supportDesc: "فريق التصدير واللوجستيك لدينا في مراكش جاهز لمساعدتكم في عروض أسعار الشحن أو التتبع أو الاستفسارات المستعجلة.",
            whatsappLabel: "واتساب / الهاتف",
            emailLabel: "البريد الإلكتروني",
        },
    };

    const t = content[lang as keyof typeof content] || content.en;

    return (
        <div className="min-h-screen bg-[#F7F8EC]" dir={isAr ? "rtl" : "ltr"}>
            <InnerHero
                title={t.heroTitle}
                description={t.heroDesc}
                backgroundImage="/images/about/moroccanorganica-dhl-global-export-marrakech.webp"
                breadcrumbs={[
                    { label: homeLabel, href: getLocalizedHref("/", lang) },
                    { label: isAr ? "أورغانيكا" : "Organica", href: getLocalizedHref("/organica", lang) },
                    { label: t.breadcrumbCurrent },
                ]}
            />

            <section className="py-12 md:py-20">
                <div className="container-main max-w-6xl mx-auto space-y-8">
                    {/* Row 1: Shipping Locations & Processing Time */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <Globe className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s1Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-4">{t.s1Intro}</p>
                            <ul className="space-y-2.5 text-[#2A4C35]">
                                {t.s1Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#5D8A3E] mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                            transition={{ delay: 0.05 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s2Title}
                                </h2>
                            </div>
                            <div className="overflow-x-auto rounded-xl border border-[#D5DFC1]">
                                <table className="w-full text-sm md:text-base text-start">
                                    <thead className="bg-[#153B24] text-white">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold text-start">{t.s2Headers[0]}</th>
                                            <th className="px-4 py-3 font-semibold text-start">{t.s2Headers[1]}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#D5DFC1] bg-white/70">
                                        {t.s2Rows.map((row, idx) => (
                                            <tr key={idx}>
                                                <td className="px-4 py-3.5 font-medium text-[#153B24]">{row[0]}</td>
                                                <td className="px-4 py-3.5 text-[#2A4C35]">{row[1]}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>

                    {/* Row 2: Shipping Methods & Estimated Delivery Times */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <Truck className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s3Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-4">{t.s3Intro}</p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[#2A4C35]">
                                {t.s3Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 bg-white/70 border border-[#E2EAD2] rounded-xl px-3.5 py-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#C59A19] mt-0.5 shrink-0" />
                                        <span className="font-medium text-[#153B24]">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                            transition={{ delay: 0.05 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <Plane className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s4Title}
                                </h2>
                            </div>
                            <div className="overflow-x-auto rounded-xl border border-[#D5DFC1] mb-4">
                                <table className="w-full text-sm md:text-base text-start">
                                    <thead className="bg-[#153B24] text-white">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold text-start">{t.s4Headers[0]}</th>
                                            <th className="px-4 py-3 font-semibold text-start">{t.s4Headers[1]}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#D5DFC1] bg-white/70">
                                        {t.s4Rows.map((row, idx) => (
                                            <tr key={idx}>
                                                <td className="px-4 py-3 font-medium text-[#153B24]">{row[0]}</td>
                                                <td className="px-4 py-3 text-[#2A4C35]">{row[1]}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-sm text-[#425B47] bg-[#EEF3DF] border border-[#D5DFC1] rounded-xl p-3.5 leading-relaxed">
                                {t.s4Note}
                            </p>
                        </motion.div>
                    </div>

                    {/* Row 3: Shipping Costs & Customs */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <DollarSign className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s5Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-3">{t.s5Intro}</p>
                            <ul className="space-y-2 text-[#2A4C35] mb-4">
                                {t.s5Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#5D8A3E] mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-[#2A4C35] leading-relaxed border-t border-[#E2EAD2] pt-3">
                                {t.s5Footer}
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                            transition={{ delay: 0.05 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <ShieldAlert className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s6Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] leading-relaxed">
                                {t.s6Text}
                            </p>
                        </motion.div>
                    </div>

                    {/* Row 4: Tracking & Lost/Delayed */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <PackageSearch className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s7Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-3">{t.s7Intro}</p>
                            <ul className="space-y-2 text-[#2A4C35] mb-4">
                                {t.s7Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#5D8A3E] mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-[#2A4C35] leading-relaxed border-t border-[#E2EAD2] pt-3">
                                {t.s7Footer}
                            </p>
                        </motion.div>

                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                            transition={{ delay: 0.05 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <AlertTriangle className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s8Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-3">{t.s8Intro}</p>
                            <ul className="space-y-2 text-[#2A4C35] mb-4">
                                {t.s8Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#C59A19] mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-[#2A4C35] leading-relaxed border-t border-[#E2EAD2] pt-3">
                                {t.s8FooterPrefix}
                                <a
                                    href="mailto:contact@moroccanorganica.com?subject=Lost%20or%20Delayed%20Shipment"
                                    className="font-semibold text-[#153B24] underline decoration-[#C59A19] underline-offset-4 hover:text-[#426621]"
                                >
                                    contact@moroccanorganica.com
                                </a>
                                {t.s8FooterSuffix}
                            </p>
                        </motion.div>
                    </div>

                    {/* Row 5: Damaged Goods & Local Pickup */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <Camera className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s9Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] mb-3">{t.s9Intro}</p>
                            <ul className="space-y-2.5 text-[#2A4C35]">
                                {t.s9Items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-[#5D8A3E] mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            className="bg-[#FAFAEF] border border-[#D5DFC1] rounded-2xl p-6 md:p-8 shadow-sm"
                            {...fadeInUp}
                            transition={{ delay: 0.05 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-[#E4EDC7] text-[#153B24] flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <h2 className="font-serif text-xl md:text-2xl font-bold text-[#153B24]">
                                    {t.s10Title}
                                </h2>
                            </div>
                            <p className="text-[#2A4C35] leading-relaxed">
                                {t.s10Text}
                            </p>
                        </motion.div>
                    </div>

                    {/* Support Contact Card */}
                    <motion.div
                        className="rounded-3xl bg-[#153B24] text-white p-6 md:p-10 border border-[#DDB64D]/50 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                        {...fadeInUp}
                    >
                        <div className="max-w-2xl">
                            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2 text-white">
                                {t.supportTitle}
                            </h3>
                            <p className="text-white/85 leading-relaxed">
                                {t.supportDesc}
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                            <a
                                href="https://wa.me/212648273228"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#E6B84C] to-[#D4A032] text-[#153B24] font-bold shadow-md hover:brightness-105 transition-all"
                            >
                                <Phone className="w-4 h-4 shrink-0" />
                                <span dir="ltr">+212 648-273228</span>
                            </a>
                            <a
                                href="mailto:contact@moroccanorganica.com?subject=Delivery%20Information%20Inquiry"
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all"
                            >
                                <Mail className="w-4 h-4 shrink-0" />
                                <span>contact@moroccanorganica.com</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <CertificationSlider />
        </div>
    );
}
