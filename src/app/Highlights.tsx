import { db } from '@/app/db'
import { HighlightsProvider } from './HighlightsContext'

export const Highlights = async ({
  children,
}: {
  children: React.ReactNode
}) => {
  const highlights = await db.highlights.get()
  return (
    <HighlightsProvider highlights={highlights}>
      {/* <ul>
        {highlights.map((highlight) => (
          <li key={highlight.id}>
            <Highlight highlight={highlight} />
          </li>
        ))}
      </ul> */}
      {children}
    </HighlightsProvider>
  )
}
