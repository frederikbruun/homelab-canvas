import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import { type NodeData, type NodeType, NODE_TYPE_CONFIG } from './types';

interface CanvasState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  snapEnabled: boolean;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNodeData: (id: string, data: Partial<NodeData>) => void;
  updateNodePosition: (id: string, position: { x: number; y: number }) => void;
  deleteNode: (id: string) => void;
  setSelectedNode: (id: string | null) => void;
  addEdge: (edge: Edge) => void;
  exportToJson: () => string;
  importFromJson: (json: string) => void;
  clearCanvas: () => void;
  setSnapEnabled: (enabled: boolean) => void;
}

let nodeCounter = 0;

function createNodeData(type: NodeType): NodeData {
  const config = NODE_TYPE_CONFIG[type];
  return {
    type,
    label: config.label,
    nickname: '',
    ip: '',
    hostname: '',
    username: '',
    password: '',
    notes: '',
    portCount: config.defaultPorts,
    connectedPorts: [],
    tags: [],
    os: '',
    mac: '',
    vlan: '',
    url: '',
  };
}

export const useStore = create<CanvasState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      snapEnabled: false,

      onNodesChange: (changes) =>
        set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) as Node<NodeData>[] })),

      onEdgesChange: (changes) =>
        set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),

      addNode: (type, position) => {
        nodeCounter++;
        const config = NODE_TYPE_CONFIG[type];
        const id = `${type}-${Date.now()}-${nodeCounter}`;
        const newNode: Node<NodeData> = {
          id,
          type: 'homelab',
          position,
          data: {
            ...createNodeData(type),
            nickname: `${config.label} ${nodeCounter}`,
          },
        };
        set((state) => ({ nodes: [...state.nodes, newNode] }));
      },

      updateNodeData: (id, data) =>
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === id ? { ...n, data: { ...n.data, ...data } } : n
          ),
        })),

      updateNodePosition: (id, position) =>
        set((state) => ({
          nodes: state.nodes.map((n) =>
            n.id === id ? { ...n, position } : n
          ),
        })),

      deleteNode: (id) =>
        set((state) => ({
          nodes: state.nodes.filter((n) => n.id !== id),
          edges: state.edges.filter((e) => e.source !== id && e.target !== id),
          selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
        })),

      setSelectedNode: (id) => set({ selectedNodeId: id }),

      addEdge: (edge) =>
        set((state) => ({
          edges: [...state.edges, edge],
        })),

      exportToJson: () => {
        const { nodes, edges } = get();
        return JSON.stringify({ nodes, edges, exportedAt: new Date().toISOString(), version: 1 }, null, 2);
      },

      importFromJson: (json) => {
        try {
          const data = JSON.parse(json);
          if (data.nodes && data.edges) {
            set({ nodes: data.nodes, edges: data.edges, selectedNodeId: null });
          }
        } catch {
          alert('Ugyldigt JSON-format');
        }
      },

      clearCanvas: () => set({ nodes: [], edges: [], selectedNodeId: null }),

      setSnapEnabled: (enabled) => set({ snapEnabled: enabled }),
    }),
    {
      name: 'homelab-canvas',
      partialize: (state) => ({ nodes: state.nodes, edges: state.edges, snapEnabled: state.snapEnabled }),
    }
  )
);
