export type Job = {
    id: number;
    url: string;
    title: string;
    company_name: string;
    company_logo: string | null;
    category: string;
    job_type: string;
    publication_date: string;
    candidate_required_location: string;
    salary: string | null;
    description: string;
}

export type JobResponse = {
    "0-legal-notice": string;
    "job-count": number;
    jobs: Job[];
}

function isRecord(x: unknown): x is Record<string, unknown> {
    return typeof x === "object" && x !== null;
}

function isStringOrNull(x: unknown): x is string | null {
    return x === null || typeof x === "string";
}

export function isJob(x: unknown): x is Job {
    return (
        isRecord(x) &&
        typeof x.id === "number" &&
        typeof x.url === "string" &&
        typeof x.title === "string" &&
        typeof x.company_name === "string" &&
        isStringOrNull(x.company_logo) &&
        typeof x.category === "string" &&
        typeof x.job_type === "string" &&
        typeof x.publication_date === "string" &&
        typeof x.candidate_required_location === "string" &&
        isStringOrNull(x.salary) &&
        typeof x.description === "string"
    );
}

export function isJobResponse(x: unknown): x is JobResponse {
    return (
        isRecord(x) &&
        typeof x["0-legal-notice"] === "string" &&
        typeof x["job-count"] === "number" &&
        Array.isArray(x.jobs) &&
        x.jobs.every(isJob)
    );
}
