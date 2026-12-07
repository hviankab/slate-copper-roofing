const PARAGRAPH_BREAK = /\n\s*\n/;

/** Splits plain text into paragraphs at blank lines, dropping empty ones. */
export function toParagraphs(text: string | null | undefined): string[] {
	return (text ?? "")
		.split(PARAGRAPH_BREAK)
		.map((paragraph) => paragraph.trim())
		.filter(Boolean);
}

/** Splits "one per line" text fields into trimmed, non-empty lines. */
export function toLines(text: string | null | undefined): string[] {
	return (text ?? "")
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean);
}

/** Two-digit index labels: 1 -> "01". */
export function pad(n: number): string {
	return String(n).padStart(2, "0");
}
