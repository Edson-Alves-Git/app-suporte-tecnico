export const mockDepartments = [
  { id: 'dep-1', name: 'Tecnologia (TI)' },
  { id: 'dep-2', name: 'Recursos Humanos' },
  { id: 'dep-3', name: 'Financeiro' },
  { id: 'dep-4', name: 'Vendas' },
  { id: 'dep-5', name: 'Marketing' },
];

export const mockUsers = [
  { id: 'usr-tech-1', name: 'Carlos Eduardo', email: 'tecnico@empresa.com', role: 'technician', department_id: 'dep-1' },
  { id: 'usr-user-1', name: 'Ana Silva', email: 'usuario@empresa.com', role: 'user', department_id: 'dep-2' },
  { id: 'usr-admin-1', name: 'Marcos Paulo', email: 'admin@empresa.com', role: 'admin', department_id: 'dep-1' },
];

export const mockEquipments = [
  {
    id: 'eq-1',
    type: 'notebook',
    status: 'available',
    model_desc: 'Dell Latitude 5420, i7 11ª Gen, 16GB RAM',
    serial_number: 'DL-7X9B2',
    department_id: 'Tecnologia (TI)',
    acquisition_date: '2023-01-15',
    value: 5400.00,
  },
  {
    id: 'eq-2',
    type: 'monitor',
    status: 'in_use',
    model_desc: 'Monitor LG Ultrawide 29"',
    serial_number: 'LG-UW29-881',
    department_id: 'Recursos Humanos',
    assigned_user_id: 'Ana Silva',
    acquisition_date: '2023-03-10',
    value: 1200.00,
  },
  {
    id: 'eq-3',
    type: 'desktop',
    status: 'maintenance',
    model_desc: 'Lenovo ThinkCentre M70s',
    serial_number: 'LN-TC-445',
    department_id: 'Financeiro',
    acquisition_date: '2022-11-20',
    value: 3800.00,
  },
  {
    id: 'eq-4',
    type: 'smartphone',
    status: 'in_use',
    model_desc: 'iPhone 13 128GB',
    serial_number: 'IP13-A88X',
    department_id: 'Vendas',
    assigned_user_id: 'Marcos Paulo',
    acquisition_date: '2024-02-05',
    value: 4200.00,
  }
];

export const mockTickets = [
  {
    id: '#TK-4092',
    subject: 'Falha no switch principal andar 4',
    description: 'Switch perde conexão intermitentemente afetando todos os usuários do setor.',
    category: 'Informática/TI',
    priority: 'critical',
    status: 'pending',
    requester_id: 'usr-user-1',
    created_at: new Date(Date.now() - 172800000).toISOString(), // 2 dias atrás
    updated_at: new Date(Date.now() - 172800000).toISOString(),
    messages: [
      { id: 'm1', sender_id: 'usr-user-1', text: 'O switch parou de novo agora de manhã.', created_at: new Date(Date.now() - 172800000).toISOString() }
    ]
  },
  {
    id: '#TK-4091',
    subject: 'Queda de disjuntor setor C',
    description: 'A energia caiu apenas em um setor específico após ligar o ar condicionado.',
    category: 'Elétrica',
    priority: 'high',
    status: 'in_progress',
    requester_id: 'usr-admin-1',
    assignee_id: 'usr-tech-1',
    created_at: new Date(Date.now() - 3600000).toISOString(), // 1 hora atrás
    updated_at: new Date().toISOString(),
    messages: [
      { id: 'm1', sender_id: 'usr-tech-1', text: 'Vou verificar o quadro de energia agora.', created_at: new Date().toISOString() }
    ]
  },
  {
    id: '#TK-4090',
    subject: 'Solicitação de novo mouse',
    description: 'Meu mouse atual parou de funcionar o scroll.',
    category: 'Informática/TI',
    priority: 'low',
    status: 'resolved',
    requester_id: 'usr-user-1',
    assignee_id: 'usr-tech-1',
    created_at: new Date(Date.now() - 86400000).toISOString(), // 1 dia atrás
    updated_at: new Date().toISOString(),
    messages: [
      { id: 'm1', sender_id: 'usr-user-1', text: 'Mouse entregue, obrigado.', created_at: new Date().toISOString() }
    ]
  }
];
