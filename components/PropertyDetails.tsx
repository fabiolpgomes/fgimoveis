
import React, { useState } from 'react';
import type { Property, User } from '../types';
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon, LocationMarkerIcon, CashIcon, ArrowsExpandIcon, BedIcon, BathIcon, GarageIcon, PhoneIcon, MailIcon, WhatsAppIcon, HeartIcon } from './Icons';

interface PropertyDetailsProps {
  property: Property | null;
  onBack: () => void;
  currentUser: User | null;
  onToggleFavorite: (propertyId: string) => void;
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property, onBack, currentUser, onToggleFavorite }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-semibold">Imóvel não encontrado</h2>
        <button onClick={onBack} className="mt-4 text-blue-600 hover:underline">Voltar para a lista</button>
      </div>
    );
  }

  const isFavorite = currentUser?.favoriteIds.includes(property.id) ?? false;

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + property.images.length) % property.images.length);
  };
  
  const shareOnWhatsApp = () => {
    const text = `Confira este imóvel: ${property.title} - ${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-4 sm:p-8">
      <button onClick={onBack} className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6">
        <ArrowLeftIcon className="h-5 w-5 mr-2" />
        Voltar
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Image Gallery */}
        <div className="lg:w-2/3">
          <div className="relative">
            <img src={property.images[currentImageIndex]} alt={property.title} className="w-full h-96 object-cover rounded-lg shadow-md" />
            {property.images.length > 1 && (
              <>
                <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75">
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75">
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {property.images.map((_, index) => (
                    <div key={index} className={`w-3 h-3 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}></div>
                ))}
            </div>
          </div>
        </div>

        {/* Property Info */}
        <div className="lg:w-1/3">
            <div className="flex justify-between items-start">
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">{property.type}</span>
              {currentUser && (
                  <button onClick={() => onToggleFavorite(property.id)} className={`flex items-center space-x-2 border px-3 py-1 rounded-md transition-colors ${isFavorite ? 'bg-red-50 border-red-500 text-red-600' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                      <HeartIcon className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                      <span>{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
                  </button>
              )}
            </div>
          <h1 className="text-3xl font-bold text-gray-800 my-3">{property.title}</h1>
          <div className="flex items-center text-gray-500 text-lg mb-4">
            <LocationMarkerIcon className="h-5 w-5 mr-2" />
            {property.address}, {property.city} - {property.state}, {property.country}
          </div>
          <div className="text-4xl font-bold text-green-600 mb-6">{formatPrice(property.price)}</div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center border-t border-b py-4 mb-6">
            <div className="flex flex-col items-center"><ArrowsExpandIcon className="h-6 w-6 mb-1 text-gray-500" /> {property.area} m²</div>
            {property.type !== 'Terreno' && <>
              <div className="flex flex-col items-center"><BedIcon className="h-6 w-6 mb-1 text-gray-500" /> {property.bedrooms} Quartos</div>
              <div className="flex flex-col items-center"><BathIcon className="h-6 w-6 mb-1 text-gray-500" /> {property.bathrooms} Banheiros</div>
              <div className="flex flex-col items-center"><GarageIcon className="h-6 w-6 mb-1 text-gray-500" /> {property.garageSpaces} Vagas</div>
            </>}
          </div>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">Descrição</h2>
          <p className="text-gray-600 mb-6">{property.description}</p>
          
           <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-3">Informações de Contato</h3>
                <p className="flex items-center mb-2"><MailIcon className="h-5 w-5 mr-2 text-gray-500" /> {property.contactEmail}</p>
                <p className="flex items-center"><PhoneIcon className="h-5 w-5 mr-2 text-gray-500" /> {property.contactPhone}</p>
                 <button onClick={shareOnWhatsApp} className="mt-4 w-full flex items-center justify-center bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
                    <WhatsAppIcon className="h-6 w-6 mr-2" />
                    Entrar em contato
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
