import { useWorkflowStore } from '../../store/workflowStore'

/**
 * The signature element: every engineering drawing carries a title block in
 * the corner recording what the sheet is and whether it has been checked.
 * Here it replaces the floating alert toast — the sheet's status belongs to
 * the sheet, not to a notification hovering over it.
 */
export default function TitleBlock() {
  const nodes = useWorkflowStore((s) => s.nodes)
  const edges = useWorkflowStore((s) => s.edges)
  const validationErrors = useWorkflowStore((s) => s.validationErrors)

  const drawn = nodes.length > 0
  const passing = drawn && validationErrors.length === 0

  return (
    <div className="titleblock">
      <div className="titleblock__name">Automated Onboarding</div>

      <div className="titleblock__grid">
        <div className="titleblock__cell">
          <span className="titleblock__k">Nodes</span>
          <span className="titleblock__v">{String(nodes.length).padStart(2, '0')}</span>
        </div>
        <div className="titleblock__cell">
          <span className="titleblock__k">Links</span>
          <span className="titleblock__v">{String(edges.length).padStart(2, '0')}</span>
        </div>
      </div>

      <div className="titleblock__status" data-ok={passing ? 'true' : 'false'}>
        <span className="stamp-dot" />
        {!drawn
          ? 'Sheet empty'
          : passing
            ? 'Checked — ready to test'
            : `${validationErrors.length} issue${validationErrors.length > 1 ? 's' : ''} outstanding`}
      </div>
    </div>
  )
}
