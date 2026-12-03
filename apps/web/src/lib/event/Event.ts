import { Place } from "../place/place";

export type Event = {
    id: string
    title?: string;
    startTime?: Date;
    endTime?: Date;
    price?: number;
    place?: Place;

}