import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Send, Paperclip, Wrench, 
  CheckCircle2, AlertCircle, User, MessageSquare, 
  FileText, History, MoreVertical, Shield, ChevronDown, UserPlus
} from 'lucide-react';
import { useTickets } from '../hooks/useTickets';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import SEO from '../components/common/SEO';
import Modal from '../components/common/Modal';

// Técnicos simulados para atribuição
const MOCK_TECHNICIANS = [
  { id: 'usr-tech-1', name: 'Carlos Eduardo' },
  { id: 'usr-tech-2', name: 'Ricardo Santos' },
  { id: 'usr-tech-3', name: 'Juliana Lima' },
];

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isTechnician, isAdmin } = useAuth();
  const { tickets, updateTicket, assignTechnician, loading } = useTickets();
  const { success, warning, error } = useToast();
  
  const [ticket, setTicket] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const found = tickets.find(t => t.id === id);
    if (found) setTicket(found);
  }, [id, tickets]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [ticket?.messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: `msg-${Date.now()}`,
      sender_id: user?.id,
      sender_name: user?.name,
      text: newMessage,
      is_internal: isInternal,
      created_at: new Date().toISOString(),
    };

    const updatedMessages = [...(ticket.messages || []), msg];
    await updateTicket(ticket.id, { messages: updatedMessages });
    
    setNewMessage('');
    success(isInternal ? 'Nota interna adicionada.' : 'Mensagem enviada.');
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!isTechnician) {
      error('Apenas técnicos podem alterar o status.');
      return;
    }
    await updateTicket(ticket.id, { status: newStatus });
    success(`Status alterado para ${newStatus.replace('_', ' ')}.`);
  };

  const handleAssign = async (technician: { id: string, name: string }) => {
    if (!isAdmin) return;
    await assignTechnician(ticket.id, technician.id, technician.name);
    setIsAssignModalOpen(false);
    success(`Chamado atribuído a ${technician.name}`);
  };

  if (loading || !ticket) {
    return (
      <div className="p-12 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin mb-4" />
        <p className="text-on-surface-variant font-medium">Carregando detalhes do chamado...</p>
      </div>
    );
  }

  // Filtra mensagens internas se o usuário não for técnico
  const visibleMessages = ticket.messages?.filter((msg: any) => !msg.is_internal || isTechnician) || [];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <SEO title={`Chamado ${ticket.id}`} description={ticket.subject} />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 hover:bg-surface-container rounded-xl transition-all text-on-surface-variant"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
               <span className="font-mono font-bold text-secondary">{ticket.id}</span>
               <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                 ticket.priority === 'critical' ? 'bg-red-100 text-red-700' : 'bg-surface-container text-on-surface-variant'
               }`}>
                 {ticket.priority}
               </span>
            </div>
            <h1 className="text-xl font-bold text-on-surface mt-1">{ticket.subject}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
           {isTechnician ? (
             <div className="relative">
                <select 
                  value={ticket.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className={`appearance-none pl-4 pr-10 py-2 rounded-xl text-sm font-bold outline-none border transition-all cursor-pointer ${
                    ticket.status === 'pending' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                    ticket.status === 'in_progress' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                    'bg-green-50 border-green-200 text-green-700'
                  }`}
                >
                  <option value="pending">Pendente</option>
                  <option value="in_progress">Em Atendimento</option>
                  <option value="resolved">Resolvido</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
             </div>
           ) : (
             <span className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                ticket.status === 'pending' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                ticket.status === 'in_progress' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                'bg-green-50 border-green-200 text-green-700'
             }`}>
                {ticket.status === 'pending' ? 'Pendente' : ticket.status === 'in_progress' ? 'Em Atendimento' : 'Resolvido'}
             </span>
           )}
           
           {isAdmin && (
             <button className="p-2 bg-white border border-outline-variant rounded-xl text-on-surface-variant hover:bg-surface-container transition-all">
                <MoreVertical size={20} />
             </button>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Interaction Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-outline-variant p-6 shadow-sm">
             <div className="flex items-center gap-2 mb-4">
                <FileText size={18} className="text-secondary" />
                <h3 className="font-bold text-on-surface">Descrição Original</h3>
             </div>
             <p className="text-on-surface text-sm leading-relaxed bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30">
                {ticket.description || 'Nenhuma descrição detalhada.'}
             </p>
             <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span className="flex items-center gap-1"><User size={12} /> {ticket.requester_name || 'Usuário'}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {new Date(ticket.created_at).toLocaleString('pt-BR')}</span>
             </div>
          </div>

          <div className="bg-white rounded-2xl border border-outline-variant flex flex-col h-[500px] shadow-sm overflow-hidden">
             <div className="p-4 border-b border-outline-variant bg-surface-container-lowest flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <MessageSquare size={18} className="text-secondary" />
                   <h3 className="font-bold text-on-surface text-sm">Interações</h3>
                </div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">{visibleMessages.length} mensagens</span>
             </div>

             <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-surface-container-lowest/50">
                {visibleMessages.length === 0 ? (
                   <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-50">
                      <MessageSquare size={48} className="mb-3" />
                      <p className="text-sm font-medium">Nenhuma interação registrada ainda.</p>
                   </div>
                ) : (
                  visibleMessages.map((msg: any) => (
                    <div key={msg.id} className={`flex flex-col ${msg.sender_id === user?.id ? 'items-end' : 'items-start'}`}>
                       <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                         msg.is_internal ? 'bg-amber-50 border border-amber-200 text-amber-900' :
                         msg.sender_id === user?.id ? 'bg-secondary text-white' : 'bg-white border border-outline-variant text-on-surface'
                       }`}>
                          {msg.is_internal && (
                            <div className="flex items-center gap-1 text-[10px] font-bold uppercase mb-1 opacity-70">
                               <Shield size={10} /> Nota Interna
                            </div>
                          )}
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                          <div className={`mt-2 text-[9px] font-bold uppercase tracking-wider opacity-60 flex justify-between gap-4 ${
                            msg.sender_id === user?.id ? 'text-white/80' : 'text-on-surface-variant'
                          }`}>
                             <span>{msg.sender_name || 'Anônimo'}</span>
                             <span>{new Date(msg.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                       </div>
                    </div>
                  ))
                )}
             </div>

             <div className="p-4 border-t border-outline-variant bg-white">
                <form onSubmit={handleSendMessage} className="space-y-3">
                   <div className="flex items-center gap-2 mb-2">
                      {isTechnician && (
                        <button 
                          type="button"
                          onClick={() => setIsInternal(!isInternal)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-1.5 ${
                            isInternal ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                          }`}
                        >
                           <Shield size={12} /> Nota Interna
                        </button>
                      )}
                      <button type="button" className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all" title="Anexar Arquivo">
                         <Paperclip size={18} />
                      </button>
                   </div>
                   <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={isInternal ? "Escreva uma nota técnica..." : "Escreva sua mensagem aqui..."}
                        className="flex-1 bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-secondary transition-all"
                      />
                      <button 
                        type="submit" 
                        disabled={!newMessage.trim()}
                        className="p-2.5 bg-secondary text-white rounded-xl shadow-md hover:bg-secondary/90 transition-all active:scale-95 disabled:opacity-50"
                      >
                         <Send size={20} />
                      </button>
                   </div>
                </form>
             </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-on-surface text-sm">Informações</h3>
                {isAdmin && (
                  <button 
                    onClick={() => setIsAssignModalOpen(true)}
                    className="p-1.5 text-secondary hover:bg-secondary/10 rounded-lg transition-all"
                    title="Mudar Técnico"
                  >
                    <UserPlus size={16} />
                  </button>
                )}
              </div>
              <div className="space-y-4">
                 <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Categoria</p>
                    <span className="px-2 py-1 bg-secondary-container text-on-secondary-container rounded-lg text-[10px] font-bold uppercase">
                       {ticket.category}
                    </span>
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Técnico Responsável</p>
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">
                          {ticket.assignee_name ? ticket.assignee_name.charAt(0) : <User size={14} />}
                       </div>
                       <div>
                          <p className="text-sm font-bold text-on-surface leading-none">{ticket.assignee_name || 'Não atribuído'}</p>
                          {isAdmin && (
                            <button onClick={() => setIsAssignModalOpen(true)} className="text-[10px] text-secondary hover:underline font-bold uppercase mt-1">Alterar</button>
                          )}
                       </div>
                    </div>
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">SLA Estimado</p>
                    <div className="flex items-center gap-2 text-sm font-medium text-on-surface">
                       <Clock size={16} className="text-secondary" />
                       <span>24 horas úteis</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-2xl border border-outline-variant p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-on-surface text-sm">Linha do Tempo</h3>
                 <History size={16} className="text-on-surface-variant" />
              </div>
              <div className="space-y-4 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container">
                 <div className="relative pl-7">
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-sm" />
                    <p className="text-xs font-bold text-on-surface">Chamado Criado</p>
                    <p className="text-[10px] text-on-surface-variant font-medium">{new Date(ticket.created_at).toLocaleString('pt-BR')}</p>
                 </div>
                 {ticket.assignee_id && (
                    <div className="relative pl-7">
                       <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-sm" />
                       <p className="text-xs font-bold text-on-surface">Técnico Atribuído</p>
                       <p className="text-[10px] text-on-surface-variant font-medium">{ticket.assignee_name}</p>
                    </div>
                 )}
                 {ticket.status === 'resolved' && (
                    <div className="relative pl-7">
                       <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-green-500 border-4 border-white shadow-sm" />
                       <p className="text-xs font-bold text-on-surface">Finalizado</p>
                       <p className="text-[10px] text-on-surface-variant font-medium">Chamado Resolvido</p>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>

      <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)} title="Atribuir Técnico">
        <div className="grid gap-2">
           {MOCK_TECHNICIANS.map(tech => (
             <button
               key={tech.id}
               onClick={() => handleAssign(tech)}
               className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl hover:bg-surface-container transition-all text-left"
             >
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container font-bold flex items-center justify-center">{tech.name.charAt(0)}</div>
                <p className="text-sm font-bold text-on-surface">{tech.name}</p>
             </button>
           ))}
        </div>
      </Modal>
    </div>
  );
};

export default TicketDetail;
