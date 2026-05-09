import React, { useMemo, useState } from 'react';
import { 
  Package, Plus, Filter, Download, Monitor, 
  Smartphone, Wrench, MoreHorizontal, User, 
  Search, MapPin, Laptop, Smartphone as PhoneIcon, 
  ArrowRight, History, Trash2, Edit 
} from 'lucide-react';
import { useEquipments } from '../hooks/useEquipments';
import { useToast } from '../contexts/ToastContext';
import Modal from '../components/common/Modal';
import SEO from '../components/common/SEO';

const Inventory = () => {
  const { equipments, loading, error, addEquipment, updateEquipment } = useEquipments();
  const { success, error: toastError } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEq, setSelectedEq] = useState<any>(null);

  // Form states
  const [newModel, setNewModel] = useState('');
  const [newType, setNewType] = useState('desktop');
  const [newSerial, setNewSerial] = useState('');
  const [newDepartment, setNewDepartment] = useState('');
  const [newAssignedUser, setNewAssignedUser] = useState('');

  const kpis = useMemo(() => {
    if (!equipments.length) return [];
    
    const total = equipments.length;
    const available = equipments.filter(e => e.status === 'available').length;
    const inUse = equipments.filter(e => e.status === 'in_use').length;
    const maintenance = equipments.filter(e => e.status === 'maintenance').length;

    return [
      { label: 'Total de Ativos', value: total, sub: 'Itens em estoque', icon: <Package size={20} className="text-secondary" />, color: 'bg-secondary-container' },
      { label: 'Disponíveis', value: available, sub: 'Prontos para uso', icon: <Package size={20} className="text-green-600" />, color: 'bg-green-100' },
      { label: 'Em Uso', value: inUse, sub: 'Alocados a usuários', icon: <User size={20} className="text-blue-600" />, color: 'bg-blue-100' },
      { label: 'Manutenção', value: maintenance, sub: 'Reparo ou descarte', icon: <Wrench size={20} className="text-amber-600" />, color: 'bg-amber-100' },
    ];
  }, [equipments]);

  const filteredEquipments = equipments.filter(eq => {
    const matchesSearch = 
      eq.model_desc.toLowerCase().includes(searchTerm.toLowerCase()) || 
      eq.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.type.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'all' || eq.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddEquipment = async () => {
    if (!newModel || !newSerial) {
      toastError("Preencha todos os campos obrigatórios.");
      return;
    }
    
    await addEquipment({
      model_desc: newModel,
      type: newType,
      serial_number: newSerial,
      status: 'available',
      assigned_user_id: newAssignedUser || 'Não Atribuído',
      department_id: newDepartment || 'TI Geral',
      created_at: new Date().toISOString()
    });
    
    setNewModel('');
    setNewType('desktop');
    setNewSerial('');
    setNewDepartment('');
    setNewAssignedUser('');
    setIsModalOpen(false);
    success("Equipamento cadastrado com sucesso!");
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'smartphone': return <PhoneIcon size={18} />;
      case 'desktop': return <Monitor size={18} />;
      case 'notebook': return <Laptop size={18} />;
      default: return <Package size={18} />;
    }
  };

  if (loading) return (
    <div className="p-12 flex flex-col items-center justify-center animate-pulse">
      <Package size={48} className="text-outline-variant mb-4" />
      <p className="text-on-surface-variant font-medium">Carregando inventário...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <SEO title="Inventário" description="Controle de ativos de hardware." />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Inventário de Ativos</h1>
          <p className="text-sm text-on-surface-variant mt-1">Controle de hardware, ciclo de vida e alocações setoriais.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-secondary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all shadow-sm active:scale-95">
          <Plus size={18} />
          Novo Equipamento
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-outline-variant hover:shadow-md transition-all group flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 rounded-xl ${kpi.color}`}>
                {kpi.icon}
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{kpi.label}</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-on-surface block">{kpi.value}</span>
              <p className="text-xs text-on-surface-variant mt-1 font-medium">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
        <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-white flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-surface-container rounded-xl px-4 py-2.5 flex-1 max-w-sm border border-outline-variant/50 focus-within:border-secondary transition-all">
            <Search size={18} className="text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Buscar modelo, série ou tipo..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)} 
              className={`px-4 py-2 rounded-xl transition-all border flex items-center gap-2 text-sm font-semibold ${isFilterOpen ? 'bg-secondary text-white border-secondary' : 'bg-white text-on-surface-variant border-outline-variant hover:bg-surface-container'}`}
            >
              <Filter size={16} /> Filtros
            </button>
            <button onClick={() => window.print()} className="px-4 py-2 bg-white text-on-surface-variant border border-outline-variant rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-surface-container transition-all">
              <Download size={16} /> Exportar
            </button>
          </div>

          {isFilterOpen && (
            <div className="absolute top-16 right-4 w-64 bg-white border border-outline-variant shadow-xl rounded-2xl p-4 z-20 animate-in fade-in slide-in-from-top-2">
              <h3 className="font-bold text-xs uppercase tracking-widest text-on-surface-variant mb-3">Status</h3>
              <div className="flex flex-col gap-1">
                 {['all', 'available', 'in_use', 'maintenance'].map(s => (
                   <button 
                     key={s} 
                     onClick={() => setStatusFilter(s)}
                     className={`text-left px-3 py-2 rounded-lg text-sm font-medium capitalize ${statusFilter === s ? 'bg-secondary text-white' : 'hover:bg-surface-container text-on-surface-variant'}`}
                   >
                     {s === 'all' ? 'Todos' : s.replace('_', ' ')}
                   </button>
                 ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant">
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Modelo / Tipo</th>
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Nº de Série</th>
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Departamento</th>
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Responsável</th>
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="py-4 px-6 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredEquipments.map((eq) => (
                <tr key={eq.id} className="hover:bg-surface-container-lowest transition-colors cursor-pointer group" onClick={() => setSelectedEq(eq)}>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-secondary shadow-sm">
                           {getTypeIcon(eq.type)}
                       </div>
                       <div>
                          <p className="text-sm font-bold text-on-surface">{eq.model_desc}</p>
                          <p className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">{eq.type}</p>
                       </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-mono text-sm font-medium text-secondary">
                    {eq.serial_number}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface">
                      <MapPin size={14} className="text-on-surface-variant" />
                      {eq.department_id}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm font-medium text-on-surface">{eq.assigned_user_id || '—'}</p>
                  </td>
                  <td className="py-4 px-6">
                     <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                      eq.status === 'available' ? 'bg-green-100 text-green-700' :
                      eq.status === 'in_use' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${
                        eq.status === 'available' ? 'bg-green-500' :
                        eq.status === 'in_use' ? 'bg-blue-500' : 'bg-amber-500'
                      }`} />
                      {eq.status === 'available' ? 'Disponível' : eq.status === 'in_use' ? 'Em Uso' : 'Manutenção'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 hover:bg-surface-container rounded-lg text-on-surface-variant transition-colors">
                          <Edit size={16} />
                       </button>
                       <button className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors">
                          <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEquipments.length === 0 && (
            <div className="p-12 text-center">
               <Package size={40} className="text-outline-variant mx-auto mb-3" />
               <p className="text-on-surface font-semibold">Nenhum equipamento encontrado</p>
               <p className="text-sm text-on-surface-variant mt-1">Revise seus critérios de busca.</p>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Cadastrar Ativo">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2 tracking-widest">Modelo / Descrição</label>
            <input 
              type="text" 
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:border-secondary outline-none transition-all" 
              placeholder="Ex: Dell Latitude 5420..." 
              value={newModel}
              onChange={(e) => setNewModel(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2 tracking-widest">Tipo de Ativo</label>
              <select 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:border-secondary outline-none transition-all"
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
              >
                <option value="desktop">Desktop</option>
                <option value="notebook">Notebook</option>
                <option value="monitor">Monitor</option>
                <option value="smartphone">Smartphone</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2 tracking-widest">Número de Série</label>
              <input 
                type="text" 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:border-secondary outline-none transition-all" 
                placeholder="SN-XXXXX" 
                value={newSerial}
                onChange={(e) => setNewSerial(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2 tracking-widest">Setor / Local</label>
              <input 
                type="text" 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:border-secondary outline-none transition-all" 
                placeholder="Ex: RH, Financeiro..." 
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-on-surface-variant mb-2 tracking-widest">Responsável Atual</label>
              <input 
                type="text" 
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-3 text-sm focus:border-secondary outline-none transition-all" 
                placeholder="Nome do usuário" 
                value={newAssignedUser}
                onChange={(e) => setNewAssignedUser(e.target.value)}
              />
            </div>
          </div>
          <div className="pt-4 flex gap-2">
             <button onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2.5 bg-surface-container text-on-surface font-bold rounded-xl hover:bg-surface-container-high transition-all">
               Cancelar
             </button>
             <button onClick={handleAddEquipment} className="flex-1 px-4 py-2.5 bg-secondary text-white font-bold rounded-xl hover:bg-secondary/90 transition-all shadow-md">
               Salvar Ativo
             </button>
          </div>
        </div>
      </Modal>

      {/* Modal Detalhes */}
      <Modal isOpen={!!selectedEq} onClose={() => setSelectedEq(null)} title="Detalhes do Ativo">
         {selectedEq && (
           <div className="space-y-5">
              <div className="flex gap-4 p-4 bg-surface-container-lowest rounded-2xl border border-outline-variant">
                 <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center text-secondary">
                    {getTypeIcon(selectedEq.type)}
                 </div>
                 <div>
                    <h4 className="text-lg font-bold text-on-surface">{selectedEq.model_desc}</h4>
                    <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">{selectedEq.type}</p>
                    <p className="text-xs font-mono font-bold text-secondary mt-1">{selectedEq.serial_number}</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/50">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Status do Ciclo</p>
                    <select 
                      value={selectedEq.status}
                      onChange={(e) => {
                        updateEquipment(selectedEq.id, { status: e.target.value });
                        setSelectedEq({...selectedEq, status: e.target.value});
                        success('Status do equipamento atualizado!');
                      }}
                      className="w-full bg-transparent text-sm font-bold text-on-surface outline-none cursor-pointer"
                    >
                      <option value="available">Disponível</option>
                      <option value="in_use">Em Uso</option>
                      <option value="maintenance">Manutenção</option>
                    </select>
                 </div>
                 <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/50">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Localização</p>
                    <p className="text-sm font-bold text-on-surface truncate">{selectedEq.department_id}</p>
                 </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant">
                 <div className="flex justify-between items-center mb-3">
                    <h5 className="text-sm font-bold text-on-surface">Histórico de Alocações</h5>
                    <History size={16} className="text-on-surface-variant" />
                 </div>
                 <div className="space-y-3">
                    <div className="flex items-center gap-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                       <p className="text-xs text-on-surface-variant">Cadastrado no sistema em {new Date(selectedEq.created_at).toLocaleDateString()}</p>
                    </div>
                    {selectedEq.assigned_user_id && (
                       <div className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          <p className="text-xs text-on-surface-variant">Atribuído a <span className="font-bold">{selectedEq.assigned_user_id}</span></p>
                       </div>
                    )}
                 </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                 <button onClick={() => setSelectedEq(null)} className="px-5 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container rounded-xl transition-all">
                   Fechar
                 </button>
                 <button className="px-5 py-2 text-sm font-bold bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-all flex items-center gap-2">
                   Gerar Etiqueta <ArrowRight size={14} />
                 </button>
              </div>
           </div>
         )}
      </Modal>
    </div>
  );
};

export default Inventory;
