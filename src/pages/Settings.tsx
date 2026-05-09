import React, { useState, useRef } from 'react';
import { Camera, User, Mail, Phone, Building2, Save, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import SEO from '../components/common/SEO';

const Settings = () => {
  const { user, updateUser, isTechnician } = useAuth();
  const { success, error: toastError } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [isSaving, setIsSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(user?.avatar || null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toastError('A imagem deve ter no máximo 2MB.'); return; }
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPhotoPreview(result);
      updateUser({ avatar: result });
      success('Foto atualizada!');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!name.trim()) { toastError('O nome não pode estar vazio.'); return; }
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 700));
    updateUser({ name, phone, department });
    setIsSaving(false);
    success('Configurações salvas com sucesso!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500 pb-20">
      <SEO title="Minhas Configurações" description="Gerencie seu perfil e preferências." />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Configurações</h1>
          <p className="text-sm text-on-surface-variant mt-1">Gerencie suas informações pessoais e preferências da conta.</p>
        </div>
      </div>

      {/* Card perfil */}
      <div className="bg-white rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-6 py-4 border-b border-outline-variant">
          <h2 className="font-bold text-on-surface flex items-center gap-2">
            <User size={18} className="text-secondary" /> Informações Pessoais
          </h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="relative group flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-bold text-white">{name.charAt(0) || 'U'}</span>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                  <Camera className="text-white" size={24} />
                </div>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 p-2 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-colors shadow-md"
                title="Alterar foto"
              >
                <Camera size={14} />
              </button>
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handlePhotoUpload} />
            </div>

            <div>
              <h3 className="font-bold text-on-surface text-lg">{name || 'Usuário'}</h3>
              <p className="text-sm text-on-surface-variant">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 ${isTechnician ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  <Shield size={12} />
                  {user?.role === 'admin' ? 'Administrador' : isTechnician ? 'Técnico de Suporte' : 'Usuário'}
                </span>
              </div>
              {photoPreview && (
                <button
                  onClick={() => { setPhotoPreview(null); updateUser({ avatar: undefined }); success('Foto removida.'); }}
                  className="text-xs text-red-500 hover:text-red-600 font-semibold mt-2 block"
                >
                  Remover foto
                </button>
              )}
            </div>
          </div>

          {/* Campos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                <User size={14} className="text-on-surface-variant" /> Nome Completo
              </label>
              <input
                type="text" value={name} onChange={e => setName(e.target.value)}
                className="w-full border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                <Phone size={14} className="text-on-surface-variant" /> Telefone
              </label>
              <input
                type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="(11) 99999-0000"
                className="w-full border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                <Mail size={14} className="text-on-surface-variant" /> E-mail (somente leitura)
              </label>
              <input
                type="email" value={user?.email || ''} disabled
                className="w-full border border-outline-variant rounded-xl px-4 py-2.5 text-sm bg-surface-container-low text-on-surface-variant cursor-not-allowed outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                <Building2 size={14} className="text-on-surface-variant" /> Setor / Departamento
              </label>
              <input
                type="text" value={department} onChange={e => setDepartment(e.target.value)}
                placeholder="Ex: TI, RH, Financeiro..."
                className="w-full border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-outline-variant">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2 shadow-md shadow-primary/20 disabled:opacity-70"
            >
              {isSaving ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Salvando...</>
              ) : (
                <><Save size={16} /> Salvar Alterações</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
