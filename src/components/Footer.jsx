import { Info } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">Disclaimer</p>
            <p className="text-blue-800">
              This application uses publicly available vehicle registration data from official 
              Indian government sources (Vahan Parivahan). Owner details are partially masked 
              for privacy. This tool is intended for informational purposes only. Data accuracy 
              depends on RTO records.
            </p>
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-6">
          © 2026 India Vehicle Lookup. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
