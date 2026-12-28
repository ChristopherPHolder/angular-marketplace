# 36. An agent sets up a market the way the studio does

Status: accepted.

## Context

Whoever makes a market decides on a hundred things, from its colors to what sellers have to say about a boat. Many would rather say what they want and look at the result than find the page for each. An agent can do that, if it can read and change a market, and if a person sees what it did before anybody else does.

The studio had everything for the second half: drafts, revisions, problems that block publishing, previews. It had nothing a program could sign in with.

## Decision

**A new market is closed until somebody opens it**, whoever makes it. Until then only the people who run markets see it. So nothing an agent gets wrong has an audience.

**`/api/mcp` speaks the Model Context Protocol**, with Effect's own server, in [`server/agents`](../../libs/server/agents). It has seven tools and no rules of its own: the tools call the same functions as the routes of the studio, with the same schemas, permissions, revisions and history. There is no tool for each section. `describe_section` hands out the schema we check with, so a new section needs no new tool.

**An agent works in somebody's name, with a key they made.** A key is a session of theirs with a mark:

- It is among their devices, ends after seven days, and ends when they take it away or change their password.
- Only `/api/mcp` takes it. As a cookie it opens nothing, and the cookie of a browser is no key.
- No browser sends it by itself, so this one route needs no token against forgery.

**Publishing is a tool too**, marked as destructive. Its description and the instructions of the server say to ask the person first.

## Consequences

- That an agent asks before it publishes is up to the agent and the program it runs in. Who wants to be sure gives the key of somebody without `studio.publishing.manage` and `studio.markets.manage`: that agent drafts, and a person publishes.
- A key has the permissions its person had when they signed in, for as long as it works.
- In a Worker nothing is there between two requests, so only the revision of the protocol without sessions works there. Programs that don't speak it yet need the Node server.
- Effect calls its MCP server unstable. All of it is in two files.
- An agent sees data, not pictures. The person looks at the page and says what is wrong with it.

## Sources

- [Model Context Protocol](https://modelcontextprotocol.io)
