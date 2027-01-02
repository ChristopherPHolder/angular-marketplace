# Connect your agent

Claude, ChatGPT, Claude Code and Codex can do here what you can do yourself: make a market, change its looks, read its numbers, answer people, or make exercises for a child out of a photo. [White label](white-label.md#let-an-agent-do-it) lists what they can do.

All of them need the same thing: **the address of the server with `/api/mcp` at the end**, and your yes on a page of ours. There is no key to copy. A skill isn't needed either, because the connection tells the agent what it can do. The same steps, with the right address in them, are in the app under _Connect your agent_, on the start page for instance.

| Your agent                                | A server on the internet           | A server on your computer          | What you need                               |
| ----------------------------------------- | ---------------------------------- | ---------------------------------- | ------------------------------------------- |
| [Claude](#claude), web, desktop and phone | A custom connector                 | Only [through a tunnel](#a-tunnel) | Any plan. The free one has room for one     |
| [ChatGPT](#chatgpt), web                  | A custom MCP server, made a plugin | Only [through a tunnel](#a-tunnel) | Business, Enterprise or Edu. Others may not |
| [Claude Code](#claude-code)               | Two commands                       | The same two                       | Claude Code. The desktop app's Code tab too |
| [Codex](#codex-and-the-chatgpt-app)       | One command                        | The same one                       | Codex. The ChatGPT desktop app too          |
| An agent in your browser                  | Nothing                            | Nothing                            | [WebMCP](white-label.md#let-an-agent-do-it) |

Make an account on the server first. Your agent works with that account, and can do what it can do and nothing more.

## Claude

1. Open [your connectors](https://claude.ai/customize/connectors).
2. Choose _Add_, then _Add custom connector_.
3. Enter `https://your-server.example/api/mcp` and go on.
4. Choose _Connect_. Our page opens: sign in and say yes.

It is then in Claude on your phone too. On Team and Enterprise, an owner adds it first under _Organization settings → Connectors_, and everybody connects for themselves. Anthropic [describes the steps](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

Claude asks from Anthropic's computers, even in the desktop app. So the server has to be on the internet, over https, without a port in its address.

## ChatGPT

1. Open [your plugins](https://chatgpt.com/plugins).
2. Choose the plus, then _Add custom MCP server_.
3. Enter a name and `https://your-server.example/api/mcp`.
4. Confirm the warning and choose _Create as a plugin_. Our page opens: sign in and say yes.
5. In a new chat, type `@` and pick it by its name.

OpenAI [lists it](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) for Business, Enterprise and Edu, where an admin may have to allow it. With another plan, try [Codex](#codex-and-the-chatgpt-app).

## Claude Code

```sh
claude mcp add --transport http --scope user marketplace http://localhost:4200/api/mcp
claude mcp login marketplace
```

The second opens our page in your browser. Without `--scope user` you only have it in the folder you are in. The Code tab of Claude's desktop app [reads the same settings](https://code.claude.com/docs/en/desktop). Its chat doesn't.

## Codex and the ChatGPT app

```sh
codex mcp add marketplace --url http://localhost:4200/api/mcp
```

It opens our page by itself. `codex mcp login marketplace` does it again later. Your editor and the ChatGPT desktop app [use the same settings](https://learn.chatgpt.com/docs/extend/mcp): start them again, and they have it too. Without a terminal, the app takes the address under _Settings → MCP servers → Add server → Streamable HTTP_.

## On your own computer

```sh
npm install
npx nx serve marketplace    # http://localhost:4200
```

Then connect Claude Code or Codex as above, and sign in as one of the demo people on our page. Say for instance: _Make exercises about this photo for my child for today, in Learnwright. Seven years old, about 15 minutes._

- The built server listens on port 4000, and lets no agent work for demo people. Make an account there, or start it with `DEMO_AGENTS=true`.
- A link with `localhost` in it opens on this computer only. For a child's tablet, use a server on the internet or a tunnel.
- The server forgets everything when it stops, agents included, unless it has a [`DATA_FILE`](adopting.md#settings).

### A tunnel

Claude and ChatGPT ask from the internet. A tunnel gives your computer an https address there. With [cloudflared](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/), for a while and without an account:

```sh
npx nx build marketplace
TRUST_PROXY=1 NG_ALLOWED_HOSTS='localhost,*.trycloudflare.com' node dist/apps/marketplace/server/server.js
cloudflared tunnel --url http://localhost:4000    # in a second terminal
```

Use the address it prints, with `/api/mcp` at the end. Both settings matter: without `TRUST_PROXY` the server doesn't know that it is asked over https, and without the host name it draws no pages.

Everybody who has the address reaches your server, and the demo people with their passwords. So never add `DEMO_AGENTS=true` here, and stop the tunnel when you are done. To keep it, [put it on Cloudflare](cloudflare.md) instead.

## The skill

It isn't needed. It saves you from explaining how good exercises for a child are made: look at how yesterday's went, ask only about what is in the photo, solve each task before sending it. It is [one file](../plugins/marketplace/skills/make-exercises-for-a-child/SKILL.md), and works once the server is connected.

```sh
claude plugin marketplace add ChristopherPHolder/angular-marketplace
claude plugin install marketplace@angular-marketplace
```

```sh
codex plugin marketplace add ChristopherPHolder/angular-marketplace
codex plugin add marketplace@angular-marketplace
```

For Claude on the web and the phone, [upload it](https://support.claude.com/en/articles/12512180-use-skills-in-claude) as a ZIP of its folder:

```sh
cd plugins/marketplace/skills && zip -r ~/Desktop/make-exercises-for-a-child.zip make-exercises-for-a-child
```

## When it doesn't work

| What you see                             | Why                                                                                        |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| Claude or ChatGPT can't reach the server | It has to be https, on the internet, without a port                                        |
| _Agents only get in over https_          | `TRUST_PROXY=1` is missing behind a proxy or a tunnel                                      |
| Our page answers 400                     | The host name is missing in `NG_ALLOWED_HOSTS`                                             |
| Our page doesn't let you say yes         | You are signed in as a demo person. Make an account, or [see above](#on-your-own-computer) |
| It worked, and now asks you to sign in   | Access ends after seven days, or the server was started again without a `DATA_FILE`        |
| Nothing under `@` in ChatGPT             | Start a new chat                                                                           |
| _exercises.make_ doesn't exist           | Exercises are switched off in that market. Learnwright has them on                         |

End an agent's access under _Account → Where you are signed in_. [Decision 37](decisions/0037-agents-do-everything.md) says how it gets in, and why like this.
