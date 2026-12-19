"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export interface VideoFeature {
  step: string;
  title: string;
  desc: string;
}

export interface ProcessStep {
  image: string;
  title: string;
  desc: string;
}

export interface VideoSectionData {
  badge?: string;
  title?: string;
  titleHighlight?: string;
  subtitle?: string;
  videoSrcMp4?: string;
  videoSrcWebm?: string;
  poster?: string;
  features?: VideoFeature[];
  processSteps?: ProcessStep[];
}

interface ProductionVideoSectionProps {
  data?: VideoSectionData;
  lang?: string;
}

const defaultFeatures: VideoFeature[] = [
  {
    step: "01",
    title: "Hand-Selected Kernels",
    desc: "Sorted traditionally by Moroccan artisans for uncompromised purity.",
  },
  {
    step: "02",
    title: "100% Cold-Pressed",
    desc: "Mechanical extra-virgin extraction with zero chemicals or high heat.",
  },
  {
    step: "03",
    title: "Lab Tested & Certified",
    desc: "ECOCERT & USDA certified, supported by full COA, SDS, and MSDS documentation.",
  },
  {
    step: "04",
    title: "Shipped Worldwide",
    desc: "By DHL, FedEx & air/sea cargo with full international export compliance.",
  },
];

const ProductionVideoSection = ({ data, lang = "en" }: ProductionVideoSectionProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const title = data?.title || (lang === "ar" ? "شاهد مراحل إنتاج وتصدير زيت الأركان" : lang === "fr" ? "Découvrez Notre Processus de Production & d'Exportation" : "Watch Our Production & Export Journey");
  const subtitle = data?.subtitle || (lang === "ar" 
    ? "من انتقاء حبوب الأركان يدوياً إلى العصر الميكانيكي على البارد والفلترة وشحن الطلبات المعتمدة إلى جميع أنحاء العالم."
    : lang === "fr"
    ? "De la sélection manuelle des amandons au pressage à froid mécanique, à la filtration et à l'expédition certifiée dans le monde entier."
    : "From traditional hand-sorting of argan kernels to mechanical cold-pressing, laboratory filtration, and certified worldwide bulk delivery.");

  const features = data?.features && data.features.length > 0 ? data.features : defaultFeatures;

  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-background via-muted/30 to-background overflow-hidden relative">
      <div className="container-main relative z-10">
        {/* Header */}
        {(title || subtitle) && (
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            {title && (
              <h2 className="heading-section text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Video Player Box */}
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-border/80 bg-slate-950 group aspect-video">
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster={data?.poster || "/vedio/video-poster.webp"}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            >
              <source src={data?.videoSrcWebm || "/vedio/video.webm"} type="video/webm" />
              <source src={data?.videoSrcMp4 || "/vedio/video.mp4"} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Custom Play Overlay (visible when paused) */}
            {!isPlaying && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:bg-slate-950/30"
                aria-label="Play video"
              >
                <div className="relative">
                  <div className="absolute -inset-4 rounded-full bg-primary/30 animate-ping opacity-75 pointer-events-none" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    className="relative w-18 h-18 md:w-22 md:h-22 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200 focus:outline-none focus:ring-4 focus:ring-primary/40"
                    aria-label="Play video button"
                  >
                    <Play className="w-8 h-8 md:w-10 md:h-10 fill-current translate-x-0.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Highlights / Features Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="bg-card/70 backdrop-blur-sm border border-border/70 hover:border-primary/40 rounded-xl p-5 md:p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <h3 className="font-semibold text-foreground text-base md:text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps: from tree to kernel */}
        {data?.processSteps && data.processSteps.length > 0 && (
          <ol className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10 md:mt-14">
            {data.processSteps.map((step, idx) => (
              <li
                key={step.image}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(20%-1.2rem)] bg-card/70 border border-border/70 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-md hover:-translate-y-1"
              >
                <div className="relative aspect-square">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 start-3 w-10 h-10 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-md">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground text-base mb-1.5">{step.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default ProductionVideoSection;
