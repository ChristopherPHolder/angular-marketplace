# Known gaps

What the demo doesn't do, or not well. We stopped adding to it on December 23, 2026. Whole features that wait are in [Later](later.md).

## Kept only in memory

The server forgets everything when it stops: orders, new shops and their teams, pricing rules, shipping profiles, fraud decisions and closed accounts.

## Between areas

- There are no messages. Every "Write a message" button is hidden, so whoever wants a home can only ask for a viewing where the seller offers one.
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
- Pointing at a card and swiping it do nothing yet, although the studio offers both.
- 24 of 1,886 components are nearly the same as another one. Most are small parts of input fields, such as "Only with a video". `npm run duplicates` lists them.

## While developing

- Undoing an edit in a library can leave the old version on the page with `nx serve`. Nx takes the library from its cache with its old file times, and the dev server misses that. Another edit, or saving the built file again, helps.

## Not tried

- Printing tickets on paper
- The consent banner and the second step of signing in, apart from their tests
- Pages from the page builder in German or Spanish
