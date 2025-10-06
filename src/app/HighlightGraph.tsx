'use client'

import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react'
import { useMemo } from 'react'

import '@xyflow/react/dist/style.css'
import { HighlightEdge } from './HighlightEdge'
import { HighlightNode } from './HighlightNode'
import { useHighlights } from './HighlightsContext'
import { useD3Layout } from './useD3Layout'

export function HighlightGraph() {
  const { highlights: highlightMap } = useHighlights()
  const highlights = Array.from(highlightMap.values())
  const [nodes, _setNodes, onNodesChange] = useNodesState(
    highlights.map((highlight) => ({
      id: highlight.id.toString(),
      position: { x: 0, y: 0 },
      data: { highlight },
      type: 'highlight',
    }))
  )
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    highlights.flatMap((highlight) =>
      highlight.relationships
        .filter((rel) => rel.similarity > 0.7)
        .slice(0, 5)
        .map((relationship) => ({
          id: `e${highlight.id}-${relationship.highlightId}`,
          source: highlight.id.toString(),
          target: relationship.highlightId.toString(),
          type: 'highlight',
        }))
    )
  )
  const nodeTypes = useMemo(
    () => ({
      highlight: HighlightNode,
    }),
    []
  )
  const edgeTypes = useMemo(
    () => ({
      highlight: HighlightEdge,
    }),
    []
  )

  useD3Layout()

  return (
    <div className='h-screen bg-gray-800'>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={(params) => setEdges((eds) => addEdge(params, eds))}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        proOptions={{
          hideAttribution: true,
        }}
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  )
}
