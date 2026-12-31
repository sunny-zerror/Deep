/*
 * Vodcast episodes, in card order.
 *   featured  the card that is open when the page loads
 *   focus     what stays in view while the card is closed, in percent from the left of the photo
 *   video     the episode film — for now every episode plays the same preview clip
 */
const PREVIEW = "/videos/home/episode-preview.mp4";

export const episodes = [
  {
    slug: "friends-on-the-road",
    title: "Friends on the road",
    text: "How strangers become family",
    minutes: 28,
    image: "/images/home/vodcast/laughing-friends.webp",
    alt: "Three travelers laughing together at a street stall",
    focus: 36,
    video: PREVIEW,
  },
  {
    slug: "slow-boats-long-talks",
    title: "Slow boats, long talks",
    text: "Why we travel by water",
    minutes: 34,
    image: "/images/home/vodcast/boat.webp",
    alt: "A traveler with long hair looking out over the water from a small boat",
    video: PREVIEW,
    featured: true,
  },
  {
    slug: "my-first-trip-alone",
    title: "My first trip alone",
    text: "Nerves, wrong buses, new friends",
    minutes: 41,
    image: "/images/home/vodcast/winter-road.webp",
    alt: "A traveler in a thick scarf on a snowy road",
    focus: 48,
    video: PREVIEW,
  },
  {
    slug: "the-long-way-down-the-coast",
    title: "The long way down the coast",
    text: "Three weeks without a plan",
    minutes: 37,
    image: "/images/home/vodcast/coast.webp",
    alt: "Dark rocks in the sea off a wild coast",
    video: PREVIEW,
  },
];
