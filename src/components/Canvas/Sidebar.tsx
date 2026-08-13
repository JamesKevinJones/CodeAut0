import React from 'react'
import type { NodeType } from '../../store/types'
import { useWorkflowStore } from '../../store/workflowStore'
import { ACCENT } from '../Nodes/NodeShell'

interface SidebarProps {
  onDragStart: (event: React.DragEvent, nodeType: NodeType) => void
}

/** Reference codes, the way a drawing legend labels its symbols. */
const PALETTE: Array<{ type: NodeType; code: string; label: string }> = [
  { type: 'start', code: 'ST', label: 'Start' },
  { type: 'task', code: 'TK', label: 'Task' },
  { type: 'approval', code: 'AP', label: 'Approval' },
  { type: 'automated', code: 'AU', label: 'Automation' },
  { type: 'end', code: 'EN', label: 'End' },
]

export default function Sidebar({ onDragStart }: SidebarProps) {
  const validationErrors = useWorkflowStore((s) => s.validationErrors)
  const nodes = useWorkflowStore((s) => s.nodes)
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode)

  const drawn = nodes.length > 0

  return (
    <aside className="rail">
      <div className="rail__head">
        <div className="rail__title">CodeAuto</div>
        <div className="rail__sub">WORKFLOW DRAFTING SHEET</div>
      </div>

      <div className="rail__section">
        <div className="rail__legend">
          <span className="anno">Legend</span>
          <span className="line" />
        </div>

        {PALETTE.map((item) => (
          <div
            key={item.type}
            className="chip"
            style={{ ['--accent' as string]: ACCENT[item.type] }}
            draggable
            onDragStart={(event) => onDragStart(event, item.type)}
            title={`Drag ${item.label} onto the sheet`}
          >
            <span className="chip__key mono">{item.code}</span>
            <span className="chip__label">{item.label}</span>
          </div>
        ))}

        <p
          className="mono"
          style={{ fontSize: 10, color: 'var(--ink-faint)', marginTop: 10, lineHeight: 1.5 }}
        >
          Drag onto the sheet. To link two nodes, drag from the dot under one
          onto the dot above the next. Select a node and press Delete to remove
          it.
        </p>
      </div>

      <div className="rail__section" style={{ borderBottom: 'none' }}>
        <div className="rail__legend">
          <span className="anno">Checks</span>
          <span className="line" />
          <span className="anno mono">{validationErrors.length}</span>
        </div>

        {!drawn && (
          <p className="mono" style={{ fontSize: 11, color: 'var(--ink-faint)', lineHeight: 1.5 }}>
            Nothing drawn yet. Drag a Start node onto the sheet to begin.
          </p>
        )}

        {drawn && validationErrors.length === 0 && (
          <div className="check--clear">
            <span className="stamp-dot" />
            All checks passed
          </div>
        )}

        {drawn &&
          validationErrors.map((error, i) => (
            <div
              key={`${error.type}-${i}`}
              className="check"
              role="button"
              tabIndex={0}
              onClick={() => error.nodeId && setSelectedNode(error.nodeId)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && error.nodeId) setSelectedNode(error.nodeId)
              }}
              title={error.nodeId ? 'Select the affected node' : undefined}
            >
              <span className="check__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="check__msg">{error.message}</span>
            </div>
          ))}
      </div>

      <div className="rail__help">
        <button
          onClick={() => window.dispatchEvent(new Event('codeauto:open-guide'))}
        >
          How to use this
        </button>
      </div>
    </aside>
  )
}
