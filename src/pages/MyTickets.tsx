import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTickets } from '../hooks/useTickets';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Filter, Ticket as TicketIcon, Clock, CheckCircle, Minus, Search, Plus, Edit2, Trash2, UserPlus, ChevronDown } from 'lucide-react';
import Modal from '../components/common/Modal';
import TicketForm from '../components/common/TicketForm';
import SEO from '../components/common/SEO';

const STATUS_OPTS = [
  { value: 'all', label: 'Todos os Status' },
  { value: 'pending', label: 'Pendente' },
  { value: 'in_progress', label: 'Em Atendimento' },
  { value: 'resolved', label: 'Resolvido' },
];

const MOCK_TECHNICIANS = [
  { id: 'usr-tech-1', name: 'Carlos Eduardo' },
  { id: 'usr-tech-2', name: 'Ricardo Santos' },
  { id: 'usr-tech-3', name: 'Juliana Lima' },
];

const MyTickets = () => {
  const navigate = useNavigate();
  const { user, isTechnician, isAdmin } = useAuth();
  const { tickets, myTickets, loading, addTicket, updateTicket, deleteTicket, assignTechnician } = useTickets(
    isTechnician ? undefined : user?.id 
  );

  const visibleTickets = isTechnician ? tickets : myTickets;
  const { success, error } = useToast();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<any>(null);
  const [assigningTicket, setAssigningTicket] = useState<any>(null);

  const filtered = visibleTickets.filter(t => {
    const subject = t.subject || '';
    const id = t.id || '';
    const matchSearch = subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreateTicket = async (data: any) => {
    await addTicket(data);
    setIsModalOpen(false);
    success('Chamado aberto com sucesso!');
  };

  const handleUpdateTicket = async (data: any) => {
    if (!editingTicket) return;
    await updateTicket(editingTicket.id, data);
    setEditingTicket(null);
    success('Chamado atualizado com sucesso!');
  };

  const handleDeleteTicket = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!isAdmin) {
      error('Apenas administradores podem excluir chamados.');
      return;
    }
    if (window.confirm('Excluir este chamado permanentemente?')) {
      await deleteTicket(id);
      success('Chamado removido.');
    }
  };

  const handleStatusChange = async (e: React.MouseEvent, ticketId: string, newStatus: string) => {
    e.stopPropagation();
    if (!isTechnician) return;
    await updateTicket(ticketId, { status: newStatus });
    success('Status atualizado!');
  };

  const handleAssign = async (technician: { id: string, name: string }) => {
    if (!assigningTicket) return;
    await assignTechnician(assigningTicket.id, technician.id, technician.name);
    setAssigningTicket(null);
    success(`Atribuído a ${technician.name}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <SEO title="Chamados" description="Gerencie suas solicitações de suporte." />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">
            {isTechnician ? 'Gerenciamento de Chamados' : 'Meus Chamados'}
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            {isTechnician ? 'Fila centralizada para atendimento e triagem.' : 'Acompanhe o progresso das suas solicitações.'}
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-secondary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-secondary/90 transition-all shadow-sm active:scale-95"
        >
          <Plus size={18} /> Novo Chamado
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
        <div className="p-4 border-b border-outline-variant flex justify-between items-center flex-wrap gap-4 relative bg-surface-container-lowest">
          <div className="flex items-center gap-2 bg-surface-container rounded-xl px-3 py-2 flex-1 max-w-sm border border-outline-variant/50 focus-within:border-secondary transition-colors">
            <Search size={16} className="text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Buscar por ID ou assunto..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
              className="bg-transparent outline-none text-sm w-full" 
            />
          </div>

          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)} 
            className={`px-4 py-2 rounded-xl border text-sm font-bold flex items-center gap-2 transition-all ${isFilterOpen ? 'bg-secondary text-white border-secondary' : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'}`}
          >
            <Filter size={16} /> Filtros
          </button>

          {isFilterOpen && (
            <div className="absolute top-16 right-4 w-60 bg-white border border-outline-variant shadow-2xl rounded-2xl p-4 z-20 animate-in fade-in slide-in-from-top-2">
              <p className="text-[10px] font-bold uppercase text-on-surface-variant mb-3 tracking-widest">Filtrar por Status</p>
              <div className="space-y-1">
                {STATUS_OPTS.map(opt => (
                  <button 
                    key={opt.value} 
                    onClick={() => { setStatusFilter(opt.value); setIsFilterOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === opt.value ? 'bg-secondary text-white' : 'hover:bg-surface-container text-on-surface-variant'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-20 flex justify-center"><div className="w-8 h-8 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="p-20 text-center">
              <TicketIcon size={48} className="text-outline-variant mx-auto mb-4" />
              <p className="font-bold text-on-surface">Nenhum chamado encontrado</p>
              <p className="text-sm text-on-surface-variant mt-1">Tente ajustar os filtros ou abrir um novo chamado.</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">ID / Data</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Assunto</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Técnico</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                  <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filtered.map(ticket => (
                  <tr 
                    key={ticket.id} 
                    onClick={() => navigate(`/tickets/${ticket.id}`)} 
                    className="hover:bg-surface-container-lowest transition-colors cursor-pointer group"
                  >
                    <td className="py-4 px-6">
                      <p className="font-mono text-sm font-bold text-secondary">{ticket.id}</p>
                      <p className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-1 font-medium">
                        <Clock size={10} /> {new Date(ticket.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                       <p className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors truncate max-w-[200px]">
                         {ticket.subject || 'Sem Assunto'}
                       </p>
                    </td>
                    <td className="py-4 px-6">
                       {ticket.assignee_name ? (
                          <span className="text-xs font-medium text-on-surface-variant flex items-center gap-2">
                             <div className="w-5 h-5 rounded-full bg-secondary/10 text-secondary text-[10px] flex items-center justify-center font-bold">{ticket.assignee_name.charAt(0)}</div>
                             {ticket.assignee_name}
                          </span>
                       ) : (
                          <span className="text-[10px] font-bold text-outline-variant uppercase">Pendente</span>
                       )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="relative inline-block" onClick={e => e.stopPropagation()}>
                        <select 
                          disabled={!isTechnician}
                          value={ticket.status}
                          onChange={(e) => handleStatusChange(e as any, ticket.id, e.target.value)}
                          className={`appearance-none pl-3 pr-8 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-all ${
                            ticket.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                            ticket.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                            'bg-green-100 text-green-700'
                          } disabled:cursor-default`}
                        >
                          <option value="pending">Pendente</option>
                          <option value="in_progress">Em Atendimento</option>
                          <option value="resolved">Resolvido</option>
                        </select>
                        {isTechnician && <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                       <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {isAdmin && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); setAssigningTicket(ticket); }}
                              className="p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all"
                            >
                               <UserPlus size={16} />
                            </button>
                          )}
                          <button 
                            onClick={(e) => { e.stopPropagation(); setEditingTicket(ticket); }}
                            className="p-2 text-on-surface-variant hover:bg-surface-container rounded-xl transition-all"
                          >
                             <Edit2 size={16} />
                          </button>
                          {isAdmin && (
                            <button 
                              onClick={(e) => handleDeleteTicket(e, ticket.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                            >
                               <Trash2 size={16} />
                            </button>
                          )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal Criação */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Abrir Novo Chamado">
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
          <div className="grid gap-2">
            {MOCK_TECHNICIANS.map(tech => (
              <button
                key={tech.id}
                onClick={() => handleAssign(tech)}
                className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:bg-surface-container hover:border-secondary transition-all text-left"
              >
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container font-bold flex items-center justify-center">{tech.name.charAt(0)}</div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{tech.name}</p>
                  <p className="text-xs text-on-surface-variant">Especialista em Suporte</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyTickets;
