export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type OpeningPeriod = {
    weekday: Weekday;
    opensAt: string;
    closesAt: string;
};

export type Place = {
    id: string;
    name: string;
    category: string;
    priceMin: number | null;
    priceMax: number | null;
    address: string | null;
    distanceKm: number | null;
    openingHours: OpeningPeriod[] | null;
    sourceUrl: string | null;
    lastConfirmedDate: string | null;
};
