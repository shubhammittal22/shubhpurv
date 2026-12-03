/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY. Everything on the invitation comes from here.
   Dates use YYYY-MM-DDTHH:MM (24-hour, local time).
------------------------------------------------------------------- */
window.INVITE = {
  partner1: "Shubham",
  partner2: "Apurva",
  hosts: "The Mittal family",
  hashtag: "#ShubhPurv",             // shown on the last page; leave "" to hide
  instagram: "https://www.instagram.com/shubhpurv.diaries/",   // "Follow us" button on the last page; "" to hide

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

  // The countdown runs to the Baraat.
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
    { src: "photo6.jpg" },
    { src: "photo3.jpg" },
    { src: "photo4.jpg" }
  ],
  storyPlaceholders: 3,   // empty frames shown while story is empty; set 0 to hide the section

  // The people guests can call or message to confirm. "Send Love" opens WhatsApp to the one they pick.
  rsvp: {
    contacts: [
      { name: "Amrish Mittal", phone: "+919837488738" },
      { name: "Puneet Mittal", phone: "+919557451000" },
      { name: "Sumit Mittal",  phone: "+918126235557" }
    ],
    endpoint: "",      // optional: a Formspree URL, e.g. "https://formspree.io/f/abcdwxyz" (then replies go there instead)
    whatsapp: "",      // only used if contacts is empty: number with country code, digits only
    deadline: ""       // e.g. "1st January 2027". Leave "" if you have no deadline.
  },

  // The "Wedding Ceremony" page: the illustration slowly zooms in behind the date and venue.
  ceremony: {
    image: "ceremony.jpg",
    eyebrow: "The celebration unfolds",
    title: "Wedding Ceremony"
  },

  // dress and colors are optional; add them per event when you decide.
  events: [
    { id: "sangeet", title: "Sangeet", start: "2027-01-14T16:00" },
    { id: "haldi",   title: "Haldi Carnival", start: "2027-01-15T10:00",
      tint: ["#F7B2CC", "#B39BE6"],   // card colour: pink to lavender
      dress: "Pastel pink & lavender",
      colors: [
        { name: "Baby pink",   hex: "#FBDDE7" },
        { name: "Rose pink",   hex: "#F7C1D4" },
        { name: "Orchid pink", hex: "#F0A6C3" },
        { name: "Soft lilac",  hex: "#E6DCF7" },
        { name: "Lavender",    hex: "#D2C3F0" },
        { name: "Wisteria",    hex: "#BBA6E6" }
      ] },
    { id: "baarat",  title: "Baraat",  start: "2027-01-15T16:00" }
  ],

  // One shared link for everyone, so no per-guest entries and nothing personal on the page.
  // Optional later: add "k4m9xq": { name, events: [...], seats } and share ?i=k4m9xq.
  guests: {},

  // What every visitor sees: all events, and up to 10 people per RSVP.
  fallbackGuest: { name: "", events: ["sangeet", "haldi", "baarat"], seats: 10 }
};
