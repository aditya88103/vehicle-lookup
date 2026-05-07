import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const StatusBadge = ({ status, label }) => {
  const getStatusConfig = () => {
    const statusLower = status?.toLowerCase() || '';
    
    if (statusLower === 'valid' || statusLower === 'active' || statusLower === 'not blacklisted' || statusLower === 'issued') {
      return {
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: CheckCircle,
        iconColor: 'text-green-600',
      };
    }
    
    if (statusLower === 'expired' || statusLower === 'cancelled' || statusLower === 'blacklisted') {
      return {
        color: 'bg-red-100 text-red-800 border-red-200',
        icon: XCircle,
        iconColor: 'text-red-600',
      };
    }
    
    if (statusLower.includes('expiring') || statusLower.includes('pending')) {
      return {
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        icon: AlertCircle,
        iconColor: 'text-yellow-600',
      };
    }
    
    return {
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: Info,
      iconColor: 'text-blue-600',
    };
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${config.color}`}
    >
      <Icon className={`w-4 h-4 ${config.iconColor}`} />
      <span>{label || status}</span>
    </motion.div>
  );
};

export default StatusBadge;
