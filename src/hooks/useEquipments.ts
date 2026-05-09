import { useState, useEffect } from 'react';
import { mockEquipments } from '../services/mockData';

const STORAGE_KEY = 'stitch_equipments';

const getInitialEquipments = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockEquipments));
    return mockEquipments;
  } catch {
    return mockEquipments;
  }
};

export const useEquipments = () => {
  const [equipments, setEquipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        await new Promise(r => setTimeout(r, 300));
        if (mounted) {
          setEquipments(getInitialEquipments());
          setError(null);
        }
      } catch {
        if (mounted) setError('Erro ao carregar o inventário.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const addEquipment = async (data: any) => {
    const created = { ...data, id: `eq-${Date.now()}` };
    setEquipments(prev => {
      const updated = [...prev, created];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
    return created;
  };

  const updateEquipment = async (id: string, updates: any) => {
    setEquipments(prev => {
      const updated = prev.map(e => e.id === id ? { ...e, ...updates } : e);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return { equipments, loading, error, addEquipment, updateEquipment };
};
