import {
	DIFFICULTY_FIVE,
	DIFFICULTY_ONE,
	type Difficulty,
} from "../FoodsPage/Toolbar/DifficultyFilter.types";
import {
	CATEGORIES,
	CATEGORY_DATA,
	TOP_CATEGORIES,
	TOP_CATEGORY_DATA,
	TOP_CATEGORY_SUBCATEGORIES,
} from "../const/categories";
import {
	SORT_DIRECTIONS,
	SORT_OPTIONS,
	type SortDirection,
} from "../const/sortDirections.const";

export const stripMarkdownFences = (raw: string): string =>
	raw
		.replace(/^```[a-z]*\n?/i, "")
		.replace(/```\s*$/i, "")
		.trim();

export const parseDifficulty = (value: unknown): Difficulty | null => {
	if (
		typeof value === "number" &&
		value >= DIFFICULTY_ONE &&
		value <= DIFFICULTY_FIVE
	) {
		return value as Difficulty;
	}

	return null;
};

export const parseSearch = (value: unknown): string =>
	typeof value === "string" ? value : "";

export const parseSort = (value: unknown): SortDirection | null => {
	if (
		typeof value === "string" &&
		Object.values(SORT_DIRECTIONS).includes(value as SortDirection)
	) {
		return value as SortDirection;
	}

	return null;
};

export const parseSubCategory = (value: unknown): string | null => {
	if (typeof value === "string" && value in CATEGORIES) return value;

	return null;
};

export const parseTopCategory = (value: unknown): string | null => {
	if (typeof value === "string" && value in TOP_CATEGORIES) return value;

	return null;
};

/**
 * Whether a filter service is configured. The AI search is hidden when it is
 * not, so a build with no endpoint shows no button at all rather than a control
 * that fails the moment a visitor clicks it.
 */
export const isAiSearchConfigured = (): boolean =>
	Boolean(import.meta.env.VITE_AI_API_URL);

/**
 * The URL of the filter service that holds the Anthropic key and makes the
 * model call. It is a public URL, so it is safe to ship in the bundle, which
 * is the whole point: a `VITE_` variable is inlined into the built JavaScript
 * at build time, so a key in one is readable by anyone who views source.
 */
export const getApiEndpoint = (): string => {
	const url = import.meta.env.VITE_AI_API_URL as string | undefined;

	if (!url) {
		throw new Error(
			"VITE_AI_API_URL is not set. Add it to your .env file.",
		);
	}

	return url;
};

export const extractRawText = (
	content: { text?: string; type: string }[],
): string => (content[0].type === "text" ? (content[0].text ?? "") : "");

export const buildSortValues = (): string =>
	SORT_OPTIONS.map((opt) => `- "${opt.dir}" (${opt.description})`).join("\n");

export const buildCategoryStructure = (): string =>
	Object.entries(TOP_CATEGORY_SUBCATEGORIES)
		.map(([top, subs]) => {
			const topLabel =
				TOP_CATEGORY_DATA[top as keyof typeof TOP_CATEGORY_DATA]
					?.label ?? top;
			const subsFormatted = subs
				.map((s) => `${s} (${CATEGORY_DATA[s]?.label ?? s})`)
				.join(", ");

			return `- ${top} (${topLabel}): ${subsFormatted || "(no subcategories)"}`;
		})
		.join("\n");

export const parseMessageToFilterResult = (message: {
	content: { text?: string; type: string }[];
}): Record<string, unknown> => {
	const raw = extractRawText(message.content);
	const text = stripMarkdownFences(raw);

	return JSON.parse(text) as Record<string, unknown>;
};
