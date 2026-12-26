# Known gaps

What the app doesn't do, or not well. Whole features that wait are in [Later](later.md).

## Kept only in memory

Even with `DATA_FILE`, the server forgets what areas keep themselves, such as pricing rules, shipping profiles, fraud decisions and closed accounts. See [adopting](adopting.md#storage).

## Between areas

- What somebody bought as a guest stays with the link in their e-mail. It doesn’t move to an account they open later, and later e-mails about it carry no link.
- Nobody really takes the money: a card is paid at once, and a bank transfer waits until the seller says it is there.
- Whoever wins an auction and never pays isn't reminded. The lot stays reserved until the seller puts it back.
- The demo's auctions all end within two weeks of its start. After that, only new lots can be bid on.
- A guest who writes to a seller gets no e-mail with the answer. The seller sees the address and the phone number in the conversation, and answers there.
- Prices in several currencies (`selling.currencies`) aren't converted: a search by price and its order compare the numbers.
- Shipping profiles can be saved, but the listing editor doesn't offer them and buyers don't see where a seller ships to.
- Buying a ticket online doesn't confirm the places somebody held. Only the box office does.
- Halls have no time zone. "Today" and "on sale" follow UTC.

## Content

- The address, tags and figures of an online article change without approval. Its text doesn't.
- Ads don't count who saw or clicked them, and no demo market shows one.
- Uploads take pictures only.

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
