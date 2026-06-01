import { create } from 'zustand';
import { type DomainConfig, domains } from '@/config/domains';

interface AgentState {
  domains: DomainConfig[];
  currentDomain: DomainConfig | null;
  setCurrentDomain: (domainId: string) => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  domains,
  currentDomain: null,
  setCurrentDomain: (domainId: string) =>
    set((state) => ({
      currentDomain: state.domains.find((d) => d.id === domainId) ?? null,
    })),
}));
