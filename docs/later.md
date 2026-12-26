# Later

What we thought of but don't build for now. On December 23, 2026 we stopped adding parts and finished what had begun.

## What is written already

The branch `later/company-behind-the-shop` has the entities document, company, shift, supplier, storage-place, stock-item and purchase-order, each with made-up data. It was written when every part was a library. After merging, run `npm run libraries` and `npm run map`: that puts the parts into their libraries and takes the old project files away. The branches `later/partners`, `later/company-site` and `later/account-verification` need the same.

- The server has no rules for them yet, so it doesn't answer for them at all. Write those in `ENTITY_RULES` before anything shows them.
- A document says who may read it (`visibility`), but the server doesn't check that yet. Until it does, a rule for documents would show contracts to people they aren't for.
- `team/company-all` has fuller first versions, such as tasks for the warehouse and credit limits of companies.

## How to pick one up

An area that comes back is one library, and a domain is a folder in it. [A new domain](building.md#a-new-domain) says what it needs. Bring back the entities it uses first, then one domain after the other, each with a commit of its own.
