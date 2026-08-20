import './Sources.css';

export default function Sources() {
  const sources = [
    {
      category: "Historical Information",
      items: [
        "Archaeological Survey of India (ASI) — asi.nic.in",
        "National Museum of India, New Delhi — nationalmuseumindia.gov.in",
        "UNESCO World Heritage Centre — whc.unesco.org",
        "British Museum — britishmuseum.org",
        "Victoria and Albert Museum — vam.ac.uk",
        "Metropolitan Museum of Art — metmuseum.org",
        "Indian Museum, Kolkata — indianmuseumkolkata.org",
        "Sarnath Museum, ASI",
        "Government Museum, Chennai"
      ]
    },
    {
      category: "Image Sources",
      items: [
        "Wikimedia Commons (commons.wikimedia.org) — Public domain images",
        "Archaeological Survey of India — Monument photographs",
        "UNESCO — World Heritage Site photographs",
        "British Museum — Collection photographs",
        "Victoria and Albert Museum — Collection database",
        "Metropolitan Museum of Art — Open Access images",
        "National Museum of India — Collection photographs"
      ]
    },
    {
      category: "Academic References",
      items: [
        "Possehl, G.L. (2003). The Indus Civilization: A Contemporary Perspective. AltaMira Press.",
        "Basham, A.L. (1954). The Wonder That Was India. Sidgwick & Jackson.",
        "Cunningham, A. (1871). The Bhilsa Topes. Smith, Elder & Co.",
        "Mookerji, R.K. (1966). The Gupta Empire. Motilal Banarsidass.",
        "Mitra, D. (1971). Buddhist Art. Naya Prokash.",
        "Randhawa, M.S. (1980). Indian Miniature Painting. Roli Books.",
        "Mitter, P. (1994). Art and Nationalism in Colonial India 1850–1922. Cambridge University Press."
      ]
    }
  ];

  return (
    <footer className="sources-section">
      <div className="sources-container">
        <h2 className="sources-title">Sources & References</h2>
        <div className="sources-grid">
          {sources.map((source) => (
            <div key={source.category} className="source-category">
              <h3>{source.category}</h3>
              <ul>
                {source.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="sources-footer">
          <p>
            This interactive timeline was created for the college subject
            <strong> Indian Art Form</strong> as an educational resource.
          </p>
          <p className="sources-disclaimer">
            All artifact images are sourced from public domain collections or Wikimedia Commons.
            Historical information is based on established scholarly sources. Dates are approximate
            where exact dating is uncertain.
          </p>
          <p className="sources-credit">
            Built for academic purposes. All rights to images belong to their respective institutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
