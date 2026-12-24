import Link from 'next/link';
import { Building2, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { contactInfo } from '@/data/site';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const socials = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="section-navy border-t border-gold/15">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
              <Building2 className="text-gold" size={18} />
            </span>
            <span className="font-display text-lg tracking-[0.22em]">
              SHIVAM <span className="text-gold-gradient">ESTATE</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Crafting landmark residences since 2010. Where luxury meets legacy
            — one address at a time.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-gold transition-all hover:bg-gold/15 hover:shadow-gold-glow"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow">Quick Links</h4>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-foreground/75 transition-colors hover:text-gold-light"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm text-foreground/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="hover:text-gold-light">
                {contactInfo.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-gold-light">
                {contactInfo.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{contactInfo.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Working Hours</h4>
          <ul className="mt-5 space-y-3 text-sm text-foreground/75">
            {contactInfo.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-gold-light/80">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10 py-6">
        <p className="container-lux text-center text-xs tracking-[0.15em] text-muted">
          © {new Date().getFullYear()} SHIVAM ESTATE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
