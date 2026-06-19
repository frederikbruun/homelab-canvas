import { useRef } from 'react';
import {
  Server, Network, Monitor, Cpu, HardDrive, Layers, Shield, Router,
  Download, Upload, Trash2, LayoutGrid, Magnet,
} from 'lucide-react';
import { useStore } from '../store';
import { type NodeType, NODE_TYPE_CONFIG } from '../types';

const ADD_NODES: { type: NodeType; icon: React.ReactNode }[] = [
  { type: 'server', icon: <Server size={14} /> },
  { type: 'switch', icon: <Network size={14} /> },
  { type: 'router', icon: <Router size={14} /> },
  { type: 'firewall', icon: <Shield size={14} /> },
  { type: 'device', icon: <Monitor size={14} /> },
  { type: 'iot', icon: <Cpu size={14} /> },
  { type: 'storage', icon: <HardDrive size={14} /> },
  { type: 'vm', icon: <Layers size={14} /> },
];

export default function Toolbar() {
  const { addNode, exportToJson, importFromJson, clearCanvas, snapEnabled, setSnapEnabled } = useStore();
  const importRef = useRef<HTMLInputElement>(null);

  const handleAdd = (type: NodeType) => {
    addNode(type);
  };

  const handleExport = () => {
    const json = exportToJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `homelab-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (useStore.getState().nodes.length > 0 &&
        !confirm('Importing will replace the current canvas. Continue?')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      importFromJson(text);
    };
    reader.readAsText(file);
  };

  const handleClear = () => {
    if (confirm('Clear the entire canvas? This cannot be undone.')) clearCanvas();
  };

  return (
    <div
      className="glass-panel"
      style={{
        position: 'absolute',
        top: 16,
        left: 16,
        zIndex: 10,
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 8, borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <LayoutGrid size={14} color="white" />
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#1a2332', letterSpacing: '-0.02em' }}>
          Homelab
        </span>
      </div>

      {/* Add devices */}
      <div>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
          Add device
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {ADD_NODES.map(({ type, icon }) => {
            const config = NODE_TYPE_CONFIG[type];
            return (
              <button
                key={type}
                onClick={() => handleAdd(type)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 8px',
                  background: 'rgba(248,250,252,0.8)',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontSize: 12,
                  color: '#334155',
                  fontWeight: 500,
                  transition: 'all 0.15s',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'white';
                  (e.currentTarget as HTMLElement).style.borderColor = config.color;
                  (e.currentTarget as HTMLElement).style.color = config.color;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(248,250,252,0.8)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,0,0,0.08)';
                  (e.currentTarget as HTMLElement).style.color = '#334155';
                }}
              >
                <span style={{ color: config.color }}>{icon}</span>
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Snap alignment toggle */}
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.07)', paddingTop: 10 }}>
        <button
          onClick={() => setSnapEnabled(!snapEnabled)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 10px',
            background: snapEnabled ? 'rgba(59,130,246,0.08)' : 'rgba(248,250,252,0.8)',
            border: `1px solid ${snapEnabled ? 'rgba(59,130,246,0.3)' : 'rgba(0,0,0,0.08)'}`,
            borderRadius: 8,
            cursor: 'pointer',
            fontSize: 12,
            color: snapEnabled ? '#2563eb' : '#64748b',
            fontWeight: 500,
            transition: 'all 0.15s',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Magnet size={13} />
            Snap alignment
          </span>
          <span
            style={{
              width: 28,
              height: 16,
              borderRadius: 8,
              background: snapEnabled ? '#3b82f6' : '#cbd5e1',
              position: 'relative',
              display: 'inline-block',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: 2,
                left: snapEnabled ? 14 : 2,
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: 'white',
                transition: 'left 0.2s',
                boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
              }}
            />
          </span>
        </button>
      </div>

      {/* Actions */}
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.07)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <button className="btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={handleExport}>
          <Download size={13} />
          Export JSON
        </button>
        <button className="btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={() => importRef.current?.click()}>
          <Upload size={13} />
          Import JSON
        </button>
        <button className="btn-danger" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={handleClear}>
          <Trash2 size={13} />
          Clear canvas
        </button>
        <input ref={importRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
      </div>
    </div>
  );
}
