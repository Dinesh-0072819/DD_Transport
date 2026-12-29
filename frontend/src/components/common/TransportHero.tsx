import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Factory, Package, Phone, Truck, Wheat } from 'lucide-react';

const loads = [
  { label: 'Industrial', icon: Factory, title: 'Industrial transport', image: '/images/dd_truck_action.jpg', caption: 'DD lorry on the road', description: 'Dedicated lorries for machinery, manufacturing supplies and heavy industrial loads.', service: 'Industrial Goods Transportation' },
  { label: 'Commercial', icon: Package, title: 'Commercial transport', image: '/images/dd_lorry_full.jpg', caption: 'DD Transport fleet', description: 'Point-to-point transport for cartons, paper rolls and commercial stock.', service: 'Commercial Goods Transportation' },
  { label: 'Agricultural', icon: Wheat, title: 'Agricultural transport', image: '/images/dd_original_truck.jpg', caption: 'DD fleet at Sivakasi', description: 'Dependable lorry transport for agricultural produce and bulk farm supplies.', service: 'Agricultural Goods Transportation' },
];

export const TransportHero: React.FC<{ phone: string }> = ({ phone }) => {
  const [active, setActive] = useState(0);
  const load = loads[active];
  return (
    <section className="dispatch-hero" aria-labelledby="dispatch-title">
      <div className="dispatch-hero-inner">
        <div className="dispatch-gold-frame" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="dispatch-copy">
          <div className="dispatch-kicker"><span /> DD TRANSPORT <b>/</b> SIVAKASI</div>
          <h1 id="dispatch-title">Your load.<br /><em>Our road.</em></h1>
          <p key={load.label} className="dispatch-description">{load.description} Across Tamil Nadu and interstate routes.</p>
          <div className="dispatch-actions">
            <Link className="dispatch-primary" to={`/quote?service=${encodeURIComponent(load.service)}`}><Truck size={18} /> Request a quote <ArrowRight size={17} /></Link>
            <Link className="dispatch-secondary" to="/fleet">View our fleet <ArrowRight size={17} /></Link>
          </div>
          <a className="dispatch-phone" href={`tel:${phone.replace(/\D/g, '')}`}><Phone size={15} /> {phone}</a>
        </div>
        <div className="dispatch-visual">
          <img key={load.image} src={load.image} alt={load.caption} />
          <div className="dispatch-photo-overlay" aria-hidden="true" />
          <div className="dispatch-photo-top"><span className="dispatch-live-dot" /> DD TRANSPORT <span>FLEET COLLECTION</span></div>
          <div className="dispatch-photo-bottom"><div><small>FREIGHT SERVICE</small><strong>{load.title}</strong></div><span className="dispatch-photo-index">0{active + 1} / 03</span></div>
        </div>
      </div>
      <div className="dispatch-selector">
        <div className="dispatch-selector-inner">
          <div className="dispatch-selector-label"><span>OUR SERVICES</span><strong>Explore by cargo</strong></div>
          <div className="dispatch-tabs" aria-label="Explore load types">
            {loads.map((item, index) => <button key={item.label} type="button" aria-pressed={active === index}
              className={active === index ? 'active' : ''} onClick={() => setActive(index)}>
              <item.icon size={19} /><span>{item.label}</span><i />
            </button>)}
          </div>
        </div>
      </div>
    </section>
  );
};
