# 38. An agent makes exercises from kinds of task, and a link plays them

Status: accepted

## Context

Somebody shows ChatGPT or Claude a photo of what their child likes and says: make something of it for today. The agent is good at making up questions. What it lacks is a place where a child can play them, and a way to see how it went.

## Decision

**The agent sends tasks, not a page.** There are eight kinds: choose, type, match, memory, order, spell, sort, and something to do away from the screen. The app draws them, so each one works on a phone, with a keyboard and with a screen reader, and can be read out. The server checks that an exercise can be solved: a right answer that isn't among the options is refused, and the agent hears why.

**The agent looks at the photo itself.** We don't look at pictures and don't pay for a model. The photo only comes here, with `add_picture`, when the child should see it.

**A link plays it, without an account.** The secret is in the address. Who has it sees the tasks and can send how it went, and nothing else: not who made it, and not the results of before. The page stands alone, without a menu, and asks nobody what the visit may be used for. Whoever isn't asked has said no.

**We don't ask who the child is.** An exercise has no name and no age in it, and agents are told not to write one. Only the person who made it sees it in their list, staff included.

**The next day builds on this one.** For each task we keep how many mistakes there were and whether it was solved. The agent reads that before it makes the next ones.

## Alternatives

- **The agent writes a small game as HTML.** Any game would be possible. But code that somebody else wrote would run on our address, in front of a child, and how it went would only come back if that code took care of it.
- **Exercises as an entity** with a form, a list for staff and search. What somebody makes for their own child isn't for staff to browse.

## Consequences

- The answers are in the page, so a child who looks into its source finds them. It is no exam.
- A link that is passed on works for everybody, until the exercise is removed.
- An exercise is only as right as the agent. The person sees all tasks with their answers on its page before they pass the link on.
- A new kind of task needs code: its type, how it looks, and its rule on the server.
- When somebody closes their account, their exercises have to be removed by hand, like everything else about them: see [adopting](../adopting.md).
