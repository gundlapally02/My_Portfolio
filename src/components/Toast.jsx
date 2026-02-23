import { motion } from "framer-motion";

export default function Toast({ message, type }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className={`
        fixed bottom-6 right-6 px-6 py-3 rounded-xl shadow-lg z-[999]
        ${type === "success" ? "bg-green-600" : "bg-red-600"} 
        text-white font-semibold text-lg
      `}
    >
      {message}
    </motion.div>
  );
}
