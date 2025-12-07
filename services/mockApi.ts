
import type { Property, User } from '../types';

const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'João Silva', email: 'joao@example.com', favoriteIds: ['prop-2', 'prop-5'] },
];

const MOCK_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Apartamento Moderno no Centro',
    description: 'Lindo apartamento com 2 quartos, sala ampla e cozinha planejada. Localização privilegiada, perto de tudo. Totalmente reformado e pronto para morar.',
    type: 'Apartamento',
    transaction: 'Venda',
    price: 450000,
    area: 75,
    bedrooms: 2,
    bathrooms: 2,
    garageSpaces: 1,
    address: 'Rua das Flores, 123, Apto 502',
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    images: [
      'https://picsum.photos/seed/prop1-1/800/600',
      'https://picsum.photos/seed/prop1-2/800/600',
      'https://picsum.photos/seed/prop1-3/800/600',
    ],
    contactName: 'João Silva',
    contactPhone: '(11) 99999-1234',
    contactEmail: 'joao@example.com',
    ownerId: 'user-1',
  },
  {
    id: 'prop-2',
    title: 'Casa Espaçosa com Piscina',
    description: 'Casa incrível com 4 suítes, área gourmet completa com churrasqueira e piscina. Ideal para famílias que buscam conforto e lazer.',
    type: 'Casa',
    transaction: 'Venda',
    price: 1200000,
    area: 320,
    bedrooms: 4,
    bathrooms: 5,
    garageSpaces: 4,
    address: 'Avenida do Sol, 500',
    city: 'Rio de Janeiro',
    state: 'RJ',
    country: 'Brasil',
    images: [
      'https://picsum.photos/seed/prop2-1/800/600',
      'https://picsum.photos/seed/prop2-2/800/600',
    ],
    contactName: 'Maria Oliveira',
    contactPhone: '(21) 98888-5678',
    contactEmail: 'maria.o@example.com',
    ownerId: 'user-2',
  },
  {
    id: 'prop-3',
    title: 'Terreno Plano em Condomínio',
    description: 'Excelente terreno plano com 1000m², perfeito para construir a casa dos seus sonhos. Condomínio com segurança 24h e área de lazer completa.',
    type: 'Terreno',
    transaction: 'Venda',
    price: 300000,
    area: 1000,
    bedrooms: 0,
    bathrooms: 0,
    garageSpaces: 0,
    address: 'Condomínio Recanto Verde, Lote 42',
    city: 'Curitiba',
    state: 'PR',
    country: 'Brasil',
    images: [
      'https://picsum.photos/seed/prop3-1/800/600',
    ],
    contactName: 'Carlos Pereira',
    contactPhone: '(41) 97777-9999',
    contactEmail: 'carlos.p@example.com',
    ownerId: 'user-3',
  },
    {
    id: 'prop-4',
    title: 'Cobertura Duplex Luxuosa',
    description: 'Cobertura duplex de luxo com vista panorâmica da cidade. Possui 3 suítes, piscina privativa e um terraço espaçoso. Acabamentos de alto padrão.',
    type: 'Apartamento',
    transaction: 'Aluguel',
    price: 15000,
    area: 250,
    bedrooms: 3,
    bathrooms: 4,
    garageSpaces: 3,
    address: 'Avenida Principal, 1000, Cobertura',
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil',
    images: [
      'https://picsum.photos/seed/prop4-1/800/600',
      'https://picsum.photos/seed/prop4-2/800/600',
      'https://picsum.photos/seed/prop4-3/800/600',
    ],
    contactName: 'João Silva',
    contactPhone: '(11) 99999-1234',
    contactEmail: 'joao@example.com',
    ownerId: 'user-1',
  },
  {
    id: 'prop-5',
    title: 'Loja Comercial no Centro',
    description: 'Ponto comercial excelente com alto fluxo de pedestres. Loja térrea com mezanino e banheiro. Ótima oportunidade para seu negócio.',
    type: 'Loja',
    transaction: 'Aluguel',
    price: 4500,
    area: 80,
    bedrooms: 0,
    bathrooms: 1,
    garageSpaces: 0,
    address: 'Rua do Comércio, 50',
    city: 'Belo Horizonte',
    state: 'MG',
    country: 'Brasil',
    images: [
      'https://picsum.photos/seed/prop5-1/800/600',
    ],
    contactName: 'Ana Costa',
    contactPhone: '(12) 96666-5555',
    contactEmail: 'ana.costa@example.com',
    ownerId: 'user-4',
  },
  {
    id: 'prop-6',
    title: 'Villa Histórica em Lisboa',
    description: 'Encantadora villa restaurada no coração de Lisboa. Azulejos originais, jardim privativo e vista para o Tejo. Uma joia rara.',
    type: 'Casa',
    transaction: 'Venda',
    price: 2500000,
    area: 400,
    bedrooms: 5,
    bathrooms: 4,
    garageSpaces: 2,
    address: 'Rua da Lapa, 20',
    city: 'Lisboa',
    state: 'Lisboa',
    country: 'Portugal',
    images: [
      'https://picsum.photos/seed/prop6-1/800/600',
      'https://picsum.photos/seed/prop6-2/800/600',
    ],
    contactName: 'Manuel Santos',
    contactPhone: '+351 912 345 678',
    contactEmail: 'manuel.s@example.pt',
    ownerId: 'user-1',
  },
];

const simulateDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(data), 300));

export const getProperties = (): Promise<Property[]> => {
  return simulateDelay(MOCK_PROPERTIES);
};

export const getPropertyById = (id: string): Promise<Property | undefined> => {
  const property = MOCK_PROPERTIES.find(p => p.id === id);
  return simulateDelay(property);
};

export const getPropertiesByOwner = (ownerId: string): Promise<Property[]> => {
    const properties = MOCK_PROPERTIES.filter(p => p.ownerId === ownerId);
    return simulateDelay(properties);
}

export const login = (email: string, pass: string): Promise<User | null> => {
    if (pass === '123456') {
        const user = MOCK_USERS.find(u => u.email === email);
        return simulateDelay(user ? {...user} : null);
    }
    return simulateDelay(null);
}

export const toggleFavorite = (userId: string, propertyId: string): Promise<User | null> => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
        const index = user.favoriteIds.indexOf(propertyId);
        if (index > -1) {
            user.favoriteIds.splice(index, 1); // Remove favorite
        } else {
            user.favoriteIds.push(propertyId); // Add favorite
        }
        return simulateDelay({...user});
    }
    return simulateDelay(null);
}

export const getFavoriteProperties = (userId: string): Promise<Property[]> => {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
        const favoriteProps = MOCK_PROPERTIES.filter(p => user.favoriteIds.includes(p.id));
        return simulateDelay(favoriteProps);
    }
    return simulateDelay([]);
}
