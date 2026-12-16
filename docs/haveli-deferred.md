# Haveli: parked work

Things we decided to do later. Each entry is written so Claude Code can run it as it stands. Do not run any of these until Anubha says so.

## 1. Turn three buttons into real links

Parked on 15 December 2026. It was Part D of brief 6, plus step 5 of Part B.

### Why it matters

Google moves from page to page by following `<a href>` links. Today no link connects the Resume page, the haveli and My Jaipur. Google still finds `/haveli` and `/jaipur` through the sitemap, which works but is a weaker signal than a link.

### Why it was parked

A button and a link are different things to a browser. The change can cause small slips, and Anubha wants no UI or UX change:

1. Looks. Links get a default underline, colour, font or spacing. If one default is missed, a label shifts by a pixel or shows a faint underline.
2. Animation. A link wants to load the new page. If the script does not stop that, the visitor jumps to the terrace with no climb.
3. Keys and menus. The Space key presses a button but not a link. A long press or right click on a link shows the browser's link menu.

### Run this only after brief 6 is done

It needs the `/jaipur` page from brief 6.

### What to change

Three controls, nothing else:

1. The Resume item in `components/ViewSwitch.tsx` becomes a Next `<Link>` to `/`.
2. The Walking tour item in `components/ViewSwitch.tsx` becomes a Next `<Link>` to `/haveli`.
3. The control that goes up to the terrace becomes `<a href="/jaipur">`, and the control that comes back down becomes `<a href="/haveli">`.

### Rules

- No UI or UX change. A visitor must not be able to tell.
- Keep every label, class name and accessible name.
- Move any style that targets the `button` tag to a class, so size, colour, spacing, cursor, hover and focus ring stay identical. Cancel the link defaults: underline, colour and font.
- The click handler calls `preventDefault` and runs the same code as today, so the climb, the walk down and the view switch look and time the same.
- Space activates each control, as well as Enter. Tab order does not change.
- With scripts off, each control works as a plain link.
- On `/jaipur` the switch shows the same item as current that it shows on the terrace today.

### Proof

1. Before the change, take screenshots with reduced motion on at 390 by 844, 1366 by 768 and 1920 by 1080: the first screen, the contact section, the terrace, and the Resume page. Take them again after and compare pixel by pixel. Any difference is a bug to fix.
2. Record the climb and the walk down before and after. Same frames, same length.
3. Keyboard: Tab to each of the three controls, press Enter, then press Space. Both work.
4. A crawler that follows only `<a href>` links reaches `/haveli` from `/`, and `/jaipur` from `/haveli`.
5. No console errors. Lint and build pass.

### Anubha's one minute check

1. Click Walking tour, then Resume. Same as before?
2. Go up to the terrace. Does the climb play?
3. Come back down. Does it play?
4. Look at the three controls. Same as before?

### Paste line for Claude Code

"Read docs/haveli-deferred.md and do entry 1. Follow its rules and its proof steps."

## 2. Guide pages for travellers

Parked on 16 December 2026. Anubha said to do the other things first and add pages later.

### Why it matters

Google ranks a page for what is written on it. My Jaipur holds 13 short notes, so it cannot rank for searches like "things to do in Jaipur". Guides written from a resident's own experience can win the smaller, specific searches.

### Decisions already made

- The guides live inside the portfolio, under My Jaipur. Each gets its own address, such as `/jaipur/where-locals-eat`.
- Anubha supplies the facts and the photos. Nothing about the city gets invented.
- The guide page is a new kind of page. It gets designed as a working prototype in the haveli's style first, and she approves it before any code.
- My Jaipur will need a small link to the guides. That is a visible change, so she sees options and approves one first.

### Guides to write, in this order

1. Where a local eats in Jaipur. She has already named six places: Meraaki Kitchen, Raja Park, The Johri, Natural's Ice Cream, Half Light Coffee Roasters, Native Cocktail Room.
2. The famous places, her way: what to skip and when to go.
3. Two days in Jaipur without the crowds.
4. Jhalana leopard safari: how to book it and when to go.
5. The Garh Ganesh morning hike.
6. Govind Dev Ji: how to visit and when.
7. Coffee and cocktails in Jaipur.
8. A slow morning: Central Park and Sagar.

### Questions for guide 1, still unanswered

1. For each of the six places: what do you order, when is the best time to go, and roughly what does it cost for two?
2. At Raja Park, which two or three stalls or shops do you go to, and what do you eat at each?
3. Which food place do tourists get sent to that you would skip? Where would you send them instead?
4. What should a visitor know about eating in Jaipur that no booking site tells them?
5. Do you have your own photos of any of these places?

### What each guide page needs when it is built

- Its own title, description, canonical and share card.
- One H1, her name as the author, the date it was written and the date it was last checked.
- `Article` structured data with the Person as author.
- A link back to My Jaipur and a way to write to her.
- A place in the sitemap.

### Also for later, outside the code

- List the itinerary offer on sites where travellers already look for local help, such as Thatch, ToursByLocals and Airbnb Experiences.
- Check whether taking visitors inside protected monuments needs a guide licence.

## 3. Fonts and accessibility: done

Done on 16 December 2026. Kept here as a record.

- Fonts: the site now serves its own copy of the two fonts, under the same names (Option B, not `next/font`). Nothing goes to Google. The look and the loading flash are unchanged.
- Accessibility: 100 on all three pages.
- Result: the right font shows sooner and nothing shifts as fonts arrive. The Lighthouse mobile score did not improve. My Jaipur reads 88, with its main content at about 3.6 s in the simulated test and about 1.6 s in the applied test.
- One known pixel: on the terrace at 1920 wide, one pixel at the right edge of the skyline shades slightly differently since the font change, in every run. The layout is identical to a thousandth of a pixel, so it is how Chrome draws that edge, not a shift. Accepted as drawing noise.

## 4. My Jaipur: show the terrace without waiting for the script

Parked on 16 December 2026. Found while doing entry 3.

### Why it matters

On a direct visit to `/jaipur`, the biggest thing on screen is the terrace bar, and it only paints after the page's JavaScript has run. That is why the simulated mobile test shows the main content at about 3.6 s, over the 2.5 s line. The fonts were not the cause.

### Why it is parked

- It is not urgent. With a really slowed network the same page shows its content in about 1.6 s. The two tests disagree, so real visitor numbers should decide.
- The fix changes what a visitor sees while the page loads, even though the finished page is identical. That needs Anubha's yes first.

### Check before doing it

After the site has been live for a few weeks, open Core Web Vitals in Google Search Console and look at `/jaipur` on mobile. If largest contentful paint is under 2.5 s for real visitors, close this entry and do nothing.

### What to change, if the real numbers are slow

1. On `/jaipur`, the server HTML already carries the terrace state: the same classes and attributes the script sets today when the terrace is open. The first paint then shows the terrace with no script.
2. The script, when it starts, finds the terrace already open and only attaches its behaviour. It must not replay the climb or reset the state.
3. `/haveli` is untouched.

### Rules

- The finished page is pixel for pixel the same as today. Use the brief 6 screenshot comparison.
- Record the loading of `/jaipur` on a slowed connection before and after, and show Anubha both recordings. She approves the new loading before it is committed.
- No console errors. Lint and build pass.

### Paste line for Claude Code, when she decides

"Read docs/haveli-deferred.md and do entry 4. Show me the before and after loading recordings before you commit."
