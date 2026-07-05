/* =========================================================================
   PROJECT DATA
   -------------------------------------------------------------------------
   This is the ONLY file you need to touch to add, remove, or edit projects.
   Each project is a plain object. Fields:

     id       - unique short id (no spaces)
     title    - project name shown on the card
     thumb    - path to the thumbnail image (put new images in /assets)
     desc     - short description shown on the card
     tags     - array of small pill labels (optional, use [] if none)
     detail   - id of the detail page to open when clicked, or null
                if the card should not be clickable (just a showcase image)

   TO ADD A NEW PROJECT:
     1. Drop your image into the /assets folder.
     2. Copy one of the objects below and change the values.
     3. If you want a full detail page (like "beads" or "skyly"), add a
        new <section class="page" id="page-yourid"> block in index.html
        and set detail: "yourid" here.
   ========================================================================= */

const graphicProjects = [
  {
    id: "stgeorge",
    title: "Rebrand ST.GEORGE HOTEL",
    thumb: "assets/stgeorge-logo.jpg",
    desc: "Complete brand identity system including logo, colors, and typography.",
    tags: ["Branding", "Logo Design"],
    detail: "stgeorge"
  }
];

// Extra showcase images with no dedicated detail page (posters, covers, etc.)
const graphicShowcase = [
  { title: "Patterns of the Land — magazine cover", img: "assets/magazine1.jpg" },
  { title: "H Monogram cover", img: "assets/magazine2.jpg" }
];

const fashionProjects = [
  {
    id: "patterns",
    title: "patterns of the land",
    thumb: "assets/patterns-thumb.jpg",
    desc: "This collection reflects the lives of Palestinians, from joy and happiness to the wars they have endured, and the sorrow and pain they have suffered.",
    tags: [],
    detail: "patterns"
  },
  {
    id: "beads",
    title: "beads",
    thumb: "assets/beads-thumb.jpg",
    desc: "This collection reimagines beads as a medium of artistic expression, where traditional craftsmanship meets contemporary design to create pieces that reflect identity and individuality.",
    tags: [],
    detail: "beads"
  }
];

const uiuxGroupProjects = [
  {
    id: "gis",
    title: "GIS Academic Guidance System",
    thumb: "assets/gis-thumb.jpg",
    desc: "This project showcases an academic program at Birzeit University, emphasizing its identity, educational goals, and distinctive features.",
    tags: [],
    detail: "gis"
  },
  {
    id: "skyly-card",
    title: "Skyly",
    thumb: "assets/skyly-thumb.jpg",
    desc: "This project offers a smart weather experience by adapting the interface to the time of day and helping users select suitable outfits from their personal wardrobe.",
    tags: [],
    detail: "skyly"
  }
];

// Individual UI/UX projects — showcase only (no detail page provided yet)
const uiuxIndividualShowcase = [
  { title: "Power & luxury on the road", img: "assets/car-project.jpg" },
  { title: "Where every cup feels like home", img: "assets/coffee-project.jpg" },
  { title: "Meet Our Pets", img: "assets/pets-project.jpg" }
];
