# Homelab Canvas

A polished, browser-based network mapping tool for your homelab. Place servers, switches, routers and IoT devices on an infinite canvas, connect them with lines, and document IP addresses, credentials and notes directly on each device.

---

## Features

### Canvas
- **Infinite canvas** — pan freely and zoom with the scroll wheel or pinch-to-zoom
- **Minimap** — always-visible overview in the corner, pannable and zoomable
- **Snap alignment** — toggle to make nodes automatically snap into alignment with each other

### Device types
Add devices from the left panel:

| Device | Ports |
|--------|-------|
| Server | — |
| Switch | 24 (configurable) |
| Router | 4 |
| Firewall | 4 |
| Device | — |
| IoT | — |
| NAS/Storage | — |
| Virtual Machine | — |

Switches show an expandable port grid directly on the node.

### Per-device documentation
Click any node to open the edit panel:

- Nickname, IP address, hostname, MAC address
- Web interface URL (e.g. `http://192.168.1.1:8080`)
- VLAN, OS / firmware
- Username and password (hidden by default, toggle to reveal)
- Tags for categorisation
- Free-text notes

### Connections
Drag from one of the four connection handles (top, bottom, left, right) on a node to another to draw a connection line. Select a connection and press Delete to remove it.

### Export / Import
- **Export JSON** — saves the full canvas layout and all device data as a `.json` file
- **Import JSON** — restore a previously saved layout (asks for confirmation before replacing a non-empty canvas)
- Layout is automatically saved in the browser (localStorage)

> **Note on credentials:** usernames and passwords are stored unencrypted in the browser's `localStorage` and included verbatim in exported JSON files. Treat exports as sensitive and avoid using this on a shared machine for secrets you can't rotate.

### Keyboard shortcuts
| Key | Action |
|-----|--------|
| Delete / Backspace | Delete selected device |
| Escape | Deselect device / close edit panel |
| Scroll | Zoom in/out |
| Drag on empty canvas | Pan |

---

## Getting started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) — build tool
- [React Flow (@xyflow/react)](https://reactflow.dev) — canvas engine
- [Zustand](https://zustand-demo.pmnd.rs) — state management
- [Lucide React](https://lucide.dev) — icons
- [Tailwind CSS](https://tailwindcss.com) — utility CSS

---

## Project structure

```
src/
├── components/
│   ├── HomelabNode.tsx   # Node component (card on canvas)
│   ├── NodePanel.tsx     # Edit panel (right side)
│   └── Toolbar.tsx       # Left panel with devices and actions
├── store.ts              # Zustand state (nodes, edges, snap etc.)
├── types.ts              # TypeScript types and node configuration
├── App.tsx               # Main app and canvas setup
└── index.css             # Global styles and glass effects
```
