import * as tf from '@tensorflow/tfjs-node'
import { load } from '@tensorflow-models/universal-sentence-encoder'
import type { HighlightData, HighlightEmbedding } from './db'

const model = await load()

export async function embedText(text: string) {
  const embedding = await model.embed(text)
  return embedding.array()
}

export function similarity(embedding1: number[], embedding2: number[]) {
  const tensor1 = tf.tensor1d(embedding1)
  const tensor2 = tf.tensor1d(embedding2)

  const dotProduct = tf.sum(tf.mul(tensor1, tensor2))

  const magnitude1 = tf.sqrt(tf.sum(tf.square(tensor1)))
  const magnitude2 = tf.sqrt(tf.sum(tf.square(tensor2)))

  const similarity = tf.div(dotProduct, tf.mul(magnitude1, magnitude2))

  const result = similarity.dataSync()[0]

  tensor1.dispose()
  tensor2.dispose()
  dotProduct.dispose()
  magnitude1.dispose()
  magnitude2.dispose()
  similarity.dispose()

  return result
}

export function cosineDistance(
  embedding1: number[],
  embedding2: number[]
): number {
  const sim = similarity(embedding1, embedding2)
  return Math.max(0, 1 - sim)
}

export interface ClusterResult {
  clusters: HighlightData[][]
  highlights: Map<number, number>
}

export function dbscan(
  highlights: HighlightData[],
  embeddings: HighlightEmbedding[],
  eps: number,
  minPts: number
): ClusterResult {
  const highlightsMap = new Map(highlights.map((h) => [h.id, h]))
  let clusterId = 0
  const results = new Map<number, number>()
  const clusters: HighlightData[][] = []

  for (const embedding of embeddings) {
    if (results.has(embedding.highlightId)) continue // Already processed

    const highlight = highlightsMap.get(embedding.highlightId)!
    const neighbors = getNeighbors(highlight, eps)

    if (neighbors.length < minPts) {
      results.set(embedding.highlightId, -2) // Mark as noise
      continue
    }

    results.set(embedding.highlightId, clusterId)
    const cluster = [highlight]

    // TODO: clean this logic up a bit
    let currentIndex = 0
    while (currentIndex < cluster.length) {
      const currentPoint = cluster[currentIndex]
      const currentNeighbors = getNeighbors(currentPoint, eps)

      if (currentNeighbors.length >= minPts) {
        for (const neighbor of currentNeighbors) {
          if (!results.has(neighbor.highlightId)) {
            results.set(neighbor.highlightId, clusterId)
            cluster.push(highlightsMap.get(neighbor.highlightId)!)
          }
        }
      }
      currentIndex++
    }

    clusterId++
    clusters.push(cluster)
  }

  return {
    clusters,
    highlights: results,
  }
}

function getNeighbors(
  highlight: HighlightData,
  eps: number
): HighlightData['relationships'] {
  const neighbors = highlight.relationships.filter(
    (r) => 1 - r.similarity < eps
  )
  return neighbors
}
