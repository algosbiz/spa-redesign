import { business } from "@/data/business";
import { footerDaySpaPages, footerHomeServices, legalLinks, mainNav, treatmentMenu } from "@/data/navigation";
import { blogArchivePage } from "@/data/pages/blog";
import { contactPage } from "@/data/pages/contact";
import { home } from "@/data/pages/home";
import { homeServicePage } from "@/data/pages/home-service";
import { kutaPage } from "@/data/pages/massage-kuta";
import { pricelistPage } from "@/data/pages/pricelist";
import { reservationPage } from "@/data/pages/reservation";
import { villaHotelPage } from "@/data/pages/villa-hotel-massage";
import { getTreatment } from "@/data/treatments";
import { defaultLocale, localeSettings, localesWithPage } from "@/i18n/config";
import { getBlogMenu } from "@/lib/blog/posts";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt (https://llmstxt.org/): the site in short, for AI agents and
 * assistants. Lighthouse's Agentic Browsing category checks it: Markdown with
 * an H1, at least one link, at least 50 characters, fetched within 2 seconds.
 * Without it, the address gave the full 404 page (about 700 KB), which
 * sometimes took longer than that and failed the check (4 Dec).
 *
 * Every sentence comes from the site's own data: the business facts, the menu,
 * and each page's meta description, so it changes when they do. Built once per
 * deploy (force-static), so it is a small file answered by the CDN; the guide
 * articles are the blog menu's 12 newest at build time.
 */
export const dynamic = "force-static";

/** "IDR 75.000", as the site writes prices. */
const idr = (amount: number) => `IDR ${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

/** Link words cannot hold a bare [ or ]. */
const linkText = (text: string) => text.replace(/[[\]]/g, "\\$&");

const item = (label: string, path: string, note?: string) =>
  `- [${linkText(label)}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

const labelOf = (href: string, fallback: string) =>
  [...mainNav, ...footerHomeServices.items].find((nav) => nav.href === href)?.label ?? fallback;

/** "A, B and C". */
const list = (words: string[]) => (words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`);

const homeServiceFees = () =>
  business.homeService.zones.map(
    ({ area, fee, travel }) => `- ${area}: ${fee === null ? "confirmed on WhatsApp" : idr(fee)}, usually ${travel} from the spa`,
  );

export async function GET() {
  const { address, openingHours } = business;
  const articles = await getBlogMenu(defaultLocale);
  const languages = localesWithPage("/").filter((locale) => locale !== defaultLocale);

  const lines = [
    `# ${business.name}`,
    "",
    `> ${business.aboutText}`,
    "",
    `- Address: ${address.full} ([map](${business.mapsUrl}))`,
    `- ${openingHours.label}: ${openingHours.display}`,
    `- Bookings: WhatsApp ${business.phoneDisplay} (https://wa.me/${business.whatsappNumber}), email ${business.email}`,
    `- Payment: ${list([...business.acceptedPayments])}`,
    "",
    pricelistPage.priceList.text,
    "",
    "Home service fee per therapist, on top of the treatment price:",
    "",
    ...homeServiceFees(),
    "",
    "## The spa",
    "",
    item(footerDaySpaPages[0].label, footerDaySpaPages[0].href, home.seo.description),
    item(labelOf("/about/", "About"), "/about/"),
    item(labelOf(pricelistPage.path, "Pricelist"), pricelistPage.path, pricelistPage.seo.description),
    item(labelOf("/reservation/", "Reservation"), "/reservation/", reservationPage.seo.description),
    item(labelOf("/contact/", "Contact"), "/contact/", contactPage.seo.description),
    "",
    "## Home service",
    "",
    item(labelOf("/outcall-home-service-massage/", "Outcall Massage"), "/outcall-home-service-massage/", homeServicePage.seo.description),
    item(labelOf("/villa-hotel-massage/", "Villa & Hotel Massage"), "/villa-hotel-massage/", villaHotelPage.seo.description),
    item(labelOf("/massage-kuta/", "Massage Kuta"), "/massage-kuta/", kutaPage.seo.description),
    "",
    "## Treatments",
    "",
    ...treatmentMenu.map(({ label, href }) => item(label, href, getTreatment(href.split("/")[2])?.seo.description)),
    "",
    "## Guides",
    "",
    item("Massage Guides", "/guide/", blogArchivePage.seo.description),
    ...articles.map((article) => item(article.title, `/guide/${article.slug}/`)),
    "",
    "## Optional",
    "",
    ...languages.map((locale) => `- [${localeSettings[locale].nativeName}](${absoluteUrl("/", locale)}): the site in this language`),
    `- [Reviews on Google](${business.listings.google})`,
    `- [Reviews on Tripadvisor](${business.listings.tripadvisor})`,
    ...legalLinks.map(({ label, href }) => item(label, href)),
    `- [Sitemap](${absoluteUrl("/sitemap.xml")}): every page and guide article, in every language`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
