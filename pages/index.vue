<script setup lang="ts">
import { site, person, place, projects, orgs, services, experience, stack, faq } from "~/lib/profile";

const p = Object.fromEntries(projects.map((x) => [x.id, x]));

const title = "Sardor Aminov (dasturchioka) · Full-stack engineer in Tashkent";
const ogImage = `${site.url}/images/og.jpg`;

// Local time in Tashkent, rendered on the client only (SSR output is cached).
const now = ref<string | null>(null);
let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: person.timeZone,
  });
  const set = () => (now.value = fmt.format(new Date()));
  set();
  timer = setInterval(set, 15_000);
});
onBeforeUnmount(() => clearInterval(timer));

const personLd = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: person.name,
  alternateName: person.handle,
  url: site.url,
  image: `${site.url}${person.image}`,
  jobTitle: person.role,
  description: person.summary,
  homeLocation: { "@type": "Place", name: `${person.hometown}, Uzbekistan` },
  address: {
    "@type": "PostalAddress",
    addressLocality: person.city,
    addressCountry: person.countryCode,
  },
  worksFor: { "@type": "Organization", name: "Reveo AI" },
  knowsLanguage: ["en", "uz", "ru"],
  knowsAbout: [
    "Full-stack development",
    "ERP systems",
    "Telegram bots",
    "Telegram Mini Apps",
    "React",
    "React Native",
    "Vue",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "AI features",
  ],
  sameAs: Object.values(person.links),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#page`,
      url: site.url,
      name: title,
      dateModified: site.updated,
      inLanguage: "en",
      mainEntity: { "@id": `${site.url}/#person` },
    },
    personLd,
    {
      "@type": "ItemList",
      name: "Projects by Sardor Aminov",
      itemListElement: projects.map((x, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: x.name,
          description: x.line,
          image: `${site.url}${x.image}`,
          ...(x.url ? { url: x.url } : {}),
          creator: { "@id": `${site.url}/#person` },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

useHead({
  title,
  link: [
    { rel: "canonical", href: site.url },
    { rel: "preload", href: "/fonts/geist/Geist-latin.woff2", as: "font", type: "font/woff2", crossorigin: "" },
  ],
  meta: [
    { name: "description", content: person.summary },
    { name: "author", content: person.name },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:type", content: "profile" },
    { property: "og:title", content: title },
    { property: "og:description", content: person.summary },
    { property: "og:url", content: site.url },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "profile:first_name", content: "Sardor" },
    { property: "profile:last_name", content: "Aminov" },
    { property: "profile:username", content: person.handle },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: person.summary },
    { name: "twitter:image", content: ogImage },
  ],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(jsonLd) }],
});
</script>

<template>
  <main data-column class="mx-auto max-w-[660px] px-5 pb-20 pt-12 sm:pt-20">
    <!-- Masthead -->
    <header class="settle flex items-center gap-4" style="--i: 0">
      <img
        :src="person.image"
        :alt="`Portrait of ${person.name}`"
        width="52"
        height="52"
        fetchpriority="high"
        class="size-[52px] shrink-0 rounded-full object-cover grayscale-[15%]"
      />
      <div class="min-w-0 flex-1">
        <h1 class="text-[17px] font-semibold leading-tight tracking-[-0.01em]">{{ person.name }}</h1>
        <p class="text-[15px] leading-snug text-soft">{{ person.role }}</p>
        <a
          v-if="person.available"
          :href="person.links.telegram"
          target="_blank"
          rel="noopener"
          class="prose-link mt-0.5 hidden items-center gap-2 text-[13px] text-ink sm:inline-flex"
        ><span class="live-dot" aria-hidden="true" />Available for projects</a>
      </div>
      <div class="flex shrink-0 items-center gap-3">
        <div class="hidden text-right leading-snug sm:block">
          <p class="text-[14px] text-ink">{{ place.label }}</p>
          <p class="text-[12.5px] text-soft tabular-nums">
            {{ place.lat.toFixed(2) }}°N {{ place.lon.toFixed(2) }}°E · <ClientOnly fallback="UTC+5">{{ now }}</ClientOnly>
          </p>
        </div>
        <img
          src="/images/chorsu.svg"
          alt="The dome of Chorsu Bazaar in Tashkent"
          width="58"
          height="42"
          class="h-[42px] w-[58px] shrink-0"
        />
      </div>
    </header>

    <a
      v-if="person.available"
      :href="person.links.telegram"
      target="_blank"
      rel="noopener"
      class="settle prose-link mt-4 inline-flex items-center gap-2 text-[13px] text-ink sm:hidden"
      style="--i: 1"
    ><span class="live-dot" aria-hidden="true" />Available for projects</a>

    <!-- Story -->
    <section aria-label="About" class="mt-10 space-y-5 text-[17px] leading-[1.68] text-ink/90 sm:mt-12">
      <p class="settle" style="--i: 1">
        I'm <strong class="font-semibold text-ink">Sardor Aminov</strong>, from <Chip label="Khorezm" tone="orange" glyph="home" />, the home of al-Khwarizmi, whose name literally means
        "the one from Khorezm". The word <strong class="font-semibold text-ink">"algorithm"</strong> comes from him, so
        writing code feels a bit like the family trade. These days I'm based in
        <Chip label="Tashkent" tone="teal" glyph="pin" />, building full-stack software since
        <Chip :label="String(person.since)" tone="amber" glyph="calendar" />.
      </p>
      <p class="settle" style="--i: 2">
        Most businesses don't need a team of ten to get their product built. They need one person who understands
        the problem and ships the whole thing: design, web and mobile apps, backend, payments and deployment.
        That's what I do, and you talk to me the whole way through.
      </p>
      <p class="settle" style="--i: 3">
        Right now I'm an engineer at <OrgChip :org="orgs.reveo" />. I built two things there from scratch: its
        authentication system, and an AI that writes naturally in a local Uzbek dialect, where general-purpose
        models sound foreign. Now I'm bringing Reveo's products together into one platform. On the side, I'm the solo CTO of
        <ProjectChip :project="p.panda" />, building everything an EV car service runs on.
      </p>
      <p class="settle" style="--i: 4">
        Since 2021 I've built for clients in Uzbekistan, the US and Europe, and every one of them found me through
        someone who knew my work. A live-music platform for a US agency, <ProjectChip :project="p['gray-area']" />.
        A perfume shop that lives inside Telegram, <ProjectChip :project="p.lummi" />, and a sales bot for a housing
        developer, <ProjectChip :project="p['yangi-hayot']" />. The platform that runs
        <ProjectChip :project="p.tamal" />. An <ProjectChip :project="p.ielts" label="IELTS exam platform" /> where
        hundreds of students sit mock tests. At <OrgChip :org="orgs.uzcosmos" />, Uzbekistan's space agency, I built
        GIS tools that map the quality of farmland.
      </p>
      <p class="settle" style="--i: 5">
        Not everything worked. My own product, <OrgChip :org="orgs.numex" />, a personal finance app with voice
        input built in Flutter and Go, never took off. It taught me more than most projects that did.
      </p>
      <p class="settle" style="--i: 6">
        I've <Chip label="taught" tone="violet" glyph="cap" /> too, mentoring programming students at
        <OrgChip :org="orgs.coddy" /> in Tashkent and, before that, at <OrgChip :org="orgs.datatalim" /> in Urgench.
        Teaching is how I learned to explain technical decisions in plain words, which matters when you're the one
        paying for them.
      </p>
      <p class="settle" style="--i: 7">
        I'm taking on freelance projects. Tell me how your business works today and what slows it down, and I'll tell
        you plainly what I'd build.
      </p>

      <nav aria-label="Contact" class="settle flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[15px]" style="--i: 8">
        <a
          :href="person.links.telegram"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 rounded-[8px] bg-telegram px-3.5 py-2 font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#125d8a] active:translate-y-px"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="size-4" aria-hidden="true">
            <path d="M9.78 18.65l.28-4.23 7.68-6.93c.34-.31-.07-.46-.52-.19L7.74 13.3l-4.1-1.28c-.88-.28-.9-.88.2-1.32L19.8 4.55c.73-.33 1.43.18 1.15 1.3L18.23 18.65c-.19.91-.74 1.13-1.5.71l-4.14-3.06-1.99 1.94c-.23.23-.42.41-.82.41z" />
          </svg>
          Message on Telegram
        </a>
        <span class="inline-flex gap-x-5 whitespace-nowrap">
          <a :href="person.links.linkedin" target="_blank" rel="noopener me" class="prose-link text-soft hover:text-ink">LinkedIn</a>
          <a :href="person.links.github" target="_blank" rel="noopener me" class="prose-link text-soft hover:text-ink">GitHub</a>
        </span>
      </nav>
    </section>

    <!-- Services -->
    <section aria-labelledby="build-h" class="mt-20">
      <h2 id="build-h" class="text-[15px] font-semibold tracking-[-0.005em]">What I can build for you</h2>
      <dl class="mt-4 space-y-5">
        <div v-for="sv in services" :key="sv.title">
          <dt class="text-[16px] font-medium">{{ sv.title }}</dt>
          <dd class="mt-1 text-[15px] leading-[1.6] text-soft">
            {{ sv.line }}
            <span v-if="sv.proof.length" class="ml-0.5 whitespace-nowrap text-ink">
              See <template v-for="(id, k) in sv.proof" :key="id"><ProjectChip :project="p[id]" /><template v-if="k < sv.proof.length - 1"> and </template></template>.
            </span>
          </dd>
        </div>
      </dl>
    </section>

    <!-- Work -->
    <section id="work" aria-labelledby="work-h" class="mt-20">
      <h2 id="work-h" class="text-[15px] font-semibold tracking-[-0.005em]">Work</h2>
      <ol class="mt-4 divide-y divide-line border-y border-line">
        <li v-for="x in projects" :id="`work-${x.id}`" :key="x.id" class="scroll-mt-24">
          <article
            class="group grid grid-cols-[96px_1fr] gap-4 py-4 sm:grid-cols-[112px_1fr]"
            :data-preview="x.image"
            :data-preview-alt="x.alt"
          >
            <img
              :src="x.thumb"
              :alt="x.alt"
              width="112"
              height="70"
              loading="lazy"
              class="aspect-[1.6] w-full rounded-[6px] border border-line object-cover transition-[border-color,filter] duration-200 ease-out group-hover:border-[#b9b9b3] group-hover:brightness-[1.03]"
            />
            <div class="min-w-0">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="flex items-center gap-2 text-[16px] font-semibold">
                  <img :src="x.icon" alt="" width="18" height="18" class="size-[18px] rounded-[4px] object-contain" />{{ x.name }}
                </h3>
                <span v-if="x.year" class="shrink-0 text-[12px] text-soft"><span class="font-mono">{{ x.year.split(",")[0] }}</span>{{ x.year.includes(",") ? "," + x.year.split(",").slice(1).join(",") : "" }}</span>
              </div>
              <p class="mt-1 text-[15px] leading-[1.55] text-soft">{{ x.line }}</p>
              <p class="mt-1.5 flex flex-wrap items-center gap-x-3 text-[13px] text-soft">
                <span>{{ x.kind }}</span>
                <a v-if="x.url" :href="x.url" target="_blank" rel="noopener" class="prose-link text-ink">{{ x.urlLabel }}</a>
                <NuxtLink v-if="x.caseStudy" :to="x.caseStudy" class="prose-link font-medium text-ink">Read the case study →</NuxtLink>
              </p>
            </div>
          </article>
        </li>
      </ol>
    </section>

    <!-- Experience -->
    <section aria-labelledby="exp-h" class="mt-16">
      <h2 id="exp-h" class="text-[15px] font-semibold tracking-[-0.005em]">Experience</h2>
      <ol class="mt-4 space-y-3">
        <li v-for="e in experience" :key="e.org + e.when" class="grid grid-cols-1 gap-x-4 sm:grid-cols-[1fr_auto]">
          <p class="text-[15px]">
            <span class="font-medium">{{ e.role }}</span>
            <span class="text-soft"> · </span><OrgChip v-if="e.org" :org="e.org" /><span v-else class="text-soft">{{ e.note }}</span>
          </p>
          <p class="text-[13px] leading-[1.9] text-soft"><span class="font-mono text-[12.5px] tabular-nums">{{ e.when }}</span> · {{ e.where }}</p>
        </li>
      </ol>
    </section>

    <!-- Stack -->
    <section aria-labelledby="stack-h" class="mt-16">
      <h2 id="stack-h" class="text-[15px] font-semibold tracking-[-0.005em]">Stack</h2>
      <div class="mt-4 flex flex-col gap-5">
        <div v-for="g in stack" :key="g.group">
          <h3 class="mb-2 text-[14px] font-medium text-soft">{{ g.group }}</h3>
          <ul class="flex flex-wrap gap-2">
            <li v-for="t in g.items" :key="t.name">
              <span class="stack-item">
                <img :src="t.icon" alt="" width="16" height="16" loading="lazy" class="size-4 shrink-0 object-contain" />
                <span>{{ t.name }}</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Quick answers -->
    <section aria-labelledby="faq-h" class="mt-16">
      <h2 id="faq-h" class="text-[15px] font-semibold tracking-[-0.005em]">Quick answers</h2>
      <dl class="mt-4 space-y-5">
        <div v-for="f in faq" :key="f.q">
          <dt class="text-[15px] font-medium">{{ f.q }}</dt>
          <dd class="mt-1 text-[15px] leading-[1.6] text-soft">{{ f.a }}</dd>
        </div>
      </dl>
    </section>

    <!-- Close -->
    <footer class="mt-20 border-t border-line pt-10">
      <p class="text-[26px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[30px]">
        Have something to build?
        <a :href="person.links.telegram" target="_blank" rel="noopener" class="text-telegram underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[2.5px]">Tell me on Telegram.</a>
      </p>
      <p class="mt-8 flex flex-wrap gap-x-4 text-[13px] text-soft">
        <span>© 2026 {{ person.name }}</span>
        <span>Updated <time :datetime="site.updated">December 2026</time></span>
      </p>
    </footer>

    <WorkPreview />
  </main>
</template>
