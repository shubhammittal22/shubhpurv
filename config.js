/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY. Everything on the invitation comes from here.
   Dates use YYYY-MM-DDTHH:MM (24-hour, local time).
------------------------------------------------------------------- */
window.INVITE = {
  partner1: "Shubham",
  partner2: "Apurva",
  hosts: "The Mittal family",
  hashtag: "",                       // e.g. "#ShubhamWedsApurva", or leave "" to hide

  shloka: "॥ श्री गणेशाय नमः ॥",      // set to "" to remove
  intro: "With the blessings of the Almighty and our respected elders, we joyfully request your gracious presence at the wedding celebration of",

  // Shown under the names, in this order.
  families: [
    {
      name: "Shubham",
      line: "Son of Smt. Santosh Mittal & Late Sh. Ramdhan Mittal",
      grand: "Grandson of Late Smt. Rammurti Devi & Late Sh. Gajanand Mittal"
    },
    {
      name: "Apurva",
      line: "Daughter of Smt. Ritu Agarwal & Sh. Sanjay Kumar Agarwal",
      grand: "Granddaughter of Late Smt. Premvati & Late Sh. Bal Kishan"
    }
  ],

  // The countdown runs to the Baarat.
  weddingDate: "2027-01-15T16:00",
  dateDisplay: "14th and 15th January 2027",

  venue: {
    name: "The Massai Mara",
    address: "Ramnagar, Uttarakhand",   // CONFIRM the state and add the street address if you have it
    city: "Ramnagar",
    mapQuery: "The Massai Mara, Ramnagar, Uttarakhand",   // used for the embedded map
    mapUrl: "https://maps.app.goo.gl/6zUUnPXF3S72UA4h9"   // opened by the "Open in Google Maps" button
  },

  // Put a file named music.mp3 next to index.html (a track you have the rights to).
  // Set to "" for no music.
  music: "music.mp3",

  // Photos sit next to index.html. Leave both empty and those parts of the page are left out.
  heroPhoto: "",     // e.g. "photo1.jpg": blurred, slowly zooming behind the names
  story: [           // add a caption per photo if you like, e.g. caption: "By the river"
    { src: "photo7.jpg" },
    { src: "photo3.jpg" },
    { src: "photo4.jpg" },
    { src: "photo5.jpg" },
    { src: "photo6.jpg" }
  ],
  storyPlaceholders: 3,   // empty frames shown while story is empty; set 0 to hide the section

  rsvp: {
    endpoint: "",      // your Formspree URL, e.g. "https://formspree.io/f/abcdwxyz"
    whatsapp: "",      // fallback: number with country code, digits only, e.g. "919876543210"
    deadline: ""       // e.g. "1st January 2027". Leave "" if you have no deadline.
  },

  // dress and colors are optional; add them per event when you decide.
  events: [
    { id: "sangeet", title: "Sangeet", start: "2027-01-14T16:00" },
    { id: "haldi",   title: "Haldi Carnival", start: "2027-01-15T10:00",
      dress: "Pastel colours",
      colors: [
        { name: "Butter yellow", hex: "#FFF1A8" },
        { name: "Mint",          hex: "#CDEBD8" },
        { name: "Blush pink",    hex: "#F9CFDC" },
        { name: "Lavender",      hex: "#DCD3F2" },
        { name: "Sky blue",      hex: "#CFE4F6" },
        { name: "Peach",         hex: "#FFD9C2" }
      ] },
    { id: "baarat",  title: "Baarat",  start: "2027-01-15T16:00" }
  ],

  // One shared link for everyone, so no per-guest entries and nothing personal on the page.
  // Optional later: add "k4m9xq": { name, events: [...], seats } and share ?i=k4m9xq.
  guests: {},

  // What every visitor sees: all events, and up to 10 people per RSVP.
  fallbackGuest: { name: "", events: ["sangeet", "haldi", "baarat"], seats: 10 }
};
