import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Route } from 'lucide-react';

export const CorridorFeature: React.FC = () => (
  <div className="corridor-feature">
    <div className="corridor-feature-kicker"><Route size={16} /> FREIGHT CORRIDORS</div>
    <h3>Western Tamil Nadu</h3>
    <div className="corridor-track" aria-hidden="true"><span /><i /><span /></div>
    <div className="corridor-ends"><span>Sivakasi · Kovilpatti</span><span>Coimbatore</span></div>
    <Link to="/routes">Explore routes <ArrowUpRight size={16} /></Link>
  </div>
);
