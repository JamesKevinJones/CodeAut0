import { useEffect } from 'react'
import { ACCENT } from './Nodes/NodeShell'
import type { NodeType } from '../store/types'

export const GUIDE_SEEN_KEY = 'codeauto.guide.seen'

const NODE_GUIDE: Array<{ type: NodeType; code: string; name: string; what: string }> = [
  {
    type: 'start',
    code: 'ST',
    name: 'Start',
    what: 'Where the process begins. Exactly one per workflow, and nothing may flow into it.',
  },
  {
    type: 'task',
    code: 'TK',
    name: 'Task',
    what: 'Work a person does. Carries an assignee and a due date.',
  },
  {
    type: 'approval',
    code: 'AP',
    name: 'Approval',
    what: 'A gate someone must sign off. Can auto-approve after a set number of hours.',
  },
  {
    type: 'automated',
    code: 'AU',
    name: 'Automation',
    what: 'A system action with no human involved, such as sending an email or syncing a record.',
  },
  {
    type: 'end',
    code: 'EN',
    name: 'End',
    what: 'Where the process finishes. Nothing may flow out of it.',
  },
]

const STEPS: Array<{ title: string; body: React.ReactNode }> = [
  {
    title: 'Place a node',
    body: (
      <>
        Drag any item from <strong>Legend</strong> in the left rail onto the sheet. It lands where
        you drop it. Every workflow needs one <strong>Start</strong> and one <strong>End</strong>.
      </>
    ),
  },
  {
    title: 'Connect two nodes',
    body: (
      <>
        Each node has a small dot on its top and bottom edge. Drag from the{' '}
        <strong>bottom dot of one node</strong> onto the <strong>top dot of the next</strong> to
        link them. Hover a node and its dots turn blue. Bottom is the output, top is the input —
        which is why Start has no top dot and End has no bottom one.
      </>
    ),
  },
  {
    title: 'Configure it',
    body: (
      <>
        Click a node to open <strong>Properties</strong> on the right. Edits save as you type. The
        panel also reports how many connections that node actually has, and warns you when it has
        none.
      </>
    ),
  },
  {
    title: 'Watch the checks',
    body: (
      <>
        <strong>Checks</strong> in the left rail lists everything wrong with the drawing: a missing
        Start or End, a node nothing connects to, or a loop that would run forever. Click any entry
        to select the node it refers to. The <strong>title block</strong> in the bottom-right corner
        shows the same status as a summary.
      </>
    ),
  },
  {
    title: 'Run it',
    body: (
      <>
        <strong>Run test</strong> stays disabled until every check passes. It simulates the workflow
        and returns a run sheet, step by step. Use <strong>Fit</strong> to frame the whole drawing,
        and <strong>Clear sheet</strong> to start over.
      </>
    ),
  },
  {
    title: 'Remove things',
    body: (
      <>
        Select a node and press <code>Delete</code>, or use the Delete button in Properties.
        Deleting a node also removes the links attached to it. To remove a single link, click the
        line and press <code>Delete</code>.
      </>
    ),
  },
]

interface GuideProps {
  onClose: () => void
}

export default function Guide({ onClose }: GuideProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="How to use CodeAuto"
      onClick={onClose}
    >
      <div className="guide" onClick={(e) => e.stopPropagation()}>
        <div className="guide__head">
          <span>How to use CodeAuto</span>
          <button className="guide__close" onClick={onClose} aria-label="Close guide">
            Close
          </button>
        </div>

        <div className="guide__body">
          <p className="guide__intro">
            CodeAuto is a drafting sheet for HR processes. You draw a process — onboarding, leave
            approval, document verification — as a chain of steps, and the app checks the drawing
            before it lets you run it.
          </p>

          {STEPS.map((step, i) => (
            <div className="guide__step" key={step.title}>
              <span className="guide__n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="guide__h">{step.title}</p>
                <p className="guide__p">{step.body}</p>
              </div>
            </div>
          ))}

          <div className="guide__step" style={{ borderBottom: 'none' }}>
            <span className="guide__n">07</span>
            <div style={{ minWidth: 0 }}>
              <p className="guide__h">The five node types</p>
              <div className="guide__legend">
                {NODE_GUIDE.map((node) => (
                  <div
                    className="guide__legend-row"
                    key={node.type}
                    style={{ ['--accent' as string]: ACCENT[node.type] }}
                  >
                    <span className="guide__legend-code">{node.code}</span>
                    <span className="guide__legend-name">{node.name}</span>
                    <span>{node.what}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="guide__foot">
          <button className="tool tool--primary" onClick={onClose}>
            Start drawing
          </button>
        </div>
      </div>
    </div>
  )
}
