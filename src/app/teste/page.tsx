'use client';

import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const nodes = [
  {
    id: '1',
    position: { x: 100, y: 100 },
    data: { label: 'Início' },
  },
  {
    id: '2',
    position: { x: 300, y: 100 },
    data: { label: 'Fim' },
  },
];

const edges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
  },
];

export default function Fluxograma() {
  return (
    <div style={{ width: '100%', height: '500px' }}>
      <ReactFlow nodes={nodes} edges={edges}>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}