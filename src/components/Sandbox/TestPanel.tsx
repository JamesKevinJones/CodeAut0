import { useEffect } from 'react'
import { useWorkflowStore } from '../../store/workflowStore'
import type { SimulationStep } from '../../store/types'
import { ACCENT } from '../Nodes/NodeShell'

/**
 * The simulation report. Presented as a checked drawing rather than a
 * notification: a header block, a verdict, then the run sheet.
 */
export default function TestPanel() {
  const { simulationResult, isSimulating, clearSimulation } = useWorkflowStore()

  const open = Boolean(simulationResult) || isSimulating

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearSimulation()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, clearSimulation])

  if (!open) return null

  const passed = simulationResult?.success

  return (
    <div
      className="modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Simulation report"
      onClick={clearSimulation}
    >
      <div className="report" onClick={(e) => e.stopPropagation()}>
        <div className="report__head">
          <span>Simulation report</span>
          <button className="report__close" onClick={clearSimulation} aria-label="Close report">
            Close
          </button>
        </div>

        {isSimulating ? (
          <p className="mono" style={{ padding: 20, fontSize: 12, color: 'var(--ink-soft)' }}>
            Running…
          </p>
        ) : simulationResult ? (
          <>
            <div className="titleblock__status" data-ok={passed ? 'true' : 'false'}>
              <span className="stamp-dot" />
              {passed ? 'Passed' : 'Failed'}
            </div>

            {simulationResult.errors.length > 0 && (
              <div style={{ padding: '0 14px 12px' }}>
                {simulationResult.errors.map((error, i) => (
                  <div className="check" key={i} style={{ cursor: 'default' }}>
                    <span className="check__n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="check__msg">{error}</span>
                  </div>
                ))}
              </div>
            )}

            {simulationResult.steps.length > 0 && (
              <>
                <div className="rail__legend" style={{ padding: '0 14px', marginBottom: 0 }}>
                  <span className="anno">Run sheet</span>
                  <span className="line" />
                  <span className="anno mono">{simulationResult.steps.length}</span>
                </div>

                <div className="report__steps">
                  {simulationResult.steps.map((step) => (
                    <StepRow key={`${step.nodeId}-${step.step}`} step={step} />
                  ))}
                </div>
              </>
            )}
          </>
        ) : null}
      </div>
    </div>
  )
}

function StepRow({ step }: { step: SimulationStep }) {
  return (
    <div className="step">
      <span className="step__n mono">{String(step.step).padStart(2, '0')}</span>

      <span
        className="step__kind"
        style={{ color: ACCENT[step.nodeType] ?? 'var(--ink-soft)' }}
      >
        {step.nodeType}
      </span>

      <span className="step__msg">{step.message}</span>

      <span className="step__status mono" data-status={step.status}>
        {step.status}
      </span>
    </div>
  )
}
