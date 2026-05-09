import React from 'react';
import { Download, Calendar, ArrowUpRight, ArrowDownRight, Printer, Filter, Share2 } from 'lucide-react';
import { useReports } from '../hooks/useReports';
import { useToast } from '../contexts/ToastContext';
import SEO from '../components/common/SEO';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

const Reports = () => {
  const { kpis, chartData, categoryData, loading, period, togglePeriod } = useReports();
  const { success } = useToast();

  const handleExport = () => {
    success('Relatório preparado para impressão!');
    window.print();
  };

  if (loading) return (
    <div className="p-12 flex flex-col items-center justify-center animate-pulse">
      <Calendar size={48} className="text-outline-variant mb-4" />
      <p className="text-on-surface-variant font-medium">Processando métricas de desempenho...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <SEO title="Relatórios" description="Métricas de desempenho e SLA." />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Inteligência e Performance</h1>
          <p className="text-sm text-on-surface-variant mt-1">Análise de SLA, volume de demandas e eficiência operacional.</p>
        </div>
        <div className="flex gap-2">
           <button onClick={togglePeriod} disabled={loading} className="bg-white text-on-surface-variant border border-outline-variant px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-surface-container transition-all shadow-sm text-sm disabled:opacity-50">
            <Calendar size={18} />
            {period === '7days' ? 'Últimos 7 dias' : 'Últimos 30 dias'}
          </button>
          <button onClick={handleExport} className="bg-secondary text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-all shadow-md text-sm active:scale-95">
            <Printer size={18} />
            Imprimir Relatório
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-outline-variant hover:shadow-md transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
               <ArrowUpRight size={48} className="text-secondary" />
            </div>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-3">{kpi.label}</span>
            <div className="flex items-end justify-between relative z-10">
              <span className={`text-4xl font-bold ${kpi.text}`}>{kpi.value}</span>
              <div className="flex flex-col items-end">
                <span className={`flex items-center gap-0.5 text-xs font-bold ${kpi.value.includes('%') ? 'text-green-600' : 'text-secondary'}`}>
                   {kpi.value.includes('%') ? <ArrowUpRight size={14} /> : <ArrowUpRight size={14} />}
                   {kpi.trend}
                </span>
                <span className="text-[10px] text-on-surface-variant font-medium">vs. período anterior</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-outline-variant shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-on-surface">Fluxo de Demandas</h3>
              <p className="text-xs text-on-surface-variant">Volume diário de abertura vs. resolução</p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">Abertos</span>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-surface-container-high" />
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">Concluídos</span>
               </div>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorChamados" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e293b" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#1e293b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="chamados" name="Abertos" stroke="#1e293b" strokeWidth={3} fillOpacity={1} fill="url(#colorChamados)" />
                <Area type="monotone" dataKey="concluidos" name="Concluídos" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex flex-col">
          <div className="mb-6">
            <h3 className="font-bold text-on-surface">Distribuição por Setor</h3>
            <p className="text-xs text-on-surface-variant">Percentual de chamados por categoria</p>
          </div>
          <div className="flex-1 h-[280px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} cornerRadius={4} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-bold text-on-surface">84%</span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">SLA Cumprido</span>
            </div>
          </div>
          <div className="mt-6 space-y-3">
             {categoryData.slice(0, 3).map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                     <span className="text-xs font-bold text-on-surface-variant">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold text-on-surface">{item.value}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant border-dashed flex flex-col sm:flex-row items-center justify-between gap-4">
         <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-secondary shadow-sm">
               <Share2 size={24} />
            </div>
            <div>
               <h4 className="font-bold text-on-surface">Compartilhar Dashboards</h4>
               <p className="text-xs text-on-surface-variant">Envie links públicos ou PDFs automáticos para gestores de departamento.</p>
            </div>
         </div>
         <button onClick={() => success('Link de compartilhamento copiado!')} className="px-6 py-2 bg-white text-on-surface-variant border border-outline-variant rounded-xl text-sm font-bold hover:bg-surface-container transition-all">
            Gerar Link Público
         </button>
      </div>
    </div>
  );
};

export default Reports;
