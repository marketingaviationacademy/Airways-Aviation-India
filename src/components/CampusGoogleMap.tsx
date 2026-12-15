import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';

interface CampusGoogleMapProps {
  apiKey: string;
  academyName: string;
  address: string;
  locationLabel?: string;
  coordinates: { lat: number; lng: number };
  placeId?: string;
  directionsUrl?: string;
  heightClassName?: string;
  initialInfoOpen?: boolean;
  zoom?: number;
}

function buildDirectionsUrl(
  coordinates: { lat: number; lng: number },
  placeId?: string,
  directionsUrl?: string
): string {
  if (directionsUrl) return directionsUrl;
  const base = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
  return placeId ? `${base}&destination_place_id=${encodeURIComponent(placeId)}` : base;
}

function CampusMapInner({
  academyName,
  address,
  locationLabel,
  coordinates,
  placeId,
  directionsUrl,
  heightClassName = 'h-[280px] sm:h-[340px] lg:h-[360px]',
  initialInfoOpen = true,
  zoom = 16,
}: Omit<CampusGoogleMapProps, 'apiKey'>) {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(initialInfoOpen);
  const resolvedDirectionsUrl = buildDirectionsUrl(coordinates, placeId, directionsUrl);
  const displayAddress = locationLabel || address;

  if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
    return (
      <div className={`${heightClassName} w-full rounded-lg border border-neutral-200 bg-neutral-100 flex flex-col items-center justify-center p-6 text-center`}>
        <MapPin className="w-8 h-8 text-[#C8102E] mb-2" aria-hidden="true" />
        <p className="text-sm font-bold text-neutral-900">{academyName}</p>
        <p className="mt-1 text-xs text-neutral-600 max-w-sm">{displayAddress}</p>
        <a
          href={resolvedDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded transition-colors"
        >
          Get Directions
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className={`${heightClassName} w-full rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100`}>
      <GoogleMap
        key={`${coordinates.lat},${coordinates.lng}`}
        mapId="DEMO_MAP_ID"
        defaultCenter={coordinates}
        defaultZoom={zoom}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={coordinates}
          title={academyName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#C8102E" borderColor="#8E0B20" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={280}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-neutral-900">
              <p className="text-xs font-bold text-[#C8102E]">{academyName}</p>
              <p className="mt-1 text-xs text-neutral-700 leading-snug">{displayAddress}</p>
              <a
                href={resolvedDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#C8102E] hover:underline"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export const CampusGoogleMap: React.FC<CampusGoogleMapProps> = ({
  apiKey,
  academyName,
  address,
  locationLabel,
  coordinates,
  placeId,
  directionsUrl,
  heightClassName = 'h-[280px] sm:h-[340px] lg:h-[360px]',
  initialInfoOpen = true,
  zoom = 16,
}) => {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const resolvedDirectionsUrl = buildDirectionsUrl(coordinates, placeId, directionsUrl);
  const displayAddress = locationLabel || address;

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  if (!apiKey || quotaExceeded) {
    return (
      <div className={`${heightClassName} w-full rounded-lg border border-neutral-200 bg-neutral-100 flex flex-col items-center justify-center p-6 text-center`}>
        <MapPin className="w-8 h-8 text-[#C8102E] mb-2" aria-hidden="true" />
        <p className="text-sm font-bold text-neutral-900">{academyName}</p>
        <p className="mt-1 text-xs text-neutral-600 max-w-sm">{displayAddress}</p>
        <a
          href={resolvedDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded transition-colors"
        >
          Get Directions
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker']}
      language="en"
      region="IN"
    >
      <CampusMapInner
        academyName={academyName}
        address={address}
        locationLabel={locationLabel}
        coordinates={coordinates}
        placeId={placeId}
        directionsUrl={directionsUrl}
        heightClassName={heightClassName}
        initialInfoOpen={initialInfoOpen}
        zoom={zoom}
      />
    </APIProvider>
  );
};
