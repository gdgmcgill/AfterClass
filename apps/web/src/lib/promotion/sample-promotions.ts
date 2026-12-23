import { samplePlaces } from "../place/sample-places";
import { Promotion } from "./promotion";

const now = new Date();

export const samplePromotions: Promotion[] = [
	{
		id: "promotion-1",
		offerText: "Spring Offer",
		startDate: new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 2, now.getMinutes()),
		endDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, now.getHours() + 2, now.getMinutes()),
		place: samplePlaces[0]
	},
	{
		id: "promotion-2",
		offerText: "Expired Discount",
		startDate: new Date("2025-08-01T00:00:00.000Z"),
		endDate: new Date("2025-10-01T00:00:00.000Z"),
		place: samplePlaces[1]
	},
	{
		id: "promotion-3",
		offerText: "Member Benefit",
		startDate: new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, now.getMinutes()),
		restrictions: ["18+", "Id Required", "McGill Student"]
	},
	{ id: "promotion-4", offerText: "Free Lettuce Wraps"},
];