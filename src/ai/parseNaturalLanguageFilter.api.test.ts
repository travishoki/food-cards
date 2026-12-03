import { requestAiFilter } from "./parseNaturalLanguageFilter.api";

const ENDPOINT = "https://example.com/api/parse";

const mockFetch = (response: Partial<Response>) => {
	const fetchMock = vi.fn().mockResolvedValue(response);

	vi.stubGlobal("fetch", fetchMock);

	return fetchMock;
};

describe("requestAiFilter", () => {
	beforeEach(() => {
		vi.stubEnv("VITE_AI_API_URL", ENDPOINT);
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		vi.unstubAllGlobals();
	});

	it("posts the query to the configured endpoint", async () => {
		const content = [{ text: '{"search":"pizza"}', type: "text" }];
		const fetchMock = mockFetch({
			json: () => Promise.resolve({ content }),
			ok: true,
		});

		await expect(requestAiFilter("pizza")).resolves.toEqual({ content });

		expect(fetchMock).toHaveBeenCalledWith(ENDPOINT, {
			body: '{"query":"pizza"}',
			headers: { "Content-Type": "application/json" },
			method: "POST",
		});
	});

	it("throws when the service responds with an error status", async () => {
		mockFetch({ ok: false, status: 429 });

		await expect(requestAiFilter("pizza")).rejects.toThrow(
			"The search service returned 429. Try again in a moment.",
		);
	});

	it("throws when the response is not json", async () => {
		mockFetch({
			json: () => Promise.reject(new Error("Unexpected token <")),
			ok: true,
		});

		await expect(requestAiFilter("pizza")).rejects.toThrow(
			"The search service returned an unexpected response.",
		);
	});

	it("throws when the response has no content array", async () => {
		mockFetch({
			json: () => Promise.resolve({ error: "nope" }),
			ok: true,
		});

		await expect(requestAiFilter("pizza")).rejects.toThrow(
			"The search service returned an unexpected response.",
		);
	});

	it("throws a readable error when the service cannot be reached", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
		);

		await expect(requestAiFilter("pizza")).rejects.toThrow(
			"The search service could not be reached.",
		);
	});

	it("throws when the endpoint is not configured", async () => {
		vi.stubEnv("VITE_AI_API_URL", "");

		await expect(requestAiFilter("pizza")).rejects.toThrow(
			"VITE_AI_API_URL is not set. Add it to your .env file.",
		);
	});
});
