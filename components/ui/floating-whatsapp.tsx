'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { contactInfo } from '@/data/site';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={contactInfo.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-[#111114]/90 text-gold shadow-gold-glow backdrop-blur-md transition-transform hover:scale-110"
    >
      <MessageCircle size={24} />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/20" />
    </motion.a>
  );
}
