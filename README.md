# Homelab Canvas

Et poleret, browserbaseret kortlægningsværktøj til dit homelab. Placer servere, switches, routere og IoT-enheder på et uendeligt canvas, forbind dem med linjer, og dokumentér IP-adresser, adgangskoder og noter direkte på hver enhed.

---

## Features

### Canvas
- **Uendelig canvas** — træk rundt og zoom med musehjulet eller pinch-to-zoom
- **Minimap** — overblik i hjørnet, klikbar og panbar
- **Snap-justering** — slå til for at noder automatisk snapper på linje med hinanden

### Enheder
Tilføj enheder fra panelet til venstre:

| Enhed | Porte |
|-------|-------|
| Server | — |
| Switch | 24 (konfigurerbart) |
| Router | 4 |
| Firewall | 4 |
| Device | — |
| IoT | — |
| NAS/Storage | — |
| Virtual Machine | — |

Switches viser porte som en klikkelig oversigt direkte på noden.

### Dokumentation per enhed
Klik på en node for at åbne redigeringspanelet:

- Kaldenavn, IP-adresse, hostname, MAC-adresse
- URL til webgrænseflade (f.eks. `http://192.168.1.1:8080`)
- VLAN, OS / firmware
- Brugernavn og adgangskode (skjult som standard)
- Tags til kategorisering
- Fritekst-noter

### Forbindelser
Træk fra et af de fire forbindelsespunkter (top, bund, venstre, højre) på en node til en anden for at tegne en forbindelseslinje. Forbindelser kan slettes ved at vælge dem og trykke Delete.

### Eksport / Import
- **Eksportér JSON** — gemmer hele canvas-layout og al enhedsdata som en `.json`-fil
- **Importér JSON** — genindlæs et gemt layout
- Layout gemmes automatisk i browseren (localStorage)

### Tastaturnavigation
| Tast | Handling |
|------|----------|
| Delete / Backspace | Slet valgt enhed |
| Scroll | Zoom ind/ud |
| Træk på tom baggrund | Panorér canvas |

---

## Kom i gang

```bash
# Installer afhængigheder
npm install

# Start udviklingsserveren
npm run dev

# Byg til produktion
npm run build
```

Åbn [http://localhost:5173](http://localhost:5173) i browseren.

---

## Stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) — byggeværktøj
- [React Flow (@xyflow/react)](https://reactflow.dev) — canvas-motor
- [Zustand](https://zustand-demo.pmnd.rs) — state management
- [Lucide React](https://lucide.dev) — ikoner
- [Tailwind CSS](https://tailwindcss.com) — utility CSS

---

## Projektstruktur

```
src/
├── components/
│   ├── HomelabNode.tsx   # Node-komponent (kort på canvas)
│   ├── NodePanel.tsx     # Redigeringspanel (højre side)
│   └── Toolbar.tsx       # Venstre panel med enheder og handlinger
├── store.ts              # Zustand-state (nodes, edges, snap m.m.)
├── types.ts              # TypeScript-typer og node-konfiguration
├── App.tsx               # Hoved-app og canvas-opsætning
└── index.css             # Global styling og glass-effekter
```
