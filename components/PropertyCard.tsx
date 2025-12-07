
import React from 'react';
import type { Property, User } from '../types';
import { LocationMarkerIcon, CashIcon, ArrowsExpandIcon, BedIcon, BathIcon, HeartIcon } from './Icons';

interface PropertyCardProps {
  property: Property;
  onSelectProperty: (id: string) => void;
  currentUser: User | null;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelectProperty, currentUser, isFavorite, onToggleFavorite }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(property.id);
  }

  return (
    <div 
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      onClick={() => onSelectProperty(property.id)}
    >
      <div className="relative overflow-hidden">
        <img src={property.images[0]} alt={property.title} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" />
        
        <div className="absolute top-3 left-3 flex space-x-2">
            <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">{property.type}</span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full shadow-sm text-white ${property.transaction === 'Aluguel' ? 'bg-purple-500/90' : 'bg-blue-500/90'}`}>
                {property.transaction}
            </span>
        </div>
        
        {currentUser && (
            <button 
                onClick={handleFavoriteClick}
                className="absolute top-3 right-3 bg-white/80 backdrop-blur-md p-2 rounded-full text-red-500 hover:bg-white transition-all shadow-sm"
                aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
                <HeartIcon className={`h-5 w-5 ${isFavorite ? 'fill-current' : 'stroke-current'}`} />
            </button>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="text-gray-900 text-lg font-bold truncate mb-1">{property.title}</h3>
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <LocationMarkerIcon className="h-4 w-4 mr-1 text-gray-400" />
          <span className="truncate">{property.city}, {property.country}</span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
            <div className="text-gray-900 font-bold text-xl">
            {formatPrice(property.price)}
            {property.transaction === 'Aluguel' && <span className="text-sm font-normal text-gray-500">/mês</span>}
            </div>
        </div>

        <div className="flex justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex items-center gap-1"><ArrowsExpandIcon className="h-4 w-4 text-gray-400" /> {property.area} m²</div>
          {property.type !== 'Terreno' && property.type !== 'Loja' && (
            <>
              <div className="flex items-center gap-1"><BedIcon className="h-4 w-4 text-gray-400" /> {property.bedrooms}</div>
              <div className="flex items-center gap-1"><BathIcon className="h-4 w-4 text-gray-400" /> {property.bathrooms}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
