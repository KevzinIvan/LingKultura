
import Globe from 'react-globe.gl'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import continents from '../data/continents'

const countries = [
  {
    name: 'Japan',
    description: "Japan is an island nation in East Asia, made up of thousands of islands. Shinto and Buddhist traditions influence its festivals, shrines, and seasonal rituals, while cities like Tokyo showcase modern life. Each region has its own food and customs, from Hokkaido's snowy landscapes to Okinawa's subtropical culture.",
    language: 'Japanese',
    writingSystem: 'Kanji, Hiragana, Katakana',
    continent: 'Asia',
    region: 'East Asia',
    lat: 36.2048,
    lng: 138.2529,
  },
  {
    name: 'Korea',
    description: 'South Korea brings together historic palaces, Buddhist temples, and lively modern cities such as Seoul. Korean is the main language, and family traditions, seasonal holidays, and shared meals remain important. Its popular culture, including music, film, and television, has also reached audiences around the world.',
    language: 'Korean',
    writingSystem: 'Hangul',
    continent: 'Asia',
    region: 'East Asia',
    lat: 35.9078,
    lng: 127.7669,
  },
  {
    name: 'China',
    description: 'China is home to many ethnic groups, languages, and regional cuisines. Its long history can be seen in classical literature, traditional arts, historic landmarks, and festivals such as Lunar New Year. Customs and everyday life vary greatly between its provinces, cities, and rural communities.',
    language: 'Mandarin Chinese',
    writingSystem: 'Chinese characters (Hanzi)',
    continent: 'Asia',
    region: 'East Asia',
    lat: 35.8617,
    lng: 104.1954,
  },
  {
    name: 'Indonesia',
    description: 'Indonesia is an archipelago of more than 17,000 islands, with hundreds of local languages and a rich mix of traditions. Batik, gamelan music, and regional dances reflect its varied heritage. Customs and cuisine differ from island to island, shaped by local histories and many cultural influences.',
    language: 'Indonesian',
    writingSystem: 'Latin alphabet',
    continent: 'Asia',
    region: 'Southeast Asia',
    lat: -0.7893,
    lng: 113.9213,
  },
  {
    name: 'France',
    description: "France's regions each have distinct traditions, landscapes, and cuisine, from Brittany and Normandy to Provence and Alsace. French is the official language, alongside several regional languages. The country is known for its architecture, literature, visual arts, local markets, and food culture.",
    language: 'French',
    writingSystem: 'Latin alphabet',
    continent: 'Europe',
    region: 'Western Europe',
    lat: 46.2276,
    lng: 2.2137,
  },
  {
    name: 'Australia',
    description: "Australia is a continent-sized nation with vast deserts, tropical rainforests, and coastlines, home to diverse Indigenous cultures and multicultural communities. Rock art, storytelling, and contemporary music reflect its varied heritage. Landscapes and lifestyles differ from state to state, shaped by ancient traditions and global influences.",
    language: 'English (Australian English)',
    writingSystem: 'Latin alphabet',
    continent: 'Oceania',
    region: 'Oceania',
    lat: -25.2744,
    lng: 133.7751,
  },
  {
    name: 'America',
    description: "The America features vast geographic and cultural diversity across its regions, from New England and the Deep South to the Midwest and Pacific Northwest. English is the most widely spoken language, alongside Spanish and hundreds of other languages. The country is known for its global influence in film, music, and literature, iconic national parks, technological innovation, and varied regional cuisines.",
    language: 'English (American English)',
    writingSystem: 'Latin alphabet',
    continent: 'North America',
    region: 'North America',
    lat: 37.0902,
    lng: -95.7129,
  },
  {
    name: 'Morocco',
    description: "Morocco blends Arab, Amazigh (Berber), and European influences across its diverse landscapes, from the Atlas Mountains and Sahara Desert to the Atlantic and Mediterranean coasts. Arabic and Amazigh are the official languages, while French is widely spoken. The country is known for its historic medinas, intricate architecture, vibrant souks (markets), traditional crafts, and rich cuisine.",
    language: 'Arabic, Amazigh (Berber)',
    writingSystem: 'Arabic script, Tifinagh, Latin alphabet',
    continent: 'Africa',
    region: 'North Africa',
    lat: 31.7917,
    lng: -7.0926,
  },
  {
    name: 'Brazil',
    description: "Brazil spans vast landscapes from the Amazon rainforest and Pantanal wetlands to Atlantic beaches and vibrant metropolises. Portuguese is the official language, spoken alongside numerous Indigenous and immigrant languages. The country is known for its dynamic music and dance traditions like samba and bossa nova, Carnival celebrations, football culture, and diverse regional cuisine.",
    language: 'Portuguese',
    writingSystem: 'Latin alphabet',
    continent: 'South America',
    region: 'South America',
    lat: -14.235,
    lng: -51.9253,
  },

]

function GlobeView({
  width = 600,
  height = 600,
  interactive = false,
  zoomable = interactive,
  minDistance = 150,
  maxDistance = 600,
  initialAltitude,
  selectedContinent,
  onContinentClick,
  onCountryClick,
}) {
  const { t } = useTranslation()
  const globeEl = useRef(null)
  const markers = selectedContinent
    ? countries.filter((country) => country.continent === selectedContinent)
    : continents

  useEffect(() => {
    let frameId
    let attempts = 0

    const configureControls = () => {
      const globe = globeEl.current
      if (!globe || typeof globe.controls !== 'function') {
        attempts += 1
        if (attempts < 120) {
          frameId = requestAnimationFrame(configureControls)
        } else {
          console.error('Globe controls could not be initialized.')
        }
        return
      }

      const controls = globe.controls()
      if (!controls) {
        attempts += 1
        if (attempts < 120) {
          frameId = requestAnimationFrame(configureControls)
        } else {
          console.error('Globe controls could not be initialized.')
        }
        return
      }

      controls.enableZoom = zoomable
      controls.autoRotate = !interactive
      controls.autoRotateSpeed = 0.35

      if (zoomable) {
        controls.minDistance = minDistance
        controls.maxDistance = maxDistance
      }

      const view = globe.pointOfView()
      globe.pointOfView({
        ...view,
        altitude: initialAltitude ?? view.altitude * 0.82,
      }, 0)
    }

    frameId = requestAnimationFrame(configureControls)
    return () => cancelAnimationFrame(frameId)
  }, [interactive, zoomable, minDistance, maxDistance, initialAltitude])

  return (
    <Globe
      ref={globeEl}
      width={width}
      height={height}
      backgroundColor="rgba(0,0,0,0)"

      globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"

      showAtmosphere={true}
      atmosphereColor="#436cff"
      atmosphereAltitude={0.14}

      htmlElementsData={markers}
      htmlLat="lat"
      htmlLng="lng"
      htmlAltitude={0.015}

      htmlElement={(item) => {
        const marker = document.createElement('div')

        marker.style.pointerEvents = interactive ? 'auto' : 'none'

        if (interactive) {
          marker.style.cursor = 'pointer'

          marker.addEventListener('click', () => {
            if (selectedContinent) {
              onCountryClick?.(item)
            } else {
              onContinentClick?.(item.name)
            }
          })
        }

        const content = document.createElement('div')

        content.style.display = 'flex'
        content.style.flexDirection = 'column'
        content.style.alignItems = 'center'
        content.style.gap = '4px'
        content.style.transform = 'translateY(10px)'
        content.style.color = '#C4F36A'
        content.style.font = '600 13px/1.2 Arial, sans-serif'
        content.style.whiteSpace = 'nowrap'
        content.style.textShadow = '0 1px 4px #101820, 0 0 7px #101820'

        const dot = document.createElement('span')

        dot.style.width = '12px'
        dot.style.height = '12px'
        dot.style.flexShrink = '0'
        dot.style.borderRadius = '50%'
        dot.style.background = '#C4F36A'
        dot.style.boxShadow = '0 0 8px rgba(196, 243, 106, 0.7)'

        const name = document.createElement('span')
        name.textContent = selectedContinent
          ? item.name
          : t(`explorer.explore.continents.${item.name}`)

        content.append(dot, name)
        marker.append(content)

        return marker
      }}
    />
  )
}

export default GlobeView
