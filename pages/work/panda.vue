<script setup lang="ts">
import { site, person } from "~/lib/profile";

// Case study. Every number here comes from the PANDA repository (counted 2026-12-06).
const url = `${site.url}/work/panda`;
const title = "PANDA: an ERP for an EV car service, built by one engineer · Sardor Aminov";
const description =
  "How Sardor Aminov (dasturchioka) is building PANDA, the ERP, staff app, client app and Telegram Mini App for a two-branch EV and hybrid car service in Tashkent, alone, as its CTO.";

const facts = [
  { k: "Client", v: "PANDA Auto Service, an EV and hybrid car service with two branches in Tashkent" },
  { k: "Role", v: "CTO. Sole engineer and designer" },
  { k: "Timeline", v: "Since November 2026, in progress" },
  { k: "Stack", v: "TypeScript, Node (Hono, oRPC), PostgreSQL (Drizzle), React, Expo, Telegram Mini App" },
];

const numbers = [
  { n: "5", l: "apps in one codebase: admin ERP, API, staff app, client app, Telegram Mini App" },
  { n: "17", l: "API modules, from booking and work orders to payments, cash close and payroll" },
  { n: "34", l: "PostgreSQL tables, built up over 25 migrations" },
  { n: "5", l: "staff roles, each seeing only its own branch, orders and pay" },
  { n: "136", l: "test files, run against a real PostgreSQL database" },
  { n: "204", l: "commits, every one of them mine" },
];

const decisions = [
  {
    t: "One language for the whole system",
    d: "The spec named Go for the API and Flutter for the apps. When the team shrank to just me, I moved every part to TypeScript. One typecheck now covers the API and every app, so a change to the API shows me every screen it breaks before anything ships.",
  },
  {
    t: "Three kinds of order that meet in one place",
    d: "A workshop job, a roadside SOS call and a parts-shop order each have their own lifecycle, so they are three separate records. Money and the car's service history meet on the work order, which keeps the history honest and stops a part from being charged twice.",
  },
  {
    t: "A booking is already a work order",
    d: "An online booking becomes a work order the moment it's made, and the booking is just its time slot. One visit has one timeline and one set of notifications, and no-shows can be counted per customer.",
  },
  {
    t: "Sign-in that can be switched off instantly",
    d: "Staff and customers sign in differently: staff with a password, customers through Telegram. I wrote a small session system instead of using tokens that can't be revoked, so disabling a staff member takes effect on their very next request.",
  },
];

const shots = [
  { src: "/images/work/panda/3-admin.webp", alt: "PANDA admin dashboard design: revenue, open orders and recent work orders" },
  { src: "/images/work/panda/1-client.webp", alt: "PANDA client app designs: the customer's car, live repair status and battery health" },
  { src: "/images/work/panda/2-shop-staff.webp", alt: "PANDA staff app designs: work order list, part details and an order's line items" },
  { src: "/images/work/panda/4-tablet.webp", alt: "PANDA staff app on a tablet: order list beside an open work order" },
];

useHead({
  title,
  link: [{ rel: "canonical", href: url }],
  meta: [
    { name: "description", content: description },
    { property: "og:type", content: "article" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${site.url}/images/work/panda.webp` },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "PANDA: an ERP for an EV car service, built by one engineer",
        description,
        url,
        image: `${site.url}/images/work/panda/3-admin.webp`,
        dateModified: site.updated,
        inLanguage: "en",
        author: { "@type": "Person", "@id": `${site.url}/#person`, name: person.name, url: site.url },
        about: { "@type": "SoftwareApplication", name: "PANDA", applicationCategory: "BusinessApplication" },
      }),
    },
  ],
});
</script>

<template>
  <main data-column class="mx-auto max-w-[660px] px-5 pb-20 pt-12 sm:pt-20">
    <NuxtLink to="/" class="prose-link text-[14px] text-soft hover:text-ink">← {{ person.name }}</NuxtLink>

    <header class="mt-8">
      <p class="flex items-center gap-2 text-[14px] text-soft">
        <img src="/icons/org/panda.webp" alt="" width="18" height="18" class="size-[18px] rounded-[4px]" />
        Case study
      </p>
      <h1 class="mt-3 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-balance sm:text-[36px]">
        An ERP for an EV car service, built by one engineer
      </h1>
      <p class="mt-4 text-[17px] leading-[1.68] text-ink/90">
        PANDA runs a two-branch EV and hybrid car service in Tashkent: the ERP its staff work in, the apps its
        mechanics carry, and the app and Telegram Mini App its customers use. I'm its CTO, and I'm building all of it
        myself.
      </p>
      <dl class="mt-8 grid gap-x-6 gap-y-3 border-y border-line py-5 sm:grid-cols-[120px_1fr]">
        <template v-for="f in facts" :key="f.k">
          <dt class="text-[14px] text-soft">{{ f.k }}</dt>
          <dd class="-mt-2 text-[15px] sm:mt-0">{{ f.v }}</dd>
        </template>
      </dl>
    </header>

    <figure class="mt-10">
      <img :src="shots[0].src" :alt="shots[0].alt" width="1280" height="800" class="w-full rounded-[10px] border border-line" />
      <figcaption class="mt-2 text-[13px] text-soft">The admin ERP: the day's revenue, open orders and every work order in one place.</figcaption>
    </figure>

    <section aria-labelledby="problem-h" class="mt-14">
      <h2 id="problem-h" class="text-[20px] font-semibold tracking-[-0.01em]">The problem</h2>
      <div class="mt-3 space-y-4 text-[17px] leading-[1.68] text-ink/90">
        <p>
          The workshop wanted one system for the whole business: bookings, the jobs in the bays, roadside SOS calls, a
          parts shop, payments through Payme and Click, closing the cash desk, and paying mechanics, across two branches
          and in both Uzbek and Russian.
        </p>
        <p>
          Customers should book and follow their car's repair from Telegram or an app. Staff should run their day from
          their phones, and each of them should see only what their role allows: an operator their own branch, a
          mechanic only their own jobs and pay.
        </p>
      </div>
    </section>

    <section aria-labelledby="numbers-h" class="mt-14">
      <h2 id="numbers-h" class="text-[20px] font-semibold tracking-[-0.01em]">What's built so far</h2>
      <ul class="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <li v-for="x in numbers" :key="x.l" class="flex items-baseline gap-3">
          <span class="w-12 shrink-0 text-[26px] font-semibold tabular-nums tracking-[-0.02em]">{{ x.n }}</span>
          <span class="text-[15px] leading-[1.5] text-soft">{{ x.l }}</span>
        </li>
      </ul>
      <p class="mt-6 text-[15px] leading-[1.6] text-soft">
        Money is kept in whole tiyin from the database to the screen, so totals never drift by a rounding error.
        Reports and cash-desk closing follow the business day in Tashkent time, and an audit log records who changed what.
      </p>
    </section>

    <figure class="mt-12">
      <img :src="shots[1].src" :alt="shots[1].alt" width="1280" height="800" loading="lazy" class="w-full rounded-[10px] border border-line" />
      <figcaption class="mt-2 text-[13px] text-soft">The client app: the customer's car, its live repair status and battery health.</figcaption>
    </figure>

    <section aria-labelledby="decisions-h" class="mt-14">
      <h2 id="decisions-h" class="text-[20px] font-semibold tracking-[-0.01em]">Decisions that shaped it</h2>
      <dl class="mt-4 space-y-6">
        <div v-for="d in decisions" :key="d.t">
          <dt class="text-[16px] font-medium">{{ d.t }}</dt>
          <dd class="mt-1 text-[15px] leading-[1.6] text-soft">{{ d.d }}</dd>
        </div>
      </dl>
    </section>

    <div class="mt-12 grid gap-4 sm:grid-cols-2">
      <figure v-for="s in shots.slice(2)" :key="s.src">
        <img :src="s.src" :alt="s.alt" width="1280" height="800" loading="lazy" class="w-full rounded-[10px] border border-line" />
      </figure>
    </div>
    <p class="mt-2 text-[13px] text-soft">The staff app, on a phone and on a tablet: orders, parts and a work order's lines.</p>

    <section aria-labelledby="status-h" class="mt-14">
      <h2 id="status-h" class="text-[20px] font-semibold tracking-[-0.01em]">Where it stands</h2>
      <p class="mt-3 text-[17px] leading-[1.68] text-ink/90">
        About half of the spec is done: 60 of the 129 tracked tasks are closed, as of December 2026. The spec is locked,
        every change to it is confirmed with the client in writing, and every change to the code passes typechecks, lint
        and the full test suite before it merges.
      </p>
    </section>

    <footer class="mt-16 border-t border-line pt-10">
      <p class="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-balance sm:text-[28px]">
        Need a system like this for your business?
        <a :href="person.links.telegram" target="_blank" rel="noopener" class="text-telegram underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[2.5px]">Tell me on Telegram.</a>
      </p>
      <NuxtLink to="/#work" class="prose-link mt-8 inline-block text-[14px] text-soft hover:text-ink">← All work</NuxtLink>
    </footer>
  </main>
</template>
