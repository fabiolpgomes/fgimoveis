
import React from 'react';
import type { Filter } from '../types';

interface FiltersProps {
  filters: Filter;
  setFilters: React.Dispatch<React.SetStateAction<Filter>>;
  countries: string[];
  cities: string[];
}

const COMMON_TYPES = ['Casa', 'Apartamento', 'Terreno', 'Loja', 'Prédio', 'Sítio'];

const Filters: React.FC<FiltersProps> = ({ filters, setFilters, countries, cities }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: (name === 'minPrice' || name === 'maxPrice' || name === 'minArea' || name === 'maxArea') ? Number(value) : value,
    }));
  };

  const handleTransactionChange = (value: string) => {
    setFilters(prev => ({ ...prev, transaction: value as any }));
  };

  const formatCurrency = (value: number) => {
      // Simple logic to show symbol based on likely currency, tough real implementation would need currency field in Property
      return `R$ ${value.toLocaleString('pt-BR')}`;
  };
  
  const formatArea = (value: number) => `${value} m²`;

  const selectClass = "mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm rounded-xl transition-shadow";
  const labelClass = "block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1";

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      
      {/* Transaction Toggle */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 p-1 rounded-lg inline-flex">
           <button 
             onClick={() => handleTransactionChange('all')}
             className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filters.transaction === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
           >
             Todos
           </button>
           <button 
             onClick={() => handleTransactionChange('Venda')}
             className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filters.transaction === 'Venda' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
           >
             Comprar
           </button>
           <button 
             onClick={() => handleTransactionChange('Aluguel')}
             className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filters.transaction === 'Aluguel' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
           >
             Alugar
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
         {/* Filter by Country */}
         <div>
          <label className={labelClass}>País</label>
           <select name="country" value={filters.country} onChange={handleInputChange} className={selectClass}>
              {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>

        {/* Filter by State/City */}
        <div>
          <label className={labelClass}>Cidade</label>
           <select name="city" value={filters.city} onChange={handleInputChange} className={selectClass}>
              {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Filter by Type */}
        <div>
          <label className={labelClass}>Tipo de Imóvel</label>
          <select name="type" value={filters.type} onChange={handleInputChange} className={selectClass}>
            <option value="all">Todos</option>
            {COMMON_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Filter by Price */}
        <div>
            <label className={labelClass}>Preço Máximo</label>
            <div className="mt-1 relative rounded-md shadow-sm">
                <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleInputChange} className={selectClass} />
            </div>
             <div className="mt-2">
                 <input type="range" name="maxPrice" min="0" max="5000000" step="50000" value={filters.maxPrice} onChange={handleInputChange} className="w-full accent-blue-600 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer" />
             </div>
        </div>
        
        {/* Filter by Area - Moved to full width row if needed or kept compact */}
        <div className="md:col-span-2 lg:col-span-4 border-t pt-4 mt-2">
           <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="w-full sm:w-1/2">
                    <label className={labelClass}>Faixa de Preço ({formatCurrency(filters.minPrice)} - {formatCurrency(filters.maxPrice)})</label>
                    <div className="flex items-center space-x-4">
                        <input type="range" name="minPrice" min="0" max="5000000" step="50000" value={filters.minPrice} onChange={handleInputChange} className="w-full accent-blue-600 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer" />
                        <input type="range" name="maxPrice" min="0" max="5000000" step="50000" value={filters.maxPrice} onChange={handleInputChange} className="w-full accent-blue-600 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
                <div className="w-full sm:w-1/2">
                    <label className={labelClass}>Área ({formatArea(filters.minArea)} - {formatArea(filters.maxArea)})</label>
                    <div className="flex items-center space-x-4">
                        <input type="range" name="minArea" min="0" max="1000" step="10" value={filters.minArea} onChange={handleInputChange} className="w-full accent-blue-600 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer" />
                        <input type="range" name="maxArea" min="0" max="1000" step="10" value={filters.maxArea} onChange={handleInputChange} className="w-full accent-blue-600 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Filters;
