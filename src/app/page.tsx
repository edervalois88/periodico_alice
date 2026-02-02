"use client";

import { NewspaperHeader } from "@/components/NewspaperHeader";
import { ArticleSection } from "@/components/ArticleSection";
import { NewspaperGallery } from "@/components/NewspaperGallery";
import { ThemeAndLangController } from "@/components/ThemeAndLangController";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { InteractiveQuiz } from "@/components/InteractiveQuiz";

const MuseumContent = () => {
  const { t } = useLanguage();
  
  const galleryPhotos = [
    {
      src: "/images/vitral.jpg",
      alt: "Alice frente al vitral",
      caption: t.gallery.captions.vitral,
      span: true
    },
    {
      src: "/images/vitrina_mesa.jpg",
      alt: "Colección de Billetes",
      caption: t.gallery.captions.billetes,
    },
    {
      src: "/images/alice_neon.jpg",
      alt: "Arte Neón",
      caption: t.gallery.captions.neon,
    },
    {
      src: "/images/acta_constitutiva.jpg",
      alt: "Acta Constitutiva",
      caption: t.gallery.captions.acta,
    },
    {
      src: "/images/alice_vitrinas.jpg",
      alt: "Explorando la historia",
      caption: t.gallery.captions.vitrinas,
    },
    {
      src: "/images/camino_banco.jpg",
      alt: "Historia del Banco",
      caption: t.gallery.captions.camino,
    },
    {
      src: "/images/alice_touchscreen.jpg",
      alt: "Interactividad",
      caption: t.gallery.captions.touchscreen,
    }
  ];

  return (
    <main className="min-h-screen bg-base-100 text-base-content overflow-hidden relative selection:bg-accent selection:text-white">
      {/* Texture overlay for old paper feel */}
      <div className="fixed inset-0 pointer-events-none opacity-50 z-0 mix-blend-multiply" style={{ backgroundImage: "url('/images/paper-grain.png')" }}></div>

      {/* Elegant minimalist language toggle */}
      <div className="fixed top-4 right-4 z-[9999]">
         <ThemeAndLangController /> 
      </div>
      
      {/* Top border strip */}
      <div className="h-4 w-full border-b-4 border-double border-neutral mb-8 bg-neutral text-neutral-content flex items-center justify-between px-4 text-xs font-serif tracking-widest uppercase">
         <span>Museo Banco de México</span>
         <span>Investigación Escolar 2026</span>
         <span>Alice Luna Valois</span>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 relative z-10">
        <NewspaperHeader />

        {/* Hero Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full aspect-[21/9] rounded-sm overflow-hidden mb-16 shadow-[10px_10px_0px_rgba(0,0,0,0.8)] border-4 border-neutral group"
        >
           {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/images/banco.png" 
            alt="La Gran Bóveda del Banco" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 sepia-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-0 left-0 p-8">
            <h2 className="text-3xl md:text-5xl font-serif font-black text-white mb-2 drop-shadow-lg uppercase tracking-tighter">
              {t.hero.title}
            </h2>
            <p className="text-xl text-white/90 max-w-2xl drop-shadow-md font-serif italic border-l-4 border-accent pl-4">
              {t.hero.description}
            </p>
          </div>
        </motion.div>

        <ArticleSection 
          title={t.sections.intro.title}
          imageSrc="/images/frase_banco.png"
          imageCaption={t.sections.intro.imageCaption}
        >
          <p className="mb-4 font-serif text-lg leading-relaxed">
            <span className="text-7xl font-black text-accent mr-3 float-left leading-none">{t.sections.intro.p1_start}</span>
            {t.sections.intro.p1_rest}
          </p>
          <p className="font-serif text-lg leading-relaxed">
            {t.sections.intro.p2}
          </p>
        </ArticleSection>

        <ArticleSection 
          title={t.sections.money.title} 
          reverse
          imageSrc="/images/familia_g.jpg"
          imageCaption={t.sections.money.imageCaption}
        >
          <p className="mb-4 font-serif text-lg leading-relaxed">
            {t.sections.money.p1}
          </p>
          <p className="font-serif text-lg leading-relaxed">
            {t.sections.money.p2}
          </p>
        </ArticleSection>

        {/* Highlight Quote with Reveal Animation */}
        <div className="my-16 py-8 px-12 border-y-2 border-neutral relative text-center bg-neutral/5">
          <span className="text-6xl text-accent absolute top-0 left-10 -translate-y-1/2 bg-base-100 px-2 font-serif">“</span>
          <p className="text-2xl md:text-4xl font-serif font-bold text-neutral leading-tight italic">
            {t.quote}
          </p>
          <span className="text-6xl text-accent absolute bottom-0 right-10 translate-y-1/2 bg-base-100 px-2 font-serif">”</span>
        </div>

        <ArticleSection 
          title={t.sections.interactive.title} 
          imageSrc="/images/mapa_interactivo.jpg"
          imageCaption={t.sections.interactive.imageCaption}
        >
          <p className="mb-4 font-serif text-lg leading-relaxed">
            {t.sections.interactive.p1}
          </p>
          <p className="font-serif text-lg leading-relaxed">
            {t.sections.interactive.p2}
          </p>
        </ArticleSection>

        <NewspaperGallery photos={galleryPhotos} />

        <InteractiveQuiz />

        <div className="bg-gradient-to-br from-base-200 to-base-100 p-8 rounded-2xl shadow-xl border border-base-content/5 mt-16 text-center">
          <h2 className="text-3xl font-serif font-bold text-accent mb-6">{t.prose.reflectionTitle}</h2>
          <p className="text-lg text-base-content/80 leading-relaxed max-w-3xl mx-auto">
            {t.prose.reflection}
          </p>
          <div className="mt-8 pt-8 border-t border-base-content/10 flex flex-col items-center">
             <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-2xl mb-2 animate-bounce">📸</div>
             <p className="font-bold text-base-content">{t.prose.authorParams} Alice Luna Valois Del Valle</p>
             <p className="text-sm text-accent">{t.prose.grade}</p>
          </div>
        </div>

      </div>
       {/* Footer */}
       <footer className="bg-neutral py-8 mt-12 border-t border-accent/30 text-center">
          <p className="text-neutral-content text-sm">{t.footer}</p>
        </footer>
    </main>
  );
};

export default function Home() {
  return (
    <LanguageProvider>
      <MuseumContent />
    </LanguageProvider>
  );
}
