import { Car } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <div className="bg-primary p-3 rounded-xl">
            <Car className="w-8 h-8 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">
              India Vehicle Lookup
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Instant vehicle registration details
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
