import { BaseEdge, type EdgeProps, getStraightPath } from '@xyflow/react'

export function HighlightEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
}: EdgeProps) {
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  })

  return <BaseEdge id={id} path={edgePath} />
}
