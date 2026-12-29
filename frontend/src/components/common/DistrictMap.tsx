import React, { useId } from 'react';
import districts from '../../data/tamilNaduDistricts.json';

export const districtNames = districts.map(d => d.name).sort();

interface DistrictMapProps {
  selected?: string;
  onSelect?: (name: string) => void;
  zoom?: number;
  focus?: string;
}

export const DistrictMap: React.FC<DistrictMapProps> = ({ selected, onSelect, zoom = 1, focus }) => {
  const id = useId().replace(/:/g, '');
  const target = districts.find(d => d.name === focus);
  const width = 415 / zoom;
  const height = 566 / zoom;
  const x = Math.max(0, Math.min(415 - width, (target?.x ?? 207.5) - width / 2));
  const y = Math.max(0, Math.min(566 - height, (target?.y ?? 283) - height / 2));
  return (
    <svg className="district-map" viewBox={`${x} ${y} ${width} ${height}`}
      role={onSelect ? 'group' : 'img'} aria-label="Tamil Nadu district map">
      <defs>
        <pattern id={`map-grid-${id}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M 9 0 H 0 V 9" fill="none" stroke="#a7c9d6" strokeOpacity=".12" strokeWidth=".45" />
        </pattern>
      </defs>
      {districts.map((d, index) => (
        <path key={d.name} d={d.path} fillRule="evenodd"
          className={`district-area ${selected === d.name ? 'is-selected' : ''} ${onSelect ? 'is-interactive' : ''}`}
          fill={selected === d.name ? '#746042' : ['#343c3b','#3b4340','#424a46','#303936'][index % 4]}
          stroke="#8eafba" strokeWidth=".8" strokeLinejoin="round"
          tabIndex={onSelect ? 0 : undefined} role={onSelect ? 'button' : undefined}
          aria-label={onSelect ? d.name : undefined} aria-pressed={onSelect ? selected === d.name : undefined}
          onClick={onSelect ? () => onSelect(d.name) : undefined}
          onKeyDown={onSelect ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(d.name); } } : undefined} />
      ))}
      {districts.map(d => (
        <text key={d.name} x={d.x} y={d.y} fontSize={d.font} textAnchor="middle" dominantBaseline="central"
          className="district-name" pointerEvents="none">{d.name}</text>
      ))}
    </svg>
  );
};
