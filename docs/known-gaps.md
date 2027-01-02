# Known gaps

What the app doesn't do, or not well. Whole features that wait are in [Later](later.md).

## Kept only in memory

Even with `DATA_FILE`, the server forgets what the stand-ins of outside systems keep. See [adopting](adopting.md#storage).

## Between areas

- Later e-mails about what somebody bought as a guest carry no link to it. Only the first one does.
- Nobody really takes the money: a card is paid at once, and a bank transfer waits until the seller says it is there.
- The demo's auctions all end within two weeks of its start. After that, only new lots can be bid on.
- A guest who writes to a seller gets no e-mail with the answer. The seller sees the address and the phone number in the conversation, and answers there.
- Prices in several currencies (`selling.currencies`) aren't converted: a search by price and its order compare the numbers.
- Buying a ticket online doesn't confirm the places somebody held. Only the box office does.
- Halls have no time zone. "Today" and "on sale" follow UTC.

## Content

- The address, tags and figures of an online article change without approval. Its text doesn't.
- Ads don't count who saw or clicked them, and no demo market shows one.
- Reports count what there are records of, and what browsers tell us of people who agreed to it: views, visitors, clicks, and what was saved, shared or put in a bag. Nobody counts searches, places in search results, time on a page or what ads cost yet. In a demo these are made up, like its past. Where people are real, reports say that nobody counts them. A market without `account/privacy` never asks people, so there nobody who looks is counted.
- How somebody came here isn't written down with an order, so a demo guesses it, and a market with real people doesn't split orders by it.
- Uploads take pictures only.
- Exercises for children are made by an agent only. There is no form for one.
- A picture that an exercise showed stays when the exercise is removed.

## Long lists

- The reports page and the hiring board show at most 100 entries at once.
- "All" in disputes shows decided ones first.
- "What waits for you first" in returns sorts within one page of the list.

## Looks

- With one widget in a layout of two columns, the other half stays empty.

## Not tried

- Printing tickets on paper
- The consent banner and the second step of signing in, apart from their tests
- Pages from the page builder in German or Spanish
