import { useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  ConnectionLineType,
  ConnectionMode,
  type Connection,
  type Edge,
  type Node,
} from '@xyflow/react';
import { useStore } from './store';
import HomelabNode from './components/HomelabNode';
import Toolbar from './components/Toolbar';
import NodePanel from './components/NodePanel';
import { type NodeData, NODE_TYPE_CONFIG } from './types';

const nodeTypes = { homelab: HomelabNode };
const SNAP_THRESHOLD = 12;

export default function App() {
  const {
    nodes, edges, onNodesChange, onEdgesChange,
    setSelectedNode, addEdge: storeAddEdge,
    deleteNode, selectedNodeId,
    snapEnabled, updateNodePosition,
  } = useStore();

  const onConnect = useCallback(
    (connection: Connection) => {
      // Ignore connections from a node back to itself.
      if (connection.source === connection.target) return;
      // Ignore a duplicate connection between the same two nodes.
      const alreadyConnected = edges.some(
        (e) =>
          (e.source === connection.source && e.target === connection.target) ||
          (e.source === connection.target && e.target === connection.source)
      );
      if (alreadyConnected) return;

      const edge: Edge = {
        ...connection,
        id: `e-${connection.source}-${connection.target}-${Date.now()}`,
        type: 'smoothstep',
        animated: false,
      } as Edge;
      storeAddEdge(edge);
    },
    [storeAddEdge, edges]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // Snap-to-alignment: kør efter drag er sluppet
  const onNodeDragStop = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (!snapEnabled) return;

      const others = nodes.filter((n) => n.id !== node.id);
      let snappedX = node.position.x;
      let snappedY = node.position.y;

      for (const other of others) {
        if (Math.abs(node.position.y - other.position.y) < SNAP_THRESHOLD) {
          snappedY = other.position.y;
        }
        if (Math.abs(node.position.x - other.position.x) < SNAP_THRESHOLD) {
          snappedX = other.position.x;
        }
      }

      if (snappedX !== node.position.x || snappedY !== node.position.y) {
        updateNodePosition(node.id, { x: snappedX, y: snappedY });
      }
    },
    [snapEnabled, nodes, updateNodePosition]
  );

  // Keyboard: Delete/Backspace deletes the selected node, Escape deselects it.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId) {
        if (typing) return;
        deleteNode(selectedNodeId);
      } else if (e.key === 'Escape' && !typing) {
        setSelectedNode(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedNodeId, deleteNode, setSelectedNode]);

  return (
    <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodeDragStop={onNodeDragStop}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.05}
        maxZoom={4}
        defaultEdgeOptions={{ type: 'smoothstep' }}
        proOptions={{ hideAttribution: true }}
        connectionMode={ConnectionMode.Loose}
        connectionLineStyle={{ stroke: '#94a3b8', strokeWidth: 2 }}
        selectionOnDrag={false}
        panOnDrag={[0, 1, 2]}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.5} color="#c7d2e0" />
        <Controls position="bottom-right" showInteractive={false} />
        <MiniMap
          position="bottom-left"
          nodeColor={(node) => {
            const data = node.data as NodeData;
            return NODE_TYPE_CONFIG[data?.type]?.color ?? '#94a3b8';
          }}
          maskColor="rgba(240, 244, 248, 0.65)"
          style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(12px)' }}
          pannable
          zoomable
        />
      </ReactFlow>

      <Toolbar />
      <NodePanel />

      {nodes.length === 0 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div style={{ fontSize: 56, marginBottom: 16, opacity: 0.2 }}>🌐</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#475569', marginBottom: 8, letterSpacing: '-0.02em' }}>
            Your homelab is empty
          </div>
          <div style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6 }}>
            Add devices from the panel on the left.<br />
            Drag between handles to connect devices.
          </div>
        </div>
      )}
    </div>
  );
}
