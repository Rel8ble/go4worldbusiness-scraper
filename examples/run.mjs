// Run the go4WorldBusiness Scraper & API on Apify from Node.js.
// npm install apify-client   then   APIFY_TOKEN=... node run.mjs
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN ?? '<YOUR_APIFY_TOKEN>' });

const input = {
    "searchTerms": [
        "led lights",
        "solar panels"
    ],
    "maxResultsPerSearch": 200,
    "uniqueSuppliers": true,
    "verifiedOnly": true,
    "manufacturersOnly": true,
    "onlyWithWebsite": true
};

const run = await client.actor('rel8ble/go4worldbusiness-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`${items.length} rows`);
writeFileSync('go4worldbusiness-scraper.json', JSON.stringify(items, null, 2));
for (const row of items.slice(0, 5)) console.log(row.searchTerm, row.position, row.listingType);
