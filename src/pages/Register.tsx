import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Phone, Lock, Eye, EyeOff, Shield, ChevronRight } from 'lucide-react';
import { useAuth, type UserRole } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  department: string;
}

interface Errors {
  [key: string]: string;
}

const DEPARTMENTS = [
  'TI / Suporte', 'Recursos Humanos', 'Financeiro', 'Vendas',
  'Operações', 'Jurídico', 'Marketing', 'Logística', 'Outro',
];

const Register = () => {
  const { register } = useAuth();
  const { success, error: toastError } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', password: '',
    confirmPassword: '', role: 'user', department: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const setField = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim() || form.name.trim().length < 3) e.name = 'Nome deve ter ao menos 3 caracteres.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Informe um e-mail válido.';
    if (!/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Informe um telefone válido.';
    if (form.password.length < 6) e.password = 'A senha deve ter ao menos 6 caracteres.';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'As senhas não coincidem.';
    if (!form.department) e.department = 'Selecione um setor.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
        department: form.department,
      });
      success('Conta criada com sucesso! Bem-vindo(a)!');
      navigate('/');
    } catch (err: any) {
      toastError(err.message || 'Erro ao criar conta.');
      setErrors({ email: err.message });
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ id, label, icon, error, children }: any) => (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-on-surface mb-1.5">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60">{icon}</div>
        {children}
      </div>
      {error && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><span>⚠</span>{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/20 animate-in fade-in zoom-in-95 duration-500">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary px-8 py-8 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <UserPlus size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold">Criar Conta</h1>
                <p className="text-white/80 text-sm">Portal Stitch Suporte</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Tipo de Usuário */}
              <div>
                <label className="block text-sm font-semibold text-on-surface mb-2">Tipo de Acesso</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'user', label: 'Usuário', desc: 'Abre e acompanha chamados', icon: <User size={20} className="text-green-500" /> },
                    { value: 'technician', label: 'Técnico', desc: 'Atende e gerencia chamados', icon: <Shield size={20} className="text-blue-500" /> },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setField('role', opt.value as UserRole)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${form.role === opt.value ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-outline'}`}
                    >
                      <div className="flex items-center gap-2 mb-1">{opt.icon}<span className="font-semibold text-sm">{opt.label}</span></div>
                      <p className="text-xs text-on-surface-variant">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Nome */}
              <Field id="name" label="Nome Completo" icon={<User size={16} />} error={errors.name}>
                <input
                  id="name" type="text" autoComplete="name"
                  value={form.name} onChange={e => setField('name', e.target.value)}
                  placeholder="João da Silva"
                  className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.name ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                />
              </Field>

              {/* Email */}
              <Field id="email" label="E-mail Corporativo" icon={<Mail size={16} />} error={errors.email}>
                <input
                  id="email" type="email" autoComplete="email"
                  value={form.email} onChange={e => setField('email', e.target.value)}
                  placeholder="joao@empresa.com"
                  className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.email ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                />
              </Field>

              {/* Telefone */}
              <Field id="phone" label="Telefone" icon={<Phone size={16} />} error={errors.phone}>
                <input
                  id="phone" type="tel" autoComplete="tel"
                  value={form.phone} onChange={e => setField('phone', e.target.value)}
                  placeholder="(11) 99999-0000"
                  className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                />
              </Field>

              {/* Setor */}
              <div>
                <label className="block text-sm font-semibold text-on-surface mb-1.5">Setor / Departamento</label>
                <select
                  value={form.department} onChange={e => setField('department', e.target.value)}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.department ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                >
                  <option value="">Selecione o setor...</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.department && <p className="text-xs text-red-500 mt-1">⚠ {errors.department}</p>}
              </div>

              {/* Senhas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1.5">Senha</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60" />
                    <input
                      type={showPass ? 'text' : 'password'} autoComplete="new-password"
                      value={form.password} onChange={e => setField('password', e.target.value)}
                      placeholder="Mín. 6 caracteres"
                      className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.password ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-red-500 mt-1">⚠ {errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-on-surface mb-1.5">Confirmar Senha</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60" />
                    <input
                      type={showConfirm ? 'text' : 'password'} autoComplete="new-password"
                      value={form.confirmPassword} onChange={e => setField('confirmPassword', e.target.value)}
                      placeholder="Repita a senha"
                      className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${errors.confirmPassword ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                      {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">⚠ {errors.confirmPassword}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20 disabled:opacity-60 mt-2"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><UserPlus size={18} /> Criar Conta <ChevronRight size={16} /></>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-on-surface-variant mt-6">
              Já tem uma conta?{' '}
              <Link to="/login" className="text-primary font-semibold hover:underline">Fazer Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
