import { memo } from 'react'
import type { AutomatedStepNodeData } from '../../store/types'
import NodeShell from './NodeShell'

interface AutomatedStepNodeProps {
  id: string
  data: AutomatedStepNodeData
  selected?: boolean
}

const AutomatedStepNode = ({ id, data, selected }: AutomatedStepNodeProps) => {
  const paramCount = Object.keys(data.actionParams ?? {}).length

  return (
    <NodeShell
      kind="automated"
      id={id}
      selected={selected}
      title={data.title || 'Automation step'}
      specs={[
        { key: 'Action', value: data.actionId || 'Not selected' },
        { key: 'Parameters', value: paramCount ? String(paramCount) : 'none' },
      ]}
    />
  )
}

export default memo(AutomatedStepNode)
