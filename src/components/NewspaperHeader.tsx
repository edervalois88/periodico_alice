import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { RotatingText } from "@/components/RotatingText";

export const NewspaperHeader = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full mb-12">
      {/* Top Meta Strip */}
      <div className="border-b-2 border-base-content mb-2 pb-1 flex justify-between items-center text-[10px] md:text-xs font-serif uppercase tracking-widest opacity-60">
        <span>{t.header.edition}</span>
        <span>• {t.header.vol} •</span>
        <span>$5.00 MXN</span>
      </div>

      {/* Main Title Masthead */}
      <div className="border-b-4 border-base-content pb-6 relative text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-black text-center text-base-content leading-[0.85] tracking-tighter uppercase"
          style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}
        >
          {t.header.title_part2}
        </motion.h1>
         
         <div className="absolute -top-4 -right-4 hidden md:block rotate-12 group cursor-pointer z-50">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 15 }}
              className="bg-accent text-white rounded-full w-28 h-28 flex items-center justify-center shadow-[5px_5px_15px_rgba(0,0,0,0.3)] border-4 border-white outline outline-1 outline-black/10 relative"
            >
               {/* Glossy reflection */}
               <div className="absolute top-2 left-4 w-8 h-4 bg-white/30 rounded-full -rotate-45 blur-[1px]"></div>
               
               <div className="border border-white/30 rounded-full w-20 h-20 flex items-center justify-center">
                   <span className="text-xs text-center font-black leading-tight tracking-widest drop-shadow-md">
                     EDICIÓN<br/>ESCOLAR<br/>2026
                   </span>
               </div>
            </motion.div>
         </div>
      </div>

      {/* Dynamic Sub-header Strip */}
      <div className="flex flex-col md:flex-row justify-center items-center py-3 border-b double-border gap-2 md:gap-4 bg-base-200/50 mt-1">
          <span className="font-serif italic text-accent text-lg">{t.header.report_label}</span>
          <RotatingText 
            words={t.header.rotating_words} 
            className="text-xs md:text-base tracking-[0.2em] font-bold text-base-content text-center"
          />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center mt-10 relative"
      >
        <div className="inline-block relative group">
           {/* Animated decorative sparks/glow around the name */}
           <div className="absolute -inset-1 bg-gradient-to-r from-accent via-secondary to-accent rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-xy"></div>
           
           <div className="relative border-y-2 border-base-content/10 bg-base-100 py-4 px-10 md:px-16 shadow-2xl hover:scale-105 transition-transform duration-300">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-base-100 px-3 text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent font-black">
                   {t.header.subtitle_prefix}
                </span>
                
                <h2 className="font-serif font-black text-2xl md:text-4xl text-base-content tracking-tight select-none">
                  Alice Luna Valois Del Valle
                </h2>
                
                {/* Animated underline */}
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-accent group-hover:w-3/4 transition-all duration-500"></span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};
