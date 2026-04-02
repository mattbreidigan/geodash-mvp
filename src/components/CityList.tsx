import { City } from '../services/dataService';
import { Users, MapPin, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

interface CityListProps {
  cities: City[];
  selectedCityId: number | null;
  onCitySelect: (city: City) => void;
}

export default function CityList({ cities, selectedCityId, onCitySelect }: CityListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (selectedCityId && selectedRef.current) {
      selectedRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [selectedCityId]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50 space-y-3">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-indigo-600" />
          City Directory
        </h2>
        
        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text"
            placeholder="Search cities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-md transition-colors"
            >
              <X className="w-3 h-3 text-slate-400" />
            </button>
          )}
        </div>
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredCities.length > 0 ? (
            filteredCities.map((city) => (
              <motion.button
                key={city.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                ref={selectedCityId === city.id ? selectedRef : null}
                onClick={() => onCitySelect(city)}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                  selectedCityId === city.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-bold text-sm">{city.name}</span>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Users className={`w-3 h-3 ${selectedCityId === city.id ? 'text-indigo-200' : 'text-slate-400'}`} />
                    <span className={`text-[10px] font-medium ${selectedCityId === city.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                      {city.population.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full transition-all ${
                  selectedCityId === city.id ? 'bg-white scale-125' : 'bg-slate-200 group-hover:bg-indigo-300'
                }`} />
              </motion.button>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center"
            >
              <p className="text-xs font-medium text-slate-400">No cities found matching "{searchTerm}"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
