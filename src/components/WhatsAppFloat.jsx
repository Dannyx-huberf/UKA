import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { company } from "../data/siteData";

// Uses the first company phone number. Change this if a different number
// is confirmed as the company's WhatsApp line. Format: country code + number.
const whatsappNumber = `234${company.phones[0].replace(/\D/g, "").replace(/^0/, "")}`;
const defaultMessage =
  "Hello UKA Energy Global Resources Ltd. I would like to make an enquiry about your marine surveying and consultancy services.";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 z-[120] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[min(310px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between bg-[#102b46] px-5 py-4 text-white">
              <div>
                <p className="font-semibold">UKA Energy Support</p>
                <p className="mt-1 text-xs text-white/70">Let's discuss your requirements</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp panel"
                className="rounded-full p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5">
              <p className="text-sm leading-6 text-slate-600">
                Need support with cargo claims, marine surveys or local correspondent services? Send our team a WhatsApp message.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1fb85a] focus:outline-none focus:ring-4 focus:ring-green-200"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close WhatsApp contact" : "Open WhatsApp contact"}
        aria-expanded={open}
        whileHover={reduceMotion ? undefined : { scale: 1.06 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-950/20 transition-colors hover:bg-[#1fb85a] focus:outline-none focus:ring-4 focus:ring-green-200"
      >
        {!open && <span className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-ping opacity-20" />}
        <span className="relative">{open ? <X size={23} /> : <MessageCircle size={26} />}</span>
      </motion.button>
    </div>
  );
}
