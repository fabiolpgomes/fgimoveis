
import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import { login } from '../services/mockApi';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onSwitchToRegister: () => void;
}

// Substitua pelo seu Client ID real do Google Cloud Console
// Exemplo: '123456789-abcdefgh.apps.googleusercontent.com'
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE'; 

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onSwitchToRegister }) => {
  const [email, setEmail] = useState('joao@example.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Inicializa o Google Login
  useEffect(() => {
    /* global google */
    if (typeof google !== 'undefined' && GOOGLE_CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID_HERE') {
      try {
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCallback,
        });
        
        google.accounts.id.renderButton(
          document.getElementById("googleSignInDiv"),
          { theme: "outline", size: "large", width: "100%", text: "sign_in_with" } 
        );
      } catch (e) {
        console.error("Erro ao inicializar Google Login", e);
      }
    } else if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE') {
        console.warn("Google Login: Client ID não configurado no código. O botão não aparecerá ou não funcionará corretamente.");
    }
  }, []);

  const handleGoogleCallback = (response: any) => {
    try {
      // O credential é um JWT. Precisamos decodificar o payload.
      // O formato é header.payload.signature
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const payload = JSON.parse(jsonPayload);
      
      // Mapeia o usuário do Google para o nosso tipo User
      const googleUser: User = {
        id: payload.sub, // ID único do Google
        name: payload.name,
        email: payload.email,
        favoriteIds: [], // Usuário novo começa sem favoritos (mock)
      };

      onLoginSuccess(googleUser);

    } catch (err) {
      console.error("Erro ao processar login do Google", err);
      setError('Falha ao autenticar com Google.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const user = await login(email, password);
    setLoading(false);

    if (user) {
      onLoginSuccess(user);
    } else {
      setError('Email ou senha inválidos. (Use joao@example.com / 123456 para testar)');
    }
  };

  return (
    <div className="flex items-center justify-center py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-2">Bem-vindo de volta!</h2>
          <p className="text-center text-gray-500 mb-8">Faça login para gerenciar seus anúncios.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password"  className="block text-sm font-medium text-gray-700">
                Senha
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            {error && <p className="text-sm text-red-600">{error}</p>}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>

          {/* Divisor */}
          <div className="relative mt-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Ou continue com</span>
            </div>
          </div>

          {/* Botão Google */}
          <div className="mt-6 flex justify-center w-full">
            <div id="googleSignInDiv" className="w-full flex justify-center"></div>
             {/* Fallback visual caso o ID não esteja configurado */}
             {GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE' && (
                <div className="text-xs text-center text-amber-600 mt-2 bg-amber-50 p-2 rounded border border-amber-200 w-full">
                   Configuração Pendente: Adicione um Client ID válido no código (components/Login.tsx) para habilitar o Google Login.
                </div>
             )}
          </div>
          
          <p className="mt-6 text-center text-sm text-gray-600">
            Não tem uma conta?{' '}
            <button onClick={onSwitchToRegister} className="font-medium text-blue-600 hover:text-blue-500">
              Cadastre-se
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
