"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveQuiz = () => {
    const [flipped, setFlipped] = useState(false);
    const { t } = useLanguage();
    
    return (
        <div className="flex justify-center my-16 px-4 perspective-1000">
            <motion.div 
                className="relative w-full max-w-[300px] aspect-square cursor-pointer active:scale-95 transition-transform"
                onClick={() => setFlipped(!flipped)}
                initial={false}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div className="absolute inset-0 bg-accent text-accent-content rounded-full flex flex-col items-center justify-center p-8 shadow-2xl backface-hidden border-8 border-double border-white/20">
                    <span className="text-5xl md:text-6xl mb-4 animate-bounce">💡</span>
                    <h3 className="text-xl md:text-2xl font-black text-center uppercase tracking-tighter leading-none">
                        {t.quiz.question}
                    </h3>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.2em] bg-black/20 px-3 py-1 rounded-full animate-pulse font-bold">
                        {t.quiz.click_hint}
                    </p>
                </div>

                {/* Back */}
                <div 
                    className="absolute inset-0 bg-neutral text-neutral-content rounded-full flex flex-col items-center justify-center p-8 shadow-2xl backface-hidden border-8 border-double border-accent/50"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <p className="text-center text-sm md:text-base font-serif font-medium leading-relaxed overflow-y-auto max-h-full scrollbar-hide">
                        {t.quiz.answer}
                    </p>
                    <span className="text-3xl mt-2">🏦</span>
                </div>
            </motion.div>
        </div>
    );
};
