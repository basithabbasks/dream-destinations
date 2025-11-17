import React from 'react'

export default function Goals(){
  const goals = [
    'Visit all 7 continents',
    'Try local cuisine in 10 countries',
    'Learn basic phrases in 5 languages'
  ]
  return (
    <section>
      <h2 className="section-title">Travel Goals</h2>
      <ul>
        {goals.map((g,i) => <li key={i}>{g}</li>)}
      </ul>
    </section>
  )
}
