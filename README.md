# Journey Through Indian Art: 2500 BCE to Modern India

An interactive digital timeline website exploring Indian art history through 25 significant artifacts spanning over 4,500 years.

## Project Objective

To create an engaging, educational tool that visually represents the evolution of Indian art through an interactive chronological timeline with clickable artifacts, detailed historical information, and museum-quality presentation.

## Assignment Requirement

Create an interactive digital timeline that includes virtual replicas of key artifacts from different periods of Indian art. Each artifact is clickable, providing detailed information and historical context.

## Technologies Used

- **React 19** (UI library)
- **Vite 8** (build tool)
- **HTML5 / CSS3 / JavaScript (ES6+)**
- **Google Fonts** (Playfair Display + Inter)
- **CSS Custom Properties** (theming)
- **Responsive Design** (CSS media queries)

No external CSS frameworks — all styles are hand-written for a custom, professional museum aesthetic.

## Features

- **Landing Page** with parallax effect, statistics, and "Explore the Timeline" CTA
- **Interactive Horizontal Timeline** (desktop) with smooth scrolling
- **Vertical Timeline** (mobile responsive)
- **25 Artifact Cards** with images and key info
- **Detailed Artifact Modal** with:
  - Artifact name, period, date, location, material, medium
  - Historical context and artistic significance
  - Image with zoom capability
  - Previous/Next navigation
  - Artifact counter ("Artifact 1 of 25")
- **Search** across artifact names, periods, locations, materials, descriptions
- **Period Filters**: Ancient India, Classical India, South Indian & Medieval, Mughal & Regional, Colonial & Modern
- **Medium Filters**: Sculpture, Painting, Architecture, Bronze, Seal, Relief, Miniature Painting, Mural, Manuscript
- **Navigation Bar** with progress indicator and current period badge
- **Fade-in Animations** on scroll (IntersectionObserver)
- **Hover Effects** on cards and timeline dots
- **Image Fallback** for unavailable images
- **Image Source Attribution** under every artifact image
- **Sources & References** section
- **Responsive Design** for desktop, laptop, tablet, and mobile

## 25 Artifacts Covered

| # | Artifact | Period | Date |
|---|----------|--------|------|
| 1 | Dancing Girl | Indus Valley Civilization | c. 2500 BCE |
| 2 | Priest-King | Indus Valley Civilization | c. 2000 BCE |
| 3 | Pashupati Seal | Indus Valley Civilization | c. 2500 BCE |
| 4 | Lion Capital of Ashoka | Mauryan Period | c. 250 BCE |
| 5 | Ashoka Pillar at Sarnath | Mauryan Period | c. 250 BCE |
| 6 | Bharhut Stupa Sculptures | Shunga Period | c. 2nd century BCE |
| 7 | Sanchi Stupa | Mauryan/Sunga-Satavahana | c. 3rd century BCE onward |
| 8 | Gandhara Buddha | Gandhara School | c. 2nd–3rd century CE |
| 9 | Mathura Buddha | Mathura School | c. 2nd–3rd century CE |
| 10 | Sarnath Buddha | Gupta Period | c. 5th century CE |
| 11 | Ajanta Cave Paintings | Gupta/Vakataka Period | c. 5th century CE |
| 12 | Descent of the Ganges | Pallava Period | c. 7th century CE |
| 13 | Chola Nataraja Bronze | Chola Period | c. 11th century CE |
| 14 | Brihadisvara Temple | Chola Period | c. 1010 CE |
| 15 | Hazara Rama Temple Sculptures | Vijayanagara Period | c. 15th century CE |
| 16 | Akbarnama Miniature Paintings | Mughal Period | c. 16th century CE |
| 17 | Taj Mahal | Mughal Period | 1632–1653 CE |
| 18 | Rajput Miniature Painting | Rajput Schools | c. 17th century CE |
| 19 | Kangra Miniature Painting | Pahari School | c. 18th century CE |
| 20 | Company Painting | Colonial India | c. 18th–19th century CE |
| 21 | Shakuntala | Raja Ravi Varma | 1898 |
| 22 | Bharat Mata | Abanindranath Tagore | 1905 |
| 23 | Three Girls | Amrita Sher-Gil | 1935 |
| 24 | Three Musicians | Amrita Sher-Gil | 1935 |
| 25 | Horses | M. F. Husain | 20th century |

## How to Install

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project folder
cd indian-art-timeline

# Install dependencies
npm install
```

## How to Run (Development)

```bash
npm run dev
```

The site will be available at `http://localhost:5173` (or the port shown in your terminal).

## How to Build (Production)

```bash
npm run build
```

The production build will be in the `dist/` folder.

## How to Preview the Production Build

```bash
npm run preview
```

## How to Deploy

### Option 1: GitHub Pages
```bash
npm run build
# Upload the dist/ folder to a gh-pages branch
```

### Option 2: Netlify / Vercel
1. Push the project to GitHub
2. Connect the repository to Netlify or Vercel
3. Set the build command to `npm run build` and the output directory to `dist`
4. Deploy — you'll receive a shareable link

### Option 3: Surge.sh
```bash
npm install -g surge
npm run build
surge dist
```

## Project Structure

```
indian-art-timeline/
├── index.html
├── package.json
├── README.md
├── src/
│   ├── main.jsx                    # Entry point
│   ├── index.css                   # Global styles & CSS variables
│   ├── App.jsx                     # Main application component
│   ├── App.css                     # App-level styles
│   ├── data/
│   │   └── artifacts.js            # All 25 artifact data + sections
│   └── components/
│       ├── Landing.jsx / .css      # Landing/hero section
│       ├── Timeline.jsx / .css     # Horizontal & vertical timeline
│       ├── ArtifactCard.jsx / .css # Artifact card in timeline
│       ├── ArtifactModal.jsx / .css# Detailed artifact modal
│       ├── SearchFilters.jsx / .css# Search & filter system
│       ├── Navigation.jsx / .css   # Progress bar & navigation
│       └── Sources.jsx / .css      # Sources & references
└── dist/                           # Production build output
```

## Sources

- Archaeological Survey of India (ASI)
- National Museum of India, New Delhi
- UNESCO World Heritage Centre
- British Museum, London
- Victoria and Albert Museum, London
- Metropolitan Museum of Art, New York
- Indian Museum, Kolkata
- Government Museum, Chennai
- Wikimedia Commons (public domain images)

## Image Credits

All artifact images are sourced from Wikimedia Commons, museum open-access collections, or the Archaeological Survey of India. Image sources are credited in the artifact modal for each item.

## Historical Accuracy

Dates use conventional scholarly notation (e.g., "c. 2500 BCE", "5th century CE") where exact dating is uncertain. Historical information is based on established academic sources. No fictional or fabricated artifacts are included.

## Credits

Built as a college assignment for the subject **Indian Art Form**.

All rights to artifact images belong to their respective institutions and sources.
