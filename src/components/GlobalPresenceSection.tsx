import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import { MapPin } from 'lucide-react';
import type { GlobalLocationItem } from '../types/academy';

interface GlobalPresenceSectionProps {
  locations: GlobalLocationItem[];
  note: string;
}

export const GlobalPresenceSection: React.FC<GlobalPresenceSectionProps> = ({
  locations,
  note,
}) => {
  const [selectedId, setSelectedId] = useState<string>(locations[0]?.id || '');

  const selectedLocation =
    locations.find((loc) => loc.id === selectedId) || locations[0];

  const { countries, projection } = useMemo(() => {
    const proj = geoNaturalEarth1()
      .scale(175)
      .translate([480, 260]);
    const topoObj = worldAtlas.objects.countries as Parameters<typeof feature>[1];
    const geojson = feature(
      worldAtlas as unknown as Parameters<typeof feature>[0],
      topoObj
    ) as unknown as { features: GeoJSON.Feature[] };
    return { countries: geojson.features, projection: proj };
  }, []);

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);

  return (
    <section id="global" className="py-20 lg:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            International Network
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            GLOBAL EXPERIENCE. INTERNATIONAL OPPORTUNITIES.
          </h2>
          <p className="mt-3 text-[15px] text-neutral-600 leading-relaxed">
            {note}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Interactive SVG World Map */}
          <div className="lg:col-span-8 bg-white rounded-lg border border-neutral-200 p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-neutral-200">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Select a highlighted location to inspect details
              </p>
              <div className="flex items-center gap-5 text-xs font-semibold text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C8102E]" aria-hidden="true" />
                  Hyderabad Campus
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" aria-hidden="true" />
                  Global Network (Editable)
                </span>
              </div>
            </div>

            <div className="mt-4 w-full overflow-hidden">
              <svg
                viewBox="0 0 960 500"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive world map of Airways Aviation locations"
              >
                <rect width="960" height="500" fill="#FAFAFA" rx="6" />
                <g>
                  {countries.map((countryFeature, index) => (
                    <path
                      key={countryFeature.id ?? index}
                      d={pathGenerator(countryFeature) || ''}
                      fill="#E5E7EB"
                      stroke="#FFFFFF"
                      strokeWidth={0.75}
                    />
                  ))}
                </g>

                {locations.map((loc) => {
                  const projected = projection(loc.coordinates);
                  if (!projected) return null;
                  const [cx, cy] = projected;
                  const isSelected = loc.id === selectedLocation?.id;
                  const isHyderabad = loc.classification === 'Hyderabad Academy';

                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${cx}, ${cy})`}
                      onClick={() => setSelectedId(loc.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${loc.country} - ${loc.city}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(loc.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          r={16}
                          fill={isHyderabad ? '#C8102E' : '#1F2937'}
                          fillOpacity={0.18}
                        />
                      )}
                      <circle
                        r={isSelected ? 7.5 : 5.5}
                        fill={isHyderabad ? '#C8102E' : '#1F2937'}
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                      <text
                        y={-12}
                        textAnchor="middle"
                        className="text-[11px] font-bold fill-neutral-900 pointer-events-none"
                      >
                        {loc.country}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Location Selector Strip */}
            <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-wrap gap-2">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded border transition-colors cursor-pointer whitespace-nowrap ${
                    loc.id === selectedLocation?.id
                      ? 'bg-[#C8102E] text-white border-[#C8102E]'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {loc.country}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Location Detail Card */}
          {selectedLocation && (
            <div className="lg:col-span-4 bg-white rounded-lg border border-neutral-200 overflow-hidden flex flex-col">
              <div className="h-56 bg-neutral-100">
                <img
                  src={selectedLocation.image}
                  alt={`${selectedLocation.city}, ${selectedLocation.country}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#C8102E]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{selectedLocation.classification}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-neutral-900">
                    {selectedLocation.country}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-neutral-600">
                    {selectedLocation.city}
                  </p>
                  <p className="mt-4 text-sm text-neutral-700 leading-relaxed">
                    {selectedLocation.description}
                  </p>
                </div>

                {selectedLocation.isEditablePlaceholder && (
                  <p className="mt-6 pt-4 border-t border-neutral-200 text-xs text-neutral-500">
                    Editable international record — update verified campus details via the Marketing Content Manager.
                  </p>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
