import React from 'react'

export default function Filters({
  query, setQuery,
  locations, industries,
  locationFilter, setLocationFilter,
  industryFilter, setIndustryFilter,
  sortOrder, setSortOrder
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search company name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
        {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
      </select>

      <select value={industryFilter} onChange={(e) => setIndustryFilter(e.target.value)}>
        {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
      </select>

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="none">Sort (none)</option>
        <option value="asc">Name A → Z</option>
        <option value="desc">Name Z → A</option>
      </select>
    </div>
  )
}
