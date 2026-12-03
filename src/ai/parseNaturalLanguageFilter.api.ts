import { getApiEndpoint } from "./parseNaturalLanguageFilter.helpers";

export type AiMessageResponse = {
	content: { text?: string; type: string }[];
};

const isMessageResponse = (value: unknown): value is AiMessageResponse =>
	typeof value === "object" &&
	value !== null &&
	Array.isArray((value as AiMessageResponse).content);

/**
 * Asks the filter service to turn a plain-English query into filter values.
 *
 * The service owns the Anthropic key and the model call, and answers with the
 * model's message so the hardened parsers in this module still do the reading.
 * Anything the service sends back is treated as untrusted: the shape is checked
 * before it reaches the parsers.
 */
export const requestAiFilter = async (
	query: string,
): Promise<AiMessageResponse> => {
	// `fetch` rejects with a bare "Failed to fetch" when the host is unreachable,
	// offline or blocked by CORS, which is not something to put in front of a
	// visitor.
	const response = await fetch(getApiEndpoint(), {
		body: JSON.stringify({ query }),
		headers: { "Content-Type": "application/json" },
		method: "POST",
	}).catch(() => {
		throw new Error("The search service could not be reached.");
	});

	if (!response.ok) {
		throw new Error(
			`The search service returned ${response.status}. Try again in a moment.`,
		);
	}

	// A static host answers an unknown path with its index.html and a 200, so a
	// mistyped endpoint arrives here as HTML rather than as a failed request.
	const payload: unknown = await response.json().catch(() => null);

	if (!isMessageResponse(payload)) {
		throw new Error("The search service returned an unexpected response.");
	}

	return payload;
};
