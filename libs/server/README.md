# server

One library with these parts. Import each by its own path, such as `@marketplace/server/areas/account`.

- `areas/account`: Who you are and what you prefer. What only the server may know or decide.
- `areas/automation`: Let routine work happen by itself. What only the server may know or decide.
- `areas/content`: Create, translate and publish what people read and see. What only the server may know or decide.
- `areas/insights`: Understand how visible you are and what sells. What only the server may know or decide.
- `areas/operations`: Keep the markets safe and running. What only the server may know or decide.
- `areas/orders`: Everything after paying. What only the server may know or decide.
- `areas/purchase`: Commit and pay. What only the server may know or decide.
- `areas/selling`: Run a business on the marketplace. What only the server may know or decide.
- `areas/services`: Finance, insure, inspect and move it. What only the server may know or decide.
- `areas/venues`: Plan events, sell places and let people in. What only the server may know or decide.
- `domains`: What each part of the business is called on the server, who may open it, and what it needs. Runs on the server only.
- `entities`: Reads and changes everything a market has, and decides who may. Runs on the server only.
- `http`: Refusals, limits and shapes that every route shares. Runs on the server only.
- `http/testing`: Refusals, limits and shapes that every route shares. Runs on the server only.
- `kinds`: Kinds of product: what a listing of each one says, and what its page shows. Runs on the server only.
- `live`: Tells people what happens while they are here, or writes to them. Runs on the server only.
- `made-up-people`: Bid, buy, make offers and answer while somebody tries the demo. Runs on the server only.
- `maps`: Finds places and shapes on the map of a market. Runs on the server only.
- `markets`: The demo markets, the presets they start from, and what both are made of. Runs on the server only.
- `media`: Uploads pictures, checks them and hands them out. Runs on the server only.
- `open-market`: A market that is running: its data, its history and what its staff did. Runs on the server only.
- `personalisation`: Groups of people, and what the market, a group or one person set. Runs on the server only.
- `plugins`: What the server gives to an area that has routes of its own. Runs on the server only.
- `publishing`: What visitors get of a market, and what the studio changes: markets, drafts and versions. Runs on the server only.
- `reports`: Numbers for the people who sell and for those who run a market. Runs on the server only.
- `requests`: What people ask for with a form, such as a test drive. Runs on the server only.
- `search`: Feeds the index of each market, and answers searches and suggestions. Runs on the server only.
- `session`: Who sent a request, and what they may do. Runs on the server only.
- `settings`: What people set on the pages of each part, and the lists they keep there. Runs on the server only.
- `sign-in`: Signs people in and out, with second steps, devices and companies. Runs on the server only.
- `sources`: Picks the source that answers, and puts the answers of several together. Runs on the server only.
- `storage`: Keeps what people did in a file, so a restart does not lose it. Runs on the server only.
- `testing`: Small servers for a few routes, people to sign in as, and a browser to ask with. Runs on the server only.
- `texts`: German and Spanish, by area, and what a market says its own way. Runs on the server only.
- `tracking`: Counts what the pages report. Runs on the server only.
- `versions`: What a market shows, what it is about to show, and what it showed before. Runs on the server only.
