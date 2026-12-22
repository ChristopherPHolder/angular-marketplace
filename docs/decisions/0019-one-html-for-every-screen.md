# 19. One HTML for every screen

Status: accepted. Replaces our first version, in which every layout had a phone and a desktop component.

## Context

Phones and desktops need designs of their own. We first built two components per layout. The server guessed the device from the request, and the browser loaded the other component when the guess was wrong or the window changed size.

That was a mistake:

- Every layout existed twice, and each change had to be made twice.
- A guess can be wrong: Safari doesn't send the header we relied on, tablets are neither, and a desktop window can be narrow.
- A page couldn't be cached for everyone, only per kind of device.
- Crossing the width at which it switched rebuilt the whole page and lost what people had typed.

## Decision

- One component per layout, one HTML for every screen, and **CSS switches the design**: media queries for frames and page templates, container queries for everything smaller.
- Every slot and widget is in the page once.
- TypeScript never chooses markup by screen size. Where behavior differs, it asks at the moment something happens.
- A market chooses one template, arrangement and design. How it looks on a phone belongs to that choice, and some have an option for it, such as `onPhone: swiper`.
- `only: phone` and `only: desktop` on a widget hide it with CSS.

## Consequences

- The server can send the same page to everyone, and there is nothing to correct after hydration.
- The CSS for both designs is always sent. That is small compared to a second component.
- A widget hidden with `only` still loads its data. Use it rarely.
- Two designs that share no structure at all can't be one layout. They are two layouts, and a market picks one.

## Sources

- [web.dev: responsive design](https://web.dev/articles/responsive-web-design-basics) and [container queries](https://web.dev/learn/css/container-queries)
- [MDN: browser detection using the user agent](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Browser_detection_using_the_user_agent): why not to
- [Angular: hydration constraints](https://angular.dev/guide/hydration#constraints): the server and the browser must draw the same
- [Angular: directive composition](https://angular.dev/guide/directives/directive-composition-api)
