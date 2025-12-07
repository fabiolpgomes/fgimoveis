
import React from 'react';
import type { Property, Filter, User } from '../types';
import PropertyCard from './PropertyCard';
import Filters from './Filters';
import { HomeIcon, CashIcon, PlusIcon } from './Icons';

interface PropertyListProps {
  properties: Property[];
  onSelectProperty: (id: string) => void;
  filters: Filter;
  setFilters: React.Dispatch<React.SetStateAction<Filter>>;
  cities: string[];
  countries?: string[];
  currentUser: User | null;
  onToggleFavorite: (propertyId: string) => void;
  onAdvertise: () => void;
}

const PropertyList: React.FC<PropertyListProps> = ({ properties, onSelectProperty, filters, setFilters, cities, countries = [], currentUser, onToggleFavorite, onAdvertise }) => {
  
  const handleFilterTransaction = (type: 'Venda' | 'Aluguel') => {
    setFilters(prev => ({ ...prev, transaction: type }));
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-white rounded-3xl p-8 mb-8 shadow-sm border border-gray-100 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Encontre o lugar perfeito</h2>
        <p className="text-gray-500 mb-8 max-w-2xl mx-auto">Explore as melhores opções de imóveis para você e sua família.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <button 
                onClick={() => handleFilterTransaction('Venda')}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 group ${filters.transaction === 'Venda' ? 'border-blue-500 bg-blue-50' : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'}`}
            >
                <div className={`p-4 rounded-full mb-3 ${filters.transaction === 'Venda' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors'}`}>
                    <HomeIcon className="h-8 w-8" />
                </div>
                <span className="text-lg font-bold text-gray-800">Quero Comprar</span>
                <span className="text-sm text-gray-500">Encontre seu novo lar</span>
            </button>

            <button 
                onClick={() => handleFilterTransaction('Aluguel')}
                 className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 group ${filters.transaction === 'Aluguel' ? 'border-purple-500 bg-purple-50' : 'border-gray-100 hover:border-purple-200 hover:bg-gray-50'}`}
            >
                <div className={`p-4 rounded-full mb-3 ${filters.transaction === 'Aluguel' ? 'bg-purple-500 text-white' : 'bg-purple-100 text-purple-600 group-hover:bg-purple-500 group-hover:text-white transition-colors'}`}>
                    <CashIcon className="h-8 w-8" />
                </div>
                <span className="text-lg font-bold text-gray-800">Quero Alugar</span>
                <span className="text-sm text-gray-500">Imóveis para locação</span>
            </button>

            <button 
                onClick={onAdvertise}
                className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-gray-100 hover:border-green-200 hover:bg-gray-50 transition-all duration-200 group"
            >
                <div className="p-4 rounded-full mb-3 bg-green-100 text-green-600 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    <PlusIcon className="h-8 w-8" />
                </div>
                <span className="text-lg font-bold text-gray-800">Quero Vender</span>
                <span className="text-sm text-gray-500">Anuncie seu imóvel</span>
            </button>
        </div>
      </div>

      <Filters filters={filters} setFilters={setFilters} cities={cities} countries={countries} />
      
      {properties.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {properties.map((prop) => (
            <PropertyCard 
              key={prop.id} 
              property={prop} 
              onSelectProperty={onSelectProperty}
              currentUser={currentUser}
              onToggleFavorite={onToggleFavorite}
              isFavorite={currentUser?.favoriteIds.includes(prop.id) ?? false}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 mt-8">
          <h2 className="text-2xl font-semibold text-gray-700">Nenhum imóvel encontrado</h2>
          <p className="text-gray-500 mt-2">Tente ajustar os filtros ou selecionar outra categoria acima.</p>
        </div>
      )}
    </div>
  );
};

export default PropertyList;
