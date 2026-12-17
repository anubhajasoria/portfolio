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

Parked on 16 December 2026. Restarted on 17 December 2026: guide 1 is written and brief 8 builds it. Guide 2 is written and brief 13 builds it. Guides 3 to 11 are still parked.

### Why it matters

Google ranks a page for what is written on it. My Jaipur holds 13 short notes, so it cannot rank for searches like "things to do in Jaipur". Guides written from a resident's own experience can win the smaller, specific searches.

### Decisions already made

- The guides live inside the portfolio, under My Jaipur. Each gets its own address, such as `/jaipur/where-locals-eat`.
- Anubha supplies the facts and the photos. Nothing about the city gets invented.
- The guide page is a new kind of page. It gets designed as a working prototype in the haveli's style first, and she approves it before any code.
- My Jaipur links to the guides in two ways, chosen on 17 December 2026: a shelf called "Read before you come" with one card per live guide, and a "What I order here" link on the map plate for food places. Brief 8 builds both.

### Who the guides are for

Foreign tourists. Write for someone on a first visit to India: explain food names and local words, say prices are in rupees, and assume they do not know the city.

She is vegetarian, so her picks are too. She also knows the non veg spots and keeps those for people who write to her. She plans days in Jaipur and short trips nearby.

### Guides to write, in this order

1. Where a local eats in Jaipur. Written and approved for look on 17 December 2026. The working page is `docs/guide-where-locals-eat.html`.
2. The famous places, her way: what to skip and when to go. Written on 17 December 2026 from her answers, as "Jaipur's famous sights, sorted by a local". The working page is `docs/guide-famous-sights.html` and brief 13 builds it. She has not yet approved the words.
3. First time in Jaipur: what visitors get wrong.
4. Two days in Jaipur without the crowds.
5. Trips out of Jaipur. She helps with Sariska, Pushkar, Ranthambore, Ajmer and Udaipur.
6. Jhalana leopard safari: how to book it and when to go.
7. The Garh Ganesh morning hike.
8. Govind Dev Ji: how to visit and when.
9. Coffee and cocktails in Jaipur.
10. Non veg in Jaipur, from a vegetarian who knows where to send you. A short teaser, with the full list kept for clients.
11. Jaipur food words explained. A glossary page of its own, linked from every food guide. Not a block inside a guide: she rejected that on 17 December 2026. Inside a guide, explain each word in a few words where it appears.

### The rule for every guide

Give the what and the why for free. Keep the replacements, the order of the day, the timings and the bookings for the paid itinerary. End with the invitation to write to her. No prices for her service on the site.

### Questions for guide 1, answered on 17 December 2026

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
- One known pixel: on the terrace at 1920 wide, one pixel at the right edge of the skyline shades differently from run to run. The same shot already varied between two runs before any change. Accepted as drawing noise.

## 4. My Jaipur: show the terrace without waiting for the script: closed

Parked on 16 December 2026, found while doing entry 3. Closed the same day. Kept here as a record. Do not run it.

- The worry: on a direct visit to `/jaipur`, the terrace bar only painted after the page's JavaScript ran. Lighthouse's simulated mobile test put the main content at about 3.6 s, over the 2.5 s line.
- Why it is closed: PageSpeed Insights gave `/jaipur` 100 on mobile on 16 December 2026. Nothing was changed.
- If it ever comes back: the fix was to have the server HTML carry the terrace's open state on `/jaipur`, so the first paint shows the terrace with no script, and the script only attaches its behaviour when it starts. The finished page must stay pixel for pixel the same, and Anubha approves the new loading before it is committed.
