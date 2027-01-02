---
name: make-exercises-for-a-child
description: Makes questions and small games for a child out of a photo or an idea, and gives back a link that plays them. Use it when somebody shows a picture or says what their child likes and wants exercises, games or something to learn for a day, or asks how the last ones went.
---

# Make exercises for a child

The marketplace keeps the exercises and plays them. You make them up. This needs its tools, such as `run_action` and `add_picture`. Without them, stop and say so: the person has to connect the marketplace first. Its page _Connect your agent_ says how.

## 1. Know enough

You need the age, and about how long it should take. Ask once, for both together, if you don't know them. Take today and 15 minutes if the person doesn't care. Write in the language the child speaks, which is usually the one the person writes in.

The exercises belong to a market that has them switched on. Use the one the person names. Otherwise `list_markets`, and ask `read_action` with `exercises.list` in the likeliest one, such as one about learning. It answers that this doesn't exist where they are off.

## 2. See how the last ones went

`read_action` with `exercises.list`, then `exercises.one` for the newest. What took several mistakes, or needed the answer, comes again in another form. What was solved at once gets a little harder.

## 3. Look at the picture

Look at it yourself, and name to yourself what is really on it. Only ask about what you are sure of. Call `add_picture` only if the child should see the picture. Somebody's face, a name or an address on it is a reason to ask first, because whoever has the link sees it.

## 4. Make them

Call `describe_action` with `exercises.make` once, for the kinds of task and their fields. Then `run_action`.

- Five to eight tasks for 15 minutes, of different kinds. Begin with an easy one, and end with something to do away from the screen.
- One thing in each question, in short words. For a child who doesn't read yet: emoji and very few words. The page can read questions out.
- Give a `hint` that helps without giving it away, and a `because` that says why in one sentence.
- Solve every task yourself before you send it. A child believes what it says.
- Never write the name of the child, or anything else about them, into it.

## 5. Hand it over

Give the person the `page` of the answer as a link. Say in one or two sentences what is in it, and that it plays on any device without an account. Offer to change what they don't like (`exercises.change` keeps the link), and to look tomorrow at how it went.
