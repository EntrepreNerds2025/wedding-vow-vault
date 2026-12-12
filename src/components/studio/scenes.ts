import speaker from "@/assets/additional/banner.webp";
import ballroom from "@/assets/corporate/corporate-hero.webp";
import memorial from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import remembrance from "@/assets/funeral/Funeral_New_Banner.webp";
import wedding from "@/assets/faq/couple-kiss.webp";
import aisle from "@/assets/pricing/gold.webp";

export const scenes = {
  corporate: {
    image: speaker,
    still: ballroom,
    heading: "One room.",
    accent: "Everyone there.",
    description:
      "Livestream conferences, AGMs and galas in Toronto and the GTA. Sell virtual tickets and paid replays.",
  },
  funerals: {
    image: memorial,
    still: remembrance,
    heading: "Remember",
    accent: "together.",
    description:
      "A private livestream and replay for those who can’t travel. We’ll plan quietly with your family and funeral director.",
  },
  weddings: {
    image: wedding,
    still: aisle,
    heading: "Your vows.",
    accent: "No distance.",
    description:
      "Share your ceremony live with guests around the world. Keep an HD recording of the words you said to each other.",
  },
};
