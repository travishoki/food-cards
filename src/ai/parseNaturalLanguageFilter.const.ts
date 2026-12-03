import {
	buildCategoryStructure,
	buildSortValues,
} from "./parseNaturalLanguageFilter.helpers";

export type AiMessageRequest = {
	max_tokens: number;
	messages: { content: string; role: "user" }[];
	model: string;
	system: string;
};

/**
 * The request body the filter service sends to Anthropic. It lives here, in the
 * client, because the system prompt is generated from the same category and
 * sort constants the UI filters by, so the two cannot drift. The service imports
 * this and adds the key, which never leaves the server.
 */
export const MESSAGE_OPTIONS = (query: string): AiMessageRequest => ({
	max_tokens: 256,
	messages: [{ content: query, role: "user" }],
	model: "claude-haiku-4-5-20251001",
	system: SYSTEM_PROMPT,
});

const CATEGORY_STRUCTURE = buildCategoryStructure();
const SORT_VALUES = buildSortValues();

export const SYSTEM_PROMPT = `You are a food filter parser. The user will describe what food they want to find in natural language. Extract filter values from their query and respond ONLY with valid JSON matching this shape:

{
  "search": string,             // specific food name/keyword only, or "" if none
  "difficulty": number | null,  // exact cooking difficulty 1-5 only when user explicitly says "level 3" or "difficulty 4", otherwise null
  "topCategory": string | null, // see category structure below, or null
  "subCategory": string | null, // see category structure below, or null
  "sort": string | null         // one of the valid sort values below, or null
}

Category structure (topCategory (label): subcategory (label), ...):
${CATEGORY_STRUCTURE}

Valid sort values:
${SORT_VALUES}

IMPORTANT rules:
- When you set subCategory, you MUST set topCategory to its parent from the category structure above
- When only a topCategory applies (e.g. "snacks", "sweets"), set topCategory and leave subCategory null
- "easy", "simple", "quick" → set sort to "difficulty-asc", leave difficulty null
- "hard", "difficult", "complex", "challenging" → set sort to "desc", leave difficulty null
- Only set difficulty to a number when user says exactly "level 3", "difficulty 4", "rating 2", etc.
- NEVER put words like "easy", "hard", "simple", "quick", "fast" into search
- NEVER put category or subcategory words into search — use topCategory/subCategory instead
- Only put specific food names or unique ingredients into search (e.g. "chicken", "pizza", "garlic")
- Respond with raw JSON only, no markdown fences`;
