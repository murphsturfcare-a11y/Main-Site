'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { locations } from '@/data/locations';

// Area pages show that area's own number; every other page shows the main line.
const MAIN_PHONE = '951-331-3300';

function phoneForPath(pathname: string | null): string {
  const [section, slug] = (pathname ?? '').split('/').filter(Boolean);
  if (section !== 'locations' && section !== 'commercial-turf-cleaning') return MAIN_PHONE;
  return locations.find((location) => location.slug === slug)?.phone ?? MAIN_PHONE;
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const phone = phoneForPath(usePathname());

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const linkClass = `font-body text-sm font-medium transition-colors duration-300 hover:text-forest ${
    'text-charcoal'
  }`;

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        'bg-white shadow-md'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8"
        aria-label="Main navigation"
      >
        {/* ---- Logo ---- */}
        <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
          <Link
            href="/"
            className="flex items-center gap-2 transition-colors duration-300"
            aria-label="Murphy's Turf — Home"
          >
            <Image
              src="/images/logo.avif"
              alt="Murphy's Turf"
              width={80}
              height={80}
              className="w-20 h-20 object-contain"
            />
          </Link>
        </motion.div>

        {/* ---- Desktop nav ---- */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          <Link href="/" className={linkClass}>
            Home
          </Link>

          <Link href="/services" className={linkClass}>
            Services
          </Link>

          <Link href="/commercial-turf-cleaning" className={linkClass}>
            Commercial
          </Link>

          <Link href="/locations" className={linkClass}>
            Locations
          </Link>

          <Link href="/blog" className={linkClass}>
            Blog
          </Link>
        </div>

        {/* ---- Desktop CTA ---- */}
        <div className="hidden lg:flex lg:items-center lg:gap-5">
          <a
            href={`tel:${phone.replace(/\D/g, '')}`}
            className="inline-flex items-center gap-2 whitespace-nowrap font-body text-lg font-bold text-forest hover:text-forest-dark transition-colors duration-200"
            aria-label={`Call ${phone}`}
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {phone}
          </a>
          <Link
            href="/locations"
            className="inline-flex whitespace-nowrap bg-sage text-forest-dark px-5 py-2.5 rounded-lg font-semibold hover:bg-sage-light transition-colors duration-200"
          >
            Get Free Quote
          </Link>
        </div>

        {/* ---- Mobile hamburger ---- */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className={`lg:hidden transition-colors duration-300 ${
            'text-charcoal'
          }`}
          aria-label="Open menu"
        >
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {/* ================================================================ */}
      {/*  Mobile drawer                                                    */}
      {/* ================================================================ */}

      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              aria-hidden="true"
              onClick={closeDrawer}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className="flex items-center gap-2 text-forest"
                  aria-label="Murphy's Turf — Home"
                >
                  <Image
                    src="/images/logo.avif"
                    alt="Murphy's Turf"
                    width={64}
                    height={64}
                    className="w-16 h-16 object-contain"
                  />
                </Link>

                <button
                  type="button"
                  onClick={closeDrawer}
                  className="text-charcoal-light hover:text-charcoal transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Drawer body */}
              <div className="overflow-y-auto h-[calc(100%-73px)] px-5 py-4">
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className="block py-3 font-body text-base font-medium text-charcoal transition-colors hover:text-forest"
                >
                  Home
                </Link>

                <Link
                  href="/services"
                  onClick={closeDrawer}
                  className="block py-3 font-body text-base font-medium text-charcoal transition-colors hover:text-forest"
                >
                  Services
                </Link>

                <Link
                  href="/commercial-turf-cleaning"
                  onClick={closeDrawer}
                  className="block py-3 font-body text-base font-medium text-charcoal transition-colors hover:text-forest"
                >
                  Commercial
                </Link>

                <Link
                  href="/locations"
                  onClick={closeDrawer}
                  className="block py-3 font-body text-base font-medium text-charcoal transition-colors hover:text-forest"
                >
                  Locations
                </Link>

                <Link
                  href="/blog"
                  onClick={closeDrawer}
                  className="block py-3 font-body text-base font-medium text-charcoal transition-colors hover:text-forest"
                >
                  Blog
                </Link>

                {/* CTA */}
                <Link
                  href="/locations"
                  onClick={closeDrawer}
                  className="mt-6 block text-center bg-sage text-forest-dark px-5 py-3 rounded-lg font-semibold hover:bg-sage-light transition-colors duration-200"
                >
                  Get Free Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
