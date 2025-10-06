'use client'
import { useHighlights } from '@/app/HighlightsContext'

export function SelectedHighlight() {
  const { selectedHighlight } = useHighlights()
  if (!selectedHighlight) return <p>No highlight selected</p>
  return (
    <div>
      <h2>Selected Highlight</h2>
      <p>{selectedHighlight.text}</p>
    </div>
  )
}
