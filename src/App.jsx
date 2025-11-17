import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Goals from './components/Goals'
import DestinationCard from './components/DestinationCard'

const destinations = [
  {
    name: 'Paris, France',
    region: 'Europe',
    attraction: 'Eiffel Tower',
    why: 'I love art, cafes, and the architecture — seeing the Eiffel Tower at night is a dream.'
  },
  {
    name: 'Kyoto, Japan',
    region: 'Asia',
    attraction: 'Fushimi Inari Shrine',
    why: 'Historic temples and seasonal cherry blossoms fascinate me.'
  },
  {
    name: 'Reykjavík, Iceland',
    region: 'Europe',
    attraction: 'Northern Lights & geothermal spas',
    why: 'I want to see the Northern Lights and explore unique volcanic landscapes.'
  },
  {
    name: 'Machu Picchu, Peru',
    region: 'South America',
    attraction: 'Ancient Inca city',
    why: 'I enjoy history and hiking; the mountain ruins look incredible.'
  }
]

export default function App(){
  return (
    <div className="container">
      <Header />
      <main>
        <About />
        <section>
          <h2 className="section-title">Destinations</h2>
          <div className="grid">
            {destinations.map((d,i) => <DestinationCard key={i} {...d} />)}
          </div>
        </section>
        <Goals />
      </main>
    </div>
  )
}
