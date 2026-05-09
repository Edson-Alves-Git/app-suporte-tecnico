import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Shield, User, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const Login = () => {
  const { login } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleQuickLogin = async (type: 'tech' | 'user' | 'admin') => {
    setLoading(true);
    const creds = {
      tech: { email: 'tecnico@empresa.com', password: 'suporte123' },
      user: { email: 'usuario@empresa.com', password: 'user123' },
      admin: { email: 'admin@empresa.com', password: 'admin123' },
    }[type];

    try {
      await login(creds.email, creds.password);
      success(`Bem-vindo! Login realizado como ${type === 'tech' ? 'Técnico' : type === 'user' ? 'Usuário' : 'Administrador'}`);
      navigate('/');
    } catch (err: any) {
      toastError('Falha ao autenticar na demonstração.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card principal */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/20 animate-in fade-in zoom-in-95 duration-500">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary px-8 py-10 text-center text-white flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm ring-4 ring-white/10">
              <Shield size={30} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Stitch Suporte</h1>
            <p className="text-white/80 mt-1 text-sm italic">Ambiente de Demonstração</p>
          </div>

          <div className="px-8 py-10">
            <div className="text-center mb-8">
              <h2 className="text-lg font-bold text-on-surface">Acesso Rápido ao Sistema</h2>
              <p className="text-sm text-on-surface-variant mt-2">Selecione um perfil abaixo para explorar as funcionalidades da plataforma.</p>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-10">
                <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin mb-4" />
                <p className="text-sm font-bold text-secondary animate-pulse">Autenticando...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => handleQuickLogin('user')}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant hover:bg-green-50 hover:border-green-300 hover:shadow-md transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                    <User size={24} />
                  </div>
                  <div>
                    <span className="block font-bold text-on-surface group-hover:text-green-700">Perfil Usuário</span>
                    <span className="text-xs text-on-surface-variant">Abrir e acompanhar chamados</span>
                  </div>
                </button>

                <button
                  onClick={() => handleQuickLogin('tech')}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant hover:bg-blue-50 hover:border-blue-300 hover:shadow-md transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                    <Shield size={24} />
                  </div>
                  <div>
                    <span className="block font-bold text-on-surface group-hover:text-blue-700">Perfil Técnico</span>
                    <span className="text-xs text-on-surface-variant">Atender demandas e atualizar status</span>
                  </div>
                </button>

                <button
                  onClick={() => handleQuickLogin('admin')}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant hover:bg-purple-50 hover:border-purple-300 hover:shadow-md transition-all group text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                    <KeyRound size={24} />
                  </div>
                  <div>
                    <span className="block font-bold text-on-surface group-hover:text-purple-700">Perfil Admin</span>
                    <span className="text-xs text-on-surface-variant">Atribuir técnicos e gerir plataforma</span>
                  </div>
                </button>
              </div>
            )}

            <div className="mt-10 pt-6 border-t border-outline-variant text-center">
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">
                Stitch Suporte Integrado · v2.0 Demo
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-on-surface-variant/60 mt-6">
          Desenvolvido para máxima eficiência no atendimento técnico.
        </p>
      </div>
    </div>
  );
};

export default Login;
