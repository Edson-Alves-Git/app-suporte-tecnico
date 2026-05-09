import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, User, Settings, LogOut, Shield, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, isTechnician } = useAuth();
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setActivePopover(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const togglePopover = (name: string) =>
    setActivePopover(prev => (prev === name ? null : name));

  const mockNotifications = [
    { title: 'Chamado atualizado', body: `Seu chamado foi atualizado para "Em Atendimento".`, time: 'Há 5 min', unread: true },
    { title: 'Novo equipamento', body: 'Monitor Dell adicionado ao inventário.', time: 'Há 1h', unread: false },
  ];

  return (
    <header className="h-16 bg-white border-b border-outline-variant flex items-center justify-between px-4 md:px-6 fixed top-0 right-0 left-0 md:left-sidebar-width z-40">
      {/* Botão mobile menu */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-on-surface-variant p-2 rounded-lg hover:bg-surface-container transition-colors"
      >
        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md ml-2 md:ml-0">
        <div className="relative flex items-center">
          <Search className="absolute left-3 text-on-surface-variant/60" size={16} />
          <input
            className="w-full bg-surface-container-low border border-outline-variant/50 text-on-surface text-sm rounded-xl pl-9 pr-4 py-2 focus:ring-2 focus:ring-secondary/30 focus:border-secondary placeholder:text-on-surface-variant/50 outline-none transition-all"
            placeholder="Buscar chamados, ativos..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 md:gap-2 ml-3" ref={popoverRef}>
        {/* Notificações */}
        <div className="relative">
          <button
            onClick={() => togglePopover('notifications')}
            className={`p-2 rounded-xl transition-colors relative ${activePopover === 'notifications' ? 'bg-surface-container text-on-surface' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
          >
            <Bell size={20} />
            {mockNotifications.some(n => n.unread) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            )}
          </button>

          {activePopover === 'notifications' && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-outline-variant py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2.5 border-b border-outline-variant flex items-center justify-between">
                <h3 className="font-bold text-sm text-on-surface">Notificações</h3>
                <span className="text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">
                  {mockNotifications.filter(n => n.unread).length} novas
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {mockNotifications.map((n, i) => (
                  <div key={i} className={`px-4 py-3 hover:bg-surface-container-low cursor-pointer transition-colors border-b border-outline-variant/40 last:border-0 ${n.unread ? 'bg-secondary/5' : ''}`}>
                    {n.unread && <span className="w-2 h-2 bg-secondary rounded-full inline-block mr-2 mb-0.5" />}
                    <p className="text-sm text-on-surface font-semibold">{n.title}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{n.body}</p>
                    <span className="text-[10px] text-secondary font-semibold mt-1.5 block">{n.time}</span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-outline-variant text-center">
                <button className="text-xs text-secondary font-semibold hover:underline">Marcar todas como lidas</button>
              </div>
            </div>
          )}
        </div>

        {/* Perfil */}
        <div className="relative">
          <button
            onClick={() => togglePopover('profile')}
            className={`h-9 w-9 rounded-xl border-2 overflow-hidden cursor-pointer transition-all flex items-center justify-center font-bold text-sm ${activePopover === 'profile' ? 'border-secondary scale-105' : 'border-outline-variant hover:border-secondary/50'} ${!user?.avatar ? 'bg-gradient-to-br from-primary to-secondary text-white' : ''}`}
          >
            {user?.avatar ? (
              <img alt="Profile" className="w-full h-full object-cover" src={user.avatar} />
            ) : (
              user?.name?.charAt(0) || 'U'
            )}
          </button>

          {activePopover === 'profile' && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-outline-variant py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-3 border-b border-outline-variant">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold overflow-hidden flex-shrink-0">
                    {user?.avatar ? <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" /> : user?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-bold text-sm text-on-surface truncate">{user?.name}</p>
                    <p className="text-xs text-on-surface-variant truncate">{user?.email}</p>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 inline-block ${isTechnician ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                      {user?.role === 'admin' ? 'Administrador' : isTechnician ? 'Técnico' : 'Usuário'}
                    </span>
                  </div>
                </div>
              </div>
              <ul className="py-1">
                <li>
                  <Link to="/settings" onClick={() => setActivePopover(null)} className="flex items-center gap-3 px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
                    <User size={16} /> Meu Perfil
                  </Link>
                </li>
                <li>
                  <Link to="/settings" onClick={() => setActivePopover(null)} className="flex items-center gap-3 px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
                    <Settings size={16} /> Configurações
                  </Link>
                </li>
              </ul>
              <div className="px-2 pt-1 border-t border-outline-variant">
                <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors font-semibold">
                  <LogOut size={16} /> Sair do Sistema
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
