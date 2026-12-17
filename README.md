# go4WorldBusiness Scraper & API - B2B Suppliers & Exporters

**go4WorldBusiness scraper** for sourcing teams, importers and B2B lead generation: enter a product keyword such as `led lights` or `cashew nuts`, optionally pick supplier countries, and get go4WorldBusiness suppliers as clean JSON, CSV or Excel. Each row is one product listing with the **supplier name, country, city, website, full address, phone (when published), business type, year established, annual sales band, verified documents and certifications**, plus the product, **price range with incoterm (FOB / CIF) and MOQ**. Use it as a **go4WorldBusiness supplier scraper**, an **exporter / manufacturer directory export**, or an unofficial **go4WorldBusiness API** from your own code, Make, Zapier or n8n.

It reads the pages every visitor sees, over plain HTTP, with **no browser and no login**. Cloud runs with supplier profiles on 28 Oct 2026 took 38 seconds for 50 rows (empty input, 256 MB) and 194 seconds for 56 rows across 3 searches with heavy filters. **$2.00 per 1,000 results**, supplier profile included, no start fee: the lowest cost per run of the 4 paid actors in a "go4worldbusiness" Store search on 28 Nov 2026 (jungle_synthesizer's supplier directory also charges $2.00 per 1,000, plus $0.10 per run).

> **Store page:** [go4WorldBusiness Scraper & API - B2B Suppliers & Exporters](https://apify.com/rel8ble/go4worldbusiness-scraper) on Apify. I built and maintain this actor; it is a paid tool that runs on your own Apify account (Apify's free plan includes monthly credit). This repo holds free, copy-paste examples for calling it from Python and Node.

## What it extracts

- **Supplier**: company name and legal name, go4WorldBusiness profile URL, member ID, country (name + ISO code), city, state, **full address**.
- **Contact** (supplier profile): **company website** and **phone number** when the supplier publishes them. Contact-person names are not collected.
- **Company facts**: business type (Manufacturer / OEM, Exporter, Dealer, Service Provider, ...), **year established** and years in business, **annual sales band**, products listed, what it sells, company introduction, logo.
- **Trust signals**: membership level (e.g. GOLD), member since, **documents verified by go4WorldBusiness** (company registration certificate, trading license, ...), certifications (ISO, GMP, CE, ...), rating.
- **Product**: name, product URL, image, description, the category the supplier is listed under.
- **Price and MOQ**: price as shown, `priceMin` / `priceMax` as numbers ("$1.80K" becomes 1800), currency, unit, **incoterm**, MOQ as a number with its unit.
- **Country targeting**: search one or many supplier countries (India, Vietnam, Turkey, China, Indonesia, Pakistan, Egypt, ...). Each profile is read once per run and reused for all its listings.

## Sample output

Real rows from `sample-output.json` (a cloud run of the actor), trimmed to a few columns. The full rows are in [`sample-output.json`](sample-output.json).

| productName | moq | supplierName | city | country | legalName |
|---|---|---|---|---|---|
| Led Light Panel - Non-Lighting (Sn22) | 1 | Signtech Co., Ltd. | Gwangju-si | South Korea (Republic Of Korea) | Signtech Co., Ltd. |
| Solar Led Light With Power Bank |  | Bedrock Trade Ltd | London | United Kingdom | Bedrock Trade Ltd |
| Led Canopy Light |  | Krishna Electrovision Pvt Ltd | Ahmedabad | India | Krishna Electrovision Pvt Ltd |
| Led Light |  | Supersonic Distribution And Services Pri... | Mumbai | India | Supersonic Distribution And Services Pri... |
| Led Ceiling Light | 1000 | Egederin Elektrik Ve San. Tic. Ltd. Sti | Sariyer | Turkey | Egederin Elektrik Ve San. Tic. Ltd. Sti |

## Run it

Get an API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) and replace `<YOUR_APIFY_TOKEN>` (or set `APIFY_TOKEN`). Both scripts are in [`examples/`](examples/).

### Python

```bash
pip install "apify-client>=3"
python examples/run.py
```

```python
from apify_client import ApifyClient

client = ApifyClient("<YOUR_APIFY_TOKEN>")
run = client.actor("rel8ble/go4worldbusiness-scraper").call(run_input={
    "searchTerms": [
        "led lights",
        "solar panels"
    ],
    "maxResultsPerSearch": 200,
    "uniqueSuppliers": True,
    "verifiedOnly": True,
    "manufacturersOnly": True,
    "onlyWithWebsite": True
})
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)
```

### Node.js

```bash
npm install apify-client
node examples/run.mjs
```

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: '<YOUR_APIFY_TOKEN>' });
const run = await client.actor('rel8ble/go4worldbusiness-scraper').call({
    "searchTerms": [
        "led lights",
        "solar panels"
    ],
    "maxResultsPerSearch": 200,
    "uniqueSuppliers": true,
    "verifiedOnly": true,
    "manufacturersOnly": true,
    "onlyWithWebsite": true
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

### One HTTP call (curl)

```bash
curl -X POST "https://api.apify.com/v2/acts/rel8ble~go4worldbusiness-scraper/run-sync-get-dataset-items?token=<YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"searchTerms":["led lights","solar panels"],"maxResultsPerSearch":200,"uniqueSuppliers":true,"verifiedOnly":true,"manufacturersOnly":true,"onlyWithWebsite":true}'
```

All input fields are documented on the [Store page](https://apify.com/rel8ble/go4worldbusiness-scraper) (Input tab). It also runs from the Apify console with no code, on a schedule, and from Make, Zapier, n8n or an AI agent via the [Apify MCP server](https://mcp.apify.com?tools=rel8ble/go4worldbusiness-scraper).

## Pricing

**$2.00 per 1,000 results** (pay per result). Filtered rows, duplicates and failed requests are never charged, there is no start fee, and supplier profiles are included in the price. On 28 Nov 2026 (all 5 rows of a "go4worldbusiness" Store search read) the other paid go4WorldBusiness supplier and contact actors were jungle_synthesizer's supplier directory at $2.00 per 1,000 plus $0.10 per run (same per-row price, so this one costs less per run at any size) and email_scraper's e-mail finder at $4.99 per 1,000 plus a start fee.

## Use cases

- **Import sourcing**: shortlist exporters for a product in the countries you buy from, with price, incoterm and MOQ side by side.
- **B2B lead generation**: turn on **One row per supplier** for a list of manufacturers and exporters with website, address, business type and sales band.
- **Supplier vetting**: keep only suppliers with verified documents, manufacturers, 10+ years in business, or with a phone number.
- **Market maps**: count suppliers per country for a product category.
- **Compare marketplaces**: run the same keyword on our Alibaba, Global Sources, DHgate, IndiaMART and ExportersIndia scrapers (same account) and compare suppliers and prices.
- **AI sourcing agents**: let an agent pull a supplier shortlist through the Apify MCP server.
- **Scheduled monitoring**: run the same keywords weekly on an Apify schedule and diff on `supplierId` / `productId` to catch new exporters, price and MOQ changes.

## FAQ

### Is there an official go4WorldBusiness API?

go4WorldBusiness has no public data API for supplier search. This actor works as one: start it from the Apify API with a keyword and read the dataset as JSON, CSV or Excel.

### How much does a typical run cost?

$2.00 per 1,000 rows, nothing else. A 200-supplier lead list for one product is $0.40; a weekly 5-keyword check at 100 rows each is about $4.30 a month.

### Does it give e-mails?

No. go4WorldBusiness routes e-mail through its own inquiry form. You get the company website, published phone number and address; feed the websites into our Website Contact Extractor for e-mail addresses.

### Why is the phone empty for some suppliers?

Suppliers choose whether to show a phone number; many write "Not displayed by user", which is saved as `null`. Use **Only suppliers with a phone number** to keep just the ones that do.

### How many results can I get per keyword?

go4WorldBusiness shows 50 listings per page and the actor pages on through the whole result set, so a broad keyword gives many pages of rows. Add countries or more keywords for more.

### Is it legal to scrape go4WorldBusiness?

It collects only public business and product data shown to every visitor, from pages go4WorldBusiness's robots.txt allows (it never requests the inquiry, rating, login or bot-trap URLs that robots.txt excludes), with no login. Contact-person names are not collected. You are responsible for using the data in line with go4WorldBusiness's terms and laws such as GDPR. This is not legal advice.

## More scrapers

This is one of 150+ scrapers in the [rel8ble catalog](https://github.com/Rel8ble/rel8ble-scrapers-mcp) (leads, trade-fair exhibitors, company registers, B2B suppliers, e-commerce, jobs, real estate). All of them: [apify.com/rel8ble](https://apify.com/rel8ble).

## License

The example code in this repo is MIT licensed. The actor itself is a hosted Apify service, used under Apify's terms.
