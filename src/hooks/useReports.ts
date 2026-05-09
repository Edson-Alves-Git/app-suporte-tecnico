import { useState, useEffect } from 'react';

export const useReports = () => {
  const [loading, setLoading] = useState(false);
  const [period, setPeriod] = useState<'7days' | '30days'>('7days');

  const kpis = {
    '7days': [
      { label: 'Tempo Médio de Resolução', value: '4.2h', trend: '-15% vs último mês', color: 'bg-blue-100', text: 'text-blue-700' },
      { label: 'Fechados no Prazo (SLA)', value: '94%', trend: '+2% vs último mês', color: 'bg-green-100', text: 'text-green-700' },
      { label: 'Índice de Satisfação (CSAT)', value: '4.8/5', trend: 'Estável', color: 'bg-amber-100', text: 'text-amber-700' },
    ],
    '30days': [
      { label: 'Tempo Médio de Resolução', value: '5.1h', trend: '+5% vs último mês', color: 'bg-blue-100', text: 'text-blue-700' },
      { label: 'Fechados no Prazo (SLA)', value: '91%', trend: '-1% vs último mês', color: 'bg-green-100', text: 'text-green-700' },
      { label: 'Índice de Satisfação (CSAT)', value: '4.6/5', trend: 'Baixa Leve', color: 'bg-amber-100', text: 'text-amber-700' },
    ]
  };

  const chartData = {
    '7days': [
    { name: 'Seg', chamados: 40, concluidos: 35 },
    { name: 'Ter', chamados: 30, concluidos: 28 },
    { name: 'Qua', chamados: 45, concluidos: 40 },
    { name: 'Qui', chamados: 50, concluidos: 42 },
    ],
    '30days': [
      { name: 'Semana 1', chamados: 120, concluidos: 110 },
      { name: 'Semana 2', chamados: 150, concluidos: 130 },
      { name: 'Semana 3', chamados: 180, concluidos: 160 },
      { name: 'Semana 4', chamados: 140, concluidos: 145 },
    ]
  };

  const categoryData = {
    '7days': [
    { name: 'Hardware', value: 400, fill: '#505f76' },
    { name: 'Software', value: 300, fill: '#000000' },
    { name: 'Rede', value: 300, fill: '#c6c6cd' },
    { name: 'Dúvidas', value: 200, fill: '#45464d' },
    ],
    '30days': [
      { name: 'Hardware', value: 1200, fill: '#505f76' },
      { name: 'Software', value: 800, fill: '#000000' },
      { name: 'Rede', value: 900, fill: '#c6c6cd' },
      { name: 'Dúvidas', value: 600, fill: '#45464d' },
    ]
  };

  const togglePeriod = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulando busca
    setPeriod(prev => prev === '7days' ? '30days' : '7days');
    setLoading(false);
  };

  return { 
    kpis: kpis[period], 
    chartData: chartData[period], 
    categoryData: categoryData[period], 
    loading,
    period,
    togglePeriod 
  };
};
