"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

interface Photo {
  src: string;
  alt: string;
  caption: string;
  span?: boolean;
}

interface NewspaperGalleryProps {
  photos: Photo[];
}

export const NewspaperGallery = ({ photos }: NewspaperGalleryProps) => {
  const { t } = useLanguage();

  return (
    <div className="w-full my-12 border-t-4 border-b-4 border-double border-neutral py-8">
      {/* Newspaper Section Title */}
      <div className="text-center mb-10">
        <h3 className="font-serif font-black text-3xl md:text-5xl uppercase tracking-tighter mb-2">
          {t.gallery.title}
        </h3>
        <p className="font-serif italic text-lg opacity-70 border-b border-neutral inline-block px-8 pb-1">
          Evidencia Fotográfica del Reportaje
        </p>
      </div>

      {/* Editorial Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`flex flex-col ${photo.span ? "md:col-span-2 lg:col-span-2" : ""}`}
          >
            {/* Image Frame - "Ink Border" style */}
            <div className="relative border-4 border-neutral bg-neutral p-1 shadow-[4px_4px_0px_rgba(0,0,0,0.2)] hover:shadow-[8px_8px_0px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300">
               {/* Aspect Ratio Container */}
               <div className={`relative w-full ${photo.span ? "aspect-[16/9]" : "aspect-[4/3]"} overflow-hidden grayscale-[20%] hover:grayscale-0 transition-all duration-500`}>
                 <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                  />
                  {/* Grain Overlay */}
                  <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none mix-blend-overlay"></div>
               </div>
            </div>

            {/* Editorial Caption */}
            <div className="mt-3 flex gap-3 items-start">
               <span className="font-serif font-bold text-accent text-2xl leading-none">
                 {index + 1}.
               </span>
               <p className="font-serif text-sm md:text-base leading-tight text-justify opacity-90 border-l-2 border-accent pl-3">
                 <span className="font-bold uppercase text-xs tracking-wider block mb-1 opacity-70">Fig. {index + 1}</span>
                 {photo.caption}
               </p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Bottom decorative separator */}
      <div className="mt-12 flex items-center justify-center gap-4 opacity-50">
         <div className="h-px bg-neutral flex-1"></div>
         <span className="text-xl">♦</span>
         <div className="h-px bg-neutral flex-1"></div>
      </div>
    </div>
  );
};
