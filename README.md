# remotive-cli

A CLI to search remote job listings from your terminal, using the public [Remotive](https://remotive.com) API.

## Installation

Requires Node.js >= 20.12.

```bash
npm install -g remotive-cli
```

Or run it without installing:

```bash
npx remotive-cli search react
```

## Usage

```bash
remotive search [term] [options]
```

| Option                  | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `-c, --category <name>` | Category, for example `software-dev`                     |
| `--company <name>`      | Company name (or part of it)                             |
| `-l, --limit <number>`  | Maximum number of listings to show (default `5`)         |
| `--verbose`             | Show extra details (how many listings the API returned)  |
| `-V, --version`         | Show the version                                         |
| `-h, --help`            | Show help                                                |

### Examples

```bash
# Search by keyword
remotive search typescript

# By category, 10 results
remotive search --category software-dev --limit 10

# By company
remotive search --company gitlab

# Combining filters
remotive search node -c software-dev --company acme -l 3
```

## API usage limits

According to the [Remotive terms](https://github.com/remotive-com/remote-jobs-api), excessive requests (more than 2 per minute) are blocked, and they recommend querying no more than about 4 times a day. Listings are delayed by 24 hours. Each `remotive search` run makes one request to the API, so avoid using it in loops or frequent automated scripts.

## Attribution

Job data comes from [Remotive](https://remotive.com/remote-jobs). Every result links back to its original listing on Remotive, and the CLI output credits Remotive as the source, as required by their terms. This project is not affiliated with or endorsed by Remotive.

## Development

```bash
npm install
npm run dev -- search react   # run from src/ with tsx
npm run build                 # compile to dist/
```

## License

ISC
