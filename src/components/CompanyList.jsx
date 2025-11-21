import React from 'react'
import CompanyCard from './CompanyCard'

export default function CompanyList({ companies }) {
  if (companies.length === 0) {
    return <div className="status">No companies match your filters.</div>
  }

  return (
    <div className="grid">
      {companies.map(c => <CompanyCard key={c.id} company={c} />)}
    </div>
  )
}
