import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Ticket, Package, BarChart3,
  Settings, ChevronRight, Shield, User
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { user, isTechnician } = useAuth();
  const location = useLocation();

  const technicianLinks = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Painel Geral', exact: true },
    { to: '/tickets', icon: <Ticket size={20} />, label: 'Todos os Chamados' },
    { to: '/inventory', icon: <Package size={20} />, label: 'Inventário' },
    { to: '/reports', icon: <BarChart3 size={20} />, label: 'Relatórios' },
    { to: '/settings', icon: <Settings size={20} />, label: 'Configurações' },
  ];

  const userLinks = [
    { to: '/', icon: <LayoutDashboard size={20} />, label: 'Meu Painel', exact: true },
    { to: '/tickets', icon: <Ticket size={20} />, label: 'Meus Chamados' },
    { to: '/settings', icon: <Settings size={20} />, label: 'Configurações' },
  ];

  const links = isTechnician ? technicianLinks : userLinks;

  const isActive = (to: string, exact?: boolean) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to) && to !== '/';
  };

  return (
    <aside className="w-sidebar-width bg-white border-r border-outline-variant hidden md:flex flex-col fixed top-0 left-0 h-screen z-50">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-5 border-b border-outline-variant flex-shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
          <Shield size={16} className="text-white" />
        </div>
        <div>
          <span className="font-bold text-on-surface text-sm">Stitch</span>
          <span className="text-secondary font-bold text-sm"> Suporte</span>
        </div>
      </div>

      {/* Perfil rápido */}
      <div className="px-4 py-3 border-b border-outline-variant/50">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-surface-container-low">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm flex-shrink-0 overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              user?.name?.charAt(0) || 'U'
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold text-on-surface truncate">{user?.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {isTechnician ? (
                <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded uppercase">
                  {user?.role === 'admin' ? 'Admin' : 'Técnico'}
                </span>
              ) : (
                <span className="text-[10px] font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded uppercase">
                  Usuário
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navegação */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-widest px-3 mb-2">
          {isTechnician ? 'Painel Técnico' : 'Meu Espaço'}
        </p>

        {links.map(link => {
          const active = isActive(link.to, link.exact);
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                active
                  ? 'bg-secondary text-white shadow-md shadow-secondary/20'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              <span className={active ? 'text-white' : 'text-on-surface-variant group-hover:text-on-surface'}>
                {link.icon}
              </span>
              <span className="text-sm font-medium flex-1">{link.label}</span>
              {active && <ChevronRight size={14} className="text-white/70" />}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-outline-variant/50">
        <div className="px-3 py-2 rounded-xl bg-surface-container-low flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-on-surface-variant">Sistema online</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
