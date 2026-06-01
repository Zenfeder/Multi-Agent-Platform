export interface CapabilityConfig {
  id: string;
  name: string;
  icon: string;
  component: string;
}

export interface DomainConfig {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
  defaultCapability: string;
  capabilities: CapabilityConfig[];
}

export const domains: DomainConfig[] = [
  {
    id: 'research',
    name: '通用研究',
    icon: '🔍',
    description: 'AI 自动调研与报告生成',
    enabled: true,
    defaultCapability: 'chat',
    capabilities: [
      { id: 'chat', name: '智能对话', icon: '💬', component: 'ChatPage' },
      { id: 'dashboard', name: '数据看板', icon: '📊', component: 'DashboardPage' },
      { id: 'trace', name: '任务追踪', icon: '🔬', component: 'TracePage' },
      { id: 'settings', name: '设置', icon: '⚙️', component: 'SettingsPage' },
    ],
  },
  {
    id: 'ecommerce',
    name: '跨境电商',
    icon: '🛒',
    description: '电商客户运营自动化',
    enabled: true,
    defaultCapability: 'chat',
    capabilities: [
      { id: 'chat', name: '智能对话', icon: '💬', component: 'ChatPage' },
      { id: 'dashboard', name: '运营看板', icon: '📊', component: 'DashboardPage' },
      { id: 'trace', name: '任务追踪', icon: '🔬', component: 'TracePage' },
      { id: 'settings', name: '设置', icon: '⚙️', component: 'SettingsPage' },
    ],
  },
];
