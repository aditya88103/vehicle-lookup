import { useState, useEffect } from 'react';
import { Search, X, Clock } from 'lucide-react';
import { formatPlate } from '../utils/formatPlate';
import { getSearchHistory, clearSearchHistory } from '../utils/localStorage';
import toast from 'react-hot-toast';

const SearchBar = ({ onSearch, loading }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getSearchHistory());
  }, []);

  const handleInputChange = (e) => {
    const formatted = formatPlate(e.target.value);
    setInput(formatted);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSearch(input);
      // Refresh history after search
      setTimeout(() => {
        setHistory(getSearchHistory());
      }, 100);
    }
  };

  const handleHistoryClick = (regNumber) => {
    setInput(regNumber);
    onSearch(regNumber);
  };

  const handleClearHistory = () => {
    clearSearchHistory();
    setHistory([]);
    toast.success('Search history cleared');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 mb-8">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Enter vehicle number (e.g., MH12DE1234)"
            disabled={loading}
            className="w-full px-6 py-4 pr-32 text-lg font-medium border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
            style={{ fontSize: '16px' }} // Prevent iOS zoom
          />
          {input && !loading && (
            <button
              type="button"
              onClick={() => setInput('')}
              className="absolute right-24 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="hidden sm:inline">Searching...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">Search</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Example Text */}
      <p className="text-sm text-gray-500 mt-2 text-center">
        Example: MH12DE1234, DL3CAF0001, UP14AB1234
      </p>

      {/* Search History */}
      {history.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="font-medium">Recent Searches</span>
            </div>
            <button
              onClick={handleClearHistory}
              className="text-xs text-red-600 hover:text-red-700 font-medium"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((regNumber, index) => (
              <button
                key={index}
                onClick={() => handleHistoryClick(regNumber)}
                disabled={loading}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {regNumber}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
