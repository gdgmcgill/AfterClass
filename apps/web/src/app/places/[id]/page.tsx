import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { FreshnessStamp } from '@/components/FreshnessStamp';
import { getFreshness } from '@/lib/status/freshness';
import { samplePlaces } from '@/lib/place/sample-places';
import { getFreshness } from '@/lib/status/freshness';
import { formatOpeningHours } from '@/lib/opening-hours';
import { formatPriceRange } from '@/lib/price';
import { samplePlaces } from '@/lib/place/sample-places';

type PlacePageProps = {
  params: Promise<{ id: string }>;
};

export default function PlacePage({ params }: PlacePageProps) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PlaceDetails params={params} />
    </Suspense>
  );
}

async function PlaceDetails({ params }: PlacePageProps) {
  const { id } = await params;
  const place = samplePlaces.find((p) => p.id === id);

  if (!place) {
    notFound();
  }

  await connection();

  const freshness = getFreshness(place);
  const hourLines = formatOpeningHours(place.openingHours ?? []);

  return (
    <div>
      <h1>{place.name}</h1>
      <FreshnessStamp freshness={freshness} />
      <p>{place.category}</p>
      <p>{formatPriceRange(place) ?? 'Price not available'}</p>
      <p>{place.address ?? 'Address not available'}</p>
      <p>{place.distanceKm !== null ? `${place.distanceKm} km` : 'Distance not available'}</p>

      <h2>Opening hours</h2>
      {hourLines.length > 0 ? (
        <ul>
          {hourLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <p>Hours not available</p>
      )}

      <p>Last confirmed: {place.lastConfirmedDate ?? 'Never confirmed'}</p>

      {place.sourceUrl ? (
        <a href={place.sourceUrl} target="_blank" rel="noopener noreferrer">
          View source
        </a>
      ) : (
        <p>Source not available</p>
      )}
    </div>
  );
}
