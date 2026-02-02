"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

interface ScrollGalleryProps {
  photos: Photo[];
}

export const ScrollGallery = ({ photos }: ScrollGalleryProps) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  const { t } = useLanguage();

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-neutral/10 rounded-3xl my-16 hidden md:block">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-4 p-4">
          <div className="flex-shrink-0 w-[400px] h-[500px] flex items-center justify-center">
             <h3 className="text-4xl md:text-6xl font-serif font-black text-accent uppercase writing-mode-vertical">
               {t.gallery.title}
             </h3>
          </div>
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group relative h-[500px] w-[400px] overflow-hidden rounded-2xl bg-neutral-900 border-4 border-base-content/10 shadow-2xl flex-shrink-0 perspective-1000"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${photo.src})`,
                }}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                 <p className="text-white text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                   {photo.caption}
                 </p>
              </div>
            </div>
          ))}
           <div className="flex-shrink-0 w-[200px] flex items-center justify-center">
             <span className="text-6xl animate-bounce">👉</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
