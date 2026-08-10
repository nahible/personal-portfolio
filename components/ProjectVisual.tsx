import type { Project } from './data';

function BrowserBar({ label }: { label: string }) {
  return (
    <div className="browser-bar">
      <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
      <span>{label}</span>
      <span className="browser-mark">BB</span>
    </div>
  );
}

function ShopVisual() {
  return (
    <div className="visual-window shop-visual">
      <BrowserBar label="AMERICAN.DRM / SHOP" />
      <div className="shop-header"><strong>A—DRM</strong><span>NEW &nbsp; SHOP &nbsp; CART (02)</span></div>
      <div className="shop-body">
        <div className="shop-product"><div className="garment-shape" aria-hidden="true" /><span>FORM / 01</span></div>
        <div className="shop-details"><small>NEW RELEASE</small><h4>Second<br />Skin Top</h4><p>Cut for movement.<br />Built for now.</p><b>$88</b><button tabIndex={-1}>ADD TO BAG <span>↗</span></button></div>
      </div>
      <div className="visual-toast"><i /> Order saved <span>SUPABASE / OK</span></div>
    </div>
  );
}

function CloudVisual() {
  return (
    <div className="visual-window cloud-visual">
      <BrowserBar label="SMARTGALLERY / LIBRARY" />
      <div className="cloud-header"><div><small>YOUR LIBRARY</small><strong>24 objects</strong></div><button tabIndex={-1}>+ UPLOAD</button></div>
      <div className="gallery-grid">
        {Array.from({ length: 6 }, (_, index) => <div className={`gallery-tile tile-${index + 1}`} key={index}><span>0{index + 1}</span></div>)}
      </div>
      <div className="upload-panel"><div><i /> PROCESSING</div><strong>84%</strong><span><i /></span><small>S3 → LAMBDA → REKOGNITION</small></div>
    </div>
  );
}

function DataVisual() {
  return (
    <div className="visual-window data-visual">
      <BrowserBar label="MODEL / EVALUATION" />
      <div className="model-summary"><div><small>ROC / AUC</small><strong>0.804</strong></div><p>SUPERHOST<br />PREDICTION</p></div>
      <svg className="model-chart" viewBox="0 0 700 290" role="img" aria-label="ROC curve visualization">
        <path className="chart-grid" d="M55 20V250H670M55 192H670M55 135H670M55 77H670M209 20V250M363 20V250M516 20V250" />
        <path className="chart-base" d="M55 250L670 20" />
        <path className="chart-curve" d="M55 250C98 168 148 127 208 92C290 45 397 27 670 20" />
      </svg>
      <div className="model-footer"><span>RESPONSE RATE</span><span>REVIEWS</span><span>AVAILABILITY</span><b>TOP 10 FEATURES</b></div>
    </div>
  );
}

function CodaVisual() {
  return (
    <div className="visual-window coda-visual">
      <BrowserBar label="CODA / FOCUS SPACE" />
      <div className="coda-header"><strong>C/</strong><span>TODAY</span><span>CALENDAR</span><span>LIBRARY</span><i /></div>
      <div className="coda-body">
        <div className="coda-today"><small>MON / 09</small><h4>Your day,<br />in focus.</h4><ul><li><i />ML Lab <span>11:59 PM</span></li><li><i />Design review <span>2:30 PM</span></li><li><i />Research notes <span>OPEN</span></li></ul></div>
        <div className="coda-side"><small>AI SUMMARY</small><p>Three key ideas extracted from your notes.</p><a>ASK A FOLLOW-UP <span>↗</span></a><div className="wave" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div></div>
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'shop') return <ShopVisual />;
  if (type === 'cloud') return <CloudVisual />;
  if (type === 'data') return <DataVisual />;
  return <CodaVisual />;
}
