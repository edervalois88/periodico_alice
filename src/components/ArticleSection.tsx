"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MagicCard } from "@/components/MagicCard";

interface ArticleSectionProps {
  title: string;
  children: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  reverse?: boolean; // If true, image on left
}

export const ArticleSection = ({ title, children, imageSrc, imageAlt, imageCaption, reverse = false }: ArticleSectionProps) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 mb-16 items-start`}
    >
      <div className="flex-1 space-y-4">
        <h2 className="text-3xl font-serif font-bold text-accent border-l-4 border-white pl-4 mb-4">
          {title}
        </h2>
        <div className="prose prose-lg prose-invert text-base-content/80 font-sans leading-relaxed text-justify">
          {children}
        </div>
      </div>

      {imageSrc && (
        <div className="flex-1 w-full lg:max-w-[500px] shrink-0 perspective-1000">
          <MagicCard className="w-full">
            <div className="relative group overflow-hidden rounded-xl border-4 border-accent/20 shadow-[0_0_30px_rgba(234,179,8,0.2)] bg-black">
              <div className="aspect-[4/3] relative">
               <Image 
                src={imageSrc} 
                alt={imageAlt || ""} 
                fill
                className="object-cover"
              />
            </div>
            {imageCaption && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-3 border-t border-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-sm text-center text-white/90 font-medium">
                  {imageCaption}
                </p>
              </div>
            )}
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-accent z-10" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-accent z-10" />
            </div>
          </MagicCard>
        </div>
      )}
    </motion.section>
  );
};
