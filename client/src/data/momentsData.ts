export interface SlideMoment {
  image: string;
  caption: string;
  description: string;
  tag: string;
}

export const homeSlides: SlideMoment[] = [
  {
    image: "/moments/enigma_stage.jpg",
    caption: "Grand Opening & Inaugural Gathering",
    description:
      "Hundreds of student innovators gathering on the RIET campus lawn for the ENIGMA Inter-College Hackathon kickoff.",
    tag: "DAY 1 // INAUGURAL",
  },
  {
    image: "/moments/enigma_coding.jpg",
    caption: "24-Hour Coding Sprint in Full Swing",
    description:
      "Teams deeply immersed in building scalable software and hardware solutions across the coding arena.",
    tag: "SPRINT // CODE ARENA",
  },
  {
    image: "/moments/enigma_mentoring.jpg",
    caption: "Live Mentorship & Architecture Reviews",
    description:
      "Mentors and organizing council collaborating 1-on-1 with teams to debug, refine ideas, and sharpen pitches.",
    tag: "MENTORSHIP // GUIDANCE",
  },
  {
    image: "/moments/enigma_photobooth.jpg",
    caption: "Padharo Sa — Campus Vibes & Culture",
    description:
      "Capturing joyful moments and Rajasthani hospitality at the vibrant outdoor campus photo booth.",
    tag: "CULTURE // PADHARO SA",
  },
  {
    image: "/moments/enigma_concert.jpg",
    caption: "Acoustic Night Under the Stars",
    description:
      "An unforgettable evening acoustic performance lighting up the campus grounds with hundreds of flashlights.",
    tag: "NIGHT // LIVE MUSIC",
  },
  {
    image: "/moments/enigma_community.jpg",
    caption: "Unstoppable Team Spirit & Community",
    description:
      "Hackers, organizers, and tech enthusiasts coming together to celebrate collaboration and innovation.",
    tag: "COMMUNITY // ENIGMA",
  },
  {
    image: "/moments/enigma_winners.jpg",
    caption: "Champions & Grand Prize Distribution",
    description:
      "Celebrating winning and runner-up teams with cash prizes, certificates, and partner recognition.",
    tag: "FINALE // WINNERS",
  },
];

export interface ArchivePhoto {
  image: string;
  label: string;
  category: "archive" | "highlight";
}

export const galleryArchivePhotos: ArchivePhoto[] = [
  { image: "/enigma1.0/DSC00043.JPG", label: "Enigma Archive #01", category: "archive" },
  { image: "/enigma1.0/DSC00080.JPG", label: "Enigma Archive #02", category: "archive" },
  { image: "/enigma1.0/DSC00082.JPG", label: "Enigma Archive #03", category: "archive" },
  { image: "/enigma1.0/DSC00087.JPG", label: "Enigma Archive #04", category: "archive" },
  { image: "/enigma1.0/DSC00090.JPG", label: "Enigma Archive #05", category: "archive" },
  { image: "/enigma1.0/DSC00094.JPG", label: "Enigma Archive #06", category: "archive" },
  { image: "/enigma1.0/DSC00122.JPG", label: "Enigma Archive #07", category: "archive" },
  { image: "/enigma1.0/DSC00125.JPG", label: "Enigma Archive #08", category: "archive" },
  { image: "/enigma1.0/DSC00139.JPG", label: "Enigma Archive #09", category: "archive" },
  { image: "/enigma1.0/DSC00144.JPG", label: "Enigma Archive #10", category: "archive" },
  { image: "/enigma1.0/DSC00150.JPG", label: "Enigma Archive #11", category: "archive" },
  { image: "/enigma1.0/DSC00204.JPG", label: "Enigma Archive #12", category: "archive" },
  { image: "/enigma1.0/DSC00215.JPG", label: "Enigma Archive #13", category: "archive" },
  { image: "/enigma1.0/DSC00222.JPG", label: "Enigma Archive #14", category: "archive" },
  { image: "/enigma1.0/DSC00261.JPG", label: "Enigma Archive #15", category: "archive" },
  { image: "/enigma1.0/DSC00327.JPG", label: "Enigma Archive #16", category: "archive" },
  { image: "/enigma1.0/DSC00341.JPG", label: "Enigma Archive #17", category: "archive" },
  { image: "/enigma1.0/DSC00550.JPG", label: "Enigma Archive #18", category: "archive" },
  { image: "/enigma1.0/DSC00566.JPG", label: "Enigma Archive #19", category: "archive" },
  { image: "/enigma1.0/DSC09898.JPG", label: "Enigma Archive #20", category: "archive" },
];
