import { getEmDashEntry } from "emdash";

export interface BusinessInfo {
	name?: string;
	phone?: string;
	phoneHref?: string;
	emergencyLabel?: string;
	email?: string;
	address?: string;
	hours?: string;
	license?: string;
	serviceAreas: string[];
	cacheHint?: unknown;
}

const NON_DIGITS = /[^\d+]/g;

/** Turns "(704) 555-0148" into "tel:+17045550148" (US numbers get +1). */
export function telHref(phone: string | null | undefined): string | undefined {
	if (!phone) return undefined;
	let digits = phone.replace(NON_DIGITS, "");
	if (!digits.startsWith("+")) digits = digits.length === 10 ? `+1${digits}` : `+${digits}`;
	return `tel:${digits}`;
}

/** The single "main" entry of the Business info collection, edited in the admin. */
export async function getBusiness(): Promise<BusinessInfo> {
	const { entry, cacheHint } = await getEmDashEntry("business", "main");
	const data = entry?.data;
	return {
		name: data?.title?.trim() || undefined,
		phone: data?.phone?.trim() || undefined,
		phoneHref: telHref(data?.phone),
		emergencyLabel: data?.emergency_label?.trim() || undefined,
		email: data?.email?.trim() || undefined,
		address: data?.address?.trim() || undefined,
		hours: data?.hours?.trim() || undefined,
		license: data?.license?.trim() || undefined,
		serviceAreas: (data?.service_areas ?? "")
			.split("\n")
			.map((line) => line.trim())
			.filter(Boolean),
		cacheHint,
	};
}
