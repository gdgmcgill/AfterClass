import { samplePlaces } from "../place/sample-places";
import { Event } from "./event";

const now = new Date();

export const sampleEvents: Event[] = [
	{
		id: "event-1",
		title: "Community Meetup",
		startTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, now.getHours() + 2, now.getMinutes()),
		endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2, now.getHours() + 2, now.getMinutes()),
		price: 10.0,
		place: samplePlaces[0]
	},
	{
		id: "event-2",
		title: "Past Workshop",
		startTime: new Date("2024-05-01T10:00:00.000Z"),
		endTime: new Date("2024-05-01T11:00:00.000Z"),
		place: samplePlaces[1]
	},
	{
		id: "event-3",
		title: "Open House",
		endTime: new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, now.getMinutes()),
	},
	{ id: "event-4" },
];