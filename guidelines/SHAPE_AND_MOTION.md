# Shape and Motion

## Principle

The kieks.me brand has a pop art style. Elements may be tilted, and animations may end in a tilted position. The tilt is an accent that emphasizes the style, so most of the layout stays straight.

## Tilted Elements

The angles below are the starting values used in the [UI library](https://github.com/kieksme/kieks.me.ui). They are guidance, not fixed limits.

| Element                 | Starting angle |
|-------------------------|----------------|
| Cards                   | 1.5°           |
| Stickers                | 3°             |
| Small decorative shapes | up to 12°      |

- Tilt single accents such as stickers, cards, speech bubbles and bursts
- Keep body text, forms, navigation and tables straight, so they stay easy to read and use
- Leave enough space around a tilted element, so that it does not cover text or cause horizontal scrolling

## Tilted Motion

- An animation may start tilted, end tilted or overshoot into a tilt
- Respect `prefers-reduced-motion`: without motion, show the final state directly
- Content must stay readable and usable in the final state

## Logo

The logo itself stays straight, see [Logo Usage](LOGO_USAGE.md). The movement inside the approved animated logos is not affected by this rule.
