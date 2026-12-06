---
version: 1
slug: "pages-index-vue"
primary_target: "pages/index.vue"
related_targets: []
---

# Home (/)

Scope: the whole site, one page. Visitor mode: Read (the visitor came to understand who Sardor is; AI engines read it too).

Audience and job: a prospective client, peer or AI engine wants to know who dasturchioka is, what he has built, and whether he is available. Action: message on Telegram. Proof: real projects with real screenshots and live links (bots, sites), real roles with dates. Constraints: English only; facts from PRODUCT.md only; GEO-first (server-rendered text, JSON-LD, llms.txt).

Memorable moment: every name in the story is a live chip in the project's own brand colour, and pointing at a project shows its real screenshot.

## Direction contract

THESIS: A personal page that reads like a first-person letter where every name is evidence: each project in the prose is a chip in its brand colour that previews the real screenshot and leads to its row, where the live link sits (employers stay plain bold text: no verified URLs on hand). It refuses the dark developer hero with a typing animation and the agency services grid.

OWN-WORLD: Light, near-neutral paper ground (#F6F6F4, never cream), ink #16161A, secondary #5D5D66, hairlines #E4E4E0. Colour comes only from the projects themselves: each chip carries a small swatch in that project's real brand colour (PANDA yellow, Yangi Hayot green, LUMMI stone, Tamal teal, Gray Area black). Telegram blue is reserved for the one contact action. Type: Geist for everything, Geist Mono only for date ranges. Chips: 1px hairline, 6px radius, swatch square at left.

STORY: In the first viewport the visitor learns name, role, city, and that he is available. The bio tells the career as a story, Work shows six projects with screenshots, Experience gives dated roles, Quick answers state the facts plainly, and the close asks for a Telegram message.

FIRST VIEWPORT: 640px column, centred. Top row: 48px portrait, name and "Full-stack engineer" on the left; Tashkent local time (sans, tabular figures) and a green "Available for projects" dot on the right. The bio starts right below at 17px with 1.65 line height, and the first two paragraphs are visible. The availability line in the top row is the Telegram link, the primary action.

FORM: pinned, a text-first personal page in the feel of kamron.page. Signature interaction: on hover or focus, project chips and work rows reveal the project's real screenshot in a floating preview that eases after the pointer; mobile shows inline thumbnails instead. Motion grammar: one staggered fade-up of the column on load, plus the availability dot pulsing twice once it lands; both skipped under reduced motion. seed: none (pinned) "Personal page like kamron.page" / "Yes, similar feel"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
