"use client";

import { useEffect } from "react";
import { DECORATION_SIZES } from "@/data/decorationSizes";
import { useSitePath } from "@/i18n/useSitePath";

/**
 * How far from a section's top or bottom a decoration keeps: the torn paper
 * edge is 76px at the top and 74px at the bottom, plus the 10px bobbing and
 * a clear band of 18px (its soft shading reaches past the line). On laptops
 * there is less room beside the text, so 50px (the torn line is 26px in), as
 * the treatment pages have there.
 */
const wide = () => window.innerWidth >= 1700;
const topClear = () => (wide() ? 104 : 50);
const bottomClear = () => (wide() ? 104 : 50);

/**
 * The pictures behind the files: several files hold the same photo (the spa
 * tray is three files, the pink flowers two, the bowl two ...). Anything not
 * listed is its own picture (the leaves).
 */
const PICTURE: Record<string, string> = {
  "pricing-three-shape-right.webp": "tray",
  "package-shape-right.webp": "tray",
  "testimonial-two-shape-right.webp": "tray",
  "package-four-shape-left.webp": "towel",
  "service-shape-left.webp": "towel",
  "feature-six-shape.webp": "flowers",
  "service-four-shape-right.webp": "flowers",
  "testimonial-two-shape-left.webp": "frangipani",
  "banner-six-shape2.webp": "petals",
  "step-shape-left.webp": "bowl",
  "banner-five-shape1.webp": "bowl",
  "about-left-shape.webp": "jar",
  "mirror-left-shape.webp": "jar",
  "about-right-shape.webp": "palm",
  "banner-six-shape.png": "palm",
  "about-two-left.webp": "fern",
  "banner-three-shape.png": "fern",
  "service-shape-right.webp": "leaf-single",
  // the faint line drawings: lie behind the text on purpose, never repeated or used as a swap
  "about-two-right.png": "ghost-stones",
  "about-three-shape.png": "ghost-stones",
  "banner-three-shape2.png": "ghost-flower",
  "ghost-leaves.webp": "ghost-leaves",
};

type Side = "L" | "R" | "any";
/**
 * What a twin is swapped for, best first; `side` is the edge the file is cut flat on. Not the jar
 * and brush: its soft white halo shows on the paper background.
 */
const SWAPS: { id: string; src: string; side: Side }[] = [
  { id: "frangipani", src: "/images/shape/testimonial-two-shape-left.webp", side: "L" },
  { id: "flowers", src: "/images/shape/feature-six-shape.webp", side: "any" },
  { id: "petals", src: "/images/shape/banner-six-shape2.webp", side: "any" },
  { id: "tray", src: "/images/shape/pricing-three-shape-right.webp", side: "R" },
  { id: "towel", src: "/images/shape/service-shape-left.webp", side: "L" },
  { id: "palm", src: "/images/shape/about-right-shape.webp", side: "R" },
  { id: "bowl", src: "/images/shape/step-shape-left.webp", side: "L" },
  { id: "leaf-single", src: "/images/shape/service-shape-right.webp", side: "R" },
  { id: "fern", src: "/images/shape/about-two-left.webp", side: "L" },
  ...["3a", "6a", "8a", "9a", "11a", "12a", "13a", "2a", "1a-v2", "10a", "4a", "7a", "5a"].map((n) => ({
    id: `${n}.webp`,
    src: `/images/shape/leaf/${n}.webp`,
    side: "L" as Side,
  })),
];

/** The file a src names, without a "#off" (a decoration a page leaves out, decorations.css). */
const fileOf = (src: string) => (src.split("/").pop() ?? src).split("#")[0];
const pictureOf = (src: string) => PICTURE[fileOf(src)] ?? fileOf(src);

/**
 * True when the decoration's own wrappers turn it over (the leaves on the right do). Not the
 * image itself: its flip is ours, and reading it back made the next run undo it.
 */
function mirrored(shape: HTMLElement) {
  return [shape, shape.firstElementChild].some((el) => {
    if (!(el instanceof HTMLElement) || el instanceof HTMLImageElement) return false;
    const cs = getComputedStyle(el);
    return /^matrix\(-/.test(cs.transform) || cs.scale.startsWith("-");
  });
}

/**
 * Gives a decoration's picture its width and height (DECORATION_SIZES), so
 * it is laid out at its size before it has loaded (the pictures load lazily)
 * and can be measured at once. CSS keeps the height automatic
 * (decorations.css): only the proportions come from these.
 */
function sizeOf(img: HTMLImageElement) {
  const size = DECORATION_SIZES[(img.getAttribute("src") ?? "").split("/images/shape/")[1] ?? ""];
  if (!size || (img.hasAttribute("width") && !img.hasAttribute("data-deco-sized"))) return size;
  if (img.getAttribute("width") !== String(size[0])) img.setAttribute("width", String(size[0]));
  if (img.getAttribute("height") !== String(size[1])) img.setAttribute("height", String(size[1]));
  img.setAttribute("data-deco-sized", "");
  return size;
}

type Box = { l: number; t: number; r: number; b: number };
/** How close to a line of text what a decoration draws may come: its bobbing range. */
const TEXT_GAP = 10;

/** How far a reveal animation has the element moved now (it ends at none). */
function revealOffset(el: Element): [number, number] {
  const reveal = el.closest("[data-reveal]");
  if (!reveal) return [0, 0];
  const m = getComputedStyle(reveal).transform.match(/^matrix\(([^)]+)\)$/);
  return m ? (m[1].split(",").slice(4).map(Number) as [number, number]) : [0, 0];
}

/** The lines of text on the page, cut to what their scrolling boxes show (a slider's hidden slides are not on screen). */
function textLines(page: HTMLElement): Box[] {
  const all: Box = { l: -Infinity, t: -Infinity, r: Infinity, b: Infinity };
  const clips = new Map<Element, Box>();
  const clipOf = (el: HTMLElement | null): Box => {
    if (!el || el === page) return all;
    const known = clips.get(el);
    if (known) return known;
    const outer = clipOf(el.parentElement);
    const cs = getComputedStyle(el);
    let box = outer;
    if (cs.overflowX !== "visible" || cs.overflowY !== "visible") {
      const r = el.getBoundingClientRect();
      box = {
        l: cs.overflowX === "visible" ? outer.l : Math.max(outer.l, r.left),
        r: cs.overflowX === "visible" ? outer.r : Math.min(outer.r, r.right),
        t: cs.overflowY === "visible" ? outer.t : Math.max(outer.t, r.top),
        b: cs.overflowY === "visible" ? outer.b : Math.min(outer.b, r.bottom),
      };
    }
    clips.set(el, box);
    return box;
  };
  const lines: Box[] = [];
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.textContent?.trim() && !n.parentElement?.closest(".shape1, .shape2, [aria-hidden='true']")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT,
  });
  const range = document.createRange();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    // Text still waiting for its reveal (ScrollReveal: transparent, 20px off) counts
    // where it will stand, so the choice is the same before and after it appears.
    if (!el?.checkVisibility({ visibilityProperty: true })) continue;
    const clip = clipOf(el);
    const [dx, dy] = revealOffset(el);
    range.selectNodeContents(n);
    for (const q of range.getClientRects()) {
      const r = { left: q.left - dx, right: q.right - dx, top: q.top - dy, bottom: q.bottom - dy };
      const box = { l: Math.max(r.left, clip.l, 0), t: Math.max(r.top, clip.t), r: Math.min(r.right, clip.r, window.innerWidth), b: Math.min(r.bottom, clip.b) };
      if (box.r - box.l > 1 && box.b - box.t > 1) lines.push(box);
    }
  }
  return lines;
}

/** What `img` draws, on screen: its picture's drawn box, turned over with it. */
function drawnBox(img: HTMLImageElement): Box | null {
  const size = sizeOf(img);
  const r = img.getBoundingClientRect();
  if (!size || r.width < 2 || r.height < 2) return null;
  const [w, h, x1, y1, x2, y2] = size;
  // Where it rests, not where an animation has it now: its bobbing (TEXT_GAP covers
  // that), and its wrapper's slide-in, which starts again whenever the decoration is
  // shown and would put it off screen while it is measured.
  let tx = 0;
  let ty = 0;
  for (let el: Element | null = img; el && !el.matches("section"); el = el.parentElement) {
    const t = getComputedStyle(el).transform;
    const m2 = t.match(/^matrix\(([^)]+)\)$/);
    const m3 = t.match(/^matrix3d\(([^)]+)\)$/);
    if (m2) {
      const v = m2[1].split(",").map(Number);
      tx += v[4];
      ty += v[5];
    } else if (m3) {
      const v = m3[1].split(",").map(Number);
      tx += v[12];
      ty += v[13];
    }
    if (el.matches(".shape1, .shape2, .balinese-massage-faq-shape")) break;
  }
  const flipped = (getComputedStyle(img).scale || "").startsWith("-") !== mirrored(img.closest<HTMLElement>(".shape1, .shape2, .balinese-massage-faq-shape") ?? img);
  const [l, rr] = flipped ? [w - x2, w - x1] : [x1, x2];
  const left = r.left - tx, top = r.top - ty;
  return { l: left + (l / w) * r.width, r: left + (rr / w) * r.width, t: top + (y1 / h) * r.height, b: top + (y2 / h) * r.height };
}

/** How much of `box` (and its bobbing range) lies on the lines of text. */
function onText(box: Box | null, lines: Box[]) {
  if (!box) return 0;
  let area = 0;
  for (const L of lines) {
    const w = Math.min(box.r + TEXT_GAP, L.r) - Math.max(box.l - TEXT_GAP, L.l);
    const h = Math.min(box.b + TEXT_GAP, L.b) - Math.max(box.t - TEXT_GAP, L.t);
    if (w > 0 && h > 0) area += w * h;
  }
  return area;
}

/**
 * Lists a decoration keeps clear of although they have no white background: the
 * quick facts' questions, figures and card, with their lines and arrows (the
 * flowers in the lymphatic page's quick facts lay on its list's top corner at
 * 1366px, 11 Dec).
 */
const SOLID_LISTS = ".quick-facts__faq, .quick-facts__glance, .quick-facts__card";

/**
 * Photos and cards: pictures that are not decorations, and boxes on white or
 * with a picture for background, 150x120px and more (the sections themselves
 * and full-width bands are not counted), and the lists above.
 */
function solidBoxes(page: HTMLElement): Box[] {
  const boxes: Box[] = [];
  // A sticky box (the FAQ's photo from 1400px, outcall.css) moves while the page
  // scrolls, from the top of its parent to its bottom: what it holds is counted
  // over that whole way, wherever the page is scrolled to now.
  const travel = new Map<Element, [number, number]>();
  const travelOf = (el: Element | null): [number, number] => {
    if (!el || el === page || el.matches("section")) return [0, 0];
    const known = travel.get(el);
    if (known) return known;
    let [up, down] = travelOf(el.parentElement);
    if (getComputedStyle(el).position === "sticky" && el.parentElement) {
      const r = el.getBoundingClientRect();
      const p = el.parentElement.getBoundingClientRect();
      up += Math.max(0, r.top - p.top);
      down += Math.max(0, p.bottom - r.bottom);
    }
    travel.set(el, [up, down]);
    return [up, down];
  };
  page.querySelectorAll<HTMLElement>("*").forEach((el) => {
    if (el.matches("section") || el.closest(".shape1, .shape2, .banner-two__shape")) return;
    const r = el.getBoundingClientRect();
    if (r.width < 150 || r.height < 120 || r.width > window.innerWidth * 0.92) return;
    const cs = getComputedStyle(el);
    const src = el instanceof HTMLImageElement ? el.getAttribute("src") ?? "" : "";
    const photo = el instanceof HTMLImageElement && !src.includes("/images/shape/") && !src.endsWith(".svg");
    const white = /^rgba?\((25[0-5]|24[89]), (25[0-5]|24[89]), (25[0-5]|24[89])(, (1|0\.[5-9]\d*))?\)$/.test(cs.backgroundColor);
    const pictured = !(el instanceof HTMLImageElement) && cs.backgroundImage.startsWith("url(");
    const listed = el.matches(SOLID_LISTS);
    if ((photo || white || pictured || listed) && el.checkVisibility()) {
      const [up, down] = travelOf(el);
      boxes.push({ l: r.left, t: r.top - up, r: r.right, b: r.bottom + down });
    }
  });
  return boxes;
}

/**
 * A curated page shows one decoration per section at most, and only where it is
 * clear: one that, at this screen width, would lie on or under a photo or a card,
 * or within 10px of text, is left out at this width (data-deco-thin; client,
 * 8 Dec: the FAQ's leaf "tetap aja nimpa"). The decorations a section's content
 * leaves in are its candidates: the one that shows is the first clear one on the
 * side opposite the last section's decoration, else the first clear one, so the
 * sides alternate down the page at every width (client, 8 Dec: one per cream
 * section, left and right in turn; on laptops, where some do not fit, the page
 * was bare for its last 40%).
 */
function curate(page: HTMLElement, clamp: boolean) {
  const units = [...page.querySelectorAll<HTMLElement>("section > .shape1, section > .shape2")];
  units.forEach((u) => u.removeAttribute("data-deco-thin"));
  // The main pages move their decorations off the torn edges: done first, for every
  // candidate, so each is judged where it will stand (judged before the move, the
  // About page's frangipani ended within 10px of the quick facts' text, 11 Dec).
  if (clamp) clampToEdges(page);
  const solids = solidBoxes(page);
  const lines = textLines(page);
  const near = (a: Box, b: Box) =>
    a.l < b.r + TEXT_GAP && a.r > b.l - TEXT_GAP && a.t < b.b + TEXT_GAP && a.b > b.t - TEXT_GAP;
  const bySection = new Map<Element, HTMLElement[]>();
  for (const u of units) {
    if (!u.checkVisibility() || !u.parentElement) continue;
    bySection.set(u.parentElement, [...(bySection.get(u.parentElement) ?? []), u]);
  }
  // A page that opens on the right (data-deco-start="R" in its content) keeps its first
  // decoration there where it fits; the left one stands in where it does not.
  const start = page.dataset.decoStart;
  let lastSide: Side | null = start === "R" ? "L" : start === "L" ? "R" : null;
  for (const candidates of bySection.values()) {
    const options = candidates.map((u) => {
      const boxes = [...u.querySelectorAll("img")]
        .filter((i) => i.checkVisibility())
        .map(drawnBox)
        .filter((b): b is Box => b !== null);
      const clear = !boxes.some((b) => solids.some((s) => near(b, s)) || onText(b, lines) > 0);
      const r = u.getBoundingClientRect();
      const side: Side = r.left + r.right < window.innerWidth ? "L" : "R";
      return { u, clear, side };
    });
    const pick = options.find((o) => o.clear && o.side !== lastSide) ?? options.find((o) => o.clear);
    for (const o of options) if (o !== pick) o.u.setAttribute("data-deco-thin", "");
    if (pick) lastSide = pick.side;
  }
}

/**
 * One picture once per page (owner, 28 Oct: "this part shows twice, on every
 * page use different assets, no twins"). The decorations are checked in page
 * order; the flowers of a section's floral ornament count first. A picture
 * already on the page is swapped for one that is not, cut flat on the right
 * side (turned over where it is not); with none left, the decoration is left
 * out.
 */
function removeTwins(page: HTMLElement) {
  const imgs = [...page.querySelectorAll<HTMLImageElement>("section > .shape1 img, section > .shape2 img")];
  const floral = imgs.filter((i) => i.closest(".floral-decoration__flowers"));
  const used = new Set<string>();
  floral.forEach((i) => used.add(pictureOf(i.dataset.decoOrig ?? i.getAttribute("src") ?? "")));
  imgs.forEach((img) => {
    if (floral.includes(img)) return;
    const shape = img.closest<HTMLElement>(".shape1, .shape2");
    if (!shape) return;
    if (img.dataset.decoOrig === undefined) img.dataset.decoOrig = img.getAttribute("src") ?? "";
    const original = img.dataset.decoOrig;
    const id = pictureOf(original);
    if (id.startsWith("ghost-") || !used.has(id)) {
      // restore a swap made for an earlier page order
      if (img.getAttribute("src") !== original) img.setAttribute("src", original);
      img.style.removeProperty("scale");
      shape.removeAttribute("data-deco-hidden");
      used.add(id);
      return;
    }
    const side: Side = shape.classList.contains("shape1") ? "L" : "R";
    // The tray is twice as wide as it is high: only where there is room beside it.
    const wideOk = shape.parentElement?.matches(".pricing-section-three, .testimonial-section-two, .service-section-two");
    const free = SWAPS.filter((s) => !used.has(s.id) && (s.id !== "tray" || wideOk));
    const pick = free.find((s) => s.side === side || s.side === "any") ?? free[0];
    if (!pick) {
      shape.setAttribute("data-deco-hidden", "");
      return;
    }
    used.add(pick.id);
    shape.removeAttribute("data-deco-hidden");
    if (img.getAttribute("src") !== pick.src) img.setAttribute("src", pick.src);
    const shown: Side = pick.side === "any" ? "any" : mirrored(shape) ? (pick.side === "L" ? "R" : "L") : pick.side;
    if (shown !== "any" && shown !== side) img.style.setProperty("scale", "-1 1");
    else img.style.removeProperty("scale");
  });
}

/**
 * Keeps the corner decorations of the main pages off the torn paper edges
 * (owner, 28 Oct: leaves, flowers and trays "touching" the line between two
 * sections). The sections place their decorations with their own top and
 * bottom values (live's, 0 or -10px for most), so a decoration that lies on
 * an edge is moved down (or up) just clear of it: `--deco-clamp`, applied as
 * a `translate` in decorations.css. One that does not lie on an edge is not
 * moved, and neither is one that cannot clear both edges. The treatment
 * pages have their own rules for this in decorations.css.
 */
function clampToEdges(page: HTMLElement) {
  const shapes = page.querySelectorAll<HTMLElement>("section > .shape1, section > .shape2");
  shapes.forEach((shape) => {
    shape.style.removeProperty("--deco-clamp");
  });
  shapes.forEach((shape) => {
    const drawn = shape.querySelector<HTMLElement>(".floral-decoration__flowers") ?? shape.querySelector<HTMLElement>("img");
    if (!drawn || !drawn.offsetHeight) return;
    // Where it is laid out, not where its bobbing has it: the wrapper's
    // box (the image hangs out of it) plus the image's offset in it.
    let offset = 0;
    let node: HTMLElement | null = drawn;
    while (node && node !== shape) {
      offset += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    if (node !== shape) return;
    const top = shape.getBoundingClientRect().top + offset;
    const r = { top, bottom: top + drawn.offsetHeight };
    const section = shape.parentElement;
    const topEdge = section?.closest<HTMLElement>(".section__decoration-top");
    const bottomEdge = section?.closest<HTMLElement>(".section__decoration-bottom");
    const topEnd = topEdge ? topEdge.getBoundingClientRect().top + topClear() : -Infinity;
    let bottomStart = bottomEdge ? bottomEdge.getBoundingClientRect().bottom - bottomClear() : Infinity;
    // The next section's torn edge starts where this one ends (its line is 26px in): a
    // decoration ends 40px above, not on it or past it.
    const next = section?.nextElementSibling;
    if (section && next?.classList.contains("section__decoration-top")) {
      bottomStart = Math.min(bottomStart, section.getBoundingClientRect().bottom - 40);
    }
    let dy = 0;
    if (r.top < topEnd) dy = topEnd - r.top;
    else if (r.bottom > bottomStart) dy = bottomStart - r.bottom;
    if (!dy) return;
    // Not where it would then lie on the other edge.
    if (r.top + dy < topEnd || r.bottom + dy > bottomStart) return;
    shape.style.setProperty("--deco-clamp", `${Math.round(dy)}px`);
  });
}

/**
 * Mounted in a HydrateLater after <main> ((site)/layout.tsx): it changes the
 * pictures, flips and positions React rendered, so it runs only once React
 * has woken every section, and never on HTML React has yet to check.
 */
export default function DecorationEdgeClamp() {
  const pathname = useSitePath();

  useEffect(() => {
    const page = document.querySelector<HTMLElement>("main .page-wrapper");
    if (!page) return;
    const treatment = page.classList.contains("treatment-page");

    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      timer = undefined;
      // A curated page (data-deco-curated, set in its content) shows exactly the
      // decorations its content chose: one in every other section, each for its
      // section's subject (client, 8 Dec, lymphatic page first).
      if (page.hasAttribute("data-deco-curated")) curate(page, !treatment);
      else {
        removeTwins(page);
        if (!treatment) clampToEdges(page);
      }
    };
    const schedule = () => {
      if (timer === undefined) timer = setTimeout(run, 50);
    };

    schedule();
    // Sections far down the page (content-visibility: auto, the home page's) have no height
    // until they are near the screen: measured again when one comes near.
    const seen = new IntersectionObserver(schedule, { rootMargin: "600px 0px" });
    page.querySelectorAll("section > .shape1, section > .shape2").forEach((shape) => seen.observe(shape));
    const resize = new ResizeObserver(schedule);
    resize.observe(page);
    // A section can change its layout without the page changing height (a photo or a
    // line of text settling): watched one by one, and checked again once the page has
    // settled, so a decoration never stays on a photo or text.
    page.querySelectorAll("section").forEach((section) => resize.observe(section));
    const settled = [setTimeout(schedule, 1500), setTimeout(schedule, 4000)];
    // Sections that mount later (HydrateLater) bring decorations of their own.
    const added = new MutationObserver((records) => {
      if (records.some((r) => r.addedNodes.length)) {
        page.querySelectorAll("section > .shape1, section > .shape2").forEach((shape) => seen.observe(shape));
        schedule();
      }
    });
    added.observe(page, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    // The text moves when the web fonts arrive: decided again then (a picture chosen on
    // the fallback font's lines could lie on the real ones).
    document.fonts?.ready.then(schedule);
    document.fonts?.addEventListener("loadingdone", schedule);
    // The lazy images have no height until they load.
    page.addEventListener("load", schedule, true);
    return () => {
      page.removeEventListener("load", schedule, true);
      added.disconnect();
      seen.disconnect();
      settled.forEach(clearTimeout);
      resize.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      document.fonts?.removeEventListener("loadingdone", schedule);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
