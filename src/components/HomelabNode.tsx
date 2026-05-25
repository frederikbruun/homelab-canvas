import { memo, useState } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { Server, Network, Monitor, Cpu, HardDrive, Layers, Shield, Router, ChevronDown, ChevronUp } from 'lucide-react';
import { type NodeData, NODE_TYPE_CONFIG } from '../types';

type HomelabNodeType = Node<NodeData, 'homelab'>;

const ICONS: Record<string, React.FC<{ size?: number; color?: string }>> = {
  server: ({ size = 16, color }) => <Server size={size} color={color} />,
  network: ({ size = 16, color }) => <Network size={size} color={color} />,
  monitor: ({ size = 16, color }) => <Monitor size={size} color={color} />,
  cpu: ({ size = 16, color }) => <Cpu size={size} color={color} />,
  'hard-drive': ({ size = 16, color }) => <HardDrive size={size} color={color} />,
  layers: ({ size = 16, color }) => <Layers size={size} color={color} />,
  shield: ({ size = 16, color }) => <Shield size={size} color={color} />,
  router: ({ size = 16, color }) => <Router size={size} color={color} />,
};

const handleStyle = {
  background: '#94a3b8',
  border: '2px solid white',
  width: 10,
  height: 10,
  borderRadius: '50%',
  transition: 'background 0.15s',
};

function HomelabNode({ data, selected }: NodeProps<HomelabNodeType>) {
  const [showPorts, setShowPorts] = useState(false);
  const config = NODE_TYPE_CONFIG[data.type];
  const Icon = ICONS[config.icon];
  const hasPorts = data.portCount > 0;
  const hasInfo = !!(data.ip || data.hostname);
  const hasTags = data.tags.length > 0;

  return (
    <div
      className="node-card"
      style={{
        minWidth: 160,
        maxWidth: 200,
        outline: selected ? `2px solid ${config.color}` : 'none',
        outlineOffset: 3,
      }}
    >
      <Handle type="target" position={Position.Top} id="top" style={handleStyle} />
      <Handle type="source" position={Position.Bottom} id="bottom" style={handleStyle} />
      <Handle type="source" position={Position.Left} id="left" style={handleStyle} />
      <Handle type="source" position={Position.Right} id="right" style={handleStyle} />

      {/* Header */}
      <div
        style={{
          background: config.gradient,
          padding: '9px 11px 8px',
          borderBottom: !hasInfo && !hasTags && !hasPorts ? 'none' : '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 7,
              background: 'rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              flexShrink: 0,
            }}
          >
            {Icon && <Icon size={14} color={config.color} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, color: config.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 1 }}>
              {config.label}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1a2332', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.2 }}>
              {data.nickname || data.label}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      {(hasInfo || hasTags || hasPorts) && (
        <div style={{ padding: '7px 11px 9px' }}>
          {hasInfo && (
            <div style={{ marginBottom: hasTags || hasPorts ? 6 : 0 }}>
              {data.ip && (
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 2 }}>
                  <span style={{ fontSize: 9, color: '#94a3b8', fontWeight: 600, width: 44, flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>IP</span>
                  <span style={{ fontSize: 11, color: '#334155', fontFamily: 'ui-monospace, monospace', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.ip}</span>
                </div>
              )}
              {data.hostname && (
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontSize: 9, color: '#94a3b8', fontWeight: 600, width: 44, flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Host</span>
                  <span style={{ fontSize: 11, color: '#334155', fontFamily: 'ui-monospace, monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.hostname}</span>
                </div>
              )}
            </div>
          )}

          {hasTags && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: hasPorts ? 6 : 0 }}>
              {data.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 9,
                    padding: '1px 5px',
                    borderRadius: 4,
                    background: `${config.color}18`,
                    color: config.color,
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {hasPorts && (
            <>
              <button
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '3px 0',
                  color: '#64748b',
                  fontSize: 10,
                  fontWeight: 600,
                }}
                onClick={(e) => { e.stopPropagation(); setShowPorts(!showPorts); }}
              >
                <span style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>{data.portCount} porte</span>
                {showPorts ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
              </button>
              {showPorts && (
                <div className="port-row" style={{ marginTop: 4 }}>
                  {Array.from({ length: data.portCount }, (_, i) => i + 1).map((port) => (
                    <div
                      key={port}
                      className={`port-item ${data.connectedPorts.includes(port) ? 'connected' : ''}`}
                      title={`Port ${port}${data.connectedPorts.includes(port) ? ' (forbundet)' : ''}`}
                    >
                      {port}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default memo(HomelabNode);
