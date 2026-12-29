import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/97142800334?text=Hello%20Mittura%2C%20I%20would%20like%20to%20inquire%20about%20a%20project.";

export default function FloatingWhatsApp() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mittura on WhatsApp"
      initial={reduce ? false : { opacity: 0, y: 16, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-7 z-40 inline-flex items-center justify-center text-[#25D366] hover:scale-110 transition-transform duration-300 drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)] select-none"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-9 h-9 sm:w-10 sm:h-10"
      >
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.8 14.11c-.25.7-1.44 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.07-1.32-5.07-4.41-5.22-4.61-.15-.2-1.25-1.66-1.25-3.17s.79-2.25 1.07-2.55c.28-.31.61-.39.81-.39.2 0 .41.01.59.01.19 0 .45-.07.7.54.25.62.86 2.11.94 2.26.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.36 2.46 1.51.31.15.49.13.67-.08.18-.2.77-.9.97-1.21.21-.31.41-.26.69-.15.28.1 1.79.84 2.09 1 .31.15.51.23.59.35.07.13.07.74-.18 1.44z" />
      </svg>
    </motion.a>
  );
}
