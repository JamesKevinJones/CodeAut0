import { memo } from 'react'
import type { TaskNodeData } from '../../store/types'
import NodeShell from './NodeShell'

interface TaskNodeProps {
  id: string
  data: TaskNodeData
  selected?: boolean
}

const TaskNode = ({ id, data, selected }: TaskNodeProps) => (
  <NodeShell
    kind="task"
    id={id}
    selected={selected}
    title={data.title || 'Untitled task'}
    description={data.description}
    specs={[
      { key: 'Assignee', value: data.assignee || 'Unassigned' },
      { key: 'Due', value: data.dueDate || '—' },
    ]}
  />
)

export default memo(TaskNode)
