import { motion } from 'framer-motion';

const DetailRow = ({ icon: Icon, label, value, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0"
    >
      <div className="flex-shrink-0 mt-0.5">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-600 mb-0.5">{label}</p>
        <p className="text-base font-medium text-gray-900 break-words">{value || 'N/A'}</p>
      </div>
    </motion.div>
  );
};

export default DetailRow;
