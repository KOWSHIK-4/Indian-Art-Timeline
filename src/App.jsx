import { useState, useEffect, useRef, useCallback } from 'react';
import { artifacts, sections, mediums } from './data/artifacts';
import Landing from './components/Landing';
import SearchFilters from './components/SearchFilters';
import Timeline from './components/Timeline';
import ArtifactModal from './components/ArtifactModal';
import Navigation from './components/Navigation';
import Sources from './components/Sources';
import CustomCursor from './components/CustomCursor';
import './App.css';

function App() {
  const [selectedArtifact, setSelectedArtifact] = useState(null);
  const [filteredArtifacts, setFilteredArtifacts] = useState(artifacts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState('All');
  const [selectedMedium, setSelectedMedium] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const timelineRef = useRef(null);

  useEffect(() => {
    let results = artifacts;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.period.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.material.toLowerCase().includes(q) ||
          a.medium.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.historicalContext.toLowerCase().includes(q)
      );
    }
    if (selectedSection !== 'All') {
      results = results.filter((a) => a.section === selectedSection);
    }
    if (selectedMedium !== 'All') {
      results = results.filter((a) =>
        a.medium.toLowerCase().includes(selectedMedium.toLowerCase()) ||
        a.material.toLowerCase().includes(selectedMedium.toLowerCase())
      );
    }
    setFilteredArtifacts(results);
    setCurrentIndex(0);
  }, [searchQuery, selectedSection, selectedMedium]);

  const handleArtifactClick = useCallback((artifact) => {
    setSelectedArtifact(artifact);
    setShowModal(true);
    const idx = filteredArtifacts.findIndex((a) => a.id === artifact.id);
    if (idx !== -1) setCurrentIndex(idx);
  }, [filteredArtifacts]);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setSelectedArtifact(null);
  }, []);

  const navigateArtifact = useCallback((direction) => {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < filteredArtifacts.length) {
      setCurrentIndex(newIndex);
      setSelectedArtifact(filteredArtifacts[newIndex]);
      if (showModal) return;
      const artifact = filteredArtifacts[newIndex];
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-id="${artifact.id}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }
  }, [currentIndex, filteredArtifacts, showModal]);

  const scrollToTimeline = useCallback(() => {
    if (timelineRef.current) {
      const el = timelineRef.current;
      const y = el.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="app">
      <CustomCursor />
      <Landing onExplore={scrollToTimeline} artifactCount={artifacts.length} />
      <div ref={timelineRef} className="timeline-section">
        <SearchFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedSection={selectedSection}
          setSelectedSection={setSelectedSection}
          selectedMedium={selectedMedium}
          setSelectedMedium={setSelectedMedium}
          sections={sections}
          mediums={mediums}
          filteredCount={filteredArtifacts.length}
          totalCount={artifacts.length}
        />
        <Navigation
          currentIndex={currentIndex}
          totalCount={filteredArtifacts.length}
          onNavigate={navigateArtifact}
          sections={sections}
          artifacts={filteredArtifacts}
        />
        <Timeline
          artifacts={filteredArtifacts}
          sections={sections}
          onArtifactClick={handleArtifactClick}
          selectedSection={selectedSection}
        />
      </div>
      <Sources />
      {showModal && selectedArtifact && (
        <ArtifactModal
          artifact={selectedArtifact}
          onClose={closeModal}
          onNavigate={navigateArtifact}
          currentIndex={currentIndex}
          totalCount={filteredArtifacts.length}
        />
      )}
    </div>
  );
}

export default App;
