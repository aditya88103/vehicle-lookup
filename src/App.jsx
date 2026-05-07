import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import VehicleCard from './components/VehicleCard';
import SkeletonLoader from './components/SkeletonLoader';
import ErrorCard from './components/ErrorCard';
import Footer from './components/Footer';
import { useVehicleSearch } from './hooks/useVehicleSearch';

function App() {
  const { loading, error, vehicleData, searchVehicle, resetSearch } = useVehicleSearch();

  const handleSearch = (regNumber) => {
    searchVehicle(regNumber);
  };

  const handleRetry = () => {
    resetSearch();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '10px',
            padding: '12px 20px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <Header />

      <main className="py-8 px-4">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && <SkeletonLoader />}

        {error && !loading && (
          <ErrorCard message={error} onRetry={handleRetry} />
        )}

        {vehicleData && !loading && !error && (
          <VehicleCard data={vehicleData} />
        )}

        {!loading && !error && !vehicleData && (
          <div className="text-center py-12">
            <div className="inline-block p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-6xl mb-4">🚗</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Search for a Vehicle
              </h2>
              <p className="text-gray-600 max-w-md">
                Enter an Indian vehicle registration number above to get instant details 
                including owner info, RTO data, insurance status, and more.
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
