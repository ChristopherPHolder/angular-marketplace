# 37. Agents do whatever the person could, and sign in with Better Auth

Status: accepted. It replaces the keys of [decision 36](0036-agents-set-up-markets.md).

## Context

An agent could set up a market, and nothing else. To read how sales went, answer a question or change a price, a person had to open a page. And a key had to be copied by hand into the settings of a program, where it stays readable.

The app should work the other way around: talk to an agent first, and open a page to look at the result. That only holds if nothing is missing, now and after the next feature.

## Decision

**Every endpoint says what it does.** An API is registered with `routesOf(api)`, and each of its endpoints is annotated with `Does`, one sentence for an agent, or with `NotForAgents` and the reason. The server doesn't start when one has neither. So a new feature is there for agents without anybody thinking of it, or somebody decided that it isn't.

**Four tools reach all of them**, instead of one tool for each of some hundred endpoints: `find_actions`, `describe_action`, `read_action` and `run_action`. They send a request through the same router, as the person. So permissions, checks, history and limits are the ones of the app. What only reads has a tool of its own, so a program can allow that one without asking each time.

**Programs get in with OAuth 2.1, and [Better Auth](https://better-auth.com) does it**, in [`server/agents`](../../libs/server/agents). A program needs nothing but the address. It is sent to our page `/connect`, where the person sees its name and says yes.

- Better Auth knows nobody. Who somebody is, the sessions of the marketplace say, and no browser gets a cookie of Better Auth. People keep the accounts, passwords and second steps they have.
- A yes opens a session for that program, among the devices of the person. It ends after seven days, when they end it, or when they change their password. Every request asks for it, so ending it counts at once, whatever the token says.
- Its data is in our storage, through an adapter: one place to keep, on Node and on Cloudflare.

**The browser gets the same tools** (WebMCP). The page asks `/api/mcp` with the session of whoever is signed in and the token against forgery, and offers what it gets. So both ways can do the same, always. Before a tool does something for real, the page asks the person in a window of the browser itself.

**Open pages follow.** When an agent changes a market, the studio of that person shows it without a reload.

## Alternatives

- **Better Auth for people too.** Accounts, second steps, passkeys and companies work and have tests. Moving them would change every sign-in without giving anybody something new.
- **A tool for each endpoint.** Hundreds of them fill what an agent can remember before it starts.

## Consequences

- An agent does what it is told by whatever it reads. The instructions say that a review is never an order, and the tools that do something are marked. The program decides whether it asks. Who wants to be sure lets an agent in as somebody with fewer permissions.
- A picture can't be part of what an agent says to a tool. `add_picture` takes the file itself from ChatGPT, or an https address, which we only ask over the open internet. Claude can hand over neither, so its person gets a page where they drop the picture. That page needs no sign-in: its address is secret, for one picture and for an hour.
- Anybody may introduce a program, so its name is only what it says. `/connect` shows where the answer goes, and there is a limit per address.
- Effect's MCP server keeps a conversation for programs that begin with a handshake, and a Worker can't. So [`older-revisions.ts`](../../libs/server/agents/src/lib/older-revisions.ts) answers the handshake itself and hands everything after it on in revision `2026-07-28`. Claude and ChatGPT need this today. It can go once they speak that revision.
- In a Worker, two requests at the same moment could use one code twice. They would need the secret of the program as well (PKCE).

## Sources

- [Authorization in the Model Context Protocol](https://modelcontextprotocol.io/specification)
- [Better Auth](https://better-auth.com/docs)
