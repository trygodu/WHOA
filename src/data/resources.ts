export type ResourceItem = {
  title: string;
  description: string;
  type: "caption" | "story" | "guide";
};

// Caption/idea starter pack. Production version should replace this with
// real downloadable creative (logo lockups, product cutouts, drop
// announcement templates) once brand assets are available — see README.
export const RESOURCES: ResourceItem[] = [
  {
    type: "caption",
    title: "New drop, one-of-one",
    description:
      "\"This won't come back. Grabbed mine from @wearewhoa.art before it's gone — 15% off with my code [CODE] 🔥\"",
  },
  {
    type: "caption",
    title: "Everyday plug",
    description:
      "\"Living in WHOA on repeat. Sacred streetwear, wearable art, zero regrets. 15% off with code [CODE] — link in bio.\"",
  },
  {
    type: "caption",
    title: "WHOADEGA shoutout",
    description:
      "\"If you know, you know — pulled up to the WHOADEGA and left with something no one else has. Use [CODE] for 15% off online.\"",
  },
  {
    type: "story",
    title: "Swipe-up / link sticker script",
    description:
      "\"Tap for 15% off WHOA 👆\" over a photo wearing your piece, linking straight to your special link.",
  },
  {
    type: "guide",
    title: "Posting cadence",
    description:
      "Ambassadors who post 2–3x a week (a wear-shot, a story repost, and one honest review) consistently outearn ambassadors who post once and stop.",
  },
];
