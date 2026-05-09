import React, { useState, useEffect } from 'react';

interface TicketFormProps {
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  initialData?: any;
}

const TicketForm: React.FC<TicketFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    category: 'Informática/TI',
    priority: 'medium',
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        subject: initialData.subject || '',
        category: initialData.category || 'Informática/TI',
        priority: initialData.priority || 'medium',
        description: initialData.description || ''
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-on-surface mb-1">Assunto do Chamado *</label>
        <input 
          required 
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          type="text" 
          placeholder="Ex: Teclado não funciona" 
          className="w-full bg-surface-container border border-outline-variant rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-on-surface mb-1">Categoria *</label>
          <select 
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-surface-container border border-outline-variant rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors"
          >
            <option value="Informática/TI">Informática/TI</option>
            <option value="Elétrica">Elétrica</option>
            <option value="Manutenção Predial">Manutenção Predial</option>
            <option value="Dúvidas e Acessos">Dúvidas e Acessos</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-on-surface mb-1">Prioridade *</label>
          <select 
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full bg-surface-container border border-outline-variant rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors"
          >
            <option value="low">Baixa</option>
            <option value="medium">Média</option>
            <option value="high">Alta</option>
            <option value="critical">Crítica</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-on-surface mb-1">Descrição *</label>
        <textarea 
          required
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4} 
          placeholder="Descreva o problema com o máximo de detalhes possível..." 
          className="w-full bg-surface-container border border-outline-variant rounded-lg p-3 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
        ></textarea>
      </div>

      <div className="pt-4 flex items-center justify-end gap-3 border-t border-outline-variant">
        <button 
          type="button" 
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors"
        >
          Cancelar
        </button>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-secondary text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-md active:scale-95"
        >
          {loading ? 'Salvando...' : (initialData ? 'Atualizar Chamado' : 'Abrir Chamado')}
        </button>
      </div>
    </form>
  );
};

export default TicketForm;
