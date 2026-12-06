import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone, Hammer } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/919843973537?text=Hello%20Caaliber%20Construction%2C%20I%20would%20like%20a%20free%20quote.';

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-5 z-40 flex flex-col gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-500 text-white shadow-lift transition-colors hover:bg-primary-600"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lift transition-transform hover:scale-110"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </motion.a>
      </div>

      <a
        href="tel:+919843973537"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-primary-500 py-3.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-primary-600 md:hidden"
        aria-label="Call Caaliber Construction"
      >
        <Phone className="h-4 w-4" aria-hidden="true" /> Call Now — +91 98439 73537
      </a>
    </>
  );
}

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="relative inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-gradient shadow-lift">
              <Hammer className="h-9 w-9 text-white" />
              <motion.span
                className="absolute inset-0 rounded-3xl border-4 border-primary-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                style={{ borderTopColor: 'transparent', borderLeftColor: 'transparent' }}
              />
            </div>
            <p className="mt-5 font-heading text-lg font-bold text-primary-900">
              Caaliber<span className="text-primary-500"> Construction</span>
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">Building Excellence</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
