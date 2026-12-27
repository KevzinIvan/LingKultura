
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ExplorerProvider } from '../context/ExplorerContext'
import ProfileModal from '../components/ProfileModal'
import '../styles/App.css'

const Home = lazy(() => import('./Home'))
const Missions = lazy(() => import('./Missions'))
const MissionDetail = lazy(() => import('./MissionDetail'))
const Passport = lazy(() => import('./Passport'))
const Explore = lazy(() => import('./Explore'))
const About = lazy(() => import('./About'))
const Japan = lazy(() => import('./japan/Japan'))
const ChinaLayout = lazy(() => import('./china/ChinaLayout'))
const China = lazy(() => import('./china/China'))
const ChinaDialects = lazy(() => import('./china/ChinaDialects'))
const KoreaLayout = lazy(() => import('./korea/KoreaLayout'))
const Korea = lazy(() => import('./korea/Korea'))
const KoreaDialects = lazy(() => import('./korea/KoreaDialects'))
const JapanDialects = lazy(() => import('./japan/JapanDialects'))
const IndonesiaLayout = lazy(() => import('./indonesia/IndonesiaLayout'))
const Indonesia = lazy(() => import('./indonesia/Indonesia'))
const IndonesiaDialects = lazy(() => import('./indonesia/IndonesiaDialects'))
const AmericaLayout = lazy(() => import('./america/AmericaLayout'))
const America = lazy(() => import('./america/America'))
const AmericaDialects = lazy(() => import('./america/AmericaDialects'))
const FranceLayout = lazy(() => import('./france/FranceLayout'))
const France = lazy(() => import('./france/France'))
const FranceDialects = lazy(() => import('./france/FranceDialects'))
const BrazilLayout = lazy(() => import('./brazil/BrazilLayout'))
const Brazil = lazy(() => import('./brazil/Brazil'))
const BrazilDialects = lazy(() => import('./brazil/BrazilDialects'))

function App() {
  return (
    <ExplorerProvider>
      <BrowserRouter basename="/LingKultura">
        <ProfileModal />
        <Suspense fallback={<div className="route-loading">Loading LingKultura…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/missions/:id" element={<MissionDetail />} />
            <Route path="/passport" element={<Passport />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/about" element={<About />} />

            <Route path="/country/japan" element={<Japan />} />
            <Route path="/country/france" element={<FranceLayout />}>
              <Route index element={<France />} />
              <Route path="dialects" element={<FranceDialects />} />
            </Route>

            <Route path="/country/brazil" element={<BrazilLayout />}>
              <Route index element={<Brazil />} />
              <Route path="dialects" element={<BrazilDialects />} />
            </Route>

            <Route path="/country/indonesia" element={<IndonesiaLayout />}>
              <Route index element={<Indonesia />} />
              <Route path="dialects" element={<IndonesiaDialects />} />
            </Route>

            <Route path="/country/america" element={<AmericaLayout />}>
              <Route index element={<America />} />
              <Route path="dialects" element={<AmericaDialects />} />
            </Route>

            <Route path="/country/china" element={<ChinaLayout />}>
              <Route index element={<China />} />
              <Route path="dialects" element={<ChinaDialects />} />
            </Route>

            <Route path="/country/korea" element={<KoreaLayout />}>
              <Route index element={<Korea />} />
              <Route path="dialects" element={<KoreaDialects />} />
            </Route>

            <Route path="/dialects" element={<JapanDialects />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ExplorerProvider>
  )
}

export default App
