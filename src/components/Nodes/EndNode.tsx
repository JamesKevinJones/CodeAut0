import { memo } from 'react'
import type { EndNodeData } from '../../store/types'
import NodeShell from './NodeShell'

interface EndNodeProps {
  id: string
  data: EndNodeData
  selected?: boolean
}

const EndNode = ({ id, data, selected }: EndNodeProps) => (
  <NodeShell
    kind="end"
    id={id}
    selected={selected}
    title={data.endMessage || 'Workflow complete'}
    specs={[{ key: 'Summary', value: data.showSummary ? 'shown' : 'hidden' }]}
    hasSource={false}
  />
)

export default memo(EndNode)
