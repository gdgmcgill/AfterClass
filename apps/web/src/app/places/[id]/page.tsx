import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { buttonVariants } from '@/components/ui/button';
import { FreshnessStamp } from '@/components/FreshnessStamp';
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
    // Unknown id (or /places/undefined from a card with no place): offer a way back to the Map tab.
    return (
      <section className="flex flex-col items-start gap-4 px-4 py-6">
        <h1 className="text-2xl font-bold text-foreground">Place Not Found</h1>
        <Link href="/" className={buttonVariants({ variant: 'default' })}>
          Back to Discover
        </Link>
      </section>
    );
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
