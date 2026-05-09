import React, { useState } from 'react';
import { useTickets } from '../hooks/useTickets';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Ticket as TicketIcon, Clock, CheckCircle, AlertCircle, MessageSquare, ArrowRight } from 'lucide-react';
import Modal from '../components/common/Modal';
import TicketForm from '../components/common/TicketForm';
import SEO from '../components/common/SEO';

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'Aguardando', color: 'bg-amber-100 text-amber-700', icon: <Clock size={14} /> },
  in_progress: { label: 'Em Atendimento', color: 'bg-blue-100 text-blue-700', icon: <AlertCircle size={14} /> },
  resolved: { label: 'Resolvido', color: 'bg-green-100 text-green-700', icon: <CheckCircle size={14} /> },
  closed: { label: 'Encerrado', color: 'bg-gray-100 text-gray-600', icon: <CheckCircle size={14} /> },
};

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { myTickets, addTicket, loading } = useTickets(user?.id);
  const { success } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const firstName = user?.name?.split(' ')[0] || 'Usuário';
  const pending   = myTickets.filter(t => t.status === 'pending').length;
  const progress  = myTickets.filter(t => t.status === 'in_progress').length;
  const resolved  = myTickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;

  const handleCreateTicket = async (data: any) => {
    await addTicket(data);
    setIsModalOpen(false);
    success('Solicitação enviada! Nossa equipe entrará em contato em breve.');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <SEO title="Dashboard" description="Visão geral de seus chamados." />
      {/* Header boas-vindas */}
      <div className="bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-3xl p-8 text-white relative overflow-hidden shadow-lg border border-white/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
        <div className="relative z-10">
          <p className="text-white/70 font-bold uppercase tracking-widest text-[10px]">Bem-vindo de volta</p>
          <h1 className="text-4xl font-bold mt-1">{firstName}! 👋</h1>
          <p className="text-white/80 mt-2 text-sm max-w-md font-medium">Estamos prontos para ajudar. Centralize suas solicitações e acompanhe o progresso do suporte técnico aqui.</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-6 bg-white text-primary font-bold px-6 py-3 rounded-2xl hover:bg-white/90 transition-all flex items-center gap-3 text-sm shadow-xl active:scale-95 group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Abrir Novo Chamado
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: 'Pendentes', value: pending, color: 'bg-amber-100 text-amber-700', icon: <Clock size={20} /> },
          { label: 'Em Atendimento', value: progress, color: 'bg-blue-100 text-blue-700', icon: <AlertCircle size={20} /> },
          { label: 'Resolvidos', value: resolved, color: 'bg-green-100 text-green-700', icon: <CheckCircle size={20} /> },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow cursor-default">
            <div className={`p-4 rounded-2xl ${kpi.color}`}>
              {kpi.icon}
            </div>
            <div>
              <p className="text-3xl font-bold text-on-surface">{kpi.value}</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{kpi.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lista de chamados */}
      <div className="bg-white rounded-3xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="p-6 border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-bold text-on-surface flex items-center gap-3">
             <div className="p-2 bg-secondary/10 rounded-xl text-secondary">
               <TicketIcon size={18} />
             </div>
             Meus Chamados Recentes
          </h2>
          <button
            onClick={() => navigate('/tickets')}
            className="text-xs font-bold text-secondary hover:underline flex items-center gap-1 uppercase tracking-wider"
          >
            Ver todos <ArrowRight size={14} />
          </button>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="w-8 h-8 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin" />
          </div>
        ) : myTickets.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4">
               <TicketIcon size={32} className="text-outline-variant" />
            </div>
            <p className="font-bold text-on-surface text-lg">Nenhum chamado aberto</p>
            <p className="text-sm text-on-surface-variant mt-2 max-w-xs mx-auto">Sua lista de solicitações está vazia. Precisa de ajuda com algo?</p>
          </div>
        ) : (
          <div className="divide-y divide-outline-variant">
            {myTickets.slice(0, 5).map(ticket => {
              const cfg = statusConfig[ticket.status] || statusConfig.pending;
              return (
                <div 
                  key={ticket.id} 
                  onClick={() => navigate(`/tickets/${ticket.id}`)}
                  className="p-6 hover:bg-surface-container-lowest transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-mono text-xs font-bold text-secondary bg-secondary/5 px-2 py-0.5 rounded-lg">{ticket.id}</span>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cfg.color}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                      </div>
                      <p className="text-base font-bold text-on-surface mt-2 group-hover:text-secondary transition-colors truncate">{ticket.subject || 'Sem Assunto'}</p>
                      <div className="flex items-center gap-4 mt-2">
                         <span className="text-xs font-semibold text-on-surface-variant bg-surface-container-low px-2 py-1 rounded-lg">
                           {ticket.category || 'N/A'}
                         </span>
                         <span className="text-xs text-on-surface-variant flex items-center gap-1.5 font-medium">
                           <Clock size={12} /> {new Date(ticket.created_at).toLocaleDateString('pt-BR')}
                         </span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                       <div className="p-3 bg-surface-container rounded-2xl group-hover:bg-secondary group-hover:text-white transition-all text-on-surface-variant shadow-sm">
                          <ArrowRight size={20} />
                       </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Solicitação de Suporte">
        <TicketForm
          onCancel={() => setIsModalOpen(false)}
          onSubmit={handleCreateTicket}
        />
      </Modal>
    </div>
  );
};

export default UserDashboard;
