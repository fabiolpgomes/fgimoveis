
import React, { useState, useEffect, useMemo } from 'react';
import type { User, Property, Filter } from './types';
import { getProperties, getPropertyById, toggleFavorite } from './services/mockApi';
import Header from './components/Header';
import PropertyList from './components/PropertyList';
import PropertyDetails from './components/PropertyDetails';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import PropertyForm from './components/PropertyForm';

type View = 'list' | 'details' | 'login' | 'dashboard' | 'propertyForm';

const App: React.FC = () => {
  const [view, setView] = useState<View>('list');
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<Filter>({
    type: 'all',
    transaction: 'all',
    country: 'Todos',
    city: '',
    minPrice: 0,
    maxPrice: 5000000,
    minArea: 0,
    maxArea: 1000,
  });

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      const props = await getProperties();
      setProperties(props);
      setFilteredProperties(props);
      setLoading(false);
    };
    fetchProperties();
  }, []);
  
  const countries = useMemo(() => {
    const countrySet = new Set(properties.map(p => p.country));
    return ['Todos', ...Array.from(countrySet)];
  }, [properties]);

  const cities = useMemo(() => {
    let propsForCities = properties;
    if (filters.country && filters.country !== 'Todos') {
        propsForCities = properties.filter(p => p.country === filters.country);
    }
    const citySet = new Set(propsForCities.map(p => p.city));
    return ['Todos', ...Array.from(citySet)];
  }, [properties, filters.country]);

  useEffect(() => {
    let result = properties;

    if (filters.type !== 'all') {
      result = result.filter(p => p.type === filters.type);
    }
    if (filters.transaction !== 'all') {
      result = result.filter(p => p.transaction === filters.transaction);
    }
    if (filters.country && filters.country !== 'Todos') {
      result = result.filter(p => p.country === filters.country);
    }
    if (filters.city && filters.city !== 'Todos') {
      result = result.filter(p => p.city.toLowerCase().includes(filters.city.toLowerCase()));
    }
    result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);
    result = result.filter(p => p.area >= filters.minArea && p.area <= filters.maxArea);

    setFilteredProperties(result);
  }, [filters, properties]);

  const handleSelectProperty = async (id: string) => {
    setLoading(true);
    const prop = await getPropertyById(id);
    setSelectedProperty(prop || null);
    setView('details');
    setLoading(false);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    // Se o usuário estava tentando anunciar (estamos na tela de login mas queríamos ir pro form),
    // a lógica simples aqui manda pro dashboard, mas o usuário pode clicar em novo anúncio lá.
    // Idealmente poderíamos ter um "redirect intent", mas para simplicidade:
    setView('dashboard'); 
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('list');
  };
  
  const handleSaveProperty = (property: Property) => {
    if(editingProperty) {
      setProperties(properties.map(p => p.id === property.id ? property : p));
    } else {
      setProperties([property, ...properties]);
    }
    setView('dashboard');
    setEditingProperty(null);
  };
  
  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setView('propertyForm');
  }

  const handleDeleteProperty = (id: string) => {
    setProperties(properties.filter(p => p.id !== id));
  }
  
  const handleCreateNew = () => {
    setEditingProperty(null);
    setView('propertyForm');
  }

  const handleAdvertise = () => {
    if (currentUser) {
      handleCreateNew();
    } else {
      setView('login');
    }
  };
  
  const handleToggleFavorite = async (propertyId: string) => {
    if (!currentUser) {
        alert("Você precisa estar logado para favoritar um imóvel.");
        setView('login');
        return;
    }
    const updatedUser = await toggleFavorite(currentUser.id, propertyId);
    if(updatedUser){
        setCurrentUser(updatedUser);
    }
  };

  const renderContent = () => {
    if (loading && view !== 'details') {
      return <div className="text-center p-10 text-gray-500">Carregando...</div>;
    }
    switch (view) {
      case 'details':
        return <PropertyDetails property={selectedProperty} onBack={() => setView('list')} currentUser={currentUser} onToggleFavorite={handleToggleFavorite} />;
      case 'login':
        return <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => {}} />;
      case 'dashboard':
        return currentUser ? <Dashboard user={currentUser} onEdit={handleEditProperty} onDelete={handleDeleteProperty} onCreateNew={handleCreateNew} onToggleFavorite={handleToggleFavorite} onSelectProperty={handleSelectProperty}/> : <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => {}} />;
      case 'propertyForm':
        return currentUser ? <PropertyForm user={currentUser} property={editingProperty} onSave={handleSaveProperty} onCancel={() => setView('dashboard')} /> : <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => {}} />;
      case 'list':
      default:
        return (
          <PropertyList 
            properties={filteredProperties} 
            onSelectProperty={handleSelectProperty} 
            filters={filters} 
            setFilters={setFilters} 
            cities={cities}
            countries={countries}
            currentUser={currentUser} 
            onToggleFavorite={handleToggleFavorite}
            onAdvertise={handleAdvertise}
          />
        );
    }
  };

  return (
    <div className="bg-[#f5f5f7] min-h-screen font-sans">
      <Header 
        user={currentUser} 
        onNavigate={setView} 
        onLogout={handleLogout}
        onAdvertise={handleAdvertise}
      />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
