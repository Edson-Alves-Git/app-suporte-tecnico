import { useState, useEffect } from 'react';
import { mockTickets } from '../services/mockData';

const STORAGE_KEY = 'stitch_tickets';

// Pré-carrega dados se não existirem
const getInitialTickets = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockTickets));
    return mockTickets;
  } catch {
    return mockTickets;
  }
};

export const useTickets = (currentUserId?: string) => {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      await new Promise(r => setTimeout(r, 300));
      if (mounted) {
        setTickets(getInitialTickets());
        setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  // Chamados do usuário atual (ou todos se não houver userId)
  const myTickets = currentUserId
    ? tickets.filter(t => t.requester_id === currentUserId || t.assignee_id === currentUserId)
    : tickets;

  const addTicket = async (data: any) => {
    const created = {
      ...data,
      id: `#TK-${Math.floor(Math.random() * 9000) + 1000}`,
      requester_id: currentUserId || 'unknown',
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTickets(prev => {
      const updated = [created, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
    return created;
  };

  const updateTicket = async (id: string, updates: any) => {
    setTickets(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString() } : t);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const deleteTicket = async (id: string) => {
    setTickets(prev => {
      const updated = prev.filter(t => t.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const assignTechnician = async (ticketId: string, technicianId: string, technicianName: string) => {
    setTickets(prev => {
      const updated = prev.map(t => 
        t.id === ticketId 
          ? { ...t, assignee_id: technicianId, assignee_name: technicianName, updated_at: new Date().toISOString() } 
          : t
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return { tickets, myTickets, loading, addTicket, updateTicket, deleteTicket, assignTechnician };
};
