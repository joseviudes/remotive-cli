import type { Job } from "./types.js";

export type JobFilters = {
    term?: string;
    category?: string;
    company?: string;
    limit: number;
};

// El slug de la categoría vive en la URL de la oferta:
// https://remotive.com/remote-jobs/software-development/algo-123 -> "software-development"
function getCategorySlug(job: Job): string {
    try {
        return new URL(job.url).pathname.split("/")[2] ?? "";
    } catch {
        return "";
    }
}

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
    const term = filters.term?.toLowerCase();
    const category = filters.category?.toLowerCase();
    const company = filters.company?.toLowerCase();

    const filtered = jobs.filter((job) => {
        if (term) {
            const haystack = `${job.title} ${job.description}`.toLowerCase();
            if (!haystack.includes(term)) return false;
        }

        if (company && !job.company_name.toLowerCase().includes(company)) {
            return false;
        }

        if (category && getCategorySlug(job).toLowerCase() !== category) {
            return false;
        }

        return true;
    });

    // Recortamos DESPUÉS de filtrar, si no, podríamos quedarnos con 0 resultados.
    return filtered.slice(0, filters.limit);
}
