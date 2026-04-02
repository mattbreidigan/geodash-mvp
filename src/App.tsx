import MapView from './components/MapView';
import CityList from './components/CityList';
import { MapPin, LayoutDashboard, Database, Info, Users, Globe, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { City, dataService } from './services/dataService';

export default function App() {
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataService.getCities().then((data) => {
      setCities(data);
      setLoading(false);
    });
  }, []);

  const selectedCity = cities.find(c => c.id === selectedCityId);

  const handleCitySelect = (city: City) => {
    setSelectedCityId(city.id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium animate-pulse">Initializing Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">GeoDash MVP</h1>
              <p className="text-xs text-slate-500 font-medium">US Geospatial Analytics • Phase 1</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-4">
              <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</button>
              <button className="text-sm font-medium text-slate-400 cursor-not-allowed">Analytics</button>
              <button className="text-sm font-medium text-slate-400 cursor-not-allowed">Reports</button>
            </nav>
            <div className="h-6 w-px bg-slate-200"></div>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-all shadow-sm">
              Connect Database
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4"
          >
            <div className="bg-indigo-100 p-3 rounded-xl">
              <Globe className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Cities</p>
              <h3 className="text-2xl font-black text-slate-900">{cities.length}</h3>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4"
          >
            <div className="bg-emerald-100 p-3 rounded-xl">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Population</p>
              <h3 className="text-2xl font-black text-slate-900">
                {cities.reduce((acc, city) => acc + city.population, 0).toLocaleString()}
              </h3>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4"
          >
            <div className="bg-amber-100 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg. Population</p>
              <h3 className="text-2xl font-black text-slate-900">
                {Math.round(cities.reduce((acc, city) => acc + city.population, 0) / cities.length).toLocaleString()}
              </h3>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="h-[600px]">
              <CityList 
                cities={cities} 
                selectedCityId={selectedCityId} 
                onCitySelect={handleCitySelect} 
              />
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-indigo-600" />
                <h2 className="font-bold text-slate-800">Data Source</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Currently connected to <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-700 font-mono text-xs">usa_cities.json</code>.
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-50">
                  <span className="text-xs text-slate-500">Total Records</span>
                  <span className="text-xs font-bold text-slate-900">{cities.length} US Cities</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50">
                  <span className="text-xs text-slate-500">Last Sync</span>
                  <span className="text-xs font-bold text-slate-900">Real-time</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-[600px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
            >
              <MapView 
                cities={cities} 
                selectedCityId={selectedCityId} 
                onCitySelect={handleCitySelect} 
                onClearSelection={() => setSelectedCityId(null)}
              />
            </motion.div>
            
            {/* Detailed View Section */}
            <AnimatePresence mode="wait">
              {selectedCity ? (
                <motion.div
                  key={selectedCity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  <div className="md:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-indigo-100 p-3 rounded-xl">
                        <Globe className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{selectedCity.name}</h3>
                        <p className="text-sm text-slate-500 font-medium">Urban Center Profile</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>Coordinates: {selectedCity.lat.toFixed(4)}, {selectedCity.lng.toFixed(4)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-1 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-5 h-5 text-indigo-600" />
                      <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">Demographics</span>
                    </div>
                    <div className="space-y-1">
                      <div className="text-3xl font-black text-slate-900">
                        {selectedCity.population.toLocaleString()}
                      </div>
                      <p className="text-xs text-slate-500 font-medium italic">Total Estimated Population (2024)</p>
                    </div>
                  </div>

                  <div className="md:col-span-1 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-lg">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">Growth Index: High</span>
                    </div>
                    <button 
                      onClick={() => setSelectedCityId(null)}
                      className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-sm font-bold transition-all"
                    >
                      Clear Selection
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-slate-50 border-2 border-dashed border-slate-200 p-12 rounded-2xl flex flex-col items-center justify-center text-center"
                >
                  <MapPin className="w-12 h-12 text-slate-300 mb-4" />
                  <h3 className="text-lg font-bold text-slate-400">No City Selected</h3>
                  <p className="text-sm text-slate-400 max-w-xs mt-2">
                    Select a marker on the map or a city from the list to view detailed demographic analytics.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 py-8 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">© 2026 GeoDash MVP. Built for Phase 1 Scalability.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-indigo-600">Documentation</a>
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-indigo-600">API Reference</a>
            <a href="#" className="text-xs font-medium text-slate-400 hover:text-indigo-600">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
