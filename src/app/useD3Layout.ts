import { type Edge, useNodesInitialized, useReactFlow } from '@xyflow/react'
import {
  forceCenter,
  forceLink,
  forceManyBody,
  forceSimulation,
} from 'd3-force'
import { useEffect } from 'react'

export const useD3Layout = () => {
  const { getNodes, setNodes, getEdges, fitView } = useReactFlow()
  const initialized = useNodesInitialized()

  useEffect(() => {
    if (!initialized) return
    const nodes = getNodes().map((node) => ({
      ...node,
      x: node.position.x,
      y: node.position.y,
    }))
    const edges = getEdges().map((edge) => edge)

    const simulation = forceSimulation(nodes)
      .force(
        'link',
        forceLink(edges)
          .id((d) => (d as Edge).id)
          .strength(0.05)
          .distance(500) // Increase or decrease to change how tightly nodes cluster.
      )
      .force('charge', forceManyBody().strength(-100)) // Adjust repulsion for clustering behavior.
      .force(
        'center',
        forceCenter(window.innerWidth / 2, window.innerHeight / 2)
      )

    const tick = () => {
      simulation.tick()
      setNodes(
        nodes.map((node) => ({
          ...node,
          position: { x: node.x, y: node.y },
        }))
      )
    }
    for (let i = 0; i < 100; i++) {
      tick()
    }
    fitView()
  }, [initialized, getNodes, getEdges, setNodes, fitView])
}
