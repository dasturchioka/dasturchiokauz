<script setup lang="ts">
// Floating screenshot that follows the pointer over any [data-preview] element.
// Desktop pointers only; keyboard focus anchors it beside the focused element.
const src = ref("");
const alt = ref("");
const visible = ref(false);
const el = ref<HTMLElement | null>(null);

let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
let reduced = false;
let cleanup = () => {};

const W = 320;
const H = 200;

// Keep the preview in the right gutter, clear of the text being read.
// When the gutter is too narrow, drop it below the pointer's line instead.
function place(px: number, py: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const col = document.querySelector("[data-column]")?.getBoundingClientRect();
  const gutterX = (col ? col.right : px) + 24;
  if (gutterX + W <= vw - 12) {
    tx = gutterX;
    ty = Math.min(Math.max(py - H / 2, 12), vh - H - 12);
  } else {
    tx = Math.min(Math.max(px - W / 2, 12), vw - W - 12);
    ty = py + 28 + H <= vh - 12 ? py + 28 : py - H - 28;
  }
}

function tick() {
  const k = reduced ? 1 : 0.18;
  x += (tx - x) * k;
  y += (ty - y) * k;
  if (el.value) el.value.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) raf = requestAnimationFrame(tick);
  else raf = 0;
}

function kick() {
  if (!raf) raf = requestAnimationFrame(tick);
}

function show(target: HTMLElement) {
  const next = target.dataset.preview || "";
  if (!visible.value) {
    x = tx;
    y = ty;
  }
  src.value = next;
  alt.value = target.dataset.previewAlt || "";
  visible.value = true;
  kick();
}

function hide() {
  visible.value = false;
}

onMounted(() => {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine.matches) return;

  const find = (e: Event) => (e.target as HTMLElement | null)?.closest?.("[data-preview]") as HTMLElement | null;

  const onOver = (e: PointerEvent) => {
    const t = find(e);
    if (!t) return;
    place(e.clientX, e.clientY);
    show(t);
  };
  const onMove = (e: PointerEvent) => {
    if (!visible.value) return;
    place(e.clientX, e.clientY);
    kick();
  };
  const onOut = (e: PointerEvent) => {
    const t = find(e);
    const to = (e.relatedTarget as HTMLElement | null)?.closest?.("[data-preview]");
    if (t && t !== to) hide();
  };
  const onFocus = (e: FocusEvent) => {
    const t = find(e);
    if (!t || !t.matches(":focus-visible")) return;
    const r = t.getBoundingClientRect();
    place(r.left + r.width / 2, r.top + r.height / 2);
    show(t);
  };
  const onBlur = () => hide();

  document.addEventListener("pointerover", onOver);
  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerout", onOut);
  document.addEventListener("focusin", onFocus);
  document.addEventListener("focusout", onBlur);
  window.addEventListener("scroll", hide, { passive: true });

  cleanup = () => {
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerout", onOut);
    document.removeEventListener("focusin", onFocus);
    document.removeEventListener("focusout", onBlur);
    window.removeEventListener("scroll", hide);
    cancelAnimationFrame(raf);
  };
});

onBeforeUnmount(() => cleanup());
</script>

<template>
  <div
    ref="el"
    class="pointer-events-none fixed left-0 top-0 z-50 hidden w-[320px] md:block"
    aria-hidden="true"
  >
    <div
      class="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_18px_40px_-12px_rgb(22_22_26/0.28)] transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      :class="visible ? 'scale-100 opacity-100 blur-0' : 'scale-95 opacity-0 blur-[2px]'"
    >
      <img v-if="src" :src="src" :alt="alt" width="320" height="200" class="block h-[200px] w-[320px] object-cover" />
    </div>
  </div>
</template>
