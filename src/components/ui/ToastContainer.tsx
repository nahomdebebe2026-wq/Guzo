import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useGuzo } from '../../hooks/useGuzoStore';

export function ToastContainer() {
  const { toasts, dismissToast } = useGuzo();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon =
            toast.tone === 'success'
              ? CheckCircle2
              : toast.tone === 'warning'
              ? AlertTriangle
              : Info;
          const iconColor =
            toast.tone === 'success'
              ? 'text-[#1A362B] dark:text-emerald-400'
              : toast.tone === 'warning'
              ? 'text-[#C25E3A]'
              : 'text-[#1C1E1C] dark:text-[#F4EFE6]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-[#FAF7F2] dark:bg-[#1C241F] border border-[#1C1E1C]/12 dark:border-[#F4EFE6]/12 px-4 py-3.5 shadow-lg"
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} strokeWidth={1.75} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1C1E1C] dark:text-[#F4EFE6]">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="text-xs text-[#1C1E1C]/70 dark:text-[#F4EFE6]/70 mt-0.5 truncate">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-lg text-[#1C1E1C]/50 hover:text-[#1C1E1C] dark:text-[#F4EFE6]/50 dark:hover:text-[#F4EFE6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A]"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
