import { useCallback, useMemo } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import type { NodeData } from '../../store/types'
import { ACCENT } from '../Nodes/NodeShell'
import StartNodeForm from './StartNodeForm'
import TaskNodeForm from './TaskNodeForm'
import ApprovalNodeForm from './ApprovalNodeForm'
import AutomatedStepForm from './AutomatedStepForm'
import EndNodeForm from './EndNodeForm'

export default function NodeFormPanel() {
  const { selectedNodeId, nodes, edges, updateNode, deleteNode } = useWorkflowStore()

  const selectedNode = nodes.find((n) => n.id === selectedNodeId)

  const handleSave = useCallback(
    (data: Partial<NodeData>) => {
      if (selectedNodeId) updateNode(selectedNodeId, data)
    },
    [selectedNodeId, updateNode],
  )

  const handleDelete = useCallback(() => {
    if (selectedNodeId) deleteNode(selectedNodeId)
  }, [selectedNodeId, deleteNode])

  // Real connection counts, read from the edges actually on the sheet. The
  // previous panel showed a hardcoded green "Operational" badge on every
  // node regardless of whether anything connected to it.
  const links = useMemo(() => {
    if (!selectedNodeId) return { incoming: 0, outgoing: 0 }
    return {
      incoming: edges.filter((e) => e.target === selectedNodeId).length,
      outgoing: edges.filter((e) => e.source === selectedNodeId).length,
    }
  }, [edges, selectedNodeId])

  if (!selectedNode || !selectedNode.data) {
    return (
      <div style={{ padding: 18 }}>
        <div className="rail__legend">
          <span className="anno">Properties</span>
          <span className="line" />
        </div>
        <p className="mono" style={{ fontSize: 11, color: 'var(--ink-faint)', lineHeight: 1.6 }}>
          No node selected. Click a node on the sheet to edit it.
        </p>
      </div>
    )
  }

  const nodeData = selectedNode.data as NodeData
  const nodeType = nodeData.nodeType

  const renderForm = () => {
    switch (nodeType) {
      case 'start':
        return <StartNodeForm data={nodeData as never} onSave={handleSave} />
      case 'task':
        return <TaskNodeForm data={nodeData as never} onSave={handleSave} />
      case 'approval':
        return <ApprovalNodeForm data={nodeData as never} onSave={handleSave} />
      case 'automated':
        return <AutomatedStepForm data={nodeData as never} onSave={handleSave} />
      case 'end':
        return <EndNodeForm data={nodeData as never} onSave={handleSave} />
      default:
        return <p className="mono">Unknown node type</p>
    }
  }

  const expectsIncoming = nodeType !== 'start'
  const expectsOutgoing = nodeType !== 'end'
  const connected =
    (!expectsIncoming || links.incoming > 0) && (!expectsOutgoing || links.outgoing > 0)

  return (
    <div style={{ padding: 18 }}>
      <div className="rail__legend">
        <span className="anno">Properties</span>
        <span className="line" />
      </div>

      <div
        style={{
          borderTop: `3px solid ${ACCENT[nodeType]}`,
          border: '1px solid var(--rule)',
          borderTopWidth: 3,
          borderTopColor: ACCENT[nodeType],
          background: '#fff',
          padding: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span className="node__kind" style={{ color: ACCENT[nodeType] }}>
            {nodeType}
          </span>
          <button
            onClick={handleDelete}
            className="tool tool--danger"
            style={{ border: 'none', padding: '2px 6px', fontSize: 10 }}
            title="Remove this node"
          >
            Delete
          </button>
        </div>

        <div className="mono" style={{ fontSize: 9, color: 'var(--ink-faint)', marginBottom: 12 }}>
          {selectedNodeId}
        </div>

        <div style={{ display: 'grid', gap: 12 }}>{renderForm()}</div>
      </div>

      <div className="rail__legend" style={{ marginTop: 18 }}>
        <span className="anno">Connections</span>
        <span className="line" />
      </div>

      <div className="node__spec" style={{ borderTop: 'none', marginTop: 0 }}>
        <div className="node__spec-row">
          <span className="node__spec-key">Incoming</span>
          <span className="node__spec-val">
            {links.incoming}
            {!expectsIncoming && ' (n/a)'}
          </span>
        </div>
        <div className="node__spec-row">
          <span className="node__spec-key">Outgoing</span>
          <span className="node__spec-val">
            {links.outgoing}
            {!expectsOutgoing && ' (n/a)'}
          </span>
        </div>
      </div>

      <div
        className="titleblock__status"
        data-ok={connected ? 'true' : 'false'}
        style={{ padding: '10px 0 0' }}
      >
        <span className="stamp-dot" />
        {connected ? 'Connected' : 'Not connected'}
      </div>
    </div>
  )
}
