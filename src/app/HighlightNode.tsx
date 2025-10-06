import { Handle, Position } from '@xyflow/react'
import type { HighlightData } from './db'
import { useHighlights } from './HighlightsContext'

type Props = {
  data: {
    highlight: HighlightData
  }
}
export function HighlightNode({ data }: Props) {
  const { setSelectedHighlight } = useHighlights()

  function handleClick() {
    setSelectedHighlight(data.highlight)
  }

  return (
    <div
      className='relative p-4 flex flex-col items-center justify-center'
      onClick={handleClick}
    >
      <div className='relative p-2 rounded-full aspect-square w-12 bg-purple-900 flex items-center justify-center'>
        <Handle
          type='target'
          position={Position.Top}
          className='invisible'
          style={{
            top: 0,
            transform: 'none',
          }}
        />

        <Handle
          type='source'
          className='invisible'
          style={{
            bottom: 0,
            transform: 'none',
          }}
          position={Position.Bottom}
        />
      </div>
      <p
        className='text-white text-sm absolute bottom-0 text-center'
        title={data.highlight.text}
      >
        {data.highlight.id}
      </p>
    </div>
  )
}
