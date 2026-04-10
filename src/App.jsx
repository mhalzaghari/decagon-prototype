import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Day0Onboarding from './screens/Day0Onboarding'
import Dashboard from './screens/Dashboard'
import AlertDemo from './screens/AlertDemo'
import FindingDetailPage from './screens/alert/FindingDetail'
import CSMPortfolio from './screens/CSMPortfolio'
import ActionQueue from './screens/ActionQueue'
import StubPage from './screens/StubPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Day0Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/alert-demo" element={<AlertDemo />} />
        <Route path="/alert-demo/detail" element={<FindingDetailPage />} />
        <Route path="/conversations" element={<StubPage title="Conversations" description="View and monitor all AI agent conversations" />} />
        <Route path="/actions" element={<ActionQueue />} />
        <Route path="/action-queue" element={<ActionQueue />} />
        <Route path="/analytics" element={<StubPage title="Analytics" description="Track deflection, CSAT, and resolution trends" />} />
        <Route path="/settings" element={<StubPage title="Settings" description="Configure integrations, alerts, and agent behavior" />} />
        <Route path="/csm" element={<CSMPortfolio />} />
        <Route path="/csm/accounts" element={<StubPage title="Accounts" description="Manage all customer trial accounts" />} />
        <Route path="/csm/alerts" element={<StubPage title="Alerts" description="Accounts requiring CSM intervention" />} />
      </Routes>
    </BrowserRouter>
  )
}
