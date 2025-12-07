import React, { useState, useEffect } from 'react';
import type { User, Property } from '../types';
import { getPropertiesByOwner, getFavoriteProperties } from '../services/mockApi';
import { EditIcon, TrashIcon, PlusIcon, HeartIcon, ClipboardListIcon } from './Icons';
import PropertyCard from './PropertyCard';

interface DashboardProps {
  user: User;
  onEdit: (property: Property) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
  onToggleFavorite: (propertyId: string) => void;
  onSelectProperty: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onEdit, onDelete, onCreateNew, onToggleFavorite, onSelectProperty }) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'favorites'>('listings');
  const [listings, setListings] = useState<Property[]>([]);
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      const userProps = await getPropertiesByOwner(user.id);
      setListings(userProps);
      setLoading(false);
    };
    
    const fetchFavorites = async () => {
        setLoading(true);
        const favProps = await getFavoriteProperties(user.id);
        setFavorites(favProps);
        setLoading(false);
    }
    
    if (activeTab === 'listings') {
        fetchListings();
    } else {
        fetchFavorites();
    }
  }, [user.id, activeTab, user.favoriteIds]); // Rerun when favoriteIds change
  
  const handleDelete = (property: Property) => {
    if (window.confirm(`Tem certeza que deseja excluir o anúncio "${property.title}"?`)) {
      onDelete(property.id);
      setListings(listings.filter(p => p.id !== property.id));
    }
  }

  const TabButton: React.FC<{tabName: 'listings' | 'favorites', label: string, icon: React.ReactNode}> = ({tabName, label, icon}) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md ${activeTab === tabName ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 border-b pb-4 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Meu Painel</h1>
        <div className="flex items-center bg-gray-200 p-1 rounded-lg">
          <TabButton tabName="listings" label="Meus Anúncios" icon={<ClipboardListIcon className="h-5 w-5"/>} />
          <TabButton tabName="favorites" label="Meus Favoritos" icon={<HeartIcon className="h-5 w-5" />} />
        </div>
      </div>

      {activeTab === 'listings' && (
        <>
            <div className="flex justify-end mb-4">
                <button
                onClick={onCreateNew}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                <PlusIcon className="h-5 w-5 mr-2" />
                Novo Anúncio
                </button>
            </div>
            {loading ? (
                <p>Carregando seus anúncios...</p>
            ) : listings.length > 0 ? (
                <div className="space-y-4">
                {listings.map((prop) => (
                    <div key={prop.id} className="flex flex-col md:flex-row items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-4 md:mb-0 cursor-pointer" onClick={() => onSelectProperty(prop.id)}>
                        <img src={prop.images[0]} alt={prop.title} className="w-24 h-24 object-cover rounded-md mr-4" />
                        <div>
                        <h3 className="font-bold text-lg text-gray-800">{prop.title}</h3>
                        <p className="text-gray-500">{prop.city}, {prop.state}</p>
                        <p className="text-green-600 font-semibold">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(prop.price)}</p>
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <button onClick={() => onEdit(prop)} className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors">
                        <EditIcon className="h-5 w-5" />
                        </button>
                        <button onClick={() => handleDelete(prop)} className="p-2 text-gray-600 hover:text-red-600 rounded-full hover:bg-gray-100 transition-colors">
                        <TrashIcon className="h-5 w-5" />
                        </button>
                    </div>
                    </div>
                ))}
                </div>
            ) : (
                <div className="text-center py-10">
                <p className="text-gray-600">Você ainda não tem nenhum anúncio.</p>
                <button onClick={onCreateNew} className="mt-4 text-blue-600 font-semibold hover:underline">
                    Crie seu primeiro anúncio agora!
                </button>
                </div>
            )}
        </>
      )}

      {activeTab === 'favorites' && (
         <>
            {loading ? (
                <p>Carregando seus favoritos...</p>
            ) : favorites.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map(prop => (
                        <PropertyCard 
                            key={prop.id}
                            property={prop}
                            onSelectProperty={onSelectProperty}
                            currentUser={user}
                            onToggleFavorite={onToggleFavorite}
                            isFavorite={true} // It's always a favorite on this tab
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-600">Você ainda não favoritou nenhum imóvel.</p>
                    <p className="text-gray-500 mt-2">Navegue pelos imóveis e clique no coração para salvá-los aqui.</p>
                </div>
            )}
         </>
      )}
    </div>
  );
};

export default Dashboard;