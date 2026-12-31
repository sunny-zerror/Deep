/* Travel Picks: creators and what they film. Fill in `channel` with a link to each one's own channel. */
export const creators = [
  { name: "Noor", text: "Crosses cities on foot and talks to whoever says hello", channel: "" },
  { name: "Sasha", text: "Night trains, station food and long conversations", channel: "" },
  { name: "Robin", text: "Learns one recipe in every village", channel: "" },
  { name: "Kim", text: "Takes portraits of people met along the way", channel: "" },
  { name: "Jules", text: "Rides old motorbikes over high passes", channel: "" },
  { name: "Mika", text: "Stays with families and helps with the harvest", channel: "" },
  { name: "Charlie", text: "Street art, street football and new friends", channel: "" },
].map((creator) => ({ ...creator, image: `/images/home/picks/${creator.name.toLowerCase()}.webp` }));
