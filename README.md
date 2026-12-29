# ProcureCon 2026: Homepage Rebrand

A portfolio copy of the ProcureCon brand homepage that I rebranded in WBR's in-house CMS (ECO Admin). It's based on the [ProcureCon rebrand site](https://pconrebrand.wbresearch.com/), the master site where I build the brand's styles and page sections before they go out to each ProcureCon event. For this copy I moved it onto the Bootstrap 5 ECO2 template and upgraded it to Bootstrap 5.3.8.

The page is static. Links point to `#`, and there are no forms or tracking scripts.

## What's mine and what isn't

On the live site, the CMS controls everything outside the content containers inside `#sb-page-content`: the header, nav, footer and their markup and classes. Only the content area was mine to build.

This copy shows the content area (`#eco-content`) inside the **Bootstrap 5 ECO2 template** that my colleague [Joshua Vining](https://github.com/jvining) is building for WBR event sites. That template supplies the shell (`#eco-header`, `#eco-primary-nav`, `#eco-footer`, the cross-event modal), restyled with the ProcureCon brand.

| Area | Source |
| --- | --- |
| `#eco-content` (all homepage sections) | My CMS build, converted from Bootstrap 4 to 5 |
| Header, nav, footer layout | Bootstrap 5 ECO2 template (Joshua Vining) |
| `css/style.css` | Bootstrap 5 ECO2 template (Joshua Vining), with my primary nav restructure. Combines the template's `base.css` and `logo-dual-img.css`. |
| `css/procurecon.css`, `css/event.css` | Mine |
| `js/scripts.js` | Bootstrap 5 ECO2 template: on-scroll nav, footer sponsor carousel |
| `js/event.js` | Mine: testimonial heights |

## CSS layers

The stylesheets follow the same layers the CMS uses:

1. `css/style.css`: template base styles and nav overrides, shared by every event (the CMS's `style.css`)
2. `css/procurecon.css`: the ProcureCon brand master, shared by every ProcureCon event. Ported from the CMS brand sheet to the template's `#eco-*` selectors. It also holds the homepage section styles, which the CMS build kept in inline `<style>` blocks.
3. `css/event.css`: one event's colours, gradients and logo, the CMS's per-event sheet. This copy uses the ProcureCon East theme, the master site's default. Restyling the page for another ProcureCon event means swapping this file and the logo images.

## Content changes from the master site

The master site is a demo, so parts of it are placeholder content. For this copy I:

- Left out the test header, the repeated register banners, and the spare versions of the statistics and Coming Soon sections
- Used ProcureCon East's 2026 dates and venue in place of the placeholder ones, and matched the "days of networking" figure to them
- Replaced the placeholder agenda. The schedule is sample content, using session titles from the page's "This Year's Focus" section.
- Reworded the "Who Attended" copy, which described a different ProcureCon event, and used the page's 70:30 attendee ratio in its chart. The other figures in that section are the master site's demo data.

## Bootstrap 4 to 5 changes

- Utility classes: `ml-*`/`mr-*`/`pl-*`/`pr-*` became `ms-*`/`me-*`/`ps-*`/`pe-*`; `font-weight-*` became `fw-*`; `no-gutters` became `g-0`; `btn-block` became `w-100`
- Column padding overrides (`px-md-1`, `pl-md-0`) became gutter classes (`gx-2`, `g-1`), so section edges line up
- `data-toggle`/`data-target`/`data-parent`/`data-slide` became `data-bs-*`
- The carousels no longer use `data-ride` + `data-interval="false"`. In Bootstrap 5 that combination cycles slides continuously, so the attributes are omitted.
- Tab triggers and carousel controls are `<button>` elements instead of anchors
- Inline styles were moved to classes, using Bootstrap helpers where they exist (`object-fit-cover`)
- Each event tile's colours are CSS variables on one shared component

## Fonts and assets

- The live site loads its fonts from a Typekit kit, so this copy uses close matches from Google Fonts: Hanken Grotesk (for Komet), Red Hat Display (for Niveau Grotesk) and Archivo Narrow (for Proxima Nova Condensed)
- Photography, logos and the community video are stored in the repo. The hero video streams from the live site, with a poster image in the repo as a fallback.
- Bootstrap 5.3.8, jQuery 3.7.1, Slick 1.8.1 and Font Awesome Free 7.3.1 load from cdnjs, pinned to exact versions with SRI hashes. Country flags load from flag-icons 7.2.3 on jsDelivr.

## Running locally

Any static server works:

```sh
python3 -m http.server
```

Then open <http://localhost:8000>.

---

ProcureCon and WBR names, logos, photography and copy belong to Worldwide Business Research. Attendee and sponsor logos belong to their owners. This copy is shown here as a portfolio piece.
