import { memo } from 'react'
import type { ApprovalNodeData } from '../../store/types'
import NodeShell from './NodeShell'

interface ApprovalNodeProps {
  id: string
  data: ApprovalNodeData
  selected?: boolean
}

const ApprovalNode = ({ id, data, selected }: ApprovalNodeProps) => (
  <NodeShell
    kind="approval"
    id={id}
    selected={selected}
    title={data.title || 'Approval request'}
    specs={[
      { key: 'Approver', value: data.approverRole || 'Unset' },
      {
        key: 'Auto-approve',
        value: data.autoApproveThreshold
          ? `after ${data.autoApproveThreshold}h`
          : 'never',
      },
    ]}
  />
)

export default memo(ApprovalNode)
