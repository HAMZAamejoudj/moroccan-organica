import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import crypto from 'crypto';

sharp.cache(false);
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const NEW_PRODUCTS = [
  {
    sku: 'TS-SAB-AKR-001',
    categoryId: 'cat_body_scrubs',
    basePrice: 16,
    sourceImage: 'C:/Users/AI HUB/.gemini/antigravity/brain/92825d7f-5673-44d8-8fc7-787edca1b5d3/.user_uploaded/media_1797594424595_c79b94e7.jpg',
    webpFileName: 'moroccan-aker-fassi-sabounia-wholesale.webp',
    variants: [
      { sku: 'TS-SAB-AKR-250G', sizeName: '250 g Retail Spa Jar', price: 11, stock: 800 },
      { sku: 'TS-SAB-AKR-500G', sizeName: '500 g Professional Hammam Jar', price: 16, stock: 600 },
      { sku: 'TS-SAB-AKR-1KG', sizeName: '1 kg Spa & Salon Tub', price: 28, stock: 400 },
      { sku: 'TS-SAB-AKR-5KG', sizeName: '5 kg Wholesale Bulk Pail', price: 120, stock: 150 },
      { sku: 'TS-SAB-AKR-20KG', sizeName: '20 kg Export Bulk Drum', price: 420, stock: 60 },
    ],
    translations: [
      {
        language: 'en',
        name: 'Moroccan Aker Fassi Sabounia Wholesale',
        h1: 'Authentic Moroccan Aker Fassi Sabounia — Traditional Hammam Soap & Brightening Body Mask (Wholesale & Private Label)',
        slug: 'moroccan-aker-fassi-sabounia-soap-mask-wholesale',
        description: 'Traditional Moroccan Aker Fassi Sabounia whipped botanical soap and mask infused with pure poppy petals, pomegranate rind, olive oil, and Argan oil. Available for wholesale bulk export and custom private label packaging.',
        metaTitle: 'Moroccan Aker Fassi Sabounia Wholesale | Bulk Hammam Soap & Mask',
        metaDesc: 'Buy Moroccan Aker Fassi Sabounia wholesale in bulk from Morocco. 100% natural poppy & pomegranate Hammam soap and body mask for spas, brands & private label.',
        keywords: 'aker fassi sabounia, moroccan aker fassi soap wholesale, bulk moroccan sabounia, private label hammam soap, moroccan red poppy soap mask, traditional moroccan bath soap supplier, wholesale moroccan skincare',
        details: `
<h2>Authentic Moroccan Aker Fassi Sabounia — Wholesale &amp; Private Label</h2>
<p>
  <strong>Moroccan Aker Fassi Sabounia</strong> is a luxurious, creamy 2-in-1 traditional Moroccan cleansing soap and brightening body mask crafted for authentic Hammam rituals, luxury spas, and natural skincare brands. Formulated in Marrakech by <strong>Moroccan Organica</strong>, this whipped botanical paste blends wild-harvested <strong>Moroccan Aker Fassi</strong> (sun-dried red poppy petals <em>Papaver rhoeas</em> and pomegranate bark) with saponified extra-virgin olive oil and cold-pressed organic Argan oil.
</p>
<p>
  Rich in natural anthocyanins, antioxidants, and mucilage, Aker Fassi Sabounia deeply purifies pores, softens dead skin cells prior to Kessa glove exfoliation, and imparts an immediate healthy, rosy luminosity without staining or synthetic dyes.
</p>
<h2>Key Botanical Benefits for Skin &amp; Spa Treatments</h2>
<ul>
  <li><strong>Natural Radiance &amp; Even Tone:</strong> Pure Aker Fassi flavonoids revive dull, tired skin and promote a luminous, even-toned glow.</li>
  <li><strong>Creamy Whipped Cleansing Base:</strong> Plant-derived olive and Argan soap base cleanses thoroughly without stripping the skin's lipid barrier.</li>
  <li><strong>2-in-1 Wash &amp; Hammam Mask:</strong> Can be applied for 3–5 minutes as a pre-exfoliation body mask in warm steam or used daily as a foaming shower paste.</li>
  <li><strong>100% Clean Formulation:</strong> Free from SLS/SLES, parabens, artificial red colorants, mineral oils, and synthetic preservatives.</li>
</ul>
<h2>Wholesale Bulk Supply &amp; Custom Private Label (OEM/ODM)</h2>
<p>
  We supply international cosmetic brands, Hammam spas, distributors, and e-commerce retailers with flexible <strong>wholesale bulk</strong> pails (5 kg, 10 kg, 20 kg) and ready-to-brand <strong>private label</strong> jars (200 g, 250 g, 500 g) complete with COA, SDS/MSDS, ISO 22716 GMP compliance, and worldwide DHL/FedEx/freight export from Morocco.
</p>
<img src="/images/products/moroccan-aker-fassi-sabounia-wholesale.webp" alt="Moroccan Aker Fassi Sabounia Wholesale - Traditional Moroccan Red Poppy Hammam Soap and Body Mask" />
        `.trim(),
      },
      {
        language: 'fr',
        name: 'Sabounia Marocaine à l’Aker Fassi en Gros',
        h1: 'Sabounia Marocaine Authentique à l’Aker Fassi — Savon & Masque Traditionnel de Hammam (Vente en Gros & Marque Blanche)',
        slug: 'sabounia-marocaine-aker-fassi-savon-masque-gros',
        description: 'Sabounia marocaine traditionnelle à l’Aker Fassi (pétales de coquelicot, écorce de grenade, huile d’olive et huile d’argan). Savon-masque onctueux disponible en gros, en vrac et en marque blanche depuis le Maroc.',
        metaTitle: 'Sabounia Aker Fassi en Gros | Savon & Masque Hammam Marocain Bio',
        metaDesc: 'Fournisseur grossiste de Sabounia marocaine à l’Aker Fassi en vrac et marque blanche. Savon et masque corporel 100 % naturel pour spas, hammams et marques bio.',
        keywords: 'sabounia aker fassi, savon aker fassi en gros, grossiste cosmétique marocain, sabounia marocaine marque blanche, savon masque hammam maroc, fournisseur aker fassi vrac',
        details: `
<h2>Sabounia Marocaine à l’Aker Fassi — Vente en Gros &amp; Marque Blanche</h2>
<p>
  La <strong>Sabounia Marocaine à l’Aker Fassi</strong> est un soin lavant et masque corporel 2-en-1 issu de la tradition ancestrale du hammam marocain. Fabriquée artisanalement au Maroc par <strong>Moroccan Organica</strong>, sa texture fouettée associe le véritable <strong>Aker Fassi</strong> (pétales de coquelicot sauvage et écorce de grenade séchés au soleil) à une base saponifiée d’huile d’olive vierge et d’huile d’argan biologique pressée à froid.
</p>
<ul>
  <li><strong>Éclat Naturel &amp; Teint Lumineux :</strong> Riche en antioxydants naturels, elle ravive l’éclat de la peau et sublime le grain de peau sans colorants synthétiques.</li>
  <li><strong>Soin Lavant &amp; Préparation au Gommage :</strong> Adoucit l’épiderme en profondeur avant l’exfoliation au gant Kessa ou s’utilise en nettoyant quotidien nourrissant.</li>
  <li><strong>Conditionnement Vrac &amp; Marque Blanche :</strong> Disponible en pots personnalisables (250 g, 500 g) et seaux professionnels (5 kg, 20 kg) avec certificats COA, MSDS et norme ISO 22716 pour l’export international.</li>
</ul>
        `.trim(),
      },
      {
        language: 'ar',
        name: 'صابونية العكر الفاسي المغربية بالجملة',
        h1: 'صابونية العكر الفاسي المغربية الأصلية — صابون وماسك الحمام المغربي للتفتيح والنضارة (بالجملة وعلامة خاصة)',
        slug: 'moroccan-aker-fassi-sabounia-wholesale-ar',
        description: 'صابونية العكر الفاسي المغربية التقليدية الغنية بشقائق النعمان وقشور الرمان وزيت الأركان وزيت الزيتون لتنظيف البشرة ومنحها إشراقة وردية طبيعية. متوفرة للبيع بالجملة والتصدير والعلامة الخاصة.',
        metaTitle: 'صابونية العكر الفاسي المغربية بالجملة | صابون وماسك الحمام المغربي',
        metaDesc: 'اطلب صابونية العكر الفاسي المغربية الأصلية بالجملة مباشرة من المصنع في المغرب. تركيبة طبيعية 100% للسبا والحمام المغربي والعلامات التجارية الخاصة مع التصدير الدولي.',
        keywords: 'صابونية العكر الفاسي, صابونية مغربية بالجملة, العكر الفاسي الأصلي, منتجات الحمام المغربي بالجملة, صابون العكر الفاسي للعلامة الخاصة, مورد مستحضرات تجميل مغربية',
        details: `
<h2>صابونية العكر الفاسي المغربية الأصلية — توريد بالجملة وعلامة تجارية خاصة</h2>
<p>
  تُعد <strong>صابونية العكر الفاسي المغربية</strong> مزيجاً فاخراً يجمع بين الصابون البلدي الكريمي وماسك الجسم المغذي في تركيبة واحدة مستوحاة من طقوس الحمام المغربي الأصيل. نُحضّرها في مختبرات <strong>موروكان أورغانيكا</strong> من خلاصة العكر الفاسي الحر (بتلات شقائق النعمان وقشور الرمان المجففة طبيعياً) مع زيت الزيتون البكر وزيت الأركان المغربي العضوي المعصور على البارد.
</p>
<ul>
  <li><strong>نضارة وتوريد طبيعي فوري:</strong> غنية بمضادات الأكسدة الطبيعية التي تعيد الحيوية للبشرة الباهتة وتوحّد لونها بدون أي صبغات كيميائية.</li>
  <li><strong>تنظيف عميق وتهيئة للتقشير:</strong> تليّن الجلد وتفتح المسام بلطف قبل استخدام الليفة المغربية، مع الحفاظ على ترطيب البشرة ونعومتها.</li>
  <li><strong>خيارات البيع بالجملة والعلامة الخاصة (Private Label):</strong> متوفرة بعبوات جاهزة للتخصيص باسم علامتكم التجارية (250 غ، 500 غ) وبراميل جملة للسبا والموزعين (5 كغ، 20 كغ) مع شهادات COA وISO 22716 وشحن دولي سريع.</li>
</ul>
        `.trim(),
      },
    ],
  },
  {
    sku: 'TS-SAB-NIL-001',
    categoryId: 'cat_body_scrubs',
    basePrice: 17,
    sourceImage: 'C:/Users/AI HUB/.gemini/antigravity/brain/92825d7f-5673-44d8-8fc7-787edca1b5d3/.user_uploaded/media_1797594291697_5a1b7709.jpg',
    webpFileName: 'moroccan-nila-sabounia-wholesale.webp',
    variants: [
      { sku: 'TS-SAB-NIL-250G', sizeName: '250 g Retail Spa Jar', price: 12, stock: 800 },
      { sku: 'TS-SAB-NIL-500G', sizeName: '500 g Professional Hammam Jar', price: 17, stock: 600 },
      { sku: 'TS-SAB-NIL-1KG', sizeName: '1 kg Spa & Salon Tub', price: 30, stock: 400 },
      { sku: 'TS-SAB-NIL-5KG', sizeName: '5 kg Wholesale Bulk Pail', price: 128, stock: 150 },
      { sku: 'TS-SAB-NIL-20KG', sizeName: '20 kg Export Bulk Drum', price: 445, stock: 60 },
    ],
    translations: [
      {
        language: 'en',
        name: 'Moroccan Blue Nila Sabounia Wholesale',
        h1: 'Authentic Moroccan Blue Nila Sabounia — Saharan Brightening Hammam Soap & Body Mask (Wholesale & Private Label)',
        slug: 'moroccan-nila-sabounia-blue-soap-mask-wholesale',
        description: 'Authentic Saharan Blue Nila Sabounia whipped Moroccan soap and brightening body mask formulated with pure indigo Nila powder, olive oil, and organic Argan oil. Supplied in wholesale bulk and custom private label packaging.',
        metaTitle: 'Moroccan Nila Sabounia Wholesale | Bulk Blue Nila Soap & Mask',
        metaDesc: 'Source authentic Moroccan Blue Nila Sabounia wholesale in bulk from Morocco. Traditional Saharan brightening Hammam soap & mask for skincare brands and spas.',
        keywords: 'nila sabounia, moroccan blue nila soap wholesale, bulk nila sabounia morocco, saharan blue nila body mask, private label nila skincare, traditional moroccan hammam soap wholesale',
        details: `
<h2>Authentic Moroccan Blue Nila Sabounia — Wholesale &amp; Private Label</h2>
<p>
  <strong>Moroccan Blue Nila Sabounia</strong> unites the legendary brightening ritual of Saharan women with the deep-cleansing luxury of traditional Moroccan Hammam soap. Handcrafted in certified batches by <strong>Moroccan Organica</strong>, this rich royal-blue paste infuses 100% authentic mineral-botanical <strong>Saharan Blue Nila powder</strong> into a silky saponified olive oil, sweet almond oil, and cold-pressed organic Argan oil base.
</p>
<p>
  Designed specifically for professional spa treatments, Hammam centers, and prestige clean-beauty brands, Nila Sabounia targets uneven skin tone, rough knees and elbows, and dull texture while leaving the skin velvety, hydrated, and visibly luminous.
</p>
<h2>Key Skincare &amp; Hammam Benefits</h2>
<ul>
  <li><strong>Complexion Brightening &amp; Tone Evening:</strong> Authentic Saharan Nila helps reduce the appearance of dark spots, sun dullness, and uneven body pigmentation.</li>
  <li><strong>Velvety Pre-Exfoliation Softening:</strong> Prepares the skin during warm bath or steam sessions for effortless dead-skin removal without irritation.</li>
  <li><strong>Deep Botanical Hydration:</strong> Enriched with Vitamin-E-dense Moroccan Argan oil and olive oil unsaponifiables to lock in moisture.</li>
  <li><strong>Zero Synthetic Blue Dye:</strong> Naturally colored strictly with genuine Moroccan Nila mineral-botanical pigment; rinses clean without staining skin.</li>
</ul>
<h2>Wholesale Formats &amp; Turnkey Private Label Manufacturing</h2>
<p>
  Available in <strong>wholesale bulk</strong> pails (5 kg, 10 kg, 20 kg) for spas and formulators, or custom-labeled <strong>private label</strong> jars (250 g, 500 g) ready for retail distribution across the USA, Europe, UK, and GCC with full COA, SDS, and ISO 22716 export documentation.
</p>
<img src="/images/products/moroccan-nila-sabounia-wholesale.webp" alt="Moroccan Blue Nila Sabounia Wholesale - Traditional Saharan Brightening Hammam Soap and Mask" />
        `.trim(),
      },
      {
        language: 'fr',
        name: 'Sabounia Marocaine au Nila Bleu en Gros',
        h1: 'Sabounia Marocaine Authentique au Nila Bleu — Savon & Masque Éclaircissant de Hammam (Vente en Gros & Marque Blanche)',
        slug: 'sabounia-marocaine-nila-bleu-savon-masque-gros',
        description: 'Sabounia marocaine fouettée au véritable Nila Bleu du Sahara, huile d’olive et huile d’argan bio. Savon et masque corporel unifiant disponible en gros, en vrac et en marque blanche directement du Maroc.',
        metaTitle: 'Sabounia Nila Bleu en Gros | Savon & Masque Hammam Marocain Bio',
        metaDesc: 'Achetez la Sabounia marocaine au Nila Bleu en gros et marque blanche depuis le Maroc. Savon-masque éclaircissant 100 % naturel pour spas, hammams et marques.',
        keywords: 'sabounia nila bleu, savon nila bleu en gros, grossiste nila maroc, sabounia marocaine marque blanche, masque corporel nila sahara, produits hammam en gros',
        details: `
<h2>Sabounia Marocaine au Nila Bleu du Sahara — Vrac &amp; Marque Blanche</h2>
<p>
  La <strong>Sabounia au Nila Bleu</strong> de <strong>Moroccan Organica</strong> allie le secret de beauté ancestral des femmes sahراouies à la richesse du savon traditionnel de hammam. Formulée à base de véritable poudre de <strong>Nila Bleu du Sahara</strong>, d’huile d’olive saponifiée et d’huile d’argan biologique pressée à froid, sa pâte onctueuse nettoie, adoucit et illumine l’épiderme dès la première application.
</p>
<ul>
  <li><strong>Teint Unifié &amp; Éclat Immédiat :</strong> Aide à atténuer les zones ternes et rugueuses (coudes, genoux, corps) tout en respectant les peaux sensibles.</li>
  <li><strong>100 % Naturelle &amp; Sans Colorant Chimique :</strong> Rince parfaitement sans tacher la peau grâce à l’authenticité du Nila saharien pur.</li>
  <li><strong>Export en Gros &amp; Marque Blanche :</strong> Pots de 250 g / 500 g personnalisés à votre marque ou seaux vrac de 5 kg à 20 kg avec certificats COA, MSDS et ISO 22716.</li>
</ul>
        `.trim(),
      },
      {
        language: 'ar',
        name: 'صابونية النيلة الزرقاء المغربية بالجملة',
        h1: 'صابونية النيلة الزرقاء الصحراوية الأصلية — صابون وماسك التفتيح للحمام المغربي (بالجملة وعلامة خاصة)',
        slug: 'moroccan-nila-sabounia-wholesale-ar',
        description: 'صابونية النيلة الزرقاء المغربية الأصلية المحضرة من النيلة الصحراوية الحرة وزيت الأركان العضوي وزيت الزيتون لتفتيح وتوحيد لون الجسم وتنعيم البشرة. متوفرة للبيع بالجملة والتصدير والعلامة الخاصة.',
        metaTitle: 'صابونية النيلة الزرقاء المغربية بالجملة | صابون وماسك التفتيح الأصلي',
        metaDesc: 'احصل على صابونية النيلة الزرقاء المغربية الأصلية بالجملة مباشرة من المغرب. صابون وماسك طبيعي 100% لتفتيح وتوحيد لون البشرة للسبا والعلامات التجارية الخاصة.',
        keywords: 'صابونية النيلة الزرقاء, صابونية مغربية بالجملة, النيلة الصحراوية الأصلية, صابون النيلة للتفتيح بالجملة, منتجات الحمام المغربي بالجملة, علامة خاصة مستحضرات تجميل مغربية',
        details: `
<h2>صابونية النيلة الزرقاء الصحراوية الأصلية — توريد بالجملة وعلامة خاصة</h2>
<p>
  تجمع <strong>صابونية النيلة الزرقاء المغربية</strong> بين سر الجمال الصحراوي العريق في تفتيح وتوحيد لون البشرة وبين قوام الصابون المغربي الكريمي الغني بالزيوت الطبيعية. يتم تحضيرها في مصنع <strong>موروكان أورغانيكا</strong> باستخدام مسحوق النيلة الصحراوية الحرة بنسبة نقاء 100% ممزوجة مع زيت الزيتون البكر وزيت الأركان المغربي العضوي.
</p>
<ul>
  <li><strong>تفتيح وتوحيد لون البشرة:</strong> تساعد بفعالية على إزالة التصبغات السطحية وتفتيح المناطق الداكنة والخشنة ومنح الجسم نعومة حريرية وإشراقة صافية.</li>
  <li><strong>خالية من الصبغات الصناعية:</strong> لون أزرق ملكي طبيعي من النيلة الحرة الأصلية لا يصبغ الجلد ويُشطف بسهولة تامة.</li>
  <li><strong>التوريد بالجملة والعلامة الخاصة:</strong> متوفرة بعبوات 250 غ و500 غ بشعار علامتكم التجارية أو سطول جملة (5 كغ و20 كغ) لمراكز السبا والموزعين مع كافة وثائق التصدير COA وISO 22716.</li>
</ul>
        `.trim(),
      },
    ],
  },
  {
    sku: 'TS-ROS-BUD-001',
    categoryId: 'cat_hydrolats',
    basePrice: 22,
    sourceImage: 'C:/Users/AI HUB/.gemini/antigravity/brain/92825d7f-5673-44d8-8fc7-787edca1b5d3/.user_uploaded/media_1797594387901_4e1d6dbb.jpg',
    webpFileName: 'moroccan-dried-damask-rosebuds-wholesale.webp',
    variants: [
      { sku: 'TS-ROS-BUD-250G', sizeName: '250 g Sealed Botanical Pouch', price: 12, stock: 700 },
      { sku: 'TS-ROS-BUD-1KG', sizeName: '1 kg Wholesale Botanical Bag', price: 22, stock: 500 },
      { sku: 'TS-ROS-BUD-5KG', sizeName: '5 kg Bulk Carton', price: 95, stock: 200 },
      { sku: 'TS-ROS-BUD-10KG', sizeName: '10 kg Export Bale', price: 175, stock: 120 },
      { sku: 'TS-ROS-BUD-25KG', sizeName: '25 kg Master Export Sack', price: 395, stock: 60 },
    ],
    translations: [
      {
        language: 'en',
        name: 'Moroccan Dried Damask Rosebuds Wholesale (Kelaat M’Gouna)',
        h1: 'Whole Dried Moroccan Damask Rosebuds (Rosa Damascena) from Kelaat M’Gouna — Wholesale Bulk & Cosmetic Grade',
        slug: 'moroccan-dried-damask-rosebuds-kelaat-mgouna-wholesale',
        description: 'Hand-picked whole dried Moroccan Damask rosebuds (Rosa damascena) harvested in Kelaat M’Gouna Valley of Roses. 100% natural, pesticide-free aromatic buds for cosmetic formulation, oil maceration, Hammam Tabrima, and herbal infusions — wholesale bulk export.',
        metaTitle: 'Moroccan Dried Damask Rosebuds Wholesale | Bulk Rosa Damascena',
        metaDesc: 'Buy whole dried Moroccan Damask rosebuds (Rosa damascena) wholesale in bulk from Kelaat M’Gouna, Morocco. Pure cosmetic & culinary grade buds for brands & spas.',
        keywords: 'moroccan dried rosebuds wholesale, rosa damascena buds bulk morocco, kelaat mgouna dried roses, wholesale rose buds cosmetic grade, bulk dried damask rose supplier, moroccan lward beldi wholesale',
        details: `
<h2>Whole Dried Moroccan Damask Rosebuds (Rosa Damascena) — Kelaat M’Gouna Harvest</h2>
<p>
  Harvested at dawn in the high-altitude oases of <strong>Kelaat M’Gouna (Valley of Roses, Dades Gorge, Morocco)</strong>, our <strong>Whole Dried Moroccan Damask Rosebuds</strong> (<em>Rosa damascena</em> — locally revered as <em>Lward Beldi</em>) represent the gold standard of aromatic botanical purity. Each unopened purple-crimson bud is hand-picked during the spring harvest and gently shade-dried in ventilated rooms to preserve its vibrant magenta petals, emerald calyx, essential volatile oils, and intoxicating floral fragrance.
</p>
<h2>Cosmetic, Spa &amp; Botanical Formulation Applications</h2>
<ul>
  <li><strong>Cosmetic Oil Maceration &amp; Infusions:</strong> Ideal for infusing into cold-pressed Argan oil, sweet almond oil, facial elixirs, bath salts, and botanical body scrubs.</li>
  <li><strong>Traditional Moroccan Hammam &amp; Tabrima:</strong> Ground with Ghassoul clay, Aker Fassi, and aromatic herbs to craft soothing, skin-toning Moroccan Hammam masks.</li>
  <li><strong>Luxury Packaging &amp; Wellness Teas:</strong> Export-grade whole buds free from dust, stems, synthetic fragrance, sulfur, or chemical pesticides.</li>
</ul>
<h2>Wholesale Bulk Export &amp; Private Label Packaging</h2>
<p>
  <strong>Moroccan Organica</strong> supplies cosmetic laboratories, tea blenders, spa resorts, and private label brands worldwide in 1 kg, 5 kg, 10 kg, and 25 kg moisture-barrier export cartons, as well as retail private label kraft pouches and glass apothecary jars. Accompanied by Certificate of Origin, Phytosanitary Certificate, COA, and SDS documentation.
</p>
<img src="/images/products/moroccan-dried-damask-rosebuds-wholesale.webp" alt="Moroccan Dried Damask Rosebuds Wholesale - Whole Rosa Damascena Buds from Kelaat MGouna Morocco" />
        `.trim(),
      },
      {
        language: 'fr',
        name: 'Boutons de Rose de Damas Séchés du Maroc en Gros',
        h1: 'Boutons de Rose de Damas Séchés Entiers (Rosa Damascena) de Kelaat M’Gouna — Vente en Gros & Qualité Cosmétique',
        slug: 'boutons-de-rose-de-damas-seches-maroc-gros',
        description: 'Boutons de rose de Damas séchés entiers (Rosa damascena) récoltés à la main à Kelaat M’Gouna au Maroc. 100 % naturels et parfumés pour cosmétiques, macérats huileux, soins hammam et infusions — vente en gros et marque blanche.',
        metaTitle: 'Boutons de Rose de Damas Séchés Maroc en Gros | Rosa Damascena Bio',
        metaDesc: 'Fournisseur grossiste de boutons de rose de Damas séchés (Rosa damascena) de Kelaat M’Gouna au Maroc. Vrac 1 kg à 25 kg et marque blanche pour cosmétiques et spas.',
        keywords: 'boutons de rose séchés en gros, rose de damas maroc grossiste, kelaat mgouna boutons de rose, rosa damascena vrac cosmétique, fournisseur plantes aromatiques maroc',
        details: `
<h2>Boutons de Rose de Damas Séchés de Kelaat M’Gouna — Vente en Gros &amp; Export</h2>
<p>
  Cueillis à l’aube dans la célèbre <strong>Vallée des Roses de Kelaat M’Gouna</strong> au Maroc, nos <strong>boutons de rose de Damas séchés entiers</strong> (<em>Rosa damascena</em>) sont séchés lentement à l’ombre afin de préserver leur couleur pourpre éclatante, leur calice vert intact et toute la richesse de leurs molécules aromatiques naturelles.
</p>
<ul>
  <li><strong>Qualité Cosmétique &amp; Spa :</strong> Parfaits pour les macérats huileux, sels de bain, gommages botaniques, recettes de Tabrima de hammam et infusions bien-être.</li>
  <li><strong>Pureté 100 % Naturelle :</strong> Sans pesticides, sans conservateurs ni parfums artificiels ajoutés, triés manuellement sans poussière.</li>
  <li><strong>Conditionnement Vrac &amp; Marque Blanche :</strong> Sacs et cartons export de 1 kg, 5 kg, 10 kg et 25 kg ou sachets/pots personnalisés avec certificat phytosanitaire, certificat d’origine et COA.</li>
</ul>
        `.trim(),
      },
      {
        language: 'ar',
        name: 'الورد البلدي المغربي المجفف بالجملة (قلعة مكونة)',
        h1: 'براعم الورد البلدي المغربي المجفف الأصلي (Rosa Damascena) من قلعة مكونة — توريد بالجملة وللتجميل',
        slug: 'moroccan-dried-damask-rosebuds-wholesale-ar',
        description: 'براعم الورد البلدي الدمشقي المغربي المجفف الكامل المقطوف يدوياً من قلعة مكونة. طبيعي 100% وعطري لصناعة مستحضرات التجميل والتبريمة المغربية والمنقوعات الطبيعية — متوفر للبيع بالجملة والتصدير.',
        metaTitle: 'الورد البلدي المغربي المجفف بالجملة | ورد قلعة مكونة الأصلي للتصدير',
        metaDesc: 'اطلب الورد البلدي المغربي المجفف الأصلي من قلعة مكونة بالجملة مباشرة من المغرب. براعم ورد كاملة ونقية 100% لمستحضرات التجميل والحمام المغربي والعلامة الخاصة.',
        keywords: 'الورد البلدي المغربي بالجملة, ورد قلعة مكونة المجفف, براعم الورد الدمشقي بالجملة, مورد الورد البلدي المغرب, أعشاب التجميل المغربية بالجملة, تبريمة الورد المغربي',
        details: `
<h2>الورد البلدي المغربي المجفف من قلعة مكونة — جودة تصديرية بالجملة</h2>
<p>
  يُقطف <strong>الورد البلدي المغربي المجفف</strong> (<em>Rosa damascena</em>) يدوياً عند الفجر من بساتين <strong>قلعة مكونة (وادي الورود بالمغرب)</strong>، ويُجفف بعناية في الظل للحفاظ على لونه البنفسجي الوردي الزاهي ورائحته العطرية الفواحة وزيوته الطيارة الغنية بمضادات الأكسدة.
</p>
<ul>
  <li><strong>مثالي للتجميل والحمام المغربي:</strong> يُستخدم في خلطات التبريمة المغربية، نقع الزيوت التجميلية، أملاح الاستحمام، المقشرات الطبيعية، ومنتجات العناية بالبشرة الفاخرة.</li>
  <li><strong>نقاء طبيعي 100%:</strong> براعم كاملة منتقاة يدوياً وخالية من الشوائب والمبيدات والعطور الصناعية.</li>
  <li><strong>التعبئة بالجملة والعلامة الخاصة:</strong> متوفر بأكياس وكراتين تصدير محكمة (1 كغ، 5 كغ، 10 كغ، 25 كغ) أو عبوات مخصصة لعلامتكم التجارية مع شهادة المنشأ والشهادة الصحية النباتية وCOA.</li>
</ul>
        `.trim(),
      },
    ],
  },
];

async function run() {
  const outDir = path.resolve(process.cwd(), 'public/images/products');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const now = new Date().toISOString();

  for (const item of NEW_PRODUCTS) {
    console.log(`\n=== Processing ${item.sku} (${item.webpFileName}) ===`);
    const localWebpPath = path.join(outDir, item.webpFileName);

    // 1. Resize to max 840x840 & compress cleanly to lightweight WebP
    const webpBuffer = await sharp(fs.readFileSync(item.sourceImage))
      .resize({ width: 840, height: 840, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toBuffer();

    fs.writeFileSync(localWebpPath, webpBuffer);
    console.log(`Compressed WebP: ${(webpBuffer.length / 1024).toFixed(1)} KB -> ${localWebpPath}`);

    // 2. Upload to Supabase Storage 'products' bucket with clean SEO filename
    let finalImageUrl = `/images/products/${item.webpFileName}`;
    const { error: uploadErr } = await supabase.storage
      .from('products')
      .upload(item.webpFileName, webpBuffer, {
        contentType: 'image/webp',
        upsert: true,
      });

    if (uploadErr) {
      console.warn('Storage upload fallback to local WebP:', uploadErr.message);
    } else {
      const { data: pub } = supabase.storage.from('products').getPublicUrl(item.webpFileName);
      if (pub?.publicUrl) {
        finalImageUrl = pub.publicUrl;
        console.log('Supabase CDN URL:', finalImageUrl);
      }
    }

    // 3. Upsert Product with placement: 'topsale' so it renders on BOTH Home AND Products (/wholesale-of-moroccan-skincare + MegaMenu)
    const { data: existingProd } = await supabase
      .from('Product')
      .select('id')
      .eq('sku', item.sku)
      .maybeSingle();

    const productId = existingProd ? existingProd.id : crypto.randomUUID();

    if (existingProd) {
      const { error: updErr } = await supabase
        .from('Product')
        .update({
          categoryId: item.categoryId,
          basePrice: item.basePrice,
          stock: 600,
          isAvailable: true,
          isFeatured: true,
          isTopSale: true,
          placement: 'topsale',
          updatedAt: now,
        })
        .eq('id', productId);
      if (updErr) throw updErr;
    } else {
      const { error: insErr } = await supabase
        .from('Product')
        .insert({
          id: productId,
          sku: item.sku,
          categoryId: item.categoryId,
          basePrice: item.basePrice,
          stock: 600,
          isAvailable: true,
          isFeatured: true,
          isTopSale: true,
          placement: 'topsale',
          createdAt: now,
          updatedAt: now,
        });
      if (insErr) throw insErr;
    }

    // 4. Replace ProductImage
    await supabase.from('ProductImage').delete().eq('productId', productId);
    const { error: imgErr } = await supabase.from('ProductImage').insert({
      id: crypto.randomUUID(),
      productId,
      url: finalImageUrl,
      isPrimary: true,
    });
    if (imgErr) throw imgErr;

    // 5. Replace ProductVariants
    await supabase.from('ProductVariant').delete().eq('productId', productId);
    const { error: varErr } = await supabase.from('ProductVariant').insert(
      item.variants.map((v) => ({
        id: crypto.randomUUID(),
        productId,
        ...v,
      }))
    );
    if (varErr) throw varErr;

    // 6. Upsert ProductTranslations (en, fr, ar)
    for (const t of item.translations) {
      const payload = {
        productId,
        ...t,
        ogImage: finalImageUrl,
      };

      const { data: existingTrans } = await supabase
        .from('ProductTranslation')
        .select('id')
        .eq('productId', productId)
        .eq('language', t.language)
        .maybeSingle();

      if (existingTrans) {
        const { error: tUpdErr } = await supabase
          .from('ProductTranslation')
          .update(payload)
          .eq('id', existingTrans.id);
        if (tUpdErr) throw tUpdErr;
      } else {
        const { error: tInsErr } = await supabase
          .from('ProductTranslation')
          .insert({ id: crypto.randomUUID(), ...payload });
        if (tInsErr) throw tInsErr;
      }
    }

    console.log(`Successfully upserted ${item.sku} (productId: ${productId})`);
  }
}

run().catch((err) => {
  console.error('Failed:', err);
  process.exit(1);
});
