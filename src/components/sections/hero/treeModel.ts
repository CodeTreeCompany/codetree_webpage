// Builds a deterministic bonsai-style tree (600x600 SVG space) once at load.
// Each node is one branch segment; nesting lets every sub-branch sway from its base.
import {
  FaShoppingCart,
  FaBoxes,
  FaRobot,
  FaFileInvoiceDollar,
  FaChartLine,
  FaHeadset,
  FaCalendarCheck,
  FaShieldAlt,
  FaMobileAlt,
} from 'react-icons/fa';

// The fruits are the business problems our software solves
export const FRUITS = [
  { label: { es: 'Ventas online', en: 'Online sales' }, Icon: FaShoppingCart, color: '#10B981' },
  { label: { es: 'Inventario', en: 'Inventory' }, Icon: FaBoxes, color: '#F59E0B' },
  { label: { es: 'Reportes', en: 'Reports' }, Icon: FaChartLine, color: '#3B82F6' },
  { label: { es: 'Automatización', en: 'Automation' }, Icon: FaRobot, color: '#8B5CF6' },
  { label: { es: 'Facturación', en: 'Invoicing' }, Icon: FaFileInvoiceDollar, color: '#06B6D4' },
  { label: { es: 'Atención 24/7', en: '24/7 support' }, Icon: FaHeadset, color: '#EC4899' },
  { label: { es: 'Reservas', en: 'Bookings' }, Icon: FaCalendarCheck, color: '#14B8A6' },
  { label: { es: 'Seguridad', en: 'Security' }, Icon: FaShieldAlt, color: '#EF4444' },
  { label: { es: 'App móvil', en: 'Mobile app' }, Icon: FaMobileAlt, color: '#22C55E' },
];

const LEAF_TONES = ['#3f7a34', '#4d8f3a', '#6aab4b', '#8cc463'];
const BLOSSOM_TONES = ['#f5f1ff', '#e6dcff', '#ffffff'];
const WIDTH = [30, 16, 10.5, 6.8, 4.4, 2.8];
const MAX_DEPTH = 5;

interface Leaf {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  fill: string;
  delay: number;
}

interface Blossom {
  x: number;
  y: number;
  r: number;
  fill: string;
  delay: number;
}

export type Fruit = (typeof FRUITS)[number] & { index: number };

export interface TreeNode {
  id: number;
  d: string;
  x: number;
  y: number;
  ex: number;
  ey: number;
  depth: number;
  w: number;
  children: TreeNode[];
  leaves: Leaf[];
  blossoms: Blossom[];
  fruit?: Fruit;
}

/** A branch that carries a fruit, with its ancestors from the trunk down to itself. */
export interface FruitNode {
  node: TreeNode;
  fruit: Fruit;
  chain: TreeNode[];
}

const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const f = (n: number) => n.toFixed(1);
const r1 = (n: number) => +n.toFixed(1); // keeps the page's HTML small

export const buildTree = (seed = 11) => {
  const rand = mulberry32(seed);
  let uid = 0;
  const forks: TreeNode[] = []; // depth-2/3 branch ends, candidates for fruit

  const addLeaves = (node: TreeNode, count: number) => {
    for (let i = 0; i < count; i += 1) {
      node.leaves.push({
        x: r1(node.ex + (rand() - 0.5) * 38),
        y: r1(node.ey + (rand() - 0.6) * 30),
        rx: r1(7 + rand() * 6),
        ry: r1(3.4 + rand() * 2.6),
        rot: Math.round(rand() * 180),
        fill: LEAF_TONES[Math.floor(rand() * LEAF_TONES.length)],
        delay: +(rand() * 1.1).toFixed(2),
      });
    }
    const blossoms = node.depth === MAX_DEPTH ? 2 : 1;
    for (let i = 0; i < blossoms; i += 1) {
      node.blossoms.push({
        x: r1(node.ex + (rand() - 0.5) * 30),
        y: r1(node.ey + (rand() - 0.7) * 24),
        r: r1(4.2 + rand() * 2.6),
        fill: BLOSSOM_TONES[Math.floor(rand() * BLOSSOM_TONES.length)],
        delay: +(0.3 + rand() * 1.1).toFixed(2),
      });
    }
  };

  const grow = (x: number, y: number, ang: number, len: number, depth: number): TreeNode => {
    const rad = (ang * Math.PI) / 180;
    const ex = x + Math.cos(rad) * len;
    const ey = y + Math.sin(rad) * len;
    const bend = (rand() - 0.5) * len * 0.55;
    const cx = (x + ex) / 2 + Math.cos(rad + Math.PI / 2) * bend;
    const cy = (y + ey) / 2 + Math.sin(rad + Math.PI / 2) * bend;
    const node: TreeNode = {
      id: uid++,
      d: `M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`,
      x, y, ex, ey, depth,
      w: WIDTH[depth],
      children: [],
      leaves: [],
      blossoms: [],
    };
    if (depth === 2 || depth === 3) forks.push(node);
    if (depth < MAX_DEPTH) {
      const n = depth < 3 && rand() < 0.3 ? 3 : 2;
      for (let k = 0; k < n; k += 1) {
        const side = n === 3 ? k - 1 : k === 0 ? -1 : 1;
        let a = ang + side * (20 + rand() * 20) + (rand() - 0.5) * 12;
        a += (-90 - a) * 0.14; // reach for the light
        if (ex < 110 && Math.cos((a * Math.PI) / 180) < 0) a = -90 + (a + 90) * 0.35;
        if (ex > 490 && Math.cos((a * Math.PI) / 180) > 0) a = -90 + (a + 90) * 0.35;
        if (ey < 130) a = a < -90 ? Math.min(a, -148) : Math.max(a, -32); // spread out near the top
        node.children.push(grow(ex, ey, a, len * (0.7 + rand() * 0.12), depth + 1));
      }
    }
    if (depth >= MAX_DEPTH - 1) addLeaves(node, depth === MAX_DEPTH ? 6 : 2);
    return node;
  };

  // Twisted bonsai trunk, then the crown and one low branch
  const trunk: TreeNode = {
    id: uid++,
    d: 'M300 524C262 482 350 446 312 398C280 360 324 334 306 296',
    x: 300, y: 524, ex: 306, ey: 296, depth: 0, w: WIDTH[0],
    children: [], leaves: [], blossoms: [],
  };
  trunk.children.push(grow(306, 296, -130, 104, 1));
  trunk.children.push(grow(306, 296, -90, 86, 1));
  trunk.children.push(grow(306, 296, -50, 106, 1));
  trunk.children.push(grow(312, 398, -166, 100, 1));
  trunk.children.push(grow(318, 360, -16, 88, 1));

  // Hang the fruits as far apart as possible (labels are wide, so horizontal
  // distance counts less), using farthest-point sampling over the forks
  const candidates = forks.filter((n) => n.ey > 40 && n.ey < 400 && n.ex > 70 && n.ex < 530);
  const dist = (a: TreeNode, b: TreeNode) => Math.hypot((a.ex - b.ex) / 1.9, a.ey - b.ey);
  const chosen = [candidates.reduce((m, n) => (n.ex < m.ex ? n : m), candidates[0])];
  while (chosen.length < FRUITS.length && chosen.length < candidates.length) {
    let best = candidates[0];
    let bestD = -1;
    candidates.forEach((n) => {
      if (chosen.includes(n)) return;
      const d = Math.min(...chosen.map((c) => dist(c, n)));
      if (d > bestD) {
        bestD = d;
        best = n;
      }
    });
    chosen.push(best);
  }
  chosen.sort((a, b) => a.ex - b.ex);
  chosen.forEach((node, i) => {
    node.fruit = { ...FRUITS[i], index: i };
  });

  // Ancestor chains so the fruits can be drawn in a top layer that sways in sync
  const fruitNodes: FruitNode[] = [];
  const walk = (node: TreeNode, chain: TreeNode[]) => {
    const next = [...chain, node];
    if (node.fruit) fruitNodes.push({ node, fruit: node.fruit, chain: next });
    node.children.forEach((c) => walk(c, next));
  };
  walk(trunk, []);

  return { trunk, fruitNodes };
};

export const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.max(0, Math.min(255, Math.round(amt > 0 ? c + (255 - c) * amt : c * (1 + amt))));
  const r = mix(n >> 16);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};
