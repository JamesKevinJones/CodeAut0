import { useReactFlow } from '@xyflow/react'

interface ControlsProps {
  onReset: () => void
  onTest: () => void
  isValid: boolean
}

export default function Controls({ onReset, onTest, isValid }: ControlsProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow()

  return (
    <div className="toolbar">
      <button className="tool" onClick={() => zoomIn()} title="Zoom in" aria-label="Zoom in">
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M12 6v12M6 12h12" />
        </svg>
      </button>

      <button className="tool" onClick={() => zoomOut()} title="Zoom out" aria-label="Zoom out">
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M6 12h12" />
        </svg>
      </button>

      <button className="tool" onClick={() => fitView({ padding: 0.2 })} title="Fit sheet to view">
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
        </svg>
        Fit
      </button>

      <button className="tool tool--danger" onClick={onReset}>
        Clear sheet
      </button>

      <button
        className="tool tool--primary"
        onClick={onTest}
        disabled={!isValid}
        title={isValid ? 'Run the workflow simulation' : 'Resolve the outstanding checks first'}
      >
        Run test
      </button>
    </div>
  )
}
