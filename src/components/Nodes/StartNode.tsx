import { memo } from 'react'
import type { StartNodeData } from '../../store/types'
import NodeShell from './NodeShell'

interface StartNodeProps {
  id: string
  data: StartNodeData
  selected?: boolean
}

const StartNode = ({ id, data, selected }: StartNodeProps) => (
  <NodeShell
    kind="start"
    id={id}
    selected={selected}
    title={data.title || 'Start workflow'}
    description="Entry point for the workflow"
    hasTarget={false}
  />
)

export default memo(StartNode)
