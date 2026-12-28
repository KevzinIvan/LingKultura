
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ExplorerProvider } from '../context/ExplorerContext'
import ProfileModal from '../components/ProfileModal'
import CountryLanguageProvider from '../components/CountryLanguageProvider'
import '../styles/app.css'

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
const AustraliaLayout = lazy(() => import('./australia/AustraliaLayout'))
const Australia = lazy(() => import('./australia/Australia'))
const AustraliaDialects = lazy(() => import('./australia/AustraliaDialects'))
const FranceLayout = lazy(() => import('./france/FranceLayout'))
const France = lazy(() => import('./france/France'))
const FranceDialects = lazy(() => import('./france/FranceDialects'))
const BrazilLayout = lazy(() => import('./brazil/BrazilLayout'))
const Brazil = lazy(() => import('./brazil/Brazil'))
const BrazilDialects = lazy(() => import('./brazil/BrazilDialects'))
const MoroccoLayout = lazy(() => import('./morocco/MoroccoLayout'))
const Morocco = lazy(() => import('./morocco/Morocco'))
const MoroccoDialects = lazy(() => import('./morocco/MoroccoDialects'))

function App() {
  return (
    <ExplorerProvider>
      <BrowserRouter>
        <ProfileModal />
        <Suspense fallback={<div className="route-loading">Loading LingKultura…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/missions/:id" element={<MissionDetail />} />
            <Route path="/passport" element={<Passport />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/about" element={<About />} />

            <Route
              path="/country/japan"
              element={
                <CountryLanguageProvider country="japan">
                  <Japan />
                </CountryLanguageProvider>
              }
            />
            <Route
              path="/country/france"
              element={
                <CountryLanguageProvider country="france">
                  <FranceLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<France />} />
              <Route path="dialects" element={<FranceDialects />} />
            </Route>

            <Route
              path="/country/brazil"
              element={
                <CountryLanguageProvider country="brazil">
                  <BrazilLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<Brazil />} />
              <Route path="dialects" element={<BrazilDialects />} />
            </Route>

            <Route
              path="/country/morocco"
              element={
                <CountryLanguageProvider country="morocco">
                  <MoroccoLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<Morocco />} />
              <Route path="dialects" element={<MoroccoDialects />} />
            </Route>

            <Route
              path="/country/indonesia"
              element={
                <CountryLanguageProvider country="indonesia">
                  <IndonesiaLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<Indonesia />} />
              <Route path="dialects" element={<IndonesiaDialects />} />
            </Route>

            <Route
              path="/country/america"
              element={
                <CountryLanguageProvider country="america">
                  <AmericaLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<America />} />
              <Route path="dialects" element={<AmericaDialects />} />
            </Route>

            <Route
              path="/country/australia"
              element={
                <CountryLanguageProvider country="australia">
                  <AustraliaLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<Australia />} />
              <Route path="dialects" element={<AustraliaDialects />} />
            </Route>

            <Route
              path="/country/china"
              element={
                <CountryLanguageProvider country="china">
                  <ChinaLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<China />} />
              <Route path="dialects" element={<ChinaDialects />} />
            </Route>

            <Route
              path="/country/korea"
              element={
                <CountryLanguageProvider country="korea">
                  <KoreaLayout />
                </CountryLanguageProvider>
              }
            >
              <Route index element={<Korea />} />
              <Route path="dialects" element={<KoreaDialects />} />
            </Route>

            <Route
              path="/dialects"
              element={
                <CountryLanguageProvider country="japan">
                  <JapanDialects />
                </CountryLanguageProvider>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ExplorerProvider>
  )
}

export default App
