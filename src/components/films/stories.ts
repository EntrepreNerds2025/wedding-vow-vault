import { filmExtras, type Service } from "@/lib/coverage";
import type { Cut, Script } from "./frames";

export const stories = {
  corporate: {
    label: "Event trailer",
    kicker: "Before the stream",
    headline: ["Event Story", "Trailer."],
    intro:
      "Show guests what the night could feel like. We use AI video generation to turn your story into a vertical ad and a widescreen opener for the livestream.",
    sample: {
      title: "City Lights Live",
      detail: "June 14  ·  Toronto",
      story: "One night to keep music in our schools.",
      closing: "Get your virtual pass",
      welcome: "Thank you for being here.",
    },
    fields: ["Event name", "Date and place", "What brings people together?", "Call to action or short link"],
    process: ["From invitation to", "opening night."],
    steps: [
      [
        "Tell us why it matters",
        "Tell us why you’re gathering and who you want in the room. Pick the moments that will make someone want to come.",
      ],
      [
        "Set the scene",
        "We generate scenes to suggest the mood, then edit in approved clips and your registration details. Your team reviews the ad before posting.",
      ],
      [
        "Open the stream",
        "As guests join, we play a widescreen story about the people behind the event and what’s about to happen.",
      ],
    ],
    footnote:
      "Your team controls ad placement, spending and ticket sales. Generated scenes illustrate the event concept.",
  },
  weddings: {
    label: "Dream Story",
    kicker: "Before your vows",
    headline: ["Dream", "Story."],
    intro:
      "How did the two of you meet? Tell us the moments you still talk about. We use AI video generation to bring them to life in a short film guests watch before your wedding stream.",
    sample: {
      title: "Maya & Eli",
      detail: "He asked to share my umbrella.",
      story: "Six years later, he asked me to marry him.",
      closing: "Today we say yes, together.",
      welcome: "",
    },
    fields: ["Your names", "How you met", "The moment you knew", "A line for your wedding day"],
    process: ["The story behind", "your vows."],
    steps: [
      [
        "Tell us both sides",
        "Share a first meeting, a turning point and a few words for your guests. A little detail, like a red umbrella, can tie the whole film together.",
      ],
      [
        "Choose the scenes",
        "We sketch the story together. With your approval, we generate scenes from your memories and edit them to music. You decide whether to include personal photos.",
      ],
      [
        "Welcome your guests",
        "You both review the final cut. We cue your film as guests join, then switch to the live ceremony in time for the processional.",
      ],
    ],
    footnote:
      "Dream Story is an optional wedding film. Ceremony highlights, invitations and the pre-ceremony slideshow are separate.",
  },
  funerals: {
    label: "Remembrance film",
    kicker: "After the service",
    headline: ["Family", "Remembrance Film."],
    intro:
      "Share the small details your family remembers. We combine your photographs and recordings with AI-generated scenes of meaningful places and objects in a private keepsake.",
    sample: {
      title: "Our Nana",
      detail: "With us always",
      story: "You always saved us the first slice.",
      closing: "Your grandchildren",
      welcome: "",
    },
    fields: ["Name or dedication", "Dates or short line", "A favourite memory", "From the family"],
    process: ["A life in", "little moments."],
    steps: [
      [
        "Gather memories",
        "When you’re ready, choose a few photos, home movies or voice notes. One relative can coordinate contributions.",
      ],
      [
        "Choose what to illustrate",
        "A kitchen table, a favourite flower or a familiar path can set the scene. We agree on what to generate and keep your loved one’s voice and expressions as recorded.",
      ],
      [
        "Keep a family copy",
        "Review the film together. Once you approve the edit, you can share your digital copy privately with relatives, including those who missed the service.",
      ],
    ],
    footnote:
      "This optional life story is separate from the service highlight edit and the Dream Story included with Gold.",
  },
} as const;

const direction: Record<Cut, string[]> = {
  story: [
    "Open on the place they met. Follow one remembered detail into the moment they first noticed each other.",
    "Return to that detail in a new setting. Let a gesture or a glance carry the turning point.",
    "Match the previous gesture to a wedding-day image. Hold on the couple and leave a gentle transition to live coverage.",
  ],
  ad: [
    "Open on a vivid glimpse of the event’s atmosphere in a mobile-safe vertical crop.",
    "Show what makes this gathering matter, with an approved speaker or an illustrative detail.",
    "Return to the stage and leave clean space for the verified registration link or invitation.",
  ],
  opener: [
    "Establish the venue or an illustrative setting as the first remote guests arrive.",
    "Move closer to the people or purpose behind the event using approved visual references.",
    "Hold a welcoming wide frame with room for the host’s introduction before switching live.",
  ],
  keepsake: [
    "Start with an approved, unaltered family photograph and a quiet dedication.",
    "Illustrate the memory with a meaningful place or object. Leave faces and voices as originally recorded.",
    "Dissolve to an original family image. Hold the closing words for a private family viewing.",
  ],
};

// Only an explicit local download includes the draft copy. Plan URLs and inquiries use the add-on ID alone.
export function storyBrief(service: Service, cut: Cut, script: Script) {
  const [w, h] = cut === "ad" ? [9, 16] : [16, 9];
  const captions = [script.detail, script.story, script.closing];
  return [
    "DREAM STREAMS  /  " + filmExtras[service].title,
    "AI video production brief  ·  " +
      w +
      "∶" +
      h +
      (cut === "opener" ? "  ·  Stream opener" : cut === "ad" ? "  ·  Social ad" : ""),
    "",
    script.title,
    "Three-scene draft for review. Confirm details and permission to use reference media before generating footage.",
    "Keep visual continuity across cuts. Add lettering in the edit. Use only approved names, likenesses and audio.",
    ...direction[cut].flatMap((scene, i) => [
      "",
      "0" +
        (i + 1) +
        "  /  " +
        (cut === "opener" && i === 2 ? "Welcome message" : stories[service].fields[i + 1]),
      captions[i],
      scene,
    ]),
    "",
    stories[service].footnote,
    "Review the finished film with the client before playback or sharing.",
  ].join("\n");
}
