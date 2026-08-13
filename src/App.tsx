import { useEffect, useState } from 'react'
import { useWorkflowStore } from './store/workflowStore'
import WorkflowCanvas from './components/Canvas/WorkflowCanvas'
import TestPanel from './components/Sandbox/TestPanel'
import Guide, { GUIDE_SEEN_KEY } from './components/Guide'

function App() {
  const fetchAutomations = useWorkflowStore((state) => state.fetchAutomations)

  // Shown automatically on a first visit, and reopenable from the left rail.
  const [guideOpen, setGuideOpen] = useState(() => {
    try {
      return localStorage.getItem(GUIDE_SEEN_KEY) !== 'true'
    } catch {
      return true
    }
  })

  useEffect(() => {
    fetchAutomations()
  }, [fetchAutomations])

  useEffect(() => {
    const open = () => setGuideOpen(true)
    window.addEventListener('codeauto:open-guide', open)
    return () => window.removeEventListener('codeauto:open-guide', open)
  }, [])

  const closeGuide = () => {
    setGuideOpen(false)
    try {
      localStorage.setItem(GUIDE_SEEN_KEY, 'true')
    } catch {
      /* private browsing — the guide simply shows again next time */
    }
  }

  return (
    <div style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <WorkflowCanvas />
      <TestPanel />
      {guideOpen && <Guide onClose={closeGuide} />}
    </div>
  )
}

export default App
