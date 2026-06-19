import { useState } from 'react';
import { X, Trash2, Eye, EyeOff, Plus, Tag } from 'lucide-react';
import { useStore } from '../store';
import { type NodeData } from '../types';

export default function NodePanel() {
  const { selectedNodeId, nodes, updateNodeData, deleteNode, setSelectedNode } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  const data = node.data as NodeData;

  const update = (field: keyof NodeData, value: unknown) => {
    updateNodeData(node.id, { [field]: value } as Partial<NodeData>);
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !data.tags.includes(t)) {
      update('tags', [...data.tags, t]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    update('tags', data.tags.filter((t) => t !== tag));
  };

  return (
    <div
      className="glass-panel scrollbar-thin"
      style={{
        position: 'absolute',
        right: 16,
        top: 16,
        bottom: 16,
        width: 300,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Panel header */}
      <div
        style={{
          padding: '14px 16px 12px',
          borderBottom: '1px solid rgba(0,0,0,0.07)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Edit device
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#1a2332', marginTop: 2 }}>
            {data.nickname || data.label}
          </div>
        </div>
        <button className="btn-icon" onClick={() => setSelectedNode(null)} aria-label="Close panel" title="Close">
          <X size={15} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }} className="scrollbar-thin">
        <Section label="Identity">
          <Field label="Nickname">
            <input
              className="field-input"
              value={data.nickname}
              onChange={(e) => update('nickname', e.target.value)}
              placeholder="e.g. Main Server"
            />
          </Field>
          <Field label="IP address">
            <input
              className="field-input"
              value={data.ip}
              onChange={(e) => update('ip', e.target.value)}
              placeholder="192.168.1.10"
            />
          </Field>
          <Field label="Hostname">
            <input
              className="field-input"
              value={data.hostname}
              onChange={(e) => update('hostname', e.target.value)}
              placeholder="server.local"
            />
          </Field>
          <Field label="MAC address">
            <input
              className="field-input"
              value={data.mac || ''}
              onChange={(e) => update('mac', e.target.value)}
              placeholder="aa:bb:cc:dd:ee:ff"
            />
          </Field>
          <Field label="URL / Web interface">
            <input
              className="field-input"
              value={data.url || ''}
              onChange={(e) => update('url', e.target.value)}
              placeholder="http://192.168.1.10:8080"
            />
          </Field>
          <Field label="VLAN">
            <input
              className="field-input"
              value={data.vlan || ''}
              onChange={(e) => update('vlan', e.target.value)}
              placeholder="10"
            />
          </Field>
          <Field label="OS / Firmware">
            <input
              className="field-input"
              value={data.os || ''}
              onChange={(e) => update('os', e.target.value)}
              placeholder="Ubuntu 24.04"
            />
          </Field>
        </Section>

        <Section label="Access">
          <Field label="Username">
            <input
              className="field-input"
              value={data.username}
              onChange={(e) => update('username', e.target.value)}
              placeholder="admin"
              autoComplete="off"
            />
          </Field>
          <Field label="Password">
            <div style={{ position: 'relative' }}>
              <input
                className="field-input"
                type={showPassword ? 'text' : 'password'}
                value={data.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="••••••••"
                autoComplete="off"
                style={{ paddingRight: 36 }}
              />
              <button
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#94a3b8',
                  padding: 0,
                  display: 'flex',
                }}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </Field>
        </Section>

        {data.portCount > 0 && (
          <Section label="Ports">
            <Field label="Port count">
              <input
                className="field-input"
                type="number"
                min={1}
                max={96}
                value={data.portCount}
                onChange={(e) => {
                  const n = Math.round(Number(e.target.value));
                  update('portCount', Math.min(96, Math.max(1, Number.isFinite(n) ? n : 1)));
                }}
              />
            </Field>
          </Section>
        )}

        <Section label="Tags">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
            {data.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 12,
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: 'rgba(59,130,246,0.1)',
                  color: '#2563eb',
                  fontWeight: 500,
                }}
              >
                <Tag size={10} />
                {tag}
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#93c5fd', padding: 0, lineHeight: 1 }}
                  onClick={() => removeTag(tag)}
                  aria-label={`Remove tag ${tag}`}
                  title={`Remove tag ${tag}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <input
              className="field-input"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add tag..."
              onKeyDown={(e) => { if (e.key === 'Enter') addTag(); }}
              style={{ flex: 1 }}
            />
            <button className="btn-icon" onClick={addTag} aria-label="Add tag" title="Add tag">
              <Plus size={14} />
            </button>
          </div>
        </Section>

        <Section label="Notes">
          <textarea
            className="field-input"
            value={data.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="Free text — notes, config, links..."
            rows={5}
            style={{ resize: 'vertical', lineHeight: 1.5 }}
          />
        </Section>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(0,0,0,0.07)',
          flexShrink: 0,
        }}
      >
        <button
          className="btn-danger"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => deleteNode(node.id)}
        >
          <Trash2 size={13} />
          Delete device
        </button>
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: '#94a3b8',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ fontSize: 11, color: '#64748b', marginBottom: 3, display: 'block', fontWeight: 500 }}>
        {label}
      </label>
      {children}
    </div>
  );
}
