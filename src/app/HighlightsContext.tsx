'use client'

import { createContext, useContext, useMemo, useState } from 'react'
import type { HighlightData } from '@/app/db'
import type { ClusterResult } from './embeddings'

type HighlightsContextType = {
  highlights: Map<number, HighlightData>
  selectedHighlight: HighlightData | null
  setSelectedHighlight: (highlight: HighlightData) => void
}

const HighlightsContext = createContext<HighlightsContextType | null>(null)

type Props = {
  highlights: HighlightData[]
  clusters: ClusterResult
  children: React.ReactNode
}

export const HighlightsProvider = ({
  children,
  highlights,
  clusters,
}: Props) => {
  const map = new Map(highlights.map((highlight) => [highlight.id, highlight]))
  const [selectedHighlight, setSelectedHighlight] =
    useState<HighlightData | null>(null)

  const value = useMemo(
    () => ({
      highlights: map,
      selectedHighlight,
      setSelectedHighlight,
      clusters,
    }),
    [map, selectedHighlight, clusters]
  )

  return (
    <HighlightsContext.Provider value={value}>
      {children}
    </HighlightsContext.Provider>
  )
}

export const useHighlights = () => {
  const context = useContext(HighlightsContext)
  if (!context) {
    throw new Error('useHighlights must be used within a HighlightsProvider')
  }
  return context
}
