import React from 'react'

export default function DestinationCard({ name, region, attraction, why }){
  return (
    <article className="card">
      <h3>{name}</h3>
      <p><strong>Region:</strong> {region}</p>
      <p><strong>Main attraction:</strong> {attraction}</p>
      <p className="why">{why}</p>
    </article>
  )
}
