import { Handle, Position } from '@xyflow/react'
import type { NodeType } from '../../store/types'

/** Pencil tones, one per node kind. Kept muted so the sheet stays quiet. */
export const ACCENT: Record<NodeType, string> = {
  start: 'var(--n-start)',
  task: 'var(--n-task)',
  approval: 'var(--n-approval)',
  automated: 'var(--n-automated)',
  end: 'var(--n-end)',
}

export interface Spec {
  key: string
  value: string
}

interface NodeShellProps {
  kind: NodeType
  id: string
  title: string
  description?: string
  specs?: Spec[]
  selected?: boolean
  hasTarget?: boolean
  hasSource?: boolean
}

/**
 * The frame every node on the sheet shares: a ruled card with a kind label,
 * a short reference, and a specification table.
 *
 * Values shown here are read from node data only. The previous version
 * rendered four hardcoded numbers (11 / 27 / 41 / 72) identically on every
 * node, which looked like telemetry and measured nothing.
 */
export default function NodeShell({
  kind,
  id,
  title,
  description,
  specs = [],
  selected,
  hasTarget = true,
  hasSource = true,
}: NodeShellProps) {
  return (
    <div
      className="node"
      data-selected={selected ? 'true' : 'false'}
      style={{ ['--accent' as string]: ACCENT[kind] }}
    >
      {hasTarget && <Handle type="target" position={Position.Top} />}

      <div className="node__head">
        <span className="node__kind">{kind}</span>
        <span className="node__id">{id.slice(0, 8)}</span>
      </div>

      <div className="node__body">
        <p className="node__title">{title}</p>
        {description && <p className="node__desc">{description}</p>}

        {specs.length > 0 && (
          <div className="node__spec">
            {specs.map((spec) => (
              <div className="node__spec-row" key={spec.key}>
                <span className="node__spec-key">{spec.key}</span>
                <span className="node__spec-val">{spec.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {hasSource && <Handle type="source" position={Position.Bottom} />}
    </div>
  )
}
