import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

interface Photo {
  src: string;
  alt: string;
  caption: string;
  span?: boolean; 
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export const PhotoGallery = ({ photos }: PhotoGalleryProps) => {
  const { t } = useLanguage();
  return (
    <div className="py-12 border-t border-b border-white/10 my-12 bg-base-300/30 rounded-3xl p-6">
      <h3 className="text-2xl font-serif text-center mb-8 uppercase tracking-widest text-accent">
        {t.gallery.title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[300px]">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative group rounded-xl overflow-hidden border border-white/5 bg-neutral ${photo.span ? 'md:col-span-2' : ''}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white text-sm font-medium border-l-2 border-accent pl-2">
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
