import React, { useState } from 'react';
import { 
  Plus, Wrench, Package, CheckCircle2, Filter, 
  Download, ArrowUp, ArrowDown, Minus, UserPlus, 
  Eye, Clock, AlertTriangle, Edit2, Trash2, Search,
  ChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/common/Modal';
import TicketForm from '../components/common/TicketForm';
import { useTickets } from '../hooks/useTickets';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import SEO from '../components/common/SEO';

// Técnicos simulados para atribuição
const MOCK_TECHNICIANS = [
  { id: 'usr-tech-1', name: 'Carlos Eduardo' },
  { id: 'usr-tech-2', name: 'Ricardo Santos' },
  { id: 'usr-tech-3', name: 'Juliana Lima' },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isTechnician } = useAuth();
  const { tickets, addTicket, updateTicket, deleteTicket, assignTechnician, loading } = useTickets();
  const { success, warning, error } = useToast();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingTicket, setEditingTicket] = useState<any>(null);
  const [assigningTicket, setAssigningTicket] = useState<any>(null);

  const kpis = [
    { 
      label: 'Pendentes', 
      value: tickets.filter(t => t.status === 'pending').length, 
      sub: 'Aguardando triagem', 
      icon: <Clock size={20} className="text-amber-600" />, 
      color: 'bg-amber-100' 
    },
    { 
      label: 'Em Atendimento', 
      value: tickets.filter(t => t.status === 'in_progress').length, 
      sub: 'Técnicos alocados', 
      icon: <Wrench size={20} className="text-blue-600" />, 
      color: 'bg-blue-100' 
    },
    { 
      label: 'Críticos', 
      value: tickets.filter(t => t.priority === 'critical' && t.status !== 'resolved').length, 
      sub: 'SLA em risco', 
      icon: <AlertTriangle size={20} className="text-red-600" />, 
      color: 'bg-red-100' 
    },
    { 
      label: 'Resolvidos', 
      value: tickets.filter(t => t.status === 'resolved').length, 
      sub: 'Últimos 7 dias', 
      icon: <CheckCircle2 size={20} className="text-green-600" />, 
      color: 'bg-green-100' 
    },
  ];

  const filteredTickets = tickets.filter(t => {
    const matchCategory = filterCategory === 'all' || t.category === filterCategory;
    const matchStatus = filterStatus === 'all' || t.status === filterStatus;
    return matchCategory && matchStatus;
  });

  const handleCreateTicket = async (data: any) => {
    await addTicket(data);
    setIsModalOpen(false);
    success('Chamado técnico aberto com sucesso!');
  };

  const handleUpdateTicket = async (data: any) => {
    if (!editingTicket) return;
    await updateTicket(editingTicket.id, data);
    setEditingTicket(null);
    success('Chamado atualizado com sucesso!');
  };

  const handleDeleteTicket = async (id: string) => {
    if (!isAdmin) {
      error('Apenas administradores podem excluir chamados.');
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este chamado? Esta ação não pode ser desfeita.')) {
      await deleteTicket(id);
      success('Chamado excluído permanentemente.');
    }
  };

  const handleStatusChange = async (ticketId: string, newStatus: string) => {
    if (!isTechnician) {
      error('Você não tem permissão para alterar o status.');
      return;
    }
    await updateTicket(ticketId, { status: newStatus });
    success('Status atualizado!');
  };

  const handleAssign = async (technician: { id: string, name: string }) => {
    if (!assigningTicket) return;
    await assignTechnician(assigningTicket.id, technician.id, technician.name);
    setAssigningTicket(null);
    success(`Chamado atribuído a ${technician.name}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <SEO title="Painel Técnico" description="Gerenciamento centralizado de incidentes e infraestrutura." />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Painel de Controle Técnico</h1>
          <p className="text-sm text-on-surface-variant mt-1">Gerenciamento centralizado de incidentes e infraestrutura.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-secondary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all shadow-sm active:scale-95"
        >
          <Plus size={18} />
          Abrir Chamado
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-outline-variant hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-3">
              <div className={`p-2.5 rounded-xl ${kpi.color}`}>
                {kpi.icon}
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{kpi.label}</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-on-surface">{kpi.value}</span>
              <p className="text-xs text-on-surface-variant mt-1 font-medium">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
        <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
          <div className="flex items-center gap-3">
             <h3 className="font-bold text-on-surface">Fila de Atendimento</h3>
             <span className="px-2 py-0.5 bg-surface-container rounded-md text-[10px] font-bold text-on-surface-variant uppercase">
                {filteredTickets.length} chamados
             </span>
          </div>
          <div className="flex items-center gap-2">
             <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-all">
                <Filter size={14} /> Filtros
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-lg text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-all">
                <Download size={14} /> Exportar
             </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-20 flex flex-col items-center justify-center">
               <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin mb-4" />
               <p className="text-sm font-medium text-on-surface-variant">Carregando fila...</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-lowest border-b border-outline-variant">
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">ID / Prioridade</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Assunto</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Técnico Atribuído</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredTickets.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center">
                       <AlertTriangle size={48} className="mx-auto text-outline-variant mb-4" />
                       <p className="font-bold text-on-surface">Nenhum chamado encontrado</p>
                       <p className="text-sm text-on-surface-variant mt-1">Ajuste os filtros ou crie uma nova solicitação.</p>
                    </td>
                  </tr>
                ) : (
                  filteredTickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-surface-container-lowest transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono font-bold text-secondary text-sm">{ticket.id}</span>
                          <div className="flex items-center gap-1">
                             <span className={`w-1.5 h-1.5 rounded-full ${
                               ticket.priority === 'critical' ? 'bg-red-500' :
                               ticket.priority === 'high' ? 'bg-orange-500' :
                               ticket.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                             }`} />
                             <span className="text-[10px] font-bold uppercase text-on-surface-variant">{ticket.priority}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="text-sm font-semibold text-on-surface mb-0.5 truncate max-w-[240px]">{ticket.subject || 'Sem Assunto'}</p>
                        <p className="text-[10px] text-on-surface-variant flex items-center gap-1 font-medium">
                           <Clock size={10} /> {new Date(ticket.created_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        {ticket.assignee_name ? (
                          <div className="flex items-center gap-2">
                             <div className="w-6 h-6 rounded-full bg-secondary text-white text-[10px] font-bold flex items-center justify-center">
                               {ticket.assignee_name.charAt(0)}
                             </div>
                             <span className="text-sm font-medium text-on-surface">{ticket.assignee_name}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-on-surface-variant italic font-medium">Não atribuído</span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <div className="relative inline-block">
                          <select 
                            disabled={!isTechnician}
                            value={ticket.status}
                            onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                            className={`appearance-none pl-3 pr-8 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                              ticket.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                              ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                              'bg-green-100 text-green-700'
                            } disabled:cursor-not-allowed`}
                          >
                            <option value="pending">Pendente</option>
                            <option value="in_progress">Em Atendimento</option>
                            <option value="resolved">Resolvido</option>
                          </select>
                          {isTechnician && (
                            <ChevronDown size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {isAdmin && (
                            <button onClick={() => setAssigningTicket(ticket)} className="p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all" title="Atribuir Técnico">
                              <UserPlus size={16} />
                            </button>
                          )}
                          <button onClick={() => setEditingTicket(ticket)} className="p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all" title="Editar">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => navigate(`/tickets/${ticket.id}`)} className="p-2 text-secondary hover:bg-secondary-container rounded-xl transition-all" title="Ver Detalhes">
                            <Eye size={16} />
                          </button>
                          {isAdmin && (
                            <button onClick={() => handleDeleteTicket(ticket.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Excluir">
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal Criação */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Chamado Técnico">
        <TicketForm 
          onCancel={() => setIsModalOpen(false)} 
          onSubmit={handleCreateTicket} 
        />
      </Modal>

      {/* Modal Edição */}
      <Modal isOpen={!!editingTicket} onClose={() => setEditingTicket(null)} title={`Editar Chamado ${editingTicket?.id}`}>
        {editingTicket && (
          <TicketForm 
            initialData={editingTicket}
            onCancel={() => setEditingTicket(null)} 
            onSubmit={handleUpdateTicket} 
          />
        )}
      </Modal>

      {/* Modal Atribuição */}
      <Modal isOpen={!!assigningTicket} onClose={() => setAssigningTicket(null)} title="Atribuir Técnico Responsável">
        <div className="space-y-4">
          <p className="text-sm text-on-surface-variant mb-4">Selecione o técnico especializado para atender ao chamado <span className="font-bold text-on-surface">{assigningTicket?.id}</span>.</p>
          <div className="grid gap-2">
            {MOCK_TECHNICIANS.map(tech => (
              <button
                key={tech.id}
                onClick={() => handleAssign(tech)}
                className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:bg-surface-container hover:border-secondary transition-all group text-left"
              >
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container font-bold flex items-center justify-center">
                  {tech.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-on-surface">{tech.name}</p>
                  <p className="text-xs text-on-surface-variant">Técnico de Suporte Nível 1</p>
                </div>
                <ChevronDown size={18} className="-rotate-90 text-outline-variant group-hover:text-secondary transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
