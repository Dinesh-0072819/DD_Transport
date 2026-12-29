import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, Route } from 'lucide-react';
import { WebsiteSettings } from '../../types';

const destinations = ['Sivakasi', 'Kovilpatti', 'Virudhunagar', 'Madurai', 'Dindigul', 'Oddanchatram', 'Palani', 'Dharapuram', 'Kangeyam', 'Udumalpet', 'Pollachi', 'Palladam', 'Sulur', 'Tiruppur', 'Coimbatore'];

export const TransportDirectoryCard: React.FC<{ settings: WebsiteSettings; showServices?: boolean }> = ({ settings, showServices = false }) => (
  <section className="transport-directory" aria-label="Transport services and destinations">
    <div className="directory-heading">
      <span className="directory-kicker"><Route size={16} /> DD TRANSPORT · ROAD NETWORK</span>
      <h2>Sivakasi &amp; Kovilpatti <em>to Coimbatore</em></h2>
      <p>Explore our Tamil Nadu freight corridors and plan your next load.</p>
    </div>
    {showServices && <div className="directory-services">
      <h3>Transport capabilities</h3>
      <ul>
        <li><strong>Full Truck Load (FTL)</strong><span>Direct factory-to-destination lorry transport</span></li>
        <li><strong>Paper &amp; Packaging Materials</strong><span>Rolls, corrugated boxes and print materials</span></li>
        <li><strong>Industrial Goods</strong><span>Commercial and industrial cargo</span></li>
        <li><strong>Heavy Machinery &amp; Commercial</strong><span>Raw materials, steel, textiles and bulk cargo</span></li>
      </ul>
    </div>}
    <div className="directory-destinations">
      <h3>Destination network</h3>
      <div className="directory-grid">
        {destinations.map(city => <Link key={city} to={city === 'Sivakasi' || city === 'Kovilpatti'
          ? `/quote?pickup=${encodeURIComponent(city)}`
          : `/quote?delivery=${encodeURIComponent(city)}`}>{city}<ArrowUpRight size={13} /></Link>)}
      </div>
    </div>
    <div className="directory-footer">
      <a href={`tel:${settings.primaryPhone.replace(/[^+\d]/g, '')}`}><Phone size={16} /> Call for booking · {settings.primaryPhone}</a>
      {!showServices && <Link to="/services">Explore services <ArrowUpRight size={15} /></Link>}
      {showServices && <Link to="/routes">Explore routes <ArrowUpRight size={15} /></Link>}
    </div>
  </section>
);
