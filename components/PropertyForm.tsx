
import React, { useState, useEffect } from 'react';
import type { User, Property, TransactionType } from '../types';
import { UploadIcon, TrashIcon, ChevronLeftIcon } from './Icons';

interface PropertyFormProps {
  user: User;
  property: Property | null;
  onSave: (property: Property) => void;
  onCancel: () => void;
}

const COMMON_TYPES = ['Casa', 'Apartamento', 'Terreno', 'Loja', 'Prédio', 'Sítio'];

const PropertyForm: React.FC<PropertyFormProps> = ({ user, property, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Property, 'id' | 'ownerId'>>({
    title: '',
    description: '',
    type: 'Casa',
    transaction: 'Venda',
    price: 0,
    area: 0,
    bedrooms: 0,
    bathrooms: 0,
    garageSpaces: 0,
    address: '',
    city: '',
    state: '',
    country: 'Brasil', // Default value
    images: [],
    contactName: user.name,
    contactEmail: user.email,
    contactPhone: '',
  });
  
  const [isCustomType, setIsCustomType] = useState(false);
  const [customTypeValue, setCustomTypeValue] = useState('');
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  useEffect(() => {
    if (property) {
      setFormData(property);
      setImagePreviews(property.images);
      if (!COMMON_TYPES.includes(property.type)) {
        setIsCustomType(true);
        setCustomTypeValue(property.type);
      }
    }
  }, [property]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: ['price', 'area', 'bedrooms', 'bathrooms', 'garageSpaces'].includes(name) ? Number(value) : value }));
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'custom') {
      setIsCustomType(true);
      setFormData(prev => ({ ...prev, type: '' }));
    } else {
      setIsCustomType(false);
      setFormData(prev => ({ ...prev, type: value }));
    }
  };

  const handleTransactionChange = (type: TransactionType) => {
    setFormData(prev => ({ ...prev, transaction: type }));
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
        const files = [...e.target.files];
        const newImageUrls = files.map(file => URL.createObjectURL(file));
        setImagePreviews(prev => [...prev, ...newImageUrls]);
    }
  };

  const removeImage = (index: number) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalType = isCustomType ? customTypeValue : formData.type;
    
    if (!finalType) {
        alert('Por favor, defina o tipo do imóvel.');
        return;
    }

    const finalProperty: Property = {
      ...formData,
      type: finalType,
      images: imagePreviews,
      id: property ? property.id : `prop-${Date.now()}`,
      ownerId: user.id,
    };
    onSave(finalProperty);
  };
  
  // Apple-like input classes
  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm";
  const labelClass = "block text-sm font-semibold text-gray-600 mb-2 ml-1";
  const sectionTitleClass = "text-xl font-bold text-gray-800 mb-6";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center">
          <button onClick={onCancel} className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <ChevronLeftIcon className="h-6 w-6 text-gray-500" />
          </button>
          <h2 className="text-3xl font-bold text-gray-900">{property ? 'Editar Imóvel' : 'Cadastrar Imóvel'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl space-y-8">
        
        {/* Transaction Type Segmented Control */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 p-1 rounded-xl inline-flex">
            <button
              type="button"
              onClick={() => handleTransactionChange('Venda')}
              className={`px-8 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                formData.transaction === 'Venda' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Vender
            </button>
            <button
              type="button"
              onClick={() => handleTransactionChange('Aluguel')}
              className={`px-8 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                formData.transaction === 'Aluguel' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Alugar
            </button>
          </div>
        </div>

        <div>
            <h3 className={sectionTitleClass}>Informações Básicas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className={labelClass}>Título do Anúncio</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required className={inputClass} placeholder="Ex: Casa Moderna no Centro" />
                </div>
                <div>
                    <label className={labelClass}>Tipo de Imóvel</label>
                    <div className="flex gap-2">
                        <select 
                            value={isCustomType ? 'custom' : formData.type} 
                            onChange={handleTypeChange} 
                            className={`${inputClass} ${isCustomType ? 'w-1/3' : 'w-full'}`}
                        >
                            {COMMON_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                            <option value="custom">Outro (Criar novo)</option>
                        </select>
                        {isCustomType && (
                            <input 
                                type="text" 
                                value={customTypeValue} 
                                onChange={(e) => setCustomTypeValue(e.target.value)} 
                                placeholder="Digite o tipo (Ex: Galpão)" 
                                className={`${inputClass} w-2/3 border-blue-200 bg-blue-50/30`}
                                autoFocus
                            />
                        )}
                    </div>
                </div>
            </div>
            
            <div className="mt-6">
                <label className={labelClass}>Descrição Detalhada</label>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={4} required className={inputClass} placeholder="Descreva os detalhes que valorizam seu imóvel..."></textarea>
            </div>
        </div>

        <div>
            <h3 className={sectionTitleClass}>Valores e Medidas</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="col-span-2 md:col-span-1">
                    <label className={labelClass}>Valor (R$)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="col-span-2 md:col-span-1">
                    <label className={labelClass}>Área Total (m²)</label>
                    <input type="number" name="area" value={formData.area} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>Quartos</label>
                    <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>Banheiros</label>
                    <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className={inputClass} />
                </div>
            </div>
             <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className={labelClass}>Vagas de Garagem</label>
                    <input type="number" name="garageSpaces" value={formData.garageSpaces} onChange={handleChange} className={inputClass} />
                 </div>
            </div>
        </div>

        <div>
            <h3 className={sectionTitleClass}>Localização</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-3">
                    <label className={labelClass}>Endereço Completo</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>País</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} required className={inputClass} placeholder="Ex: Brasil" />
                </div>
                <div>
                    <label className={labelClass}>Estado</label>
                    <input type="text" name="state" value={formData.state} onChange={handleChange} required className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>Cidade</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} required className={inputClass} />
                </div>
            </div>
        </div>

        <div>
            <h3 className={sectionTitleClass}>Contato</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className={labelClass}>Telefone / WhatsApp</label>
                    <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange} required className={inputClass} placeholder="(00) 00000-0000" />
                </div>
                 <div>
                    <label className={labelClass}>Email</label>
                    <input type="email" name="contactEmail" value={formData.contactEmail} readOnly className={`${inputClass} bg-gray-100 text-gray-500 cursor-not-allowed`} />
                </div>
            </div>
        </div>

        <div>
            <h3 className={sectionTitleClass}>Galeria de Imagens</h3>
            <div className="mt-2 flex justify-center px-6 pt-10 pb-10 border-2 border-gray-200 border-dashed rounded-2xl hover:bg-gray-50 transition-colors">
            <div className="space-y-2 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600 justify-center">
                <label htmlFor="file-upload" className="relative cursor-pointer rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                    <span>Carregar fotos</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleImageUpload} accept="image/*" />
                </label>
                </div>
                <p className="text-xs text-gray-400">PNG, JPG até 10MB</p>
            </div>
            </div>
            {imagePreviews.length > 0 && (
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {imagePreviews.map((src, index) => (
                        <div key={index} className="relative group rounded-xl overflow-hidden shadow-sm aspect-square">
                            <img src={src} alt={`Preview ${index}`} className="w-full h-full object-cover"/>
                            <button type="button" onClick={() => removeImage(index)} className="absolute top-2 right-2 bg-white/90 text-red-500 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all shadow-sm hover:bg-white">
                                <TrashIcon className="h-4 w-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>

        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-100">
            <button type="button" onClick={onCancel} className="px-6 py-3 rounded-xl text-gray-600 hover:bg-gray-100 font-medium transition-colors">
                Cancelar
            </button>
            <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-0.5">
                {property ? 'Salvar Alterações' : 'Publicar Imóvel'}
            </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;
