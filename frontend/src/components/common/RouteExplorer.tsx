import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Route, Truck } from 'lucide-react';

const corridors = [
  { from: 'Sivakasi', to: 'Coimbatore', distance: '260 km', time: '6–7 hrs', cargo: 'Machinery, paper rolls and yarn' },
  { from: 'Kovilpatti', to: 'Coimbatore', distance: '290 km', time: '6.5–7.5 hrs', cargo: 'Agro products and industrial spares' },
  { from: 'Sivakasi', to: 'Tiruppur', distance: '245 km', time: '5.5–6.5 hrs', cargo: 'Textiles and printed cartons' },
  { from: 'Sivakasi', to: 'Madurai', distance: 'Approx. 75 km', time: 'Approx. 1.5 hrs', cargo: 'General freight and hardware' },
];

export const RouteExplorer: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const route = corridors[selected];
  return (
    <section className="route-explorer" aria-labelledby="route-explorer-title">
      <div className="route-explorer-inner">
        <div className="route-explorer-heading">
          <div><div className="route-eyebrow"><Route size={16} /> ROAD NETWORK</div>
            <h2 id="route-explorer-title">Plan your next corridor.</h2>
            <p>Select a corridor to view its estimated journey and request a quote.</p>
          </div>
          <Link to="/routes" className="route-all-link">All routes <ArrowRight size={16} /></Link>
        </div>
        <div className="route-explorer-body">
          <div className="route-options" aria-label="Freight corridors">
            {corridors.map((item, index) => (
              <button key={item.from + item.to} type="button" aria-pressed={selected === index}
                className={selected === index ? 'selected' : ''} onClick={() => setSelected(index)}>
                <MapPin size={16} /><span>{item.from} <b>→</b> {item.to}</span>
              </button>
            ))}
          </div>
          <div className="route-detail" key={selected} aria-live="polite">
            <div className="route-map-line"><span /><i /><span /></div>
            <div className="route-endpoints"><strong>{route.from}</strong><strong>{route.to}</strong></div>
            <div className="route-metrics"><span><Route size={16} /> {route.distance}</span><span><Clock size={16} /> {route.time}</span></div>
            <p><Truck size={16} /> {route.cargo}</p>
            <Link to={`/quote?pickup=${encodeURIComponent(route.from)}&delivery=${encodeURIComponent(route.to)}`}>Request this route <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
};
