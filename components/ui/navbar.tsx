'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, Building2 } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-gold/15 bg-[#0a0a0b]/70 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-lux flex h-16 items-center justify-between sm:h-20">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Shivam Estate home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
              <Building2 className="h-4.5 w-4.5 text-gold" size={18} />
            </span>
            <span className="font-display text-lg tracking-[0.22em] text-foreground sm:text-xl">
              SHIVAM <span className="text-gold-gradient">ESTATE</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative text-[13px] font-medium uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:text-gold-light"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-gold relative rounded-full px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.18em]"
            >
              <span className="btn-shimmer" aria-hidden />
              Enquire Now
            </Link>
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#0a0a0b]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-lg tracking-[0.22em]">
                SHIVAM <span className="text-gold-gradient">ESTATE</span>
              </span>
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl text-foreground transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-gold mt-4 inline-block rounded-full px-8 py-3 text-[13px] font-semibold uppercase tracking-[0.18em]"
                >
                  <span className="btn-shimmer" aria-hidden />
                  Enquire Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
