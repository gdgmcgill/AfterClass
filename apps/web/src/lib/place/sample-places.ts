import type { OpeningPeriod, Place, Weekday } from "@/lib/place/place";

function periods(firstDay: Weekday, lastDay: Weekday, opensAt: string, closesAt: string): OpeningPeriod[] {
  const days: OpeningPeriod[] = [];
  for (let day = firstDay; day <= lastDay; day += 1) {
    days.push({ weekday: day as Weekday, opensAt, closesAt });
  }
  return days;
}

export const samplePlaces: Place[] = [
  {
    id: 'coffee-cafe',
    name: 'Coffee Café',
    category: 'Café',
    priceMin: 4,
    priceMax: 8,
    address: '123 Mango Road, Montreal',
    distanceKm: 0.8,
    openingHours: [...periods(1, 5, '07:00', '19:00'), ...periods(6, 7, '09:00', '17:00')],
    sourceUrl: 'https://example.com/coffee-cafe',
    lastConfirmedDate: '2026-11-10',
  },
  {
    id: 'blues-pub',
    name: 'Blues Pub',
    category: 'Bar',
    priceMin: 0,
    priceMax: 0,
    address: '456 Apple Avenue, Montreal',
    distanceKm: 0.5,
    openingHours: periods(5, 5, '16:00', '23:00'),
    sourceUrl: null,
    lastConfirmedDate: '2026-10-10',
  },
  {
    id: 'gurts-cafe',
    name: 'Gurts Café',
    category: 'Café',
    priceMin: 12,
    priceMax: 20,
    address: '789 Cherry Street, Montreal',
    distanceKm: 1.2,
    openingHours: [...periods(2, 7, '11:00', '14:00'), ...periods(2, 7, '17:00', '22:00')],
    sourceUrl: 'https://example.com/gurts-cafe',
    lastConfirmedDate: '2026-11-11',
  },
  {
    id: 'laser-zone',
    name: 'Laser Zone',
    category: 'Laser Tag',
    priceMin: 25,
    priceMax: null,
    address: '321 Banana Boulevard, Montreal',
    distanceKm: 4.3,
    openingHours: null,
    sourceUrl: 'https://example.com/laser-zone',
    lastConfirmedDate: '2026-11-09',
  },
  {
    id: 'night-pulse',
    name: 'Night Pulse',
    category: 'Club',
    priceMin: 15,
    priceMax: 40,
    address: '654 Peach Street, Montreal',
    distanceKm: 1.9,
    openingHours: [...periods(4, 6, '22:00', '24:00'), ...periods(5, 7, '00:00', '03:00')],
    sourceUrl: 'https://example.com/night-pulse',
    lastConfirmedDate: '2026-08-20',
  },
  {
    id: 'brush-and-canvas',
    name: 'Brush and Canvas Painting Studio for Beginners and Curious Minds',
    category: 'Painting Studio',
    priceMin: 35,
    priceMax: 35,
    address: '987 Plum Avenue, Montreal',
    distanceKm: 2.7,
    openingHours: [...periods(2, 4, '18:00', '21:00'), ...periods(6, 6, '10:00', '16:00')],
    sourceUrl: 'https://example.com/brush-and-canvas',
    lastConfirmedDate: '2026-11-12',
  },
  {
    id: 'dragon-kung-fu',
    name: 'Dragon Kung Fu Studio',
    category: 'Kung Fu Studio',
    priceMin: null,
    priceMax: null,
    address: '147 Kiwi Road, Montreal',
    distanceKm: null,
    openingHours: null,
    sourceUrl: null,
    lastConfirmedDate: null,
  },
];
