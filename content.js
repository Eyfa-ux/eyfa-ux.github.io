/* =====================================================================
   EDIT YOUR WEBSITE HERE
   ---------------------------------------------------------------------
   Everything you see on the site comes from this file.
   Change the text between the quotes, save, then refresh the browser.

   - Put your own files (photo, video, CV, artwork images) in the
     "media" folder and write their path, e.g.  "media/intro.mp4"
   - Leave a value as "" (empty) to hide / use the default look.
   ===================================================================== */

window.SITE = {
  pageTitle: "Eyfa — Portfolio",

  /* ---------- Top bar ---------- */
  brand: "EYFA",
  nav: [
    { label: "About",   target: "#about" },
    { label: "Skills",  target: "#skills" },
    { label: "Artwork", target: "#artwork" },
    { label: "Contact", target: "#contact" },
  ],
  // navButton: { label: "Let's talk", target: "#contact" },   // remove the // to bring the button back

  /* ---------- Cover (the pink folder animation) ---------- */
  hero: {
    folderName: "Eyfa",
    folderTitle: "Portfolio",
    paperYear: "2026",
    paperTitle: "Visual Communication Design",
    paperClip: true,                   // the paper clip on the white card (false to hide)
    pictureFrame: true,                // the little picture frame under the clip (false to hide)
    framePhoto: "media/me.webp",                 // your picture, e.g. "media/me.jpg" (blank = uses the intro photo, or a placeholder)
    bottomLeft: "DESIGNED BY EYFA",
    bottomRight: "VISUAL COMMUNICATION DESIGN",
  },

  /* ---------- Introduction (dark section) ---------- */
  intro: {
    photo: "media/me.webp",             // e.g. "media/me.jpg"  (leave "" for a placeholder)
    greeting: "Hi! My name is",
    highlight: "Eyfa",                  // shown in pink
    ending: "",
    roles: ["Visual Designer"],         // small pink tags
    text: "My core strengths include **graphic design**, **illustration**, and the **development of visual concepts** and **key visuals**. I am particularly confident in turning ideas into engaging, well-structured, and practical design solutions. I am seeking a **creative working environment** where I can continue learning while contributing meaningfully to the team and the projects I am involved in.",
    // primaryButton: { label: "View my work", target: "#artwork" },   // remove the // to bring the pink button back
    cvButton: { label: "Download Resume", file: "media/resume.pdf", viewLabel: "View Resume", preview: "media/resume-preview.jpg" },   // set file to "" to hide
    coverLetterButton: { label: "Download Cover Letter", file: "media/cover-letter.pdf", viewLabel: "View Cover Letter", preview: "media/cover-letter-preview.jpg" },   // set file to "" to hide
  },

  /* ---------- About ---------- */
  about: {
    label: "EDUCATION",
    // Each entry shows as:  [ level ]  /  bold school name  /  dates.
    // (title can be one line, or a list of lines. A plain "text in quotes" entry shows as a simple bullet.)
    text: [
      { level: "[ O Level ]",
        title: "Sekolah Menengah Kebangsaan To'Uban (SMKTU)",
        dates: "Jan 2018 - 2022" },
      { level: "[ A Level ]",
        title: ["University of Kuala Lumpur", "Malaysian Institute of Information & Technology (UniKL MIIT)"],
        dates: "Ogos 2023 - 2024" },
      { level: "[ Degree Level ]",
        title: "Seoul University of Science & Technology (SeoulTech)",
        dates: "March 2025 - 2028" },
    ],
    // The second box, beside Education. Remove this whole block to hide it.
    languages: {
      label: "LANGUAGES",
      items: ["Malay (Native)", "English", "Korean"],
    },
    // A third tab in the same folder. Remove this whole block to hide it.
    experience: {
      label: "EXPERIENCE",
      items: [
        "Collaborated closely with team members on design projects, sharing ideas and feedback to deliver cohesive, high-quality results together.",
        "Combine Adobe Creative tools with AI-assisted workflows to produce more complex, polished and high-impact designs.",
        "Delivered every project on time, consistently meeting each deadline without exception.",
      ],
    },
    // The two big numbers are hidden. Remove the // marks on the lines below to bring them back.
    // stats: [
    //   { value: "3+",  label: "Years of experience" },
    //   { value: "40+", label: "Projects finished" },
    // ],

    /* ===== YOUR INTRODUCTION VIDEO =====
       src can be ANY of these:
         1) A file in the media folder:   "media/intro.mp4"
         2) A YouTube link (unlisted is fine, and it's free):
                                           "https://youtu.be/XXXXXXXXXXX"
         3) A Vimeo link:                  "https://vimeo.com/123456789"
         4) A Google Drive share link:     "https://drive.google.com/file/d/FILE_ID/view"
       Leave src as "" to keep the pink placeholder. */
    video: {
      src: "media/intro.mp4",
      backupLink: "https://youtu.be/b_rJwclvANY",   // shown as a "Watch on YouTube" button if the video can't play
      poster: "media/video-cover.jpg",                       // optional cover image, e.g. "media/video-cover.jpg"
      title: "My Journey as Visual Designer",
      duration: "1:37",                 // leave "" to hide (auto-detected for local files)
    },
  },

  /* ---------- Tools & Skills ---------- */
  skills: {
    heading: "Tools & Skills",
    // Each name shows its app logo. Logos exist for: "Adobe Illustrator", "Adobe Photoshop",
    // "Adobe InDesign", "Figma", "Canva", "Claude", "ChatGPT". Any other name shows as a plain text pill.
    items: [
      "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Figma", "Canva", "Claude", "ChatGPT",
    ],
  },

  /* ---------- Artwork rows ----------
     Add, remove or reorder rows and projects freely.
     For each project:
        category    small pink label above the title
        title       project name
        description optional extra line (leave "" to hide)
        image       optional picture, e.g. "media/poster-1.jpg"
                    (without an image you get the pink gradient + number)
        images      optional EXTRA pictures for the pop-up, e.g. images: ["media/a.jpg", "media/b.jpg"]
                    (they show as small thumbnails under the big picture; click one, or use
                    the left / right arrow keys, to switch)
        layout      "row" shows the card's picture plus all "images" side by side in the pop-up
                    (best for app screens; on narrow windows it falls back to thumbnails)
        details     the text beside the big picture when a card is opened:
                    { title, description, skills, result }  (a line left "" is hidden)
        link        optional page to open when clicked
                    (if there is an image but no link, the image opens big) */
  workTitle: "Related Artworks",        // the big title above all the artwork rows (the "Artwork" link in the top bar jumps here; "" hides it)
  work: [
    {
      title: "UI/UX",
      years: "(2024 — 2026)",
      projects: [
        { category: "APP",     title: "Manga Kookie", description: "Detail", image: "media/uiux-1-manga-app.webp",
          images: ["media/uiux-1b-home.webp", "media/uiux-1c-detail.webp", "media/uiux-1d-add.webp"], layout: "row",   // extra pictures in the pop-up; layout "row" = all side by side (leave out for small thumbnails)
          details: { title: "Manga Kookie", description: "I designed Manga Kookie, a mobile app concept for finding and reading manga. I created a bold red brand and the key screens in Figma: the splash, home, series detail and text-entry screens.", skills: "UI design, mobile app layout, branding, Figma", result: "Delivered a polished app mockup with a clear, memorable brand identity." },
 wide: true, focus: "50% 52%", zoom: 1.25, link: "" },
        { category: "WEBSITE", title: "The Language of Songket", description: "Detail", image: "media/uiux-2-songket-website.webp",
          images: ["media/songket-2-what-is.webp", "media/songket-3-star-motif.webp", "media/songket-4-bouquet-motif.webp", "media/songket-5-side-by-side-motif.webp", "media/songket-6-craft.webp", "media/songket-7-footer.webp"],
          details: { title: "The Language of Songket", description: "I designed a website that tells the story of Malay songket weaving. I paired rich gold-on-black visuals with elegant serif type to reflect the richness of the craft.", skills: "web design, UI design, typography, Figma", result: "Delivered a striking landing page that celebrates Malay craftsmanship." },
 wide: true, focus: "35% 50%", link: "" },   // wide: true = cropped landscape card; focus = which part stays in view   // to open a live site instead of the big picture, add: link: "https://..."
      ],
    },
    {
      id: "booklet",
      title: "Booklet",
      years: "(2024 — 2026)",
      projects: [
        { category: "BOOKLET COVER", title: "The Dot & Line", description: "Detail", image: "media/booklet-1-cover.jpg",
          images: ["media/dotline-02.jpg", "media/dotline-03.jpg", "media/dotline-04.jpg", "media/dotline-05.jpg", "media/dotline-06.jpg", "media/dotline-07.jpg", "media/dotline-08.jpg", "media/dotline-09.jpg", "media/dotline-10.jpg", "media/dotline-11.jpg", "media/dotline-12.jpg", "media/dotline-13.jpg"],
          details: { title: "The Dot & Line", description: "I designed the cover and inner pages of the booklet “The Dot & Line”. I built them from simple shapes, clean type and a balanced composition.", skills: "booklet design, layout, composition, Adobe Illustrator, Adobe InDesign", result: "Delivered a cohesive booklet where the cover and inner pages share one clear visual language." },
 link: "" },
        { category: "BOOKLET COVER", title: "Who am I", description: "Detail", image: "media/booklet-2-cover.jpg",
          images: ["media/whoami-02.jpg", "media/whoami-03.jpg", "media/whoami-04.jpg", "media/whoami-05.jpg", "media/whoami-06.jpg", "media/whoami-07.jpg", "media/whoami-08.jpg", "media/whoami-09.jpg"],
          details: { title: "Who am I", description: "I designed the cover and inner pages of the booklet “Who am I”. I took an expressive, personal approach to the theme of identity.", skills: "booklet design, layout, visual storytelling, Adobe Illustrator, Adobe InDesign", result: "Delivered a personal, cohesive booklet where the cover and inner pages tell one story." },
 link: "" },
      ],
    },
    {
      id: "typography",
      title: "Typography",
      years: "(2024 — 2026)",
      projects: [
        { category: "EXHIBITION POSTER",  title: "Beta Space Graduation Exhibition", description: "Detail", image: "media/typography-3-betaspace-poster.jpg",
          images: ["media/typography-3b-beta-dots.jpg", "media/typography-3c-beta-diagonal.jpg", "media/typography-3d-beta-circles.jpg", "media/typography-3e-beta-boxes.jpg"],
          details: { title: "Beta Space Graduation Exhibition", description: "I designed the exhibition poster for the Beta Space Graduation Exhibition. I started by organizing the information so it reads clearly, then experimented with composition using dots, lines and shapes, in vertical, horizontal, diagonal and cross-diagonal layouts.", skills: "information hierarchy, layout and composition, poster design, typography, Adobe InDesign", result: "Delivered a bold poster where the information stays clear and the composition gives the exhibition a recognisable identity." },
 link: "" },
        { category: "TYPESET POSTER",     title: "Glass Pulse",              description: "Detail", image: "media/typography-1-glass-pulse.jpg",
          images: ["media/typography-1b-glass-pulse-pulse.jpg"],
          details: { title: "Glass Pulse", description: "I typeset the Glass Pulse poster so that the letterforms carry the whole design. I focused on scale, spacing and hierarchy.", skills: "typography, poster design, visual hierarchy, Adobe InDesign", result: "Delivered a bold poster with a clear hierarchy that reads at a glance." },
 link: "" },
        { category: "TYPESET POSTER",     title: "Echoes Beneath the Moon",      description: "Detail", image: "media/typography-2-echoes-beneath-the-moon.jpg",
          images: ["media/typography-2b-echoes-dark.jpg"],
          details: { title: "Echoes Beneath the Moon", description: "I typeset the Echoes Beneath the Moon poster, using type and mood together to create a quiet, moonlit atmosphere.", skills: "typography, poster design, mood and atmosphere, Adobe InDesign", result: "Delivered an atmospheric poster where the type and the mood work as one." },
 link: "" },
        { category: "LAYOUT & COMPOSITION", title: "Art",                          description: "Detail", image: "media/typography-5-art.png",
          images: ["media/art-2-layout-grid.jpg", "media/art-3-sky-page.jpg", "media/art-4-sky-page-grid.jpg", "media/art-5-endurance.jpg", "media/art-6-endurance-grid.jpg", "media/art-7-risk.jpg", "media/art-8-risk-grid.jpg", "media/art-9-soaring.jpg", "media/art-10-soaring-grid.jpg"],
          details: { title: "Art", description: "I created Art as a layout and composition study. I explored how type, space and image work together on a single page.", skills: "layout design, composition, typography, Adobe InDesign", result: "Delivered a balanced page with a clear focal point and a calm reading flow." },
 link: "" },
      ],
    },
    {
      id: "illustration",
      title: "Illustration",
      years: "(2024 — 2026)",
      projects: [
        { category: "MANGA FRONT PAGE COVER", title: "Shonen Jump: My Hero Academia",  description: "Detail", image: "media/illustration-1-shonen-jump-cover.jpg",
          details: { title: "Shonen Jump: My Hero Academia", description: "I illustrated a manga front page cover in the style of Shonen Jump, featuring My Hero Academia. I focused on dynamic poses and bold colour.", skills: "illustration, character art, colouring, Adobe Photoshop", result: "Delivered a dynamic, full-colour cover with strong energy and a clear focal point." },
 link: "" },
        { category: "MANGA BACK PAGE COVER", title: "Shonen Jump: My Hero Academia", description: "Detail", image: "media/illustration-2-shonen-jump-back.webp",
          details: { title: "Shonen Jump: My Hero Academia", description: "I designed the matching manga back page cover. I carried the look and feel of the front cover through so the two work as a set.", skills: "illustration, layout design, colouring, Adobe Photoshop", result: "Delivered a back cover that pairs naturally with the front and completes the set." },
 link: "" },
        { category: "POSTER",         title: "Gentle Monster × Stained Glass Fox", description: "Detail", image: "media/illustration-3-gentle-monster.jpg",
          details: { title: "Gentle Monster × Stained Glass Fox", description: "I created a poster that mixes the Gentle Monster look with a stained-glass fox illustration.", skills: "illustration, poster design, colour and pattern, Adobe Illustrator, Adobe Photoshop", result: "Delivered a vivid, eye-catching poster that blends fashion style with illustration." },
 link: "" },
        { category: "MAGAZINE COVER", title: "Motif Bunga Bintang",            description: "Detail", image: "media/illustration-4-motif-bunga-bintang.webp",
          details: { title: "Motif Bunga Bintang", description: "I designed a magazine cover built around the Bunga Bintang motif. I brought a traditional pattern into a modern layout.", skills: "illustration, pattern design, magazine layout, Adobe Illustrator", result: "Delivered a cover that feels both traditional and fresh, with a strong visual identity." },
 link: "" },
        { category: "POSTER",         title: "Borneo Food",                    description: "Detail", image: "media/illustration-5-borneo.jpg",
          details: { title: "Borneo Food", description: "I illustrated a poster that celebrates the flavours and dishes of Borneo. I used colourful artwork to make the food look inviting.", skills: "illustration, poster design, colour, Canva", result: "Delivered a warm, appetising poster that shows off Borneo's food culture." },
 link: "" },
      ],
    },
  ],

  /* ---------- Contact ---------- */
  contact: {
    headline: ["Let's make something", "together."],
    email: "tsaqieefasofuan@gmail.com",
    copyright: "© 2026 Eyfa. All rights reserved.",
    socials: [
      { label: "Whatsapp",   sub: "(+60)19-510-1164", url: "https://wa.me/60195101164" },
      { label: "Instagram",  sub: "qieyfa_05",        url: "https://instagram.com/qieyfa_05" },
      { label: "KaokaoTalk", sub: "Eyfa",             url: "" },   // add a link here if you have one
    ],
  },
};
