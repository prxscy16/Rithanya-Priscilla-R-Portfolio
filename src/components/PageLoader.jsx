import { motion, AnimatePresence } from 'framer-motion';

/**
 * Editorial page loading curtain featuring the RP. monogram and hairline sweep.
 */
export default function PageLoader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#4A1028] text-[#F8F1E9] overflow-hidden"
        >
          <div className="editorial-grain pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-[#A34B68]/25 blur-[110px]" />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-[#F8F1E9]"
            >
              RP<span className="text-[#E8CFCF]">.</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-3 text-[11px] uppercase tracking-[0.35em] text-[#E8CFCF]"
            >
              Rithanya Priscilla
            </motion.p>

            <div className="mt-8 h-[1px] w-44 overflow-hidden bg-[#E8CFCF]/20">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#A34B68] via-[#E8CFCF] to-[#F8F1E9]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
