export type NodeType = 'server' | 'switch' | 'router' | 'device' | 'iot' | 'storage' | 'vm' | 'firewall';

export interface NodeData extends Record<string, unknown> {
  type: NodeType;
  label: string;
  nickname: string;
  ip: string;
  hostname: string;
  username: string;
  password: string;
  notes: string;
  portCount: number;
  connectedPorts: number[];
  tags: string[];
  os?: string;
  mac?: string;
  vlan?: string;
  url?: string;
}

export const NODE_TYPE_CONFIG: Record<NodeType, { label: string; icon: string; color: string; gradient: string; defaultPorts: number }> = {
  server: {
    label: 'Server',
    icon: 'server',
    color: '#3b82f6',
    gradient: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
    defaultPorts: 0,
  },
  switch: {
    label: 'Switch',
    icon: 'network',
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)',
    defaultPorts: 24,
  },
  router: {
    label: 'Router',
    icon: 'router',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #e0e7ff 0%, #eef2ff 100%)',
    defaultPorts: 4,
  },
  device: {
    label: 'Device',
    icon: 'monitor',
    color: '#64748b',
    gradient: 'linear-gradient(135deg, #f1f5f9 0%, #f8fafc 100%)',
    defaultPorts: 0,
  },
  iot: {
    label: 'IoT',
    icon: 'cpu',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%)',
    defaultPorts: 0,
  },
  storage: {
    label: 'NAS/Storage',
    icon: 'hard-drive',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
    defaultPorts: 0,
  },
  vm: {
    label: 'Virtual Machine',
    icon: 'layers',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #ede9fe 0%, #f5f3ff 100%)',
    defaultPorts: 0,
  },
  firewall: {
    label: 'Firewall',
    icon: 'shield',
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 100%)',
    defaultPorts: 4,
  },
};
