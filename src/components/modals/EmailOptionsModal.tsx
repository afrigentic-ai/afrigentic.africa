import { X, Mail, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface EmailOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEmailApp: () => void;
  onWriteOnSite: () => void;
}

export function EmailOptionsModal({
  isOpen,
  onClose,
  onOpenEmailApp,
  onWriteOnSite,
}: EmailOptionsModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[210] flex items-center justify-center p-4"
        style={{ background: "rgba(62, 44, 24, 0.7)", backdropFilter: "blur(8px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Email options"
          className="w-full max-w-md rounded-2xl bg-card border border-border p-6 shadow-2xl"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-semibold text-foreground">Get in Touch</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="h-10 w-10 rounded-lg border border-border hover:border-border text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-muted-foreground mb-6">
            How would you like to reach us?
          </p>

          <div className="space-y-3">
            <button
              onClick={onOpenEmailApp}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-border text-foreground hover:bg-accent hover:text-white font-medium transition-all duration-200"
            >
              <Mail size={20} />
              Open Email App
            </button>

            <button
              onClick={onWriteOnSite}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-accent text-foreground hover:bg-border font-medium transition-all duration-200"
            >
              <MessageSquare size={20} />
              Write Email on Site
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
