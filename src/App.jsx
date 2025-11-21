import React, { useEffect, useState } from 'react'
import Filters from './components/Filters'
import CompanyList from './components/CompanyList'

export default function App() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // filters state
  const [query, setQuery] = useState('')
  const [locationFilter, setLocationFilter] = useState('All')
  const [industryFilter, setIndustryFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('none') // 'asc' | 'desc' | 'none'

  // pagination
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 6

  useEffect(() => {
    setLoading(true)
    fetch('/companies.json')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load companies')
        return r.json()
      })
      .then((data) => {
        setCompanies(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError(err.message || 'Error')
        setLoading(false)
      })
  }, [])

  // compute available filter options
  const locations = ['All', ...Array.from(new Set(companies.map(c => c.location)))]
  const industries = ['All', ...Array.from(new Set(companies.map(c => c.industry)))]

  // apply filters
  const filtered = companies
    .filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
    .filter(c => locationFilter === 'All' ? true : c.location === locationFilter)
    .filter(c => industryFilter === 'All' ? true : c.industry === industryFilter)

  // sorting
  const sorted = [...filtered]
  if (sortOrder === 'asc') {
    sorted.sort((a,b) => a.name.localeCompare(b.name))
  } else if (sortOrder === 'desc') {
    sorted.sort((a,b) => b.name.localeCompare(a.name))
  }

  // pagination
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // whenever filters change, reset to page 1
  useEffect(() => setPage(1), [query, locationFilter, industryFilter, sortOrder])

  return (
    <div className="container">
      <h1 className="title">Companies Directory</h1>

      <Filters
        query={query}
        setQuery={setQuery}
        locations={locations}
        industries={industries}
        locationFilter={locationFilter}
        setLocationFilter={setLocationFilter}
        industryFilter={industryFilter}
        setIndustryFilter={setIndustryFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {loading && <div className="status">Loading companies...</div>}
      {error && <div className="status error">Error: {error}</div>}

      {!loading && !error && (
        <>
          <CompanyList companies={paginated} />
          <div className="pagination">
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}>Prev</button>
            <span>Page {page} / {totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}>Next</button>
          </div>
        </>
      )}
    </div>
  )
}
