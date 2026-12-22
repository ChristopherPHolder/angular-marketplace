# server-kinds

Kinds of product, one file each: what a listing of that kind says, and what its page shows besides what the market puts there. Runs on the server only, so none of it is in a browser's bundle.

A market takes the ones it sells:

```ts
catalog: { shoe, ticket: { ...ticket, label: 'Concert tickets' } },
```

No component knows a kind of product. What is different about one is written here: its fields, and the options of the widgets in `libs/product`. What made-up listings say in these fields is in `libs/sources/made-up/world/src/lib/examples`.
