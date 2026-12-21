import type { CaseStudy } from '../data/caseStudies'

export default function ProjectArtwork({ visual }: { visual: CaseStudy['visual'] }) {
  if (visual === 'legal') {
    return (
      <div className="project-art legal-art" aria-hidden="true">
        <span className="art-coordinate">DOC / 01</span>
        <div className="document-sheet">
          <div className="sheet-heading"><i /><i /><i /></div>
          <span className="sheet-title" />
          <span className="sheet-line line-wide" />
          <span className="sheet-line" />
          <span className="sheet-line line-short" />
          <span className="sheet-highlight"><i /> POTENTIAL CLAUSE</span>
          <span className="sheet-line line-wide" />
          <span className="sheet-line line-medium" />
          <span className="sheet-line line-short" />
          <div className="scan-beam" />
        </div>
        <span className="art-side-note">DOCUMENT<br />ANALYSIS</span>
        <span className="art-axis" />
      </div>
    )
  }

  if (visual === 'civic') {
    return (
      <div className="project-art civic-art" aria-hidden="true">
        <span className="art-coordinate">DRAFT / RTI</span>
        <div className="rti-document">
          <div className="rti-document-top"><span>APPLICATION DRAFT</span><i>01</i></div>
          <div className="rti-field"><span>TO</span><i>Public Information Officer</i></div>
          <div className="rti-field"><span>SUBJECT</span><i>Information request</i></div>
          <div className="rti-paragraph"><i /><i /><i /></div>
          <div className="rti-paragraph short"><i /><i /></div>
          <div className="rti-cursor" />
        </div>
        <div className="language-stamps"><span>EN</span><span>த</span><span>हि</span></div>
        <span className="art-side-note">LANGUAGE<br />ACCESS</span>
      </div>
    )
  }

  return (
    <div className="project-art road-art" aria-hidden="true">
      <span className="art-coordinate">ROUTE / 03</span>
      <svg className="road-map" viewBox="0 0 640 430" fill="none">
        <path className="road-line-base" d="M66 363C144 320 146 236 228 219C309 202 328 289 404 267C477 246 467 137 581 76" />
        <path className="road-line-secondary" d="M30 166C112 187 159 154 213 96C271 34 352 72 370 140C386 202 453 214 533 174" />
        <path className="road-line-trace" d="M66 363C144 320 146 236 228 219C309 202 328 289 404 267C477 246 467 137 581 76" />
        {[['66', '363'], ['228', '219'], ['404', '267'], ['581', '76'], ['213', '96']].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} className="map-node"><circle cx={cx} cy={cy} r="12" /><circle cx={cx} cy={cy} r="4" /></g>
        ))}
      </svg>
      <div className="challan-chip"><span>OCR / AI</span><strong>CHALLAN REVIEW</strong><i>DOCUMENT READY</i></div>
      <span className="art-side-note">ROAD<br />NETWORK</span>
    </div>
  )
}
