export type User = {
  id: string;
  name: string;
  email: string;
  role: 'company' | 'driver';
  avatarUrl: string;
};

export type Load = {
  id: string;
  companyId: string;
  origin: string;
  destination: string;
  value: number;
  type: string;
  weight: number; // in kg
  status: 'disponível' | 'em_transito' | 'entregue' | 'cancelada';
  createdAt: Date;
  materials?: string[];
};

export type Transaction = {
  id: string;
  loadId: string;
  driverId: string;
  companyId: string;
  value: number;
  fee: number;
  finalValue: number;
  status: 'pendente' | 'processado' | 'pago';
  createdAt: Date;
};

export type ChatMessage = {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
};

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Transportadora Veloz', email: 'contato@veloz.com', role: 'company', avatarUrl: 'https://picsum.photos/seed/101/100/100' },
  { id: 'user-2', name: 'João da Silva', email: 'joao.silva@caminhoneiro.com', role: 'driver', avatarUrl: 'https://picsum.photos/seed/102/100/100' },
  { id: 'user-3', name: 'AgroNegócios S.A.', email: 'logistica@agro.com', role: 'company', avatarUrl: 'https://picsum.photos/seed/103/100/100' },
  { id: 'user-4', name: 'Maria Oliveira', email: 'maria.o@autonoma.com', role: 'driver', avatarUrl: 'https://picsum.photos/seed/104/100/100' },
  { id: 'user-5', name: 'Carlos Pereira', email: 'carlos.p@caminhoneiro.com', role: 'driver', avatarUrl: 'https://picsum.photos/seed/105/100/100' },
];

export const mockLoads: Load[] = [
  {
    id: 'load-1',
    companyId: 'user-1',
    origin: 'São Paulo, SP',
    destination: 'Rio de Janeiro, RJ',
    value: 2500,
    type: 'Carga Seca',
    weight: 15000,
    status: 'disponível',
    createdAt: new Date('2024-07-20T10:00:00Z'),
    materials: ['Corda', 'Lona'],
  },
  {
    id: 'load-2',
    companyId: 'user-3',
    origin: 'Cuiabá, MT',
    destination: 'Porto de Santos, SP',
    value: 8000,
    type: 'Grãos (Soja)',
    weight: 30000,
    status: 'disponível',
    createdAt: new Date('2024-07-21T09:30:00Z'),
    materials: ['Lona'],
  },
  {
    id: 'load-3',
    companyId: 'user-1',
    origin: 'Belo Horizonte, MG',
    destination: 'Salvador, BA',
    value: 4500,
    type: 'Produtos Eletrônicos',
    weight: 10000,
    status: 'em_transito',
    createdAt: new Date('2024-07-19T14:00:00Z'),
  },
  {
    id: 'load-4',
    companyId: 'user-3',
    origin: 'Manaus, AM',
    destination: 'Belém, PA',
    value: 3200,
    type: 'Carga Frigorífica',
    weight: 12000,
    status: 'entregue',
    createdAt: new Date('2024-07-15T08:00:00Z'),
    materials: ['Cantoneira', 'Cinta com Catraca'],
  },
    {
    id: 'load-5',
    companyId: 'user-1',
    origin: 'Porto Alegre, RS',
    destination: 'Curitiba, PR',
    value: 1800,
    type: 'Paletizados',
    weight: 20000,
    status: 'disponível',
    createdAt: new Date('2024-07-22T11:00:00Z'),
    materials: ['Cinta com Catraca'],
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'txn-1',
    loadId: 'load-4',
    driverId: 'user-2',
    companyId: 'user-3',
    value: 3200,
    fee: 57.6,
    finalValue: 3142.4,
    status: 'pago',
    createdAt: new Date('2024-07-18T10:00:00Z'),
  },
  {
    id: 'txn-2',
    loadId: 'load-3',
    driverId: 'user-4',
    companyId: 'user-1',
    value: 4500,
    fee: 81,
    finalValue: 4419,
    status: 'processado',
    createdAt: new Date('2024-07-20T11:00:00Z'),
  },
];

export const mockChatMessages: Record<string, ChatMessage[]> = {
  "chat-1": [
    { id: 'msg-1', senderId: 'user-1', text: 'Olá, João! Vi seu interesse na carga para o Rio. Podemos fechar?', timestamp: new Date('2024-07-20T10:05:00Z') },
    { id: 'msg-2', senderId: 'user-2', text: 'Olá! Sim, tenho interesse. O valor é negociável?', timestamp: new Date('2024-07-20T10:06:00Z') },
    { id: 'msg-3', senderId: 'user-1', text: 'O valor é final, mas garantimos o pagamento rápido.', timestamp: new Date('2024-07-20T10:07:00Z') },
    { id: 'msg-4', senderId: 'user-2', text: 'Entendido. Vou aceitar a carga então.', timestamp: new Date('2024-07-20T10:08:00Z') },
  ]
};
