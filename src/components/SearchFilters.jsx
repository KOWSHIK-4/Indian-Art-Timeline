import { useState } from 'react';
import './SearchFilters.css';

export default function SearchFilters({
  searchQuery,
  setSearchQuery,
  selectedSection,
  setSelectedSection,
  selectedMedium,
  setSelectedMedium,
  sections,
  mediums,
  filteredCount,
  totalCount,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="search-filters">
      <div className="search-filters-inner">
        <div className="search-row">
          <div className="search-bar">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search artifacts, periods, locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              aria-label="Search artifacts"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')} aria-label="Clear search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <button
            className={`filter-toggle ${isExpanded ? 'expanded' : ''}`}
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
            </svg>
            Filters
            <svg
              className={`filter-chevron ${isExpanded ? 'expanded' : ''}`}
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <div className="search-results-info">
            <span className="results-count">
              {filteredCount === totalCount
                ? `${totalCount} Artifacts`
                : `${filteredCount} of ${totalCount}`}
            </span>
          </div>
        </div>

        <div className={`filter-group ${isExpanded ? 'expanded' : ''}`}>
          <div className="filter-section">
            <label className="filter-label">Period</label>
            <div className="filter-chips">
              <button
                className={`filter-chip ${selectedSection === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedSection('All')}
              >
                All
              </button>
              {sections.map((s) => (
                <button
                  key={s.id}
                  className={`filter-chip ${selectedSection === s.id ? 'active' : ''}`}
                  onClick={() => setSelectedSection(s.id)}
                  style={selectedSection === s.id ? { backgroundColor: s.color, borderColor: s.color, color: '#0a0a0f' } : {}}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <label className="filter-label">Medium</label>
            <div className="filter-chips">
              {mediums.map((m) => (
                <button
                  key={m}
                  className={`filter-chip ${selectedMedium === m ? 'active' : ''}`}
                  onClick={() => setSelectedMedium(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredCount === 0 && (
          <div className="no-results">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <path d="M8 11h6" />
            </svg>
            <p>No artifacts found. Try a different search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
