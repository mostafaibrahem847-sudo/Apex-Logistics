1. Unified the website typography to use one font family instead of mixing styles.
   Removed the secondary serif font setup from `src/app/layout.tsx`.
   Changed the global serif alias in `src/app/globals.css` to use the same Inter family and canceled italic styling in `.heading-serif`.
   Normalized accented heading styling in `src/components/Services.module.css` so it no longer appears italic or visually disconnected.

2. Removed the hero scroll indicator from the landing section.
   Deleted the `Scroll` text and the vertical line markup from `src/components/Hero.tsx`.
   Removed the related CSS rules and animation from `src/components/Hero.module.css`.

3. Fixed a TypeScript issue discovered during verification.
   Updated the quote ref type in `src/components/About.tsx` from `HTMLBlockquoteElement` to `HTMLQuoteElement` so the production build succeeds.

4. Verified the project after the changes.
   `npm run build` completed successfully.
   `npm run lint` completed with warnings only about existing `<img>` usage instead of `next/image`.

5. Applied the local `Bileha` font to website headlines.
   Loaded `public/fonts/Bileha.otf` with `next/font/local` in `src/app/layout.tsx`.
   Assigned the font to the global `--font-heading` token in `src/app/globals.css` so main headings across the site now use it while body text stays on Inter.

6. Excluded the `GLOBAL / CONNECTED` text-mask section from headline font changes.
   Updated `src/components/TextMask.module.css` so this specific title uses `var(--font-body)` instead of the global heading font.
   This keeps that section on its previous look while the rest of the website headlines can continue changing independently.

7. Replaced the headline font file with the newly uploaded font.
   Switched the local heading font source in `src/app/layout.tsx` from `public/fonts/Bileha.otf` to `public/fonts/jozsikabold.ttf`.
   Kept the same global heading token so all sections already using the headline font update automatically, while `GLOBAL / CONNECTED` remains excluded.

8. Unified the font family inside the three split section headlines.
   Updated the highlighted words in `CTASection`, `Process`, and `Services` so they inherit the same headline font as the rest of each title.
   This removed the mismatch between `Forward?`, `Process`, and `Every Stage` versus the other words in their headings.

9. Applied the newly uploaded light font to descriptive copy text.
   Loaded `public/fonts/jozsikalight.ttf` with `next/font/local` in `src/app/layout.tsx`.
   Added a dedicated `--font-copy` token in `src/app/globals.css` and switched the global `body` text plus `.body-text` utility to use it.
   This keeps headlines on the bold headline font while paragraphs, subtitles, and descriptive copy adopt the new light font.

10. Fixed the `Our Routes` horizontal-scroll section so cards enter fully before sliding.
   Added a dedicated viewport wrapper in `src/components/HorizontalScroll.tsx` and pinned that area instead of the whole section.
   Updated the GSAP scroll distance calculation to use the viewport width, and set the track width to `max-content` in `src/components/HorizontalScroll.module.css`.
   This prevents the cards from appearing partially cropped while the section is first entering or during the early part of the horizontal scroll.

11. Reduced the size of the `Our Routes` cards so the section title stays more visible during scroll.
   Decreased the horizontal gap, card width, image height, and content padding in `src/components/HorizontalScroll.module.css`.
   Also reduced the mobile card dimensions slightly to keep the same balance on smaller screens.

12. Added four temporary Arab-region route cards to the `Our Routes` section.
   Extended the `ROUTES` array in `src/components/HorizontalScroll.tsx` from 4 cards to 8 cards.
   Reused the existing images for now and added regional route titles including Egypt-based routes such as `Cairo â†’ Jeddah` and `Alexandria â†’ Dubai`.

13. Added the requested App Router content pages with shared transition behavior.
   Installed Tailwind CSS and configured PostCSS through `postcss.config.mjs`, then enabled Tailwind utility layers in `src/app/globals.css`.
   Created a reusable `src/components/PageTransitionWrapper.tsx` using Framer Motion with the blur/fade/slide reveal animation.
   Created `src/components/StaticRoutePage.tsx` as a shared page shell, then added all requested pages under `src/app/services`, `src/app/company`, and `src/app/resources`.
   Intentionally skipped `/resources/api` exactly as requested.

14. Connected the footer navigation to the new route pages.
   Replaced the old `href="#"` placeholders in `src/components/Footer.tsx` with real Next.js route links for Services, Company, and Resources.
   Left `API` visible but intentionally non-clickable because `/resources/api` was explicitly skipped.

15. Replaced the placeholder route pages with fuller structured page content.
   Rebuilt `src/components/StaticRoutePage.tsx` into a multi-section template with hero, highlights, feature cards, detail columns, and a closing CTA band.
   Added `src/lib/route-page-content.ts` to hold tailored content for all created Services, Company, and Resources pages.
   Updated every generated route page to read from the shared content map instead of rendering a one-paragraph placeholder.

16. Corrected the visual logic of the generated inner pages after the first content pass looked mechanically styled.
   Updated `src/components/StaticRoutePage.tsx` so the pages no longer inherit the wrong body font for everything.
   Set page copy to `var(--font-body)` and key headings to `var(--font-heading)`, reduced the oversized hero treatment, and rebalanced the hero/highlights layout so the page reads like a real branded screen instead of a raw template dump.

17. Rebuilt the inner pages from scratch into three separate page systems instead of one repeated template.
   Added `src/components/inner-pages/ServiceRoutePage.tsx`, `src/components/inner-pages/CompanyRoutePage.tsx`, and `src/components/inner-pages/ResourceRoutePage.tsx`.
   Added dedicated content maps in `src/lib/service-route-content.ts`, `src/lib/company-route-content.ts`, and `src/lib/resource-route-content.ts`.
   Reconnected all 11 generated routes so:
   Services pages use a service-style layout with hero image, stats, capabilities, and operating flow.
   Company pages use a corporate/editorial layout with quote, stats, values, and narrative panels.
   Resources pages use a content-library layout with featured block, supporting cards, and resource lanes.
   Removed the old generic shared page files `src/components/StaticRoutePage.tsx` and `src/lib/route-page-content.ts` because they were causing the cloned-page look.

18. Removed all generated inner pages completely at the user's request.
   Deleted all route files under `src/app/services`, `src/app/company`, and `src/app/resources` that were created for the inner-page experiment.
   Deleted the helper systems that only existed for those pages: `postcss.config.mjs`, `src/components/PageTransitionWrapper.tsx`, `src/components/inner-pages/*`, and `src/lib/*-route-content.ts`.
   Removed the Tailwind imports from `src/app/globals.css` and uninstalled `tailwindcss` and `@tailwindcss/postcss`.
   Reverted the footer navigation so these items are shown as plain disabled labels instead of linking to pages the user did not want to keep.

19. Replaced the hero background image with the newly added looping video.
   Updated `src/components/Hero.tsx` to use `public/videos/Logistics_company_background_202604022004.mp4` as a background video with `autoPlay`, `muted`, `loop`, and `playsInline`.
   Updated `src/components/Hero.module.css` to style the video like the old image background and added a dedicated bottom fade layer so the video dissolves smoothly into the section below.

20. Rewrote the navbar into a single self-contained client component with premium smooth scroll transitions.
   Replaced the old `src/components/Navbar.tsx` implementation that depended on GSAP and `Navbar.module.css`.
   The new version uses only React state/effects plus inline CSS transitions with `all 0.5s cubic-bezier(0.76, 0, 0.24, 1)` for the scrolled state.
   On scroll past 50px the navbar now smoothly tightens its vertical padding, pulls the logo and links closer toward center, fades in a light glass background, and restores all of that smoothly when scrolling back up.

21. Reverted the navbar to its previous GSAP + CSS module implementation at the user's request.
   Restored `src/components/Navbar.tsx` to the earlier version that uses `Navbar.module.css` and the original scroll/menu behavior.

22. Adjusted the scrolled navbar fill so it no longer stretches across the full viewport width.
   Updated `src/components/Navbar.module.css` so the scrolled background now lives on `.inner` instead of the full `.navbar` shell.
   The scrolled navbar now wraps only the logo and navigation links with a rounded blurred container, while mobile keeps the same idea with a bounded width.

23. Refined the navbar scroll transition so the logo, links, and fill move with a smoother premium motion.
   Reworked `src/components/Navbar.module.css` so the desktop navbar centers by shrinking the shared shell itself instead of snapping elements through absolute left/right repositioning.
   The logo and links now glide inward with transform-based easing while the shell gap tightens gradually.
   Updated the scrolled fill to emerge from the center with a soft scale-up effect, making the pill background feel like it pops out from the middle instead of appearing flat.

24. Centered the navbar link group properly inside the scrolled pill.
   Added a balancing spacer in `src/components/Navbar.tsx` and updated `src/components/Navbar.module.css` so the desktop shell uses a balanced three-column layout.
   This keeps the navigation labels visually centered in the middle of the pill instead of looking pushed to the right by the logo.

25. Reverted the last navbar centering adjustment.
   Removed the balancing spacer from `src/components/Navbar.tsx`.
   Restored the previous `src/components/Navbar.module.css` alignment so the navbar behaves the same way it did before the last centering tweak, while keeping the smoother scroll transition and center-pop fill from the earlier step.

26. Removed the ugly navbar delay by keeping the scrolled transition on animatable properties only.
   Updated `src/components/Navbar.module.css` so the desktop navbar no longer switches layout mode during scroll.
   Kept the shell on a single flex layout, tightened the scrolled width/gap with a slightly faster `0.55s` easing curve, and moved the links inward with transform instead of non-animatable alignment jumps.

27. Changed the scrolled navbar fill from rounded pill corners to sharp straight edges.
   Updated the navbar background shape in `src/components/Navbar.module.css` by removing the large rounded radius from the scrolled fill layer.

28. Corrected the mobile navbar logo position without changing the responsive menu behavior.
   Updated `src/components/Navbar.module.css` so the mobile logo side now takes the available left space correctly.
   This fixes the logo looking too centered on smaller screens while leaving the burger menu and the rest of the responsive navbar behavior untouched.

29. Increased the bottom fade strength on the hero section.
   Updated `src/components/Hero.module.css` to make the bottom fade taller and deepen the lower gradient stops.
   This gives the hero background a smoother, darker dissolve into the next section.

30. Rebuilt the `IntroStatement` section with a premium masked staggered text reveal using `framer-motion`.
   Replaced the old GSAP word-opacity animation in `src/components/IntroStatement.tsx` with a client-side `framer-motion` implementation that splits the paragraph into words, wraps each word in a mask span, and animates each word from `y: "120%"` to `y: 0`.
   Applied the requested `whileInView` trigger with `viewport={{ once: true, amount: 0.2 }}`, `staggerChildren: 0.05`, and the custom premium easing curve `[0.19, 1, 0.22, 1]`.
   Updated `src/components/IntroStatement.module.css` to support the mask wrappers and clean word transforms for the reveal effect.

31. Applied a slower masked text reveal to the `GLOBAL / CONNECTED` image-text section.
   Replaced the old GSAP entrance/parallax setup in `src/components/TextMask.tsx` with a `framer-motion` masked reveal that keeps the image-filled text treatment intact.
   Each word now reveals upward from inside its own mask wrapper using the same premium easing curve, but with a slower `1.1s` timing and gentler stagger to better fit the oversized headline treatment.
   Updated `src/components/TextMask.module.css` to support the new mask wrapper and transform-based reveal.

32. Refined the `GLOBAL / CONNECTED` reveal from word-by-word to letter-by-letter.
   Updated `src/components/TextMask.tsx` so each oversized word is now split into individual letters and each letter reveals upward in sequence instead of the whole word moving at once.
   Updated `src/components/TextMask.module.css` to support the per-letter mask wrappers and keep the large headline rows aligned cleanly.

33. Corrected the `GLOBAL / CONNECTED` stagger logic so the reveal truly runs letter by letter.
   Updated `src/components/TextMask.tsx` to move the `framer-motion` stagger onto the per-letter container instead of a higher wrapper level.
   This makes each character begin after the previous one, instead of the full word appearing together.

34. Slowed down the `GLOBAL / CONNECTED` letter reveal for a more deliberate premium pace.
   Updated `src/components/TextMask.tsx` by increasing both the line-level and per-letter stagger timings and extending the letter animation duration.
   This makes the character-by-character reveal read more slowly and clearly.

35. Completely rebuilt the `GLOBAL / CONNECTED` section into a scroll-driven zoom-through text mask experience.
   Replaced the old image-filled headline treatment in `src/components/TextMask.tsx` with a `framer-motion` + `useScroll` setup using a tall `300vh` scroll section and a sticky full-screen stage.
   Added a local background video using `public/videos/Logistics_truck_driving_202604031635.mp4` and rebuilt the text cutout using an SVG mask so the oversized `GLOBAL / CONNECTED` lettering acts as a transparent window into the video.
   Mapped scroll progress to a dramatic mask scale-up and overlay fade so the user visually pushes through the text and ends on the video in full screen.
   Rewrote `src/components/TextMask.module.css` to support the sticky layout, full-screen video, SVG overlay, and large masked typography.

36. Fixed the zoom-through text mask so the video stays visible, the letter reveal returns, and the original section font is preserved.
   Rebuilt `src/components/TextMask.tsx` again so the background video sits on a visible layer behind the mask instead of dropping behind the section background.
   Brought back the pre-zoom letter-by-letter reveal inside the `GLOBAL / CONNECTED` mask before the large scroll-driven scale begins.
   Restored the oversized section typography to the previous `var(--font-body)` family in `src/components/TextMask.module.css` so the visual character matches the earlier version the user preferred.

37. Replaced the unstable mask implementation with a pure SVG letter-mask version after the section disappeared.
   Rebuilt `src/components/TextMask.tsx` so the cutout now uses SVG letters directly inside the mask instead of the previous `foreignObject` approach.
   This keeps the zoom-through effect, restores the video visibility, and preserves the letter-by-letter reveal in a more browser-stable way.

38. Tuned the `GLOBAL / CONNECTED` zoom-through section so the video leads the transition and the letterforms stay cleaner.
   Updated `src/components/TextMask.tsx` to slow the zoom progression, fade the light overlay away earlier, and drive each letter through larger SVG clip paths so the text stops looking eaten at the edges.
   Increased the section scroll length in `src/components/TextMask.module.css`, softened the transform origin, and reduced the aggressive negative tracking so the transition reads slower and the video remains the dominant visual during the pass-through.

39. Reworked the `GLOBAL / CONNECTED` transition so the video now expands from the center of the `O` instead of scaling the full text block.
   Rebuilt `src/components/TextMask.tsx` so the section returns to the normal large cutout-text look, keeps the letter-by-letter entrance, and drives a second fullscreen video layer through a growing circular reveal that starts from the `O` area.
   Updated `src/components/TextMask.module.css` so the light mask remains on top initially, the reveal video layer takes over during scroll, and both text rows animate together more cleanly without the previous word-after-word feel.

40. Reverted the `GLOBAL / CONNECTED` section back to the first video-replacement version at the user's request.
   Restored the original zoom-through implementation in `src/components/TextMask.tsx` with the single SVG mask and large scroll-driven scale.
   Restored the matching first-pass styles in `src/components/TextMask.module.css` so the section behaves exactly like the first video-based version before the later experiments.

41. Restored the original `GLOBAL / CONNECTED` font and brought back the per-letter entrance animation on top of the first video-based version.
   Updated `src/components/TextMask.tsx` so both rows are split into individual SVG letters that animate upward in sequence before the existing zoom-through scroll behavior takes over.
   Updated `src/components/TextMask.module.css` so the section uses the earlier `var(--font-body)` typography again instead of the heading font.

42. Cleaned up the `GLOBAL / CONNECTED` letterforms so the words read properly again.
   Refactored `src/components/TextMask.tsx` so each line is rendered as one correctly spaced word, then revealed through per-letter clipping windows instead of drawing every character as an isolated SVG glyph.
   This keeps the staggered entrance while restoring the professional word shape and spacing.

43. Fixed the eaten letter edges in the `GLOBAL / CONNECTED` mask.
   Updated `src/components/TextMask.tsx` so the per-letter clipping windows are distributed from the true left and right bounds of each full word instead of being packed too tightly near the center.
   This gives the first and last letters enough width, so the word edges stop looking clipped.

44. Rebalanced the `GLOBAL / CONNECTED` typography so the top row no longer feels smaller than the bottom row.
   Updated `src/components/TextMask.tsx` by increasing the `GLOBAL` text size and its visual span, along with matching the clipping-window sizing to the new proportions.

45. Adjusted the `GLOBAL` row horizontally instead of scaling it down.
   Updated `src/components/TextMask.tsx` so the top word now uses a wider text span and wider per-letter clipping distribution.
   This spreads the letters of `GLOBAL` farther apart so the two rows feel closer in overall horizontal presence.

46. Added a fullscreen video takeover that grows from the center of the `O` during the `GLOBAL / CONNECTED` scroll transition.
   Updated `src/components/TextMask.tsx` to layer a second copy of the video above the masked layout and reveal it with a growing circular clip path anchored to the `O` in `GLOBAL`.
   Updated `src/components/TextMask.module.css` to support the new reveal video layer so the scroll can end on video full-screen instead of only enlarged text leaving the frame.

47. Simplified the `GLOBAL / CONNECTED` transition so the base video appears after the words disappear, without changing the section look.
   Removed the extra circular reveal video layer from `src/components/TextMask.tsx`.
   Raised the main background video above the frame background in `src/components/TextMask.module.css` and kept the masked light overlay on top until the end of the scroll, so the section now fades from text-mask state directly into the same fullscreen video instead of showing a white screen.

48. Applied the same premium masked text reveal from the black intro section to the `Precision at / Every Stage` heading.
   Updated `src/components/Services.tsx` to split both heading lines into masked word spans animated with `framer-motion` using the same upward reveal timing and stagger style.
   Adjusted the header animation trigger so GSAP now affects only the label and subtitle, avoiding conflicts with the new title reveal.
   Updated `src/components/Services.module.css` to support the title mask wrappers and changed `Every Stage` to standard black instead of the previous accent color.

49. Changed the `Precision at / Every Stage` title reveal from word-by-word to letter-by-letter.
   Updated `src/components/Services.tsx` so the title now splits into individual characters, including preserved spaces, and each character reveals upward through its own mask wrapper.

50. Applied the same letter-by-letter masked reveal to the large quote in the `About` section.
   Rebuilt the quote portion in `src/components/About.tsx` with `framer-motion` so the sentence now reveals character by character while keeping `smarter` visually accented.
   Updated `src/components/About.module.css` to support the quote mask wrappers and per-character motion styling.

51. Applied the same letter-by-letter reveal to the `Built for the / Modern Era` heading.
   Updated `src/components/About.tsx` so the about-section title now reveals character by character with the same masked motion treatment.
   Adjusted the GSAP content animation to target only the non-title content blocks, preventing conflicts with the new heading reveal.
   Updated `src/components/About.module.css` to support the title mask wrappers and character animation styling.

52. Updated image asset paths to the new public images folder.
   Switched the About section image to `/images/warehouse.webp` in `src/components/About.tsx`.
   Repointed the ImageReveal image to `/images/port.webp` in `src/components/ImageReveal.tsx`.
   Updated all Our Routes card images to use `/images/*.webp` in `src/components/HorizontalScroll.tsx`.

53. Replaced the shared route-card images with the newly added per-route image files.
   Updated each `Our Routes` card in `src/components/HorizontalScroll.tsx` to point to its own dedicated image inside `public/images`.
   Mapped all eight cards to the new route-specific filenames such as `Shanghai → Rotterdam.webp`, `Singapore → Sydney.webp`, and the new Egypt/Gulf route images.

54. Added four new service landing pages that reuse the exact home-page structure with service-specific content.
   Created new App Router pages at `src/app/freight-shipping/page.tsx`, `src/app/warehousing/page.tsx`, `src/app/supply-chain/page.tsx`, and `src/app/last-mile-delivery/page.tsx`.
   Added `src/components/ServiceLandingPage.tsx` plus `src/lib/service-page-content.ts` so the new pages share the same section order, layout structure, and animations as the main landing page while swapping only the copy, stats, route cards, mask words, and CTA text for each service.
   Refactored the existing section components in `src/components/Hero.tsx`, `src/components/IntroStatement.tsx`, `src/components/Services.tsx`, `src/components/ImageReveal.tsx`, `src/components/HorizontalScroll.tsx`, `src/components/TextMask.tsx`, `src/components/Process.tsx`, `src/components/About.tsx`, and `src/components/CTASection.tsx` to accept content props with the original homepage content preserved as defaults.
   Verified the new routes by running `npm run build`, which completed successfully and generated `/freight-shipping`, `/warehousing`, `/supply-chain`, and `/last-mile-delivery`.

55. Restored the `GLOBAL / CONNECTED` text-mask section to the exact fixed version used before the service-page refactor.
   Reverted `src/components/TextMask.tsx` so the section no longer accepts injected page content and always renders the original `GLOBAL / CONNECTED` layout, wording, video, and mask behavior.
   Updated `src/components/ServiceLandingPage.tsx` to render `TextMask` without passing custom content, so this section stays untouched across the new service pages as requested.

56. Connected the footer service links to the new service pages.
   Updated `src/components/Footer.tsx` to turn the four items under `Services` into real Next.js links pointing to `/freight-shipping`, `/warehousing`, `/supply-chain`, and `/last-mile-delivery`.
   Kept the `Company` and `Resources` items as disabled placeholders so no other footer behavior changed.

57. Replaced the four generated service landing pages with simple `cooming soon` placeholders.
   Updated `src/app/freight-shipping/page.tsx`, `src/app/warehousing/page.tsx`, `src/app/supply-chain/page.tsx`, and `src/app/last-mile-delivery/page.tsx` so each route now renders the same minimal `cooming soon` page while leaving the homepage untouched.
   Added `src/components/ComingSoonPage.tsx` as the shared placeholder component for those routes.
   Removed the unused generated-page shell `src/components/ServiceLandingPage.tsx` and reduced `src/lib/service-page-content.ts` back to shared type definitions only.

58. Turned the service placeholder routes into proper inner pages with the shared site chrome.
   Updated `src/components/ComingSoonPage.tsx` so the service routes now render the same `Navbar` and `Footer` as the main website, with the `cooming soon` content only in the page body.
   Updated `src/components/Navbar.tsx` so the navigation keeps smooth scrolling on the homepage, but correctly links back to `/#home`, `/#services`, `/#network`, `/#about`, and `/#contact` when used on inner pages.

59. Hid the `GLOBAL / CONNECTED` text-mask section on phone screens.
   Updated `src/components/TextMask.module.css` to set the section to `display: none` at `max-width: 768px`, so it disappears completely on mobile without leaving empty space.

60. Matched the two sections below `A Seamless Process` to the same dark background and removed the visible divider line.
   Updated `src/components/About.module.css` so the `About` section now uses the same dark background as `Process`, with its headings, body copy, stats, and supporting text switched to the light palette.
   Removed the horizontal divider from the `About` quote block so the transition between the dark sections feels clean.
   Updated `src/components/CTASection.module.css` to explicitly keep the CTA section on the same light-text dark-theme styling.

61. Added a reusable `StaggerReveal` animation wrapper and applied it to the `Our Routes` cards section.
   Created `src/components/StaggerReveal.tsx` as a client component using Framer Motion that reveals wrapped children from `opacity: 0` and `translateY: 60px` to full visibility with a `0.1s` stagger, `0.65s` duration, `ease: [0.22, 1, 0.36, 1]`, and `whileInView` triggering once at `20%`.
   Updated `src/components/HorizontalScroll.tsx` to replace the routes track wrapper with `StaggerReveal`, so the cards in the uploaded section now enter with the requested staggered reveal while keeping the existing horizontal-scroll behavior.
   Verified with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

62. Rebuilt the `Our Routes` section from a horizontal scrolling strip into stacked wide cards with scroll-driven in/out motion.
   Replaced the previous GSAP-based horizontal track in `src/components/HorizontalScroll.tsx` with Framer Motion scroll-linked cards so each route now enters from below, settles in place, then fades out as the user keeps scrolling.
   Redesigned `src/components/HorizontalScroll.module.css` so every route card is now a wide split layout with the route content on the left and the image on the right, matching the direction you clarified instead of the old tall-card layout.
   Removed the temporary `src/components/StaggerReveal.tsx` helper because the section now uses per-card scroll animation instead of a simple stagger wrapper.
   Verified with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

63. Refined the rebuilt `Our Routes` stack to better match the `Our Services` card style from `kota.co.uk`.
   Updated `src/components/HorizontalScroll.module.css` so the stacked cards now use a light rounded panel treatment with darker text, softer borders, stronger corner radius, and elevated shadowing instead of the darker placeholder styling.
   Kept the sticky stacked scroll behavior in `src/components/HorizontalScroll.tsx`, so the visual structure now sits much closer to the KOTA reference while preserving the route-specific logistics content.
   Verified again with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

64. Fixed the `Our Routes` image paths and changed the stack order so each new card rises above the previous one.
   Rewrote `src/components/HorizontalScroll.tsx` with the correct image filenames from `public/images`, including the real `→` arrow filenames and `São Paulo` spelling, so the broken route images now load again.
   Updated `src/components/HorizontalScroll.tsx` so later cards get a higher `z-index`, which makes each incoming card appear above the previous card instead of underneath it.
   Updated `src/components/HorizontalScroll.module.css` to add negative overlap between consecutive card wrappers on larger screens, so the stack now visually layers upward in the direction you described.
   Verified with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

65. Replaced the route-image references with ASCII-safe filenames and strengthened the card-over-card overlap.
   Added ASCII alias copies inside `public/images` such as `shanghai-rotterdam.webp`, `dubai-new-york.webp`, and `sao-paulo-lagos.webp` so the route visuals no longer depend on special-character filenames.
   Updated `src/components/HorizontalScroll.tsx` to point all route cards to those new ASCII-safe image paths.
   Increased the negative overlap and stack spacing in `src/components/HorizontalScroll.module.css`, so each incoming route card now cuts much further over the previous card instead of reading like a separate panel underneath.
   Verified again with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

66. Slowed the `Our Routes` card cadence so each card stays readable before the next one takes over.
   Updated the scroll-progress timing in `src/components/HorizontalScroll.tsx` so each route card reaches full visibility earlier, holds that readable state longer, and starts fading later with a softer exit.
   Increased the sticky wrapper height and stack runway in `src/components/HorizontalScroll.module.css`, which gives every card more scroll distance before the following card overlaps it.
   Verified with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

67. Tuned the `Our Routes` stack so each card exits as soon as the next card arrives, with a clearer shrink-away motion.
   Updated the scroll mappings in `src/components/HorizontalScroll.tsx` so each card now holds its readable state, then begins fading and moving out earlier once the next card enters, instead of lingering until much later in the sequence.
   Added a stronger scale-down on exit in `src/components/HorizontalScroll.tsx`, so the outgoing card visually steps back and stops competing with the new incoming card.
   Extended the sticky runway again in `src/components/HorizontalScroll.module.css`, giving each card more standalone reading time before the next overlap starts.
   Verified with `npm run lint`; it passed with only the existing `@next/next/no-img-element` warnings for the current `<img>` usage.

68. Repositioned the `GLOBAL / CONNECTED` text-mask section to sit مباشرة after the `What We Do` section.
   Updated `src/app/page.tsx` so `TextMask` now renders right after `Services` (`What We Do`) and before the following homepage sections.

69. Unified the `Our Routes` section background to solid black.
   Updated `src/components/HorizontalScroll.module.css` to remove the subtle radial highlight and use the same plain dark background as the section above it.

70. Integrated a new testimonials columns section between `How It Works` and `About`, with dark-theme styling that matches the surrounding sections.
   Installed `tailwindcss`, `@tailwindcss/postcss`, and `motion`, then added `postcss.config.mjs` plus `@import "tailwindcss";` at the top of `src/app/globals.css` so Tailwind utilities can coexist with the existing CSS-module setup in this Next.js project.
   Created `src/components/ui/testimonials-columns-1.tsx` as the reusable scrolling column component inside the new `src/components/ui` folder, which aligns the project with the expected shadcn-style UI component location under the existing `@/components` alias.
   Added `src/components/ui/testimonials-columns-demo.tsx` as the integrated testimonials section, adapting the original white-background example into a dark unified section with glassy cards, logistics-focused copy, and Unsplash avatar images.
   Updated `src/app/page.tsx` so the new testimonials section now renders between `src/components/Process.tsx` (`How It Works`) and `src/components/About.tsx`.
   Verified with `npm run lint` and `npm run build`; lint passed with only the existing `<img>` warnings, and build completed successfully after allowing network access for the existing Google Fonts fetch.

71. Removed the testimonials columns section from the homepage render for now.
   Updated `src/app/page.tsx` to remove `TestimonialsColumnsSection` from the page flow while leaving the generated UI component files available in `src/components/ui` in case they are needed again later.

72. Extended the vertical process line so the last `How It Works` item matches the ones above it.
   Updated `src/components/Process.tsx` to always render the step connector, which gives item `04` the same vertical line underneath it as item `03`.

73. Replaced the large stats image with `hero-bg`.
   Updated `src/components/ImageReveal.tsx` so the section now uses `/images/hero-bg.webp` instead of `/images/port.webp`.

74. Matched the `Get Started` label styling to the hero label.
   Updated `src/components/CTASection.module.css` to add the missing right-side line on the `Get Started` section label, so it now mirrors the balanced line treatment used in the hero section.

75. Built the `Supply Chain` subpage from the provided dark operational design reference.
   Replaced the `ComingSoonPage` usage in `src/app/supply-chain/page.tsx` with a full subpage that keeps the shared `Navbar` and `Footer`, uses the existing `Logistics_truck_driving_202604031635.mp4` video in the hero, and includes operational flow, benefits, analytics, and request-form sections.
   Added `src/app/supply-chain/page.module.css` with Apex home-page colors, typography variables, dark glass panels, responsive layouts, and the same global `.btn` button classes used across the homepage.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

76. Added an Apex-branded route transition overlay for internal page navigation.
   Created `src/components/PageTransition.tsx` and `src/components/PageTransition.module.css` to show a black Apex Logistics loading screen with the cube mark, progress line, and counter when clicking internal page links.
   Wrapped the app body in `PageTransition` from `src/app/layout.tsx`, while preserving hash-scroll behavior and ignoring external, download, and modified-click links.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully after correcting the browser timeout type.

77. Matched the route transition to the existing opening preloader behavior.
   Updated `src/components/PageTransition.tsx` and `src/components/PageTransition.module.css` so internal page clicks now show the same black Apex loader style used on first site load, including the centered cube mark, `APEX / LOGISTICS` lockup, progress line, and `000` to `100` counter before navigation.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

78. Made the homepage service cards navigate to their subpages so the page loader transition can trigger from the visible service cards.
   Updated `src/components/Services.tsx` to wrap each service card in a Next `Link`, mapping Freight Shipping, Warehousing, Supply Chain, and Last-Mile Delivery to their existing subpage routes.
   Updated `src/components/Services.module.css` so linked service cards keep the same block layout, colors, and no-underline styling.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

79. Made page-loader navigation explicit for service and footer links.
   Added `src/components/TransitionLink.tsx` and updated `src/components/PageTransition.tsx` to accept explicit `apex:transition-navigate` events, instead of relying only on document-level click detection.
   Updated `src/components/Services.tsx` and `src/components/Footer.tsx` to use `TransitionLink` for subpage links so clicking the Supply Chain card or footer link reliably plays the existing Apex opening loader before route navigation.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

80. Extended the explicit page-loader navigation to the shared navbar.
   Updated `src/components/Navbar.tsx` to use `TransitionLink` for the logo, desktop nav, and mobile nav links so navigation from subpages back to homepage sections also plays the Apex opening loader, while same-page hash scrolling on the homepage remains unchanged.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

81. Built the `Last-Mile Delivery` subpage from the provided dark delivery design reference.
   Replaced the `ComingSoonPage` usage in `src/app/last-mile-delivery/page.tsx` with a full subpage that keeps the shared `Navbar` and `Footer`, uses `/images/fleet.webp` as the hero visual, and includes delivery status, operational capabilities, live telemetry, and request-form sections.
   Added `src/app/last-mile-delivery/page.module.css` with the same Apex dark palette, global button classes, glass panels, responsive grids, and logistics telemetry styling used across the service-page direction.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

82. Prevented the Apex opening loader from replaying underneath route transitions when returning home from subpages.
   Updated `src/components/PageTransition.tsx` to mark the opening loader as already seen before internal route navigation completes, and updated `src/app/page.tsx` so the homepage skips its initial `Preloader` whenever that session flag is present.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

83. Removed the delayed half-loaded home scene when returning to `/` from subpages.
   Updated `src/components/Hero.tsx` and `src/components/Navbar.tsx` so their opening entrance delays are skipped whenever the Apex loader has already been shown in the current session, preventing the brief empty hero state before the homepage content appears.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

84. Fixed invisible select-menu option text on the `Supply Chain` and `Last-Mile Delivery` subpages.
   Updated `src/app/supply-chain/page.module.css` and `src/app/last-mile-delivery/page.module.css` to give `<option>` items an explicit dark text color on a light background so the dropdown menu content remains readable.

85. Built the `Freight Shipping` subpage with the same premium Apex service-page direction.
   Replaced the `ComingSoonPage` usage in `src/app/freight-shipping/page.tsx` with a full subpage that keeps the shared `Navbar` and `Footer`, uses `/images/port.webp` as the hero visual, and includes route metrics, transport vectors, network monitoring, and a freight quote form.
   Added `src/app/freight-shipping/page.module.css` with the same Apex typography, dark palette, glass-card treatment, and global button classes used across the other completed service subpages.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

86. Unified the loading and smooth-scroll experience across the whole site instead of limiting it to the homepage.
   Added `src/components/AppShell.tsx` to host the existing `Preloader` and `SmoothScroll` once at the app-shell level, updated `src/app/layout.tsx` to wrap all routes with it, and simplified `src/app/page.tsx` by removing the old home-only preloader/smooth-scroll wrapper.
   This makes hard refreshes on subpages show the Apex opening loader and gives subpages the same smooth scrolling feel as the homepage without duplicating the loader during client-side route transitions.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

87. Built the `Warehousing` subpage with the same Apex service-page direction and smooth site-wide behavior.
   Replaced the `ComingSoonPage` usage in `src/app/warehousing/page.tsx` with a full subpage that keeps the shared `Navbar` and `Footer`, uses `/images/warehouse.webp` as the hero visual, and includes infrastructure capabilities, operational philosophy, secure allocation signals, and an allocation protocol form.
   Added `src/app/warehousing/page.module.css` with the same Apex typography, dark palette, glass-card treatment, responsive layout system, and global button styling used across the other completed subpages.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

88. Softened the hero fade overlays across all four service subpages.
   Updated the hero overlay gradients in `src/app/supply-chain/page.module.css`, `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` to replace the harsher rectangular dark fade with a softer radial-plus-vertical blend that sits more naturally over the background photography.

89. Fixed the remaining hard hero cut on the image-based service pages.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` to add a dedicated bottom fade inside each hero and remove the harsh first-section top border where it was creating a visible seam under the background image.

90. Removed the extra hero fade layer from the image-based service pages after it proved too visible in practice.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` to remove the added `hero::after` band and instead soften the built-in `heroShade` gradients directly, matching the smoother feel of the working `Supply Chain` page more closely.

91. Added an overlapping handoff between the hero and the first content section on the image-based service pages.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` so the first section now overlaps upward into the hero with a transparent-to-dark gradient, instead of beginning as a separate hard-edged block under the hero image.

92. Removed the first-section background fill from the image-based hero handoff.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` so the overlapping first section is now transparent during the handoff area, letting the hero image and its own fade carry the transition cleanly without the visible dark block.

93. Rebuilt the hero-to-section handoff on the three image-based service pages so the fade belongs to the hero itself.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` to add a deeper bottom fade on each hero and restore the first content section to a normal flow with a soft top gradient, instead of relying on the previous overlap trick that was still leaving a visible dark seam.

94. Moved the handoff fade from the full hero layer onto the background image layer itself.
   Updated `src/app/last-mile-delivery/page.module.css`, `src/app/freight-shipping/page.module.css`, and `src/app/warehousing/page.module.css` to remove the hero-wide bottom overlay that was creating a visible dark block under hero content, then applied the bottom fade on each `.heroImage` instead and restored the first section backgrounds to a clean solid dark handoff.

95. Converted the `Services` navbar item into an animated route dropdown for both desktop and mobile.
   Updated `src/components/Navbar.tsx` and `src/components/Navbar.module.css` so `Services` now opens a smooth dropdown listing the four service subpages instead of scrolling to the home section, with a compact desktop panel, an expandable mobile menu version, and the existing `TransitionLink` page-transition behavior preserved on every destination.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

96. Restored the navbar order so `Home` stays first and `Services` appears immediately after it.
   Updated `src/components/Navbar.tsx` to render `Home` before the new `Services` dropdown in both desktop and mobile navigation without changing the dropdown behavior itself.

97. Restored the missing responsive menu toggle button in the navbar.
   Updated `src/components/Navbar.module.css` so the mobile burger button now has a fixed visible size, right-side alignment, glass background, border, and consistent presence on small screens without changing the mobile menu behavior itself.

98. Reverted the mobile menu button to its cleaner original look and fixed the homepage mobile overflow.
   Updated `src/components/Navbar.module.css` to remove the newer boxed burger styling, tighten the mobile navbar layout, and keep the toggle aligned without adding width overflow.
   Updated `src/components/Hero.module.css` to make the home hero content fit smaller screens more cleanly by reducing mobile headline scale, tightening label spacing, constraining subtitle width, and making the CTA button behave better within narrow viewports.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

99. Refined the `Operational Philosophy` headline layout on the `Warehousing` page.
   Updated `src/app/warehousing/page.tsx` to split the phrase into intentional line groups and updated `src/app/warehousing/page.module.css` to give the heading a cleaner measure, softer tracking, and more controlled wrapping so the panel reads as designed instead of breaking awkwardly.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

100. Built the first company subpage: `About Us`.
   Added `src/app/company/about-us/page.tsx` and `src/app/company/about-us/page.module.css` to create a full editorial-style company page with a dark industrial hero, mission split layout, core pillars grid, stats band, command structure cards, milestone timeline, and a CTA section that stays visually aligned with the existing Apex service-page language.
   Used `next/image` for the page visuals, preserved the shared `Navbar` and `Footer`, and adapted the concept to the repo’s established CSS-module architecture and existing button system instead of introducing a conflicting styling stack.
   Updated `src/components/Footer.tsx` so the `About Us` link in the `Company` column now routes to `/company/about-us`.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

101. Reused the homepage word-reveal animation style on the `About Us` mission headline.
   Added `src/components/AnimatedWordStack.tsx` and `src/components/AnimatedWordStack.module.css` as a reusable GSAP-based word animation component, then updated `src/app/company/about-us/page.tsx` and `src/app/company/about-us/page.module.css` so the large mission statement now reveals word-by-word with the same alternating motion language used by the homepage hero.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

102. Reapplied a character-by-character rise animation to the `Apex Logistics` hero title on the `About Us` page and made it wait until loading finishes without modifying the loading screen itself.
   Added `src/components/AnimatedCharacterHeading.tsx` and `src/components/AnimatedCharacterHeading.module.css` for a dedicated per-letter heading reveal, updated `src/app/company/about-us/page.tsx` to use it for the hero title, and updated `src/components/AppShell.tsx` plus `src/components/PageTransition.tsx` to emit a screen-ready event after their loaders fully clear so the title animation starts only once the page is actually visible.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

103. Applied the same post-loading character-rise heading treatment to the homepage hero title to eliminate the broken `WORLD` word layout.
   Updated `src/components/Hero.tsx` to replace the old runtime word-splitting heading animation with `AnimatedCharacterHeading`, splitting the default hero title into `Moving The` and `World Forward` lines while waiting for the existing screen-ready event before revealing the title, background, subtitle, and CTA.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

104. Replaced the navbar `About` item with a `Company` dropdown that mirrors the existing `Services` behavior and uses the same company entries shown in the footer.
   Updated `src/components/Navbar.tsx` to remove the old `About` anchor, add desktop and mobile `Company` dropdown states and menus, and populate them with `About Us`, `Careers`, `Press`, and `Partners`, keeping only `About Us` clickable because the other company entries are still placeholders in the footer as well.
   Updated `src/components/Navbar.module.css` to style the disabled placeholder company items so they appear consistent inside the dropdown without behaving like active links.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

105. Removed the `Press` placeholder from the `Company` list in both the navbar dropdown and the footer.
   Updated `src/components/Navbar.tsx` and `src/components/Footer.tsx` so the shared company navigation now shows only `About Us`, `Careers`, and `Partners`.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

106. Reviewed the Apex progress log and aligned future task tracking to its existing format.
   Read `what i did.md` to confirm the latest recorded implementation was removing the `Press` placeholder from the shared `Company` navigation in `src/components/Navbar.tsx` and `src/components/Footer.tsx`.
   Future requested Apex tasks will be appended to this file using the same numbered summary style.

107. Replaced the `About Us` command-structure portraits with the uploaded `Characters` images.
   Updated `src/app/company/about-us/page.tsx` so the `Marcus Vance`, `Elena Rostova`, and `James Chen` cards now use the three portrait files from `public/images/Characters` instead of the previous logistics background photos, and adjusted each image crop position to fit the existing card layout more cleanly.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

108. Fixed the incomplete `Sync Accuracy` metric box on the `Supply Chain` page.
   Updated `src/app/supply-chain/page.module.css` so the analytics metric grid now uses stable `minmax(0, 1fr)` columns, stretched card heights, and a tighter `strong` value treatment with controlled line-height and tracking, which keeps the `99.8%` panel visually complete under `Sync Accuracy`.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

109. Enabled the `Careers` and `Partners` company links as working placeholder pages.
   Updated `src/components/Navbar.tsx` and `src/components/Footer.tsx` so both entries now route to `/company/careers` and `/company/partners` instead of staying disabled.
   Added `src/app/company/careers/page.tsx` and `src/app/company/partners/page.tsx`, both reusing `src/components/ComingSoonPage.tsx` so each page opens normally and displays `cooming soon`.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

110. Fixed the homepage hero failing to reveal after returning with the browser back button.
   Updated `src/components/Hero.tsx` and `src/components/AnimatedCharacterHeading.tsx` so their entrance animations now auto-play whenever the screen is already visible and neither the shared preloader nor the route-transition overlay is active, instead of waiting only for the custom screen-ready event.
   Updated `src/components/Preloader.tsx` and `src/components/PageTransition.tsx` to expose stable active-state data attributes, allowing the hero reveal logic to distinguish normal initial loading and transition states from browser-history returns.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

111. Reviewed the four service-page forms and outlined the correct submission architecture before wiring them.
   Reviewed the existing form structures in `src/app/freight-shipping/page.tsx`, `src/app/warehousing/page.tsx`, `src/app/supply-chain/page.tsx`, and `src/app/last-mile-delivery/page.tsx` to identify what each request flow is collecting and what backend shape is needed to receive submissions properly.
   Confirmed the current forms are still presentation-only because they use `button type="button"` and do not yet include contact fields, submission handlers, or a persistent data destination for incoming requests.

112. Created a simplified PDF guide that explains the four forms and the correct submission setup in plain Arabic.
   Added `form-integration-guide.html` as a clean source document summarizing what each form does, what is currently missing, and why the recommended path is backend submission to a viewable Google Sheet plus notifications.
   Generated `form-integration-guide.pdf` from that source so the explanation is easier to review and share outside the codebase.

113. Wired the homepage `View Case Studies` CTA button to the uploaded case-study PDF.
   Updated `src/components/CTASection.tsx` so the secondary CTA now opens `/Case study/APEX_Logistics_Case_Study.pdf` in a new tab instead of rendering as an inactive button, while keeping the existing visual button styling.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

114. Moved the site videos to Cloudinary and made the loader wait for page video readiness before clearing.
   Added `src/lib/video-sources.ts` for the new Cloudinary video URLs and updated `src/components/Hero.tsx`, `src/components/TextMask.tsx`, and `src/app/supply-chain/page.tsx` to use those hosted sources with tracked video loading attributes.
   Added `src/lib/page-media.ts` and updated `src/components/AppShell.tsx`, `src/components/Preloader.tsx`, and `src/components/PageTransition.tsx` so the shared opening loader and route-transition overlay now wait for the current page's tracked videos to become ready, instead of ending on a fixed timer while media is still loading underneath.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

115. Cleaned up the footer `Resources` links and activated the requested destinations.
   Updated `src/components/Footer.tsx` to remove `Blog`, make `Case Studies` open the existing `/Case study/APEX_Logistics_Case_Study.pdf` file in a new tab, and turn `Documentation` plus `API` into active internal links.
   Added `src/app/resources/documentation/page.tsx` and `src/app/resources/api/page.tsx`, both reusing `src/components/ComingSoonPage.tsx` so those two destinations open normally and display `cooming soon`.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

116. Added two large looping `APEX LOGISTICS` ticker bands to the footer.
   Updated `src/components/Footer.tsx` to render one ticker strip above the footer content and another below it, each repeating `APEX LOGISTICS` across duplicated marquee tracks for a seamless loop.
   Updated `src/components/Footer.module.css` to style the new bands with oversized headline typography, soft gold low-contrast text, framed borders, and a continuous right-to-left marquee animation that fits the site's existing dark footer language.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

117. Blended the footer ticker into the footer layout and moved the lower strip above the copyright row.
   Updated `src/components/Footer.tsx` so the lower `APEX LOGISTICS` marquee now sits inside the footer content area, directly above the `© ... All rights reserved.` row instead of dropping below the footer.
   Updated `src/components/Footer.module.css` to remove the ticker band borders and separate framed-strip treatment, reducing the contrast so both marquees read as part of the footer itself rather than detached bars.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

118. Restored the lower footer ticker to full-width while keeping it visually integrated with the footer.
   Updated `src/components/Footer.tsx` to move the lower `APEX LOGISTICS` marquee back outside the constrained footer container so it spans the full viewport width like the upper ticker, while still sitting directly under the footer content.
   Updated `src/components/Footer.module.css` to keep the lower ticker flush with the footer content using a simple top margin instead of the previous contained placement.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

119. Moved the lower footer ticker above the copyright row while keeping it full-width.
   Updated `src/components/Footer.tsx` to place the lower `APEX LOGISTICS` marquee immediately after the footer divider and before the bottom copyright/social row.
   Updated `src/components/Footer.module.css` so the lower ticker now breaks out of the constrained container with full viewport width using a centered `100vw` layout offset, while keeping the tighter spacing above the copyright line.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

120. Removed the visible line above the lower footer ticker.
   Updated `src/components/Footer.module.css` to eliminate the extra divider spacing above the lower `APEX LOGISTICS` marquee, removing the visible horizontal line that was making the strip feel unnecessarily separated.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

121. Removed the remaining visible lines above both footer ticker strips.
   Updated `src/components/Footer.module.css` to remove the footer's top border and disable the standalone divider element, clearing the residual horizontal lines that were still appearing above the upper and lower `APEX LOGISTICS` marquees.
   Verified with `npm run lint` and `npm run build`; lint passed with the existing warnings only, and the production build completed successfully.

122. Updated the shared link preview metadata to use the hero image instead of the default icon.
   Updated `src/app/layout.tsx` to set `metadataBase`, add a full Open Graph image configuration pointing to `/images/hero-bg.webp`, and add a matching large-image Twitter card so shared links can display the hero-style visual preview.
   Verification could not be completed in the current environment because `npm run lint` and `npm run build` could not find the local `eslint` and `next` executables.

123. Swapped the shared link preview image to the uploaded hero screenshot.
   Updated `src/app/layout.tsx` so the Open Graph and Twitter metadata now point to `/images/Screenshot 2026-04-24 185557.png`, using the screenshot's actual dimensions for a more accurate shared-link preview.
   Verification could not be completed in the current environment because `npm run lint` and `npm run build` could not find the local `eslint` and `next` executables.
