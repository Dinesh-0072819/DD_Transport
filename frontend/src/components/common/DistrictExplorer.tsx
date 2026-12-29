import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Minus, Plus, RotateCcw, Route } from 'lucide-react';
import { DistrictMap, districtNames } from './DistrictMap';

export const DistrictExplorer: React.FC = () => {
  const [selected, setSelected] = useState('Virudhunagar');
  const [zoom, setZoom] = useState(1);
  return (
    <section className="district-explorer" aria-labelledby="district-explorer-title">
      <div className="district-explorer-inner">
        <div className="district-explorer-copy">
          <div className="route-eyebrow"><Route size={16} /> TAMIL NADU ROAD ATLAS</div>
          <h2 id="district-explorer-title">Explore the district map.</h2>
          <p>Choose a district on the map to plan a lorry pickup or delivery. Zoom in to explore smaller districts.</p>
          <label htmlFor="district-select">Select a district</label>
          <select id="district-select" value={selected} onChange={e => { setSelected(e.target.value); setZoom(2); }}>
            {districtNames.map(name => <option key={name}>{name}</option>)}
          </select>
          <div className="district-selection" aria-live="polite">
            <MapPin size={21} />
            <div><small>Selected district</small><strong>{selected}</strong></div>
          </div>
          <Link className="district-quote" to={`/quote?delivery=${encodeURIComponent(selected)}`}>
            Request freight quote <ArrowRight size={17} />
          </Link>
        </div>
        <div className="district-map-panel">
          <DistrictMap selected={selected} onSelect={setSelected} zoom={zoom} focus={selected} />
          <div className="district-zoom" aria-label="Map zoom">
            <button type="button" aria-label="Zoom in" disabled={zoom >= 4} onClick={() => setZoom(z => Math.min(4, z + .5))}><Plus size={18} /></button>
            <button type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1, z - .5))}><Minus size={18} /></button>
            <button type="button" aria-label="Reset map view" onClick={() => setZoom(1)}><RotateCcw size={17} /></button>
          </div>
          <a className="district-map-credit" href="https://github.com/datta07/INDIAN-SHAPEFILES" target="_blank" rel="noopener noreferrer">District boundaries · Indian Shapefiles</a>
        </div>
      </div>
    </section>
  );
};
