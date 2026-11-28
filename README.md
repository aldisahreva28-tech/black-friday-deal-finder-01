# Deal Verdict

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/aldisahreva28-tech/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/aldisahreva28-tech/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday & Cyber Monday deal finder with 64 real deals from 9 stores — Amazon, Best Buy, Walmart, Target, Costco, Kohl's, Lowe's, Home Depot and Sam's Club — each checked on 28 November 2026 at its store or in a deals source that names the store.

Every deal shows its product, store, sale price, usual price, discount, the time its price was checked, the source that price was read from, and a link to the store. And every deal carries an honest verdict: **New low** (the lowest price reported this season), **Strong deal** (a real cut), **Routine sale** (a fair but small cut), or **Inflated** (a discount built on a padded list price) — with the evidence for the call printed on the card.

Search by product, store or category, and filter by category, store, minimum discount and verdict. Sort by best verdict, biggest discount, most dollars saved, or price. The same product at several stores is listed separately, so you can compare — for example AirPods Pro 3 at $149 at Amazon and Walmart, $149.99 at Target.

## How it was built

Prices were read on 28 November 2026 (the day after Black Friday) from the stores' own Black Friday releases and from deals roundups that name the store and price: The Shortcut, Bee Bulletin, Mashable's Black Friday ads roundup, The Verge, Yahoo Shopping and 9to5Toys. The source is printed on every card. No product, price or link was invented; "View at store" opens the store's own search for that product.

## Run it

The site is plain static files under `app/` — no build step, no network request when it runs. Serve it with any static server:

```sh
cd app && python3 -m http.server 8080
```

then open http://localhost:8080. Or open `app/index.html` directly.

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output.
