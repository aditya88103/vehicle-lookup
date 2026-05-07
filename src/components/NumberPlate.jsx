import { motion } from 'framer-motion';
import { formatPlateDisplay } from '../utils/formatPlate';

const NumberPlate = ({ regNumber, isCommercial = false }) => {
  const displayNumber = formatPlateDisplay(regNumber);
  
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, type: 'spring' }}
      className="mb-6"
    >
      <div
        className={`
          relative mx-auto max-w-md rounded-lg shadow-xl overflow-hidden
          ${isCommercial ? 'bg-plate-yellow' : 'bg-white'}
          border-4 border-black
        `}
      >
        {/* Top Blue Strip */}
        <div className="bg-blue-600 h-2"></div>
        
        {/* Plate Content */}
        <div className="px-6 py-4 flex items-center justify-center gap-4">
          {/* IND Badge */}
          <div className="flex flex-col items-center">
            <div className="text-blue-600 text-xs font-bold">IND</div>
            <div className="text-2xl">🔵</div>
          </div>
          
          {/* Registration Number */}
          <div className="flex-1 text-center">
            <div
              className={`
                text-3xl md:text-4xl font-bold tracking-wider font-plate
                ${isCommercial ? 'text-black' : 'text-black'}
              `}
            >
              {displayNumber}
            </div>
          </div>
        </div>
        
        {/* Bottom Strip */}
        <div className="bg-blue-600 h-2"></div>
      </div>
    </motion.div>
  );
};

export default NumberPlate;
