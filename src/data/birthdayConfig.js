import photo1 from "../assets/photos/1.jpg";
import photo2 from "../assets/photos/2.jpg";
import photo3 from "../assets/photos/3.jpg";
import photo4 from "../assets/photos/4.jpg";
import photo5 from "../assets/photos/5.jpg";
import photo6 from "../assets/photos/6.jpg";
import bgm from "../assets/music/bgm.mp3";

export const BIRTHDAY_CONFIG = {
  eyebrow: "A LETTER FOR",
  recipientName: "Fatin",
  senderName: "",
  sealInitial: "F",
  hintText: "Break the seal to read",

    audio: {
    backgroundMusic: bgm,
    volume: 0.35,
  },


  card: {
    kicker: "Happy Birthday",
    title: "Fatin Najihah",
    subtitle: "Many happy returns",
    greeting: "Dear Fatin,",
    paragraphs: [
      "Happy birthday to you! I wish you a day filled with love, laughter, and joy. May this year bring you countless blessings and unforgettable memories. I wanted you to have this small keepsake of our cherished memories.",
    ],
    closing: "With warmest regards,",
    signature: "Jo",
    keepsakeQuote:
      "I hope this letter finds you well, and that you will have a wonderful birthday. Wishing  you a happy year ahead!",
  },

  memories: [
    {
      id: "memory-1",
      image: photo1,
      tag: "Memory I",
      caption: "Our first date",
      note: "Our first full day out together, exploring the textile museum, eating durian cake and finishing with Bon Odori.",
    },
    {
      id: "memory-2",
      image: photo2,
      tag: "Memory II",
      caption: "Aleesya's Wedding",
      note: "A day spent celebrating Aleesya's wedding, catching up with friends.",
    },
    {
      id: "memory-3",
      image: photo3,
      tag: "Memory III",
      caption: "Back to SAS",
      note: "Our first monthsary as a couple, we exchanged gifts and talked about our future.",
    },
    {
      id: "memory-4",
      image: photo4,
      tag: "Memory IV",
      caption: "Walla cafe date",
      note: "Building the gerbera flower arrangement together, and enjoying a quiet afternoon at Walla cafe.",
    },
    {
      id: "memory-5",
      image: photo5,
      tag: "Memory V",
      caption: "Epic the Musical sing-along",
      note: "You were so excited to watch and sing along to Epic the Musical, but had to work in the middle haha",
    },
    {
      id: "memory-6",
      image: photo6,
      tag: "Memory VI",
      caption: "Horchata and GMBB date",
      note: "Finally tried horchata at the Mexican restaurant, and had a fun explorring GMBB.",
    },
  ],
};
