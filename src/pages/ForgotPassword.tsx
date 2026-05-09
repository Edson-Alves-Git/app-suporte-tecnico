import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

const ForgotPassword = () => {
  const { success } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setFormError('Informe seu e-mail.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFormError('E-mail inválido.'); return; }
    setLoading(true);
    setFormError('');
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    success('Instruções enviadas para o seu e-mail!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-surface to-secondary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/20 animate-in fade-in zoom-in-95 duration-500">
          <div className="bg-gradient-to-r from-primary to-secondary px-8 py-8 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Mail size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold">Recuperar Senha</h1>
                <p className="text-white/80 text-sm">Stitch Suporte</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-8">
            {sent ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h2 className="text-lg font-bold text-on-surface">E-mail enviado!</h2>
                <p className="text-sm text-on-surface-variant">
                  Enviamos as instruções para <strong>{email}</strong>. Verifique sua caixa de entrada e spam.
                </p>
                <div className="pt-4 space-y-3">
                  <button onClick={() => { setSent(false); setEmail(''); }} className="w-full border border-outline-variant py-2.5 rounded-xl text-sm font-semibold hover:bg-surface-container transition-colors">
                    Tentar outro e-mail
                  </button>
                  <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-primary font-semibold hover:underline">
                    <ArrowLeft size={16} /> Voltar ao Login
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-on-surface-variant mb-6">Digite o e-mail associado à sua conta e enviaremos as instruções para redefinir sua senha.</p>
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">E-mail corporativo</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60" />
                      <input type="email" value={email} onChange={e => { setEmail(e.target.value); setFormError(''); }} placeholder="nome@empresa.com"
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${formError ? 'border-red-400 focus:ring-red-200' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                      />
                    </div>
                    {formError && <p className="text-xs text-red-500 mt-1">⚠ {formError}</p>}
                  </div>
                  <button type="submit" disabled={loading || !email}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg disabled:opacity-60">
                    {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={16} /> Enviar Instruções</>}
                  </button>
                  <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors">
                    <ArrowLeft size={16} /> Voltar ao Login
                  </Link>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
