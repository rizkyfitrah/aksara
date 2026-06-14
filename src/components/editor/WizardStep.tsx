import { motion } from 'framer-motion'

export default function WizardStep({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
    >
      {children}
    </motion.div>
  )
}