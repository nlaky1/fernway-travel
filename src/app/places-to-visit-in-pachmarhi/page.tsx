/*
 * Sources (checked 31 Dec 2026). Full list with notes: marketing/seo/BLOG_places-to-visit-in-pachmarhi_SOURCES.md
 * - https://en.wikipedia.org/wiki/Dhupgarh : Dhoopgarh 1,352 m, highest peak of the Satpura Range and of MP; popular for sunsets.
 * - https://www.incredibleindia.gov.in/en/madhya-pradesh/pachmarhi : Dhoopgarh 1,352 m, highest point in MP, sunrise/sunset;
 *   five sandstone Pandav caves (protected, origin possibly Buddhist or Jain); Apsara Vihar + Rajat Prapat by a short trail from the caves;
 *   Priyadarshini (Forsyth) Point, Forsyth saw the plateau in 1857, view over Handi Khoh; Chauragarh pilgrimage, "thousands of steps", Shivratri;
 *   Jata Shankar cave shrine; Pachmarhi inside Satpura Tiger Reserve + UNESCO-listed Pachmarhi Biosphere Reserve (2009); Pipariya ~50 km;
 *   Oct-Mar coolest/clearest, monsoon trails slippery.
 * - https://www.mptourism.com/top-things-to-do-in-pachmarhi-madhya-pradesh.html : Dhoopgarh highest point in MP, sunset; Bee Falls trek steep, pool at base;
 *   five Pandav rock shelters, later used by Buddhist monks; Jata Shankar in a gorge under boulders; Apsara Vihar shallow pool near Pandav caves;
 *   Handi Khoh ~300-foot-deep gorge; Chauragarh "more than 1,200 steps", trishul offerings.
 * - https://en.wikipedia.org/wiki/Pachmarhi : Bee Falls name; Jatashankar stalagmites in a deep ravine; Pandav legend + name (panch + marhi);
 *   Apsara Vihar (Fairy Pool); Handi Khoh deep valley; Chauragarh 3rd-highest Satpura peak, Shiva temple, trishuls at Mahashivratri;
 *   Forsyth 1857; Satpura NP 524.37 km2; Biosphere Reserve UNESCO May 2009.
 * - https://en.wikivoyage.org/wiki/Pachmarhi : Dhoopgarh sunsets; Bee Fall feeds the town's water; Jata Shankar source of the Jambu Dwip stream;
 *   Pandav caves in a low hill; Rajat Prapat ~10 min walk over rocks from Apsara Vihar; Reechgarh natural rock amphitheatre through a cave entrance;
 *   Handi Khoh 300 ft precipice; Chauragarh carry water/food; gypsy (jeep) is the norm for sightseeing; Satpura NP set up 1981, 524 km2.
 * - https://www.trawell.in/madhya-pradesh/pachmarhi/reechgarh-cave : Reechgarh large cave open at both ends, uneven path.
 * - https://www.incredibleindia.gov.in/en/madhya-pradesh/pachmarhi/madhai : Madhai = principal entry gate to Satpura NP; jeep + boat safaris; Oct-Mar best; closed in monsoon.
 * - https://www.incredibleindia.gov.in/en/festivals-and-events/madhya-pradesh/mahadev-mela : Mahadev Mela at Chauragarh on Mahashivratri (March in 2027), trishul offerings.
 * Left out (sources conflict or single source): Bee Falls height, exact Chauragarh step count, Reechgarh length and distance, town altitude,
 * Handi Khoh legends, entry fees, gypsy/permit rules, opening hours, closure days, safari timings and vehicle caps.
 * Photos: Wikimedia Commons (licences and file pages in the credit lines below and in the sources file), resized and converted to WebP.
 */
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import GuideLayout, { type GuideFaq } from "@/components/GuideLayout";
import { getWhatsAppLink } from "@/config/site";

const PATH = "/places-to-visit-in-pachmarhi";
const TITLE = "Places to Visit in Pachmarhi: A Women's Guide (2027)";
const DESC =
  "9 places to visit in Pachmarhi, from the Dhoopgarh sunset (about 1,350 m, MP's highest point) to Bee Falls and Jata Shankar, with tips for women.";
const HERO = "/blog/pachmarhi/dhoopgarh-sunset.webp";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `https://www.fernway.in${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `https://www.fernway.in${PATH}`, type: "article", images: [HERO] },
};

const faqs: GuideFaq[] = [
  {
    q: "What is the height of Dhoopgarh?",
    a: "Dhoopgarh is about 1,350 m (1,352 m) above sea level. It is the highest point of the Satpura range and of Madhya Pradesh, and it sits just outside Pachmarhi town.",
  },
  {
    q: "Is Dhoopgarh better at sunrise or sunset?",
    a: "Both work, but sunset is far more popular, so the top gets busy in the last hour of daylight. Sunrise is quieter and colder. Either way, carry a warm layer and plan the drive down with a local jeep driver rather than walking the road in the dark.",
  },
  {
    q: "Which places in Pachmarhi need the most walking?",
    a: "Chauragarh is the hardest, with a long trek and well over a thousand steps. Bee Falls has a steep climb down and back up, and Jata Shankar has steps down into a gorge. Dhoopgarh, Priyadarshini Point and the Handi Khoh viewpoint need very little walking.",
  },
  {
    q: "Can you see tigers in Pachmarhi?",
    a: "Pachmarhi lies inside the Satpura Tiger Reserve, but the town's sightseeing points are not a tiger safari. Jeep and boat safaris into the core of Satpura National Park start from Madhai, the park's main entry gate, which is a separate trip. Sightings are never certain.",
  },
  {
    q: "When is the Chauragarh Mahashivratri fair?",
    a: "The Mahadev Mela at Chauragarh is held around Mahashivratri, which falls in February or March (in March in 2027). Pilgrims climb to the Shiva temple carrying trishuls as offerings, so expect very large crowds and long queues on the main days.",
  },
  {
    q: "Which of these places does the Fernway trip visit?",
    a: "Fernway's women-only trip on 7–9 January 2027 visits the Pandava Caves, Bee Falls, Handi Khoh, the Dhoopgarh sunset and Jatashankar, with local sightseeing jeeps and a female trip leader.",
  },
];

type Credit = { author: string; authorUrl?: string; licence: string; licenceUrl: string; fileUrl: string };

function Photo({ src, alt, width, height, caption, credit, portrait }: { src: string; alt: string; width: number; height: number; caption: string; credit: Credit; portrait?: boolean }) {
  return (
    <figure className={`space-y-2 ${portrait ? "max-w-sm mx-auto" : ""}`}>
      <Image src={src} alt={alt} width={width} height={height} sizes={portrait ? "(max-width: 640px) 100vw, 384px" : "(max-width: 768px) 100vw, 768px"} className="w-full h-auto rounded-2xl border border-gold-500/30" />
      <figcaption className="text-xs text-fern-700 leading-relaxed">
        {caption} Photo:{" "}
        {credit.authorUrl ? (
          <a href={credit.authorUrl} target="_blank" rel="nofollow noopener noreferrer">{credit.author}</a>
        ) : (
          credit.author
        )}
        , <a href={credit.licenceUrl} target="_blank" rel="nofollow noopener noreferrer">{credit.licence}</a>, via{" "}
        <a href={credit.fileUrl} target="_blank" rel="nofollow noopener noreferrer">Wikimedia Commons</a>
      </figcaption>
    </figure>
  );
}

const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";

export default function Page() {
  return (
    <GuideLayout
      path={PATH}
      crumb="Places to visit in Pachmarhi"
      kicker="Pachmarhi guide · places to see"
      title="Places to visit in Pachmarhi: a guide for women travellers"
      intro="Pachmarhi packs waterfalls, cave shrines, gorges and the highest point in Madhya Pradesh into one small plateau in the Satpura hills. Here are nine places worth your time, what each one is like, how much walking it takes, and tips for women travelling solo or in a group."
      image={{ src: HERO, alt: "Tree silhouetted against a hazy evening sky over the Satpura hills at Dhoopgarh, Pachmarhi" }}
      updated="2026-12-31"
      faqs={faqs}
      related={[
        { href: "/pachmarhi-trip-from-bhopal", label: "Pachmarhi trip from Bhopal: distance & 3-day plan" },
        { href: "/pachmarhi-in-january", label: "Pachmarhi in January: weather & packing" },
        { href: "/is-pachmarhi-safe-for-women", label: "Is Pachmarhi safe for women?" },
        { href: "/trips/pachmarhi-women-trip", label: "Fernway Pachmarhi trip, 7–9 Jan" },
      ]}
    >
      <p className="text-xs text-fern-700">
        Top photo: evening at Dhoopgarh. Photo:{" "}
        <a href="https://www.flickr.com/people/91314344@N00" target="_blank" rel="nofollow noopener noreferrer">Dinesh Valke</a>,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="nofollow noopener noreferrer">CC BY-SA 2.0</a>, via{" "}
        <a href="https://commons.wikimedia.org/wiki/File:..._sunset_at_Dhoopgarh_(9968101263).jpg" target="_blank" rel="nofollow noopener noreferrer">Wikimedia Commons</a>
      </p>

      <p>
        Most sights in Pachmarhi sit within a few kilometres of town, but they are spread across forest roads, so most visitors get around in the local
        open jeeps (gypsies). Routes, permits and fees are sorted at the gypsy counter in town, and they change, so check them locally rather than
        trusting an old blog post. For how to get there and a full day-by-day plan, see our{" "}
        <Link href="/pachmarhi-trip-from-bhopal">Pachmarhi trip from Bhopal guide</Link>.
      </p>

      <table>
        <thead>
          <tr><th>Place</th><th>Best time</th><th>Effort</th></tr>
        </thead>
        <tbody>
          <tr><td>Dhoopgarh</td><td>Sunset (or sunrise)</td><td>Jeep to the top, short walk</td></tr>
          <tr><td>Bee Falls</td><td>Morning</td><td>Steep steps down and back up</td></tr>
          <tr><td>Jata Shankar</td><td>Morning</td><td>Steps down into a gorge</td></tr>
          <tr><td>Pandav Caves</td><td>Morning or late afternoon</td><td>Short climb up a low hill</td></tr>
          <tr><td>Apsara Vihar &amp; Rajat Prapat</td><td>Late morning</td><td>Forest trail, then rocks</td></tr>
          <tr><td>Priyadarshini Point &amp; Handi Khoh</td><td>Daytime, clear weather</td><td>Easy viewpoints</td></tr>
          <tr><td>Reechgarh</td><td>Daytime</td><td>Uneven walk through a cave</td></tr>
          <tr><td>Chauragarh</td><td>Early morning start</td><td>Hard: long trek and steps</td></tr>
          <tr><td>Satpura Tiger Reserve (Madhai)</td><td>Safari slots</td><td>Separate trip, jeep or boat</td></tr>
        </tbody>
      </table>

      <h2>1. Dhoopgarh: the highest point in Madhya Pradesh</h2>
      <p>
        At about <strong>1,350 m (1,352 m)</strong>, Dhoopgarh is the highest peak of the Satpura range and the highest point in Madhya Pradesh. From the top
        you look out over ridge after ridge of forested hills, and it is Pachmarhi&apos;s best-known sunset point. Sunrise is possible too, and much quieter.
      </p>
      <ul>
        <li><strong>Why go:</strong> the widest view in Pachmarhi, and the classic way to end a day of sightseeing.</li>
        <li><strong>Best time:</strong> reach the top well before sunset. The last half hour is the busiest, and the best spots for photos go early.</li>
        <li><strong>Effort:</strong> most people go up by local jeep. The walking at the top is short.</li>
        <li><strong>Tip for women:</strong> it gets cold quickly once the sun drops, even after a warm afternoon, so carry a jacket or shawl. Decide your ride down before you go up, stay with your group as the crowd leaves, and don&apos;t walk the road down after dark.</li>
      </ul>

      <h2>2. Bee Falls (Jamuna Prapat)</h2>
      <Photo
        src="/blog/pachmarhi/bee-falls.webp"
        alt="Bee Falls in Pachmarhi, white water falling over dark rock in green forest"
        width={900}
        height={1200}
        portrait
        caption="Bee Falls in July (monsoon). In winter the flow is lighter."
        credit={{ author: "Sherlockisagirlsname", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", fileUrl: "https://commons.wikimedia.org/wiki/File:Bee_Fall,_2025.jpg" }}
      />
      <p>
        Bee Falls is Pachmarhi&apos;s most popular waterfall. The name is usually explained by the humming sound the water makes from a distance. The
        stream that feeds it also supplies the town&apos;s drinking water, and there are pools at the base where people paddle and swim.
      </p>
      <ul>
        <li><strong>Why go:</strong> the easiest big waterfall to reach from town, in a pretty patch of forest.</li>
        <li><strong>Best time:</strong> morning, when you are fresh for the climb back up and the base is less crowded.</li>
        <li><strong>Effort:</strong> a steep path and steps down to the falls, and the same climb back. Take it slowly; there are viewpoints on the way.</li>
        <li><strong>Tip for women:</strong> wear shoes with good grip, because the rocks near the water are slippery. If you plan to get into the water, wear quick-dry clothes and carry a change and a small towel.</li>
      </ul>

      <h2>3. Jata Shankar caves</h2>
      <Photo
        src="/blog/pachmarhi/jata-shankar-steps.webp"
        alt="Steps with red railings leading down between tall rock walls at Jata Shankar, Pachmarhi"
        width={900}
        height={1195}
        portrait
        caption="The steps down into the Jata Shankar gorge."
        credit={{ author: "The open draft", authorUrl: "https://commons.wikimedia.org/wiki/User:The_open_draft", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, fileUrl: "https://commons.wikimedia.org/wiki/File:Mystical_Depths_of_Jata_Shankar_Cave,_Pachmarhi_05.jpg" }}
      />
      <p>
        Jata Shankar is a cave shrine to Lord Shiva tucked into a deep, narrow gorge under huge boulders. The rock formations are said to look like
        Shiva&apos;s matted hair (jata), which gives the place its name. Fresh water drips from the rock overhead.
      </p>
      <ul>
        <li><strong>Why go:</strong> a cool, atmospheric shrine that feels very different from the open viewpoints.</li>
        <li><strong>Best time:</strong> morning, before the gorge fills up with day visitors.</li>
        <li><strong>Effort:</strong> a walk down steps into the gorge and back up. Some sections are narrow and damp.</li>
        <li><strong>Tip for women:</strong> wear footwear that is easy to slip off, as you may be asked to leave it outside the shrine, and keep a stole handy. Hold the railings on the wet steps.</li>
      </ul>

      <h2>4. Pandav Caves</h2>
      <Photo
        src="/blog/pachmarhi/pandav-caves.webp"
        alt="Pillared rock-cut cave fronts with a metal handrail at the Pandav Caves, Pachmarhi"
        width={880}
        height={660}
        caption="The pillared fronts of the Pandav Caves."
        credit={{ author: "The open draft", authorUrl: "https://commons.wikimedia.org/wiki/User:The_open_draft", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, fileUrl: "https://commons.wikimedia.org/wiki/File:Pandav_cave,pachmari.jpg" }}
      />
      <p>
        The five Pandav Caves are cut into the sandstone of a low hill and are now a protected monument. Legend says the Pandava
        brothers sheltered here during their exile, and the town&apos;s name is usually linked to them (panch, five, and marhi, caves). Archaeological
        evidence suggests that Buddhist monks later used them.
      </p>
      <ul>
        <li><strong>Why go:</strong> the story behind Pachmarhi&apos;s name, and an open view from the hilltop.</li>
        <li><strong>Best time:</strong> morning or late afternoon, when the light is soft and it is cooler for the climb.</li>
        <li><strong>Effort:</strong> easy, a short climb up a few steps.</li>
        <li><strong>Tip for women:</strong> a gentle first outing on arrival day, after the drive up the ghat road.</li>
      </ul>

      <h2>5. Apsara Vihar (Fairy Pool) and Rajat Prapat</h2>
      <Photo
        src="/blog/pachmarhi/apsara-vihar-fairy-pool.webp"
        alt="A small cascade flowing over flat rocks into a shallow stream at Apsara Vihar, Pachmarhi"
        width={900}
        height={1200}
        portrait
        caption="A small cascade at Apsara Vihar."
        credit={{ author: "Ns8gupta", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, fileUrl: "https://commons.wikimedia.org/wiki/File:Water_fall_Apsara_Vihar_(Fairy_Pool).jpg" }}
      />
      <p>
        Apsara Vihar is a small waterfall dropping into a shallow natural pool in the forest near the Pandav Caves. It is shallow for most of its width
        and only deepens near the base of the fall. From here, a walk of about ten minutes over rocks and boulders leads towards Rajat Prapat (Silver
        Fall), a tall, thin fall on a cliff face.
      </p>
      <ul>
        <li><strong>Why go:</strong> a quieter, shaded picnic-style stop if you have an extra half-day.</li>
        <li><strong>Best time:</strong> late morning or early afternoon, as a slow half-day outing.</li>
        <li><strong>Effort:</strong> a forest trail to the pool, then uneven rocks to the Rajat Prapat view.</li>
        <li><strong>Tip for women:</strong> do the rock section with your group or guide, not alone, and skip it after rain.</li>
      </ul>

      <h2>6. Priyadarshini Point and Handi Khoh</h2>
      <Photo
        src="/blog/pachmarhi/handi-khoh-gorge.webp"
        alt="Deep V-shaped forested gorge with steep red rock walls at Handi Khoh, Pachmarhi"
        width={1200}
        height={676}
        caption="Handi Khoh, a steep, forested gorge."
        credit={{ author: "Dinesh Valke", authorUrl: "https://www.flickr.com/people/91314344@N00", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/", fileUrl: "https://commons.wikimedia.org/wiki/File:..._Handi_Khoh_(9933731704).jpg" }}
      />
      <p>
        Priyadarshini Point, earlier called Forsyth Point, marks the spot from which Captain James Forsyth first saw the Pachmarhi plateau in 1857. It
        looks out over Handi Khoh, a steep-sided gorge that drops about 300 feet (around 90 m) into thick forest. Local legends about how
        Handi Khoh got its name vary, and guides will happily tell you their version.
      </p>
      <ul>
        <li><strong>Why go:</strong> big views for very little walking, and a slice of Pachmarhi&apos;s history.</li>
        <li><strong>Best time:</strong> daytime on a clear day. Fog in winter cold spells can hide the gorge completely.</li>
        <li><strong>Effort:</strong> easy, short walks to the viewpoints.</li>
        <li><strong>Tip for women:</strong> keep well back from the edge for photos; the drops are sheer.</li>
      </ul>

      <h2>7. Reechgarh</h2>
      <p>
        Reechgarh (reech is Hindi for bear) is a large natural cave open at both ends. You enter through a cave-like opening and come out into a
        natural rock amphitheatre, which is the reason to go.
      </p>
      <ul>
        <li><strong>Why go:</strong> unusual rock formations and a cool break on a sunny day.</li>
        <li><strong>Best time:</strong> daytime, when there is light inside.</li>
        <li><strong>Effort:</strong> moderate, a narrow and uneven path through the cave.</li>
        <li><strong>Tip for women:</strong> carry a phone torch, wear closed shoes, and go with others rather than alone.</li>
      </ul>

      <h2>8. Chauragarh: the Mahashivratri pilgrimage</h2>
      <Photo
        src="/blog/pachmarhi/chauragarh-trishuls.webp"
        alt="Hundreds of red and silver trishuls offered by pilgrims, stacked together at Chauragarh temple, Pachmarhi"
        width={900}
        height={1214}
        portrait
        caption="Trishuls left by pilgrims at Chauragarh."
        credit={{ author: "Shruti57", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, fileUrl: "https://commons.wikimedia.org/wiki/File:Chouragarh_temple.jpg" }}
      />
      <p>
        Chauragarh is one of the highest peaks in the Satpura range, with a Shiva temple on its summit. Pilgrims carry trishuls (tridents) up as
        offerings, and they stand in great banks around the temple. The biggest crowds come for the Mahadev Mela at Mahashivratri (February or March).
      </p>
      <ul>
        <li><strong>Why go:</strong> faith, or a proper hike with a view as the reward.</li>
        <li><strong>Best time:</strong> start early in the morning, outside the festival days unless you are going as a pilgrim.</li>
        <li><strong>Effort:</strong> hard. A long forest trail followed by well over a thousand steps. Allow most of a day.</li>
        <li><strong>Tip for women:</strong> carry enough water and snacks, wear trekking shoes, and go in a group. During the mela, expect long queues and dense crowds.</li>
      </ul>

      <h2>9. Satpura Tiger Reserve</h2>
      <p>
        Pachmarhi sits inside the Satpura Tiger Reserve and the Pachmarhi Biosphere Reserve, which UNESCO added to its biosphere list in 2009. Leopards,
        gaur, sambar and other wildlife live in these forests, but the town&apos;s sightseeing points are not a safari. Jeep and boat safaris into the core
        of Satpura National Park start from Madhai, the park&apos;s main entry gate, which is a separate trip from Pachmarhi.
      </p>
      <ul>
        <li><strong>Why go:</strong> forest, meadows and river backwaters, seen on a jeep or boat safari.</li>
        <li><strong>Best time:</strong> October to March is the comfortable season; the park closes to tourists in the monsoon.</li>
        <li><strong>Effort:</strong> easy, but plan it as its own day or as a stop on the way.</li>
        <li><strong>Tip for women:</strong> book safaris only through the official MP Forest Department booking, not through touts.</li>
      </ul>

      <h2>How to group these places over 2–3 days</h2>
      <p>The sights fall naturally into three clusters. This is roughly how Fernway&apos;s January trip runs:</p>
      <ul>
        <li><strong>Day 1 (arrival):</strong> Pandav Caves, an easy start after the drive.</li>
        <li><strong>Day 2:</strong> Bee Falls and Handi Khoh in the morning, then Dhoopgarh for sunset.</li>
        <li><strong>Day 3:</strong> Jata Shankar in the morning, then the drive home.</li>
      </ul>
      <p>
        If you are planning your own trip with an extra day, add Apsara Vihar and Rajat Prapat (next to the Pandav Caves), Priyadarshini Point and
        Reechgarh. Keep Chauragarh for a separate full day, and Madhai for a safari on the way in or out. For distances, the route from Bhopal and costs,
        read <Link href="/pachmarhi-trip-from-bhopal">Pachmarhi trip from Bhopal</Link>.
      </p>

      <h2>What to pack for Pachmarhi sightseeing</h2>
      <ul>
        <li>Walking shoes with good grip, plus slip-ons or sandals for shrines</li>
        <li>A warm jacket or shawl for Dhoopgarh evenings, especially from November to February</li>
        <li>A stole or scarf for temples</li>
        <li>A refillable water bottle and some snacks</li>
        <li>A small backpack, a phone torch and a power bank</li>
        <li>Quick-dry clothes and a towel if you want to get into the water at Bee Falls</li>
        <li>A photo ID, in case it is asked for at permit or safari counters</li>
      </ul>
      <p>
        Travelling in winter? Our <Link href="/pachmarhi-in-january">Pachmarhi in January</Link> guide covers the weather and what to wear. For
        practical safety advice, read <Link href="/is-pachmarhi-safe-for-women">Is Pachmarhi safe for women?</Link>
      </p>

      <h2>See Pachmarhi with a women-only group</h2>
      <Image
        src="/real-travelers/pachmarhi_mpt_suite.webp"
        alt="Room with Gond folk art and a four-poster bed at MPT Amaltas, Pachmarhi"
        width={1200}
        height={905}
        sizes="(max-width: 768px) 100vw, 768px"
        className="w-full h-auto rounded-2xl border border-gold-500/30"
      />
      <p className="text-xs text-fern-700">A Gond-art room at MPT Amaltas, where the Fernway group stays. Photo: Fernway.</p>
      <p>
        If you would rather not plan jeeps, timings and the ghat drive yourself, Fernway&apos;s women-only{" "}
        <Link href="/trips/pachmarhi-women-trip">Pachmarhi trip</Link> runs on <strong>7–9 January 2027</strong>. It costs{" "}
        <strong>₹13,499 per woman</strong> on twin-sharing and includes AC transfers from Bhopal, two nights at MPT Amaltas, breakfast, lunch and dinner,
        local sightseeing jeeps and a female trip leader. You can <Link href="/register">register online</Link> or{" "}
        <a href={getWhatsAppLink("Hi Pallavi, I read the Pachmarhi places guide and have a question about the 7–9 Jan women-only trip.")}>ask Pallavi on WhatsApp</a>.
      </p>
      <p className="text-xs text-fern-700">
        Wikimedia Commons photos on this page were resized and converted to WebP; no other changes were made. Facts were checked against MP Tourism,
        Incredible India, Wikipedia and Wikivoyage in December 2026. Fees, permits and timings change, so confirm them locally.
      </p>
    </GuideLayout>
  );
}
