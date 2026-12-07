import { getEmDashCollection } from "emdash";

export const SERVICE_TYPES = [
	"Roof replacement",
	"Roof repair",
	"Metal roofing",
	"Storm damage",
	"Gutters & trim",
] as const;

/** Published projects, newest completion date first. */
export async function getProjects(options: { limit?: number; service?: string | null } = {}) {
	return getEmDashCollection("projects", {
		status: "published",
		limit: options.limit,
		orderBy: { completed_on: "desc" },
		where: options.service ? { service: options.service } : undefined,
	});
}

const MONTH_YEAR = new Intl.DateTimeFormat("en-US", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

export function formatMonthYear(value: Date | string | null | undefined): string | undefined {
	if (!value) return undefined;
	const date = value instanceof Date ? value : new Date(value);
	return Number.isNaN(date.getTime()) ? undefined : MONTH_YEAR.format(date);
}
