import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import sharp from 'sharp';
import crypto from 'crypto';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const SOURCE_IMAGE = 'C:/Users/AI HUB/.gemini/antigravity/brain/a9c73bd4-f007-4588-891f-96551d771e7b/.user_uploaded/media_1796123019174_a408c7f5.jpg';
const LOCAL_WEBP = path.resolve(process.cwd(), 'public/images/products/moroccan-amlou-almond-honey.webp');

const detailsEn = `
<h2>Executive Overview: Authentic Moroccan Amlou with Roasted Almonds &amp; Wildflower Honey</h2>
<p>
  <strong>Moroccan Amlou with Almond and Honey</strong> is one of North Africa’s most celebrated nutritional treasures — a velvety, stone-ground gourmet spread originating from the Souss-Massa region of southern Morocco. Crafted by Moroccan Organica in small, temperature-controlled batches, our wholesale and private label Amlou unites three pure, traceable ingredients: <strong>roasted Moroccan sweet almonds</strong>, <strong>raw wildflower honey</strong>, and <strong>cold-pressed toasted culinary Argan oil</strong> (<em>Argania spinosa</em>).
</p>
<p>
  Unlike mass-market nut spreads diluted with palm oil, refined cane sugar, soy lecithin, or artificial stabilizers, authentic Moroccan Amlou relies exclusively on the natural lipid synergy between freshly roasted almonds and artisanal culinary Argan oil. The result is a nutrient-dense, richly aromatic spread with a warm toasted-nut profile, gentle floral sweetness, and effortless spreadability tailored for specialty grocery retailers, organic food distributors, luxury hospitality breakfast buffets, and private label wellness brands worldwide.
</p>

<h2>Three-Ingredient Purity &amp; Botanical Provenance</h2>
<p>
  Every jar and bulk pail of Moroccan Organica Amlou reflects rigorous raw-material selection and direct cooperative sourcing across Morocco’s agricultural heartlands:
</p>
<ul>
  <li><strong>Roasted Moroccan Sweet Almonds (60%–65%):</strong> Harvested from sun-drenched orchards in the Anti-Atlas and Rif foothills, our whole sweet almonds are slowly dry-roasted in small batches to unlock their natural Maillard aroma without scorching delicate monounsaturated fats.</li>
  <li><strong>Toasted Culinary Argan Oil (20%–25%):</strong> Pressed from kernels lightly roasted over controlled heat prior to cold mechanical extraction in women-led cooperatives in Taroudannt and Agadir. This golden-amber oil delivers an unmistakable nutty depth alongside high concentrations of gamma-tocopherol (Vitamin E) and plant sterols.</li>
  <li><strong>Raw Moroccan Wildflower &amp; Mountain Honey (12%–18%):</strong> Unheated, unpasteurized honey harvested from biodiverse Atlas mountain flora (thyme, carob, and wild citrus blossoms). It provides natural enzymatic sweetness, trace minerals, and balanced viscosity without refined white sugar or corn syrup.</li>
</ul>

<h2>Traditional Stone-Milling &amp; Modern Food Safety Engineering</h2>
<p>
  Producing export-grade Amlou at commercial scale requires balancing ancestral Amazigh stone-grinding texture with modern food-safety precision. At our certified facility in Morocco, roasted almonds are milled at low RPM using food-grade stainless-steel and stone-attrition systems that keep friction temperatures below 45°C. This gentle milling protects heat-sensitive polyphenols, Vitamin E isomers, and raw honey enzymes while yielding a signature micro-textured finish — smoother than rustic coarse pastes yet pleasantly rich with fine almond body.
</p>
<p>
  Each production lot undergoes standardized moisture-activity testing, peroxide-value lipid stability verification, and microbiological screening under <strong>HACCP</strong>, <strong>ISO 22000</strong>, and <strong>ONSSA</strong> food-safety protocols. Because no water is introduced at any stage, Moroccan Amlou with Almond and Honey naturally achieves an extended ambient shelf life of 18 to 24 months when stored in sealed glass jars or food-grade export drums away from direct sunlight.
</p>

<h2>Nutritional Value &amp; Functional Wellness Profile</h2>
<p>
  Modern health-conscious consumers, athletes, and clean-label buyers actively seek whole-food spreads that deliver sustained energy without glycemic spikes. Moroccan Amlou stands out in the functional gourmet category due to its exceptional macronutrient and micronutrient density:
</p>
<ul>
  <li><strong>Heart-Healthy Monounsaturated Fats:</strong> Rich in oleic acid (Omega-9) from both sweet almonds and culinary Argan oil, supporting balanced lipid profiles and long-lasting satiety.</li>
  <li><strong>Natural Vitamin E &amp; Antioxidants:</strong> Culinary Argan oil supplies potent tocopherols and phenolic compounds that combat oxidative stress, complemented by polyphenol-rich raw Moroccan honey.</li>
  <li><strong>Clean Plant Protein &amp; Minerals:</strong> Naturally provides plant-based protein, magnesium, calcium, potassium, and dietary fiber — ideal for Mediterranean diets, clean-eating breakfasts, smoothie bowls, and artisanal pastry fillings.</li>
  <li><strong>Zero Ultra-Processed Additives:</strong> 100% free from palm oil, hydrogenated vegetable fats, refined sucrose, gluten, dairy, and synthetic preservatives.</li>
</ul>

<h2>Culinary, Hospitality &amp; Gourmet Retail Applications</h2>
<p>
  Beyond its traditional Moroccan presentation alongside warm sourdough bread, msemen, baghrir, and mint tea, <strong>Moroccan Amlou with Almond and Honey</strong> offers remarkable versatility for modern chefs, pastry artisans, and health-food brands. Five-star resorts and boutique hotels serve Amlou as a signature Mediterranean breakfast spread, pairing it with Greek yogurt, overnight oats, warm crepes, and sliced orchard fruits. Specialty bakeries and chocolatiers incorporate stone-ground Amlou into praline fillings, energy bars, artisanal gelato bases, and gluten-free financiers. For retail health stores, it serves as a clean-label upgrade over conventional peanut or hazelnut spreads, delivering sustained pre-workout energy and gourmet differentiation on the shelf.
</p>

<h2>Wholesale Formats, Private Label (OEM/ODM) &amp; Export Logistics</h2>
<p>
  Moroccan Organica serves international importers, organic supermarkets, gourmet delicatessens, five-star hotels, and private label food brands with flexible packaging and low minimum order quantities (MOQ):
</p>
<ul>
  <li><strong>Retail Glass Jars (Private Label Ready):</strong> Available in 200 g, 250 g, 500 g, and 1 kg clear or amber glass jars with tamper-evident twist-off lids, custom-printed waterproof labels, and neck seals bearing your brand identity.</li>
  <li><strong>Foodservice &amp; Bulk Pails:</strong> 5 kg and 10 kg food-grade HDPE pails tailored for hotel breakfast bars, patisseries, gelato makers, and specialty cafés.</li>
  <li><strong>Industrial Export Drums:</strong> 20 kg and 25 kg sealed bulk containers for European, North American, and Middle Eastern co-packers and food manufacturers.</li>
  <li><strong>Complete Export Documentation:</strong> Every shipment includes a Certificate of Analysis (COA), Allergen &amp; Nutritional Fact Panel, Phytosanitary &amp; Origin Certificates, and ONSSA/FDA-compliant export paperwork for smooth customs clearance via air or sea freight.</li>
</ul>

<h2>Technical Specifications &amp; Quality Parameters</h2>
<table>
  <thead>
    <tr>
      <th>Parameter</th>
      <th>Specification</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Product Name</strong></td>
      <td>Moroccan Amlou with Almond and Honey</td>
    </tr>
    <tr>
      <td><strong>Ingredients</strong></td>
      <td>Roasted Sweet Almonds, Culinary Argan Oil (<em>Argania spinosa</em>), Raw Wildflower Honey</td>
    </tr>
    <tr>
      <td><strong>Origin</strong></td>
      <td>Souss-Massa &amp; Atlas Region, Morocco</td>
    </tr>
    <tr>
      <td><strong>Texture &amp; Appearance</strong></td>
      <td>Creamy, stone-ground golden-amber nut spread</td>
    </tr>
    <tr>
      <td><strong>Shelf Life</strong></td>
      <td>18–24 months (unopened, stored in cool dry place below 25°C)</td>
    </tr>
    <tr>
      <td><strong>Additives / Preservatives</strong></td>
      <td>None (0% Palm Oil, 0% Refined Sugar, 0% Emulsifiers)</td>
    </tr>
    <tr>
      <td><strong>Certifications &amp; Compliance</strong></td>
      <td>ONSSA, HACCP, ISO 22000, Halal, COA &amp; Nutritional Analysis</td>
    </tr>
    <tr>
      <td><strong>Packaging Options</strong></td>
      <td>250 g, 500 g, 1 kg Glass Jars | 5 kg Pails | 20 kg Bulk Drums</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>FAQ</h2>

<h3>What makes Moroccan Organica Amlou different from standard almond butter?</h3>
<p>
  Traditional Moroccan Amlou is not a plain nut butter. It blends slow-roasted Moroccan sweet almonds with authentic toasted culinary Argan oil and raw wildflower honey. The culinary Argan oil imparts a silky fluidity, deeper toasted aroma, and significantly higher Vitamin E and antioxidant levels compared to conventional almond spreads.
</p>

<h3>Does your Amlou with Almond and Honey contain palm oil or refined sugar?</h3>
<p>
  No. Our formulation is 100% pure and clean-label: zero palm oil, zero hydrogenated fats, zero refined white sugar, and zero artificial emulsifiers. Natural oil separation may occasionally occur at the surface during temperature shifts; simply stir gently before serving.
</p>

<h3>Can I order Moroccan Amlou under my own Private Label brand?</h3>
<p>
  Yes. Moroccan Organica provides turnkey OEM/ODM private label manufacturing. We supply filled 250 g, 500 g, or 1 kg glass jars with your custom label design, tamper-evident seals, barcode integration, and export-ready nutritional panels.
</p>

<h3>What is the minimum order quantity (MOQ) and shelf life for wholesale buyers?</h3>
<p>
  Bulk foodservice orders start from 5 kg, and private label jar runs are available with accessible B2B minimums. Unopened jars and sealed bulk pails maintain optimal flavor and freshness for 18 to 24 months at ambient room temperature (below 25°C).
</p>

<h3>What export documents are provided for international shipping?</h3>
<p>
  All export orders ship with a batch-specific Certificate of Analysis (COA), Nutritional &amp; Allergen Declaration, Certificate of Origin, ONSSA Health Certificate, and commercial packing lists for seamless customs clearance across the EU, UK, USA, Canada, and GCC markets.
</p>
`;

const detailsFr = `
<h2>Présentation Générale : Amlou Marocain Authentique aux Amandes et au Miel</h2>
<p>
  L’<strong>Amlou Marocain aux Amandes et au Miel</strong> est l’un des trésors gastronomiques et nutritionnels les plus emblématiques du sud du Maroc, originaire de la région du Souss-Massa. Fabriqué par Moroccan Organica en petits lots contrôlés, notre Amlou destiné aux professionnels et aux marques blanches réunit uniquement trois ingrédients nobles et traçables : des <strong>amandes douces marocaines torréfiées</strong>, du <strong>miel pur de fleurs sauvages</strong> et de l’<strong>huile d’argan alimentaire torréfiée pressée à froid</strong> (<em>Argania spinosa</em>).
</p>
<p>
  Contrairement aux pâtes à tartiner industrielles diluées avec de l’huile de palme, du sucre raffiné ou des émulsifiants chimiques, l’Amlou traditionnel tire son onctuosité naturelle de la synergie lipidique entre l’amande fraîchement moulue et l’huile d’argan culinaire. Il offre une saveur chaleureuse de noisette grillée, une douceur florale équilibrée et une richesse nutritionnelle exceptionnelle pour les épiceries fines, hôtels de luxe et distributeurs bio.
</p>

<h2>Pureté des Trois Ingrédients &amp; Savoir-Faire Artisanal</h2>
<ul>
  <li><strong>Amandes Douces Marocaines Grillées (60%–65%) :</strong> Récoltées au Maroc et torréfiées lentement à cœur pour révéler tous leurs arômes naturels sans altérer leurs acides gras insaturés.</li>
  <li><strong>Huile d’Argan Culinaire Torréfiée (20%–25%) :</strong> Pressée à froid à partir d’amandons légèrement dorés dans nos coopératives partenaires d’Agadir et Taroudannt, riche en vitamine E et en antioxydants.</li>
  <li><strong>Miel Pur de Montagne &amp; Fleurs Sauvages (12%–18%) :</strong> Miel non chauffé et non pasteurisé, garantissant une sucrosité naturelle, des enzymes actives et une texture veloutée sans aucun sucre ajouté.</li>
</ul>

<h2>Broyage sur Pierre &amp; Standards Internationaux de Sécurité Alimentaire</h2>
<p>
  Notre processus de broyage lent maintient la température sous 45°C afin de préserver les nutriments sensibles à la chaleur tout en obtenant une texture fluide et homogène. Chaque lot est contrôlé selon les normes <strong>HACCP</strong>, <strong>ISO 22000</strong> et <strong>ONSSA</strong>, avec analyse microbiologique et certificat d’analyse (COA), assurant une conservation naturelle de 18 à 24 mois à température ambiante.
</p>

<h2>Formats Grossiste, Marque Blanche (OEM) &amp; Exportation</h2>
<p>
  Nous accompagnons les importateurs, enseignes bio et marques alimentaires avec des conditionnements adaptés : pots en verre de 250 g, 500 g et 1 kg prêts pour votre étiquetage personnalisé (Private Label), seaux alimentaires de 5 kg et 10 kg pour l’hôtellerie et la pâtisserie, ainsi que fûts de 20 kg pour le conditionnement industriel.
</p>

<hr>

<h2>Questions Fréquentes (FAQ)</h2>

<h3>Quelle est la différence entre l’Amlou marocain et une purée d’amandes classique ?</h3>
<p>
  L’Amlou marocain associe les amandes grillées à de l’huile d’argan alimentaire torréfiée et du miel pur, ce qui lui confère une fluidité unique, un goût grillé incomparable et une teneur nettement supérieure en vitamine E et acides gras essentiels.
</p>

<h3>Votre Amlou contient-il de l’huile de palme ou du sucre raffiné ?</h3>
<p>
  Non, notre recette est 100 % naturelle : sans huile de palme, sans sucre blanc raffiné, sans gluten et sans conservateurs. Une légère séparation d’huile en surface est normale ; il suffit de mélanger avant dégustation.
</p>

<h3>Proposez-vous la fabrication en Marque Blanche (Private Label) ?</h3>
<p>
  Oui, nous livrons des pots en verre de 250 g, 500 g ou 1 kg personnalisés avec votre logo, étiquette et tableau nutritionnel conforme aux marchés européens, américains et du Moyen-Orient.
</p>
`;

const detailsAr = `
<h2>نظرة عامة: أملو مغربي أصيل باللوز والعسل وزيت الأركان</h2>
<p>
  يُعدّ <strong>أملو المغربي باللوز والعسل</strong> من أشهر الكنوز الغذائية والصحية في جنوب المغرب ومنطقة سوس ماسة. تنتجه شركة Moroccan Organica بكميات مضبوطة الجودة باستخدام ثلاثة مكونات طبيعية نقية 100% فقط: <strong>اللوز المغربي الحلو المحمص</strong>، و<strong>العسل الطبيعي الحر</strong>، و<strong>زيت الأركان الغذائي المحمص المعصور على البارد</strong>.
</p>
<p>
  على عكس أنواع الشوكولاتة وزبدة المكسرات التجارية المضاف إليها زيت النخيل أو السكر المكرر والمواد الحافظة، يتميز أملو الأصيل بقوامه الكريمي الغني وفوائده الغذائية العالية التي تجعله مثالياً لمتاجر الأغذية العضوية، الفنادق الفاخرة، ومشاريع العلامة الخاصة (Private Label) حول العالم.
</p>

<h2>نقاء المكونات الثلاثة ومصدرها الطبيعي</h2>
<ul>
  <li><strong>اللوز المغربي المحمص (60%–65%):</strong> لوز حلو مختار بعناية ومحمص ببطء للحفاظ على دهونه الصحية ونكهته الغنية.</li>
  <li><strong>زيت الأركان الغذائي المحمص (20%–25%):</strong> معصور على البارد من بذور الأركان المحمصة في تعاونيات سوس ماسة، غني بفيتامين E ومضادات الأكسدة.</li>
  <li><strong>العسل الطبيعي الحر (12%–18%):</strong> عسل أزهار جبلية نقي غير مبستر، يمنح تحلية طبيعية متوازنة دون أي سكر مضاف.</li>
</ul>

<h2>الطحن التقليدي ومعايير الجودة والتصدير</h2>
<p>
  تُطحن المكونات بدرجة حرارة منخفضة (أقل من 45 درجة مئوية) للحفاظ على القيم الغذائية والإنزيمات الطبيعية. تخضع جميع الدفعات لفحوصات الجودة والسلامة الغذائية وفق معايير <strong>ONSSA</strong> و<strong>HACCP</strong> و<strong>ISO 22000</strong> مع شهادة التحليل (COA) وصلاحية تمتد من 18 إلى 24 شهراً.
</p>

<h2>أحجام الجملة والعلامة الخاصة والتصدير</h2>
<p>
  نوفر أملو المغربي بالجملة في عبوات زجاجية جاهزة للعلامة الخاصة (250 غرام، 500 غرام، 1 كيلوغرام)، وعبوات مخصصة للفنادق والمطاعم (5 كيلوغرام و10 كيلوغرام)، وبراميل تصدير (20 كيلوغرام) مع كافة وثائق الشحن والتصدير الدولي.
</p>

<hr>

<h2>الأسئلة الشائعة (FAQ)</h2>

<h3>ما الذي يميز أملو المغربي عن زبدة اللوز العادية؟</h3>
<p>
  أملو المغربي يمزج اللوز المحمص مع زيت الأركان الغذائي المحمص والعسل الطبيعي، مما يمنحه قواماً أكثر انسيابية، ونكهة مغربية فريدة، وقيمة غذائية مضاعفة بفضل فيتامين E والأحماض الدهنية المفيدة للقلب.
</p>

<h3>هل يحتوي أملو على زيت النخيل أو السكر الأبيض؟</h3>
<p>
  لا، منتجنا خالٍ تماماً من زيت النخيل، والسكر المكرر، والمواد الحافظة، والمستحلبات الصناعية. وفي حال انفصال قليل من الزيت على السطح فذلك دليل طبيعي على نقاوته، ويُحرّك بلطف قبل التقديم.
</p>

<h3>هل يمكن طلب أملو بالعلامة الخاصة (Private Label)؟</h3>
<p>
  نعم، نوفر خدمة التصنيع والتعبئة تحت علامتكم التجارية في برطمانات زجاجية بأحجام 250 غ، 500 غ، أو 1 كغ مع تصميم الملصق الخاص بكم وكافة وثائق التصدير المطلوبة.
</p>
`;

async function run() {
  console.log('1. Converting image to WebP...');
  const dir = path.dirname(LOCAL_WEBP);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  await sharp(SOURCE_IMAGE)
    .webp({ quality: 88 })
    .toFile(LOCAL_WEBP);
  console.log('Saved local WebP:', LOCAL_WEBP);

  console.log('2. Uploading image to Supabase Storage...');
  const fileBuffer = fs.readFileSync(LOCAL_WEBP);
  const storageFileName = `${Date.now()}-moroccan-amlou-almond-honey.webp`;
  let finalImageUrl = '/images/products/moroccan-amlou-almond-honey.webp';

  const { data: uploadData, error: uploadErr } = await supabase.storage
    .from('products')
    .upload(storageFileName, fileBuffer, {
      contentType: 'image/webp',
      upsert: true,
    });

  if (uploadErr) {
    console.warn('Supabase storage upload warning, using local path:', uploadErr.message);
  } else {
    const { data: publicUrlData } = supabase.storage.from('products').getPublicUrl(storageFileName);
    if (publicUrlData?.publicUrl) {
      finalImageUrl = publicUrlData.publicUrl;
      console.log('Uploaded to Supabase Storage:', finalImageUrl);
    }
  }

  console.log('3. Upserting Category cat_amlo...');
  const now = new Date().toISOString();
  const { error: catErr } = await supabase.from('Category').upsert({
    id: 'cat_amlo',
    image: finalImageUrl,
    createdAt: now,
    updatedAt: now,
  }, { onConflict: 'id' });

  if (catErr) {
    console.error('Category upsert error:', catErr);
    process.exit(1);
  }

  const catTranslations = [
    {
      categoryId: 'cat_amlo',
      language: 'en',
      name: 'Amlo',
      slug: 'amlo',
      metaTitle: 'Moroccan Amlou with Almond and Honey Wholesale',
      metaDesc: 'Authentic stone-ground Moroccan Amlou crafted with roasted almonds, raw honey, and culinary Argan oil.',
    },
    {
      categoryId: 'cat_amlo',
      language: 'fr',
      name: 'Amlou',
      slug: 'amlou',
      metaTitle: 'Amlou Marocain aux Amandes et Miel en Gros',
      metaDesc: 'Amlou marocain authentique moulu sur pierre aux amandes grillées, miel pur et huile d’argan culinaire.',
    },
    {
      categoryId: 'cat_amlo',
      language: 'ar',
      name: 'أملو',
      slug: 'أملو',
      metaTitle: 'أملو مغربي باللوز والعسل بالجملة',
      metaDesc: 'أملو مغربي أصيل باللوز المحمص والعسل الطبيعي وزيت الأركان الغذائي بالجملة والتصدير.',
    },
  ];

  for (const ct of catTranslations) {
    const { data: existingCt } = await supabase
      .from('CategoryTranslation')
      .select('id')
      .eq('categoryId', ct.categoryId)
      .eq('language', ct.language)
      .maybeSingle();

    if (existingCt) {
      await supabase.from('CategoryTranslation').update(ct).eq('id', existingCt.id);
    } else {
      await supabase.from('CategoryTranslation').insert({ id: crypto.randomUUID(), ...ct });
    }
  }
  console.log('Category cat_amlo ready.');

  console.log('4. Upserting Product WHL-AML-001 (placement: catalogue, NOT on Home)...');
  const { data: existingProd } = await supabase
    .from('Product')
    .select('id')
    .eq('sku', 'WHL-AML-001')
    .maybeSingle();

  const productId = existingProd ? existingProd.id : crypto.randomUUID();

  if (existingProd) {
    const { error: updErr } = await supabase.from('Product').update({
      categoryId: 'cat_amlo',
      basePrice: 18,
      stock: 500,
      isAvailable: true,
      isFeatured: false,
      isTopSale: false,
      placement: 'catalogue',
      updatedAt: now,
    }).eq('id', productId);
    if (updErr) throw updErr;
  } else {
    const { error: insErr } = await supabase.from('Product').insert({
      id: productId,
      sku: 'WHL-AML-001',
      categoryId: 'cat_amlo',
      basePrice: 18,
      stock: 500,
      isAvailable: true,
      isFeatured: false,
      isTopSale: false,
      placement: 'catalogue',
      createdAt: now,
      updatedAt: now,
    });
    if (insErr) throw insErr;
  }
  console.log('Product ID:', productId);

  console.log('5. Updating ProductImage...');
  await supabase.from('ProductImage').delete().eq('productId', productId);
  await supabase.from('ProductImage').insert({
    id: crypto.randomUUID(),
    productId,
    url: finalImageUrl,
    isPrimary: true,
  });

  console.log('6. Updating ProductVariants...');
  await supabase.from('ProductVariant').delete().eq('productId', productId);
  await supabase.from('ProductVariant').insert([
    { id: crypto.randomUUID(), productId, sku: 'WHL-AML-250G', sizeName: '250 g Retail Glass Jar', price: 12, stock: 1000 },
    { id: crypto.randomUUID(), productId, sku: 'WHL-AML-500G', sizeName: '500 g Gourmet Glass Jar', price: 18, stock: 800 },
    { id: crypto.randomUUID(), productId, sku: 'WHL-AML-1KG', sizeName: '1 kg Family / Deli Jar', price: 32, stock: 500 },
    { id: crypto.randomUUID(), productId, sku: 'WHL-AML-5KG', sizeName: '5 kg Bulk Foodservice Pail', price: 145, stock: 200 },
    { id: crypto.randomUUID(), productId, sku: 'WHL-AML-20KG', sizeName: '20 kg Export Bulk Drum', price: 520, stock: 80 },
  ]);

  console.log('7. Upserting ProductTranslations (en, fr, ar)...');
  const translations = [
    {
      productId,
      language: 'en',
      name: 'Moroccan Amlou with Almond and Honey',
      h1: 'Authentic Moroccan Amlou with Roasted Almonds, Pure Wildflower Honey & Culinary Argan Oil',
      description: 'Stone-ground Moroccan Amlou crafted from roasted sweet almonds, pure wildflower honey, and culinary Argan oil.',
      details: detailsEn.trim(),
      slug: 'moroccan-amlou-with-almond-and-honey',
      metaTitle: 'Moroccan Amlou with Almond and Honey Wholesale | Private Label',
      metaDesc: 'Buy wholesale Moroccan Amlou with roasted almonds, pure honey & organic culinary Argan oil. Stone-ground gourmet spread for private label & bulk export.',
      keywords: 'moroccan amlou, amlou with almond and honey, wholesale moroccan amlou, private label amlou, argan almond butter, moroccan gourmet spread, culinary argan oil amlou, bulk amlou supplier morocco, organic amlou export, traditional berber amlou',
    },
    {
      productId,
      language: 'fr',
      name: 'Amlou Marocain aux Amandes et au Miel',
      h1: 'Amlou Marocain Authentique aux Amandes Grillées, Miel Pur & Huile d\'Argan Culinaire',
      description: 'Amlou marocain moulu sur pierre à base d\'amandes grillées, de miel pur et d\'huile d\'argan alimentaire torréfiée.',
      details: detailsFr.trim(),
      slug: 'amlou-marocain-amandes-et-miel',
      metaTitle: 'Amlou Marocain Amandes et Miel en Gros | Marque Blanche Export',
      metaDesc: 'Fournisseur grossiste d\'Amlou marocain authentique aux amandes grillées, miel pur et huile d\'argan alimentaire bio. Vrac et marque blanche depuis le Maroc.',
      keywords: 'amlou marocain, amlou amandes miel, fournisseur amlou maroc, amlou marque blanche, pâte à tartiner argan amande, huile d\'argan culinaire, export amlou bio, grossiste épicerie fine marocaine',
    },
    {
      productId,
      language: 'ar',
      name: 'أملو مغربي باللوز والعسل',
      h1: 'أملو مغربي أصيل باللوز المحمص والعسل الطبيعي الحر وزيت الأركان الغذائي',
      description: 'أملو مغربي تقليدي مطحون بالرحى من اللوز المغربي المحمص والعسل الحر وزيت الأركان الغذائي النقي.',
      details: detailsAr.trim(),
      slug: 'moroccan-amlou-almond-honey-ar',
      metaTitle: 'أملو مغربي باللوز والعسل بالجملة | تصدير وعلامة خاصة',
      metaDesc: 'شراء أملو مغربي أصيل بالجملة باللوز المحمص والعسل الطبيعي وزيت الأركان الغذائي العضوي. متوفر للعلامة الخاصة والتصدير الدولي مباشرة من المغرب.',
      keywords: 'أملو مغربي, أملو باللوز والعسل, أملو بزيت الأركان, أملو بالجملة, مورد أملو المغرب, أملو للعلامة الخاصة, زيت الأركان الغذائي',
    },
  ];

  for (const t of translations) {
    const { data: existingTrans } = await supabase
      .from('ProductTranslation')
      .select('id')
      .eq('productId', productId)
      .eq('language', t.language)
      .maybeSingle();

    if (existingTrans) {
      const { error: tUpdErr } = await supabase.from('ProductTranslation').update(t).eq('id', existingTrans.id);
      if (tUpdErr) throw tUpdErr;
    } else {
      const { error: tInsErr } = await supabase.from('ProductTranslation').insert({ id: crypto.randomUUID(), ...t });
      if (tInsErr) throw tInsErr;
    }
  }

  console.log('Done! Moroccan Amlou with Almond and Honey added successfully.');
}

run().catch(err => {
  console.error('Script failed:', err);
  process.exit(1);
});
