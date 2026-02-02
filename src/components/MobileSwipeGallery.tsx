"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

interface MobileSwipeGalleryProps {
  photos: Photo[];
}

export const MobileSwipeGallery = ({ photos }: MobileSwipeGalleryProps) => {
    const [width, setWidth] = useState(0);
    const carousel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(carousel.current) {
            setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
        }
    }, []);

    return (
        <div className="md:hidden py-12 overflow-hidden">
             <h3 className="text-2xl font-serif text-center mb-6 uppercase tracking-widest text-accent animate-pulse">
                📸 Desliza para ver
            </h3>
            <motion.div 
                ref={carousel} 
                className="cursor-grab active:cursor-grabbing overflow-hidden p-4"
                whileTap={{ cursor: "grabbing" }}
            >
                <motion.div 
                    drag="x" 
                    dragConstraints={{ right: 0, left: -width }} 
                    className="flex gap-4"
                >
                    {photos.map((photo, index) => (
                        <motion.div 
                            key={index} 
                            className="relative min-w-[280px] h-[400px] rounded-3xl overflow-hidden shadow-xl border-4 border-white/10"
                            style={{ 
                                scale: 0.95,
                                opacity: 0.8 
                            }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Image 
                                src={photo.src} 
                                alt={photo.alt} 
                                fill 
                                className="object-cover pointer-events-none" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <p className="text-white font-bold text-lg drop-shadow-md border-l-4 border-accent pl-2">
                                    {photo.caption}
                                </p>
                            </div>
                            <div className="absolute top-4 right-4 bg-accent text-accent-content font-black w-8 h-8 rounded-full flex items-center justify-center shadow-lg transform rotate-12">
                                {index + 1}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};
