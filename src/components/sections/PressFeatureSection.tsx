import Image from "next/image";
import { Leaf } from "lucide-react";

interface PressFeatureData {
  date: string;
  title: string;
  subtitle: string;
  intro1: string;
  intro2: string;
  benefitsTitle: string;
  benefits: {
    title: string;
    description: string;
  }[];
  importanceTitle: string;
  importanceIntro: string;
  importancePoints: {
    title: string;
    description: string;
  }[];
  cta: string;
}

interface PressFeatureSectionProps {
  data?: PressFeatureData;
}

interface ArticleItem {
  title: string;
  description: string;
}

/** Two-column rows with thin separators; an odd last item spans the full width. */
const ItemGrid = ({ items }: { items: ArticleItem[] }) => (
  <div className="grid md:grid-cols-2 md:gap-x-5 border-t border-[#C8D6B2]">
    {items.map((item, index) => (
      <div
        key={index}
        className={`border-b border-[#C8D6B2] py-4 md:px-3 ${
          index === items.length - 1 && items.length % 2 === 1 ? "md:col-span-2" : ""
        }`}
      >
        <p className="mb-1.5 text-lg font-bold text-[#1E4A2F]">{item.title}</p>
        <p className="text-[15px] leading-relaxed text-[#34483A]">{item.description}</p>
      </div>
    ))}
  </div>
);

/** Soft organic wave at the bottom. It fades to transparent at the section edge, so no seam shows. */
const BottomWave = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 160"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full rotate-180 md:h-36"
  >
    <defs>
      <linearGradient id="press-wave-bottom" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D5E5B8" stopOpacity="0" />
        <stop offset="100%" stopColor="#D5E5B8" stopOpacity="0.6" />
      </linearGradient>
    </defs>
    <path d="M0 0H1440V70C1240 30 1080 70 880 120S520 80 330 100S90 130 0 90Z" fill="url(#press-wave-bottom)" />
  </svg>
);

const PressFeatureSection = ({ data }: PressFeatureSectionProps) => {
  if (!data) return null;

  return (
    <section
      className="relative isolate overflow-clip pb-12 pt-8 md:pb-16 md:pt-10"
      style={{
        background:
          "linear-gradient(180deg, #F4F6ED 0%, #F2F5E9 14%, #F7F7EC 45%, #EEF3E0 80%, hsl(var(--background)) 100%)",
      }}
    >
      <BottomWave />

      <article className="container mx-auto relative z-10 max-w-[1100px] px-4">
        {/* Simple divider between the previous section and this one */}
        <div aria-hidden="true" className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-[#C59A45]/60 md:w-28" />
          <Leaf className="h-5 w-5 text-[#5D8A3E]" strokeWidth={1.5} />
          <span className="h-px w-16 bg-[#C59A45]/60 md:w-28" />
        </div>

        <header className="press-reveal text-center">
          {/* UN Today Logo */}
          <Image
            src="/images/untoday-logo.webp"
            alt="UN Today - Argan oil and the importance of the Argan tree to Morocco"
            width={846}
            height={244}
            sizes="(min-width: 768px) 340px, 260px"
            className="mx-auto mb-4 h-auto w-[260px] md:w-[340px]"
          />
          <p className="mb-3 text-sm font-semibold text-[#4F6B3F]">{data.date}</p>
          <p className="mx-auto max-w-4xl text-balance font-serif text-3xl leading-tight text-[#1E4A2F] md:text-[42px]">
            {data.title}
          </p>
          <p className="mt-3 italic text-[#4F6B3F] md:text-lg">{data.subtitle}</p>
          <span aria-hidden="true" className="mx-auto mt-5 block h-0.5 w-12 rounded-full bg-[#C59A45]" />
        </header>

        <div className="my-7 grid items-center gap-6 md:grid-cols-[1fr_3fr] md:gap-8">
          <div className="press-reveal">
            <Image
              src="/images/argan-nuts-leaves.webp"
              alt="Argan nuts with argan leaves and blossom"
              width={490}
              height={280}
              sizes="(min-width: 768px) 260px, 280px"
              className="mx-auto h-auto w-full max-w-[280px]"
            />
          </div>
          <p
            className="text-[15px] leading-7 text-[#34483A] md:text-base md:leading-8"
            dangerouslySetInnerHTML={{ __html: `${data.intro1} ${data.intro2}` }}
          />
        </div>

        <div className="press-reveal rounded-[40px_16px] border border-[#C8D9B0] bg-[#E3EDD0]/85 px-5 pb-4 pt-6 md:rounded-[64px_20px] md:px-9">
          <p className="mb-4 font-serif text-2xl text-[#1E4A2F] md:text-3xl">
            {data.benefitsTitle}
          </p>
          <ItemGrid items={data.benefits} />
        </div>

        <div className="press-reveal mt-5 rounded-[16px_40px] border border-[#C8D9B0] bg-[#FBFCF4]/90 px-5 pb-4 pt-6 md:rounded-[20px_64px] md:px-9">
          <p className="mb-2 font-serif text-2xl text-[#1E4A2F] md:text-3xl">{data.importanceTitle}</p>
          <p className="mb-4 text-[15px] leading-relaxed text-[#34483A]">{data.importanceIntro}</p>
          <ItemGrid items={data.importancePoints} />
        </div>

        {/* CTA Link */}
        <div className="mt-7 text-center">
          <a
            href="https://untoday.org/argan-oil-and-the-importance-of-the-argan-tree-to-morocco/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="group inline-flex items-center justify-center gap-4 rounded-xl border border-[#C59A45] bg-[#1F452C] px-8 py-4 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#27563A] hover:shadow-lg motion-reduce:transform-none"
          >
            {data.cta}
            <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180">
              →
            </span>
          </a>
        </div>
      </article>
    </section>
  );
};

export default PressFeatureSection;
