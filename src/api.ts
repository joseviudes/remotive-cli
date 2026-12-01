import { isJobResponse, type JobResponse } from "./types.js";

const BASE_URL = "https://remotive.com/api/remote-jobs";

type FetchJobOptions = {
    search?: string;
    category?: string;
    company?: string;
}

export async function fetchJobs(options: FetchJobOptions = {}): Promise<JobResponse> {

    const url = new URL(BASE_URL);

    if (options.search) {
        url.searchParams.set("search", options.search);
    }

    if (options.category) {
        url.searchParams.set("category", options.category);
    }

    if (options.company) {
        url.searchParams.set("company_name", options.company);
    }

    let response: Response;

    try {
        response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") {
            throw new Error("Remotive took more than 10 seconds to respond. Try again in a moment.");
        }

        throw new Error("Could not connect to Remotive. Check your internet connection.", {
            cause: error,
        });
    }

    if (!response.ok) {
        if (response.status === 429) {
            throw new Error(
                "Remotive rate limit reached (max. 2 requests per minute). Wait a minute and try again.",
            );
        }

        throw new Error(`Remotive responded with an error: ${response.status} ${response.statusText}`);
    }

    let data: unknown;

    try {
        data = await response.json();
    } catch (error) {
        throw new Error("Remotive returned a response that is not valid JSON.", { cause: error });
    }

    if (!isJobResponse(data)) {
        throw new Error("Remotive returned data in an unexpected format.");
    }

    return data;
}