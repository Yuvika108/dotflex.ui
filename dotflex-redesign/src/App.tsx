import { Routes, Route } from 'react-router-dom'
import { Landing, Dashboard, NamingCore, VectorLogo, SpatialCard, UIArchitect } from './pages'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/pricing" element={<Landing />} />
      <Route path="/testimonials" element={<Landing />} />
      <Route path="/showroom" element={<Dashboard />}>
        {/* Child subroutes inside Showroom layout wrapper */}
        <Route path="naming" element={<NamingCore />} />
        <Route path="logo" element={<VectorLogo />} />
        <Route path="card" element={<SpatialCard />} />
        <Route path="ui" element={<UIArchitect />} />
      </Route>
    </Routes>
  )
}
