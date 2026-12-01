import { Command } from "commander";
import { fetchJobs } from "./api.js";
import { filterJobs } from "./filter.js";
import { formatJobList } from "./format.js";


async function main() {

    type SearchOptions = {
        category?: string;
        company?: string;
        limit: string;
        verbose?: boolean;
    };

    const program = new Command();

    program
        .name("remotive")
        .description("Search for remote jobs offers using the public Remotive API")
        .version("1.0.0");

    program
        .command("search")
        .description("search for offers using a key word, a category or a company name")
        .argument("[term]", "text to search for in the job offers")
        .option("-c, --category <category>", "category, for example: software-developer")
        .option("--company <name>", "name (or a part of it) of the company")
        .option("-l, --limit <number>", "max number of offers to show", "5")
        .option("--verbose", "show extra details (e.g. how many offers the API returned)")
        .action(async (term: string | undefined, options: SearchOptions) => {
            const limit = Number.parseInt(options.limit, 10);

            if (!Number.isInteger(limit) || limit < 1) {
                console.error("Error: --limit must be a number greater than 0.");
                process.exitCode = 1;
                return;
            }

            const data = await fetchJobs({
                search: term,
                category: options.category,
                company: options.company,
            });

            if (options.verbose) {
                console.error(`(the API returned ${data.jobs.length} offers)`);
            }

            const jobs = filterJobs(data.jobs, {
                term,
                category: options.category,
                company: options.company,
                limit,
            });

            console.log(formatJobList(jobs));
        });

    await program.parseAsync();

}

main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
});



