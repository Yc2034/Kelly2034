// Site content. Previously stored in Sanity; edit here and redeploy.
// Images live in src/assets/content/.

import works_illustration from '../assets/content/works/illustration.png';
import works_publisher from '../assets/content/works/publisher.png';
import works_graphic_design from '../assets/content/works/graphic-design.png';
import works_website_design from '../assets/content/works/website-design.jpg';
import works_ui_interface_design from '../assets/content/works/ui-interface-design.jpg';
import works_magazine_layout_design from '../assets/content/works/magazine-layout-design.jpg';
import works_publisher_2 from '../assets/content/works/publisher-2.png';
import works_ui_design from '../assets/content/works/ui-design.png';
import works_graphic_design_2 from '../assets/content/works/graphic-design-2.jpg';
import works_illustration_2 from '../assets/content/works/illustration-2.jpg';
import works_illustration_3 from '../assets/content/works/illustration-3.jpg';
import works_publisher_3 from '../assets/content/works/publisher-3.png';
import works_publisher_4 from '../assets/content/works/publisher-4.png';
import works_illustration_4 from '../assets/content/works/illustration-4.png';
import works_graphic_design_3 from '../assets/content/works/graphic-design-3.png';
import works_graphic_design_4 from '../assets/content/works/graphic-design-4.jpg';
import works_ui_interface_design_2 from '../assets/content/works/ui-interface-design-2.jpg';
import works_publisher_5 from '../assets/content/works/publisher-5.png';
import works_ui_interface_design_3 from '../assets/content/works/ui-interface-design-3.jpg';
import works_ui_interface_design_4 from '../assets/content/works/ui-interface-design-4.jpg';
import works_illustration_5 from '../assets/content/works/illustration-5.jpg';
import works_graphic_design_5 from '../assets/content/works/graphic-design-5.png';
import works_publisher_6 from '../assets/content/works/publisher-6.png';
import works_illustration_6 from '../assets/content/works/illustration-6.jpg';
import abouts_influencer from '../assets/content/abouts/influencer.jpg';
import abouts_designer from '../assets/content/abouts/designer.jpg';
import abouts_illustrator from '../assets/content/abouts/illustrator.jpg';
import skills_html from '../assets/content/skills/html.png';
import skills_adobe_xd from '../assets/content/skills/adobe-xd.png';
import skills_photoshop from '../assets/content/skills/photoshop.png';
import skills_css from '../assets/content/skills/css.png';
import skills_illustrator from '../assets/content/skills/illustrator.png';
import skills_indesign from '../assets/content/skills/indesign.png';
import skills_animation from '../assets/content/skills/animation.png';
import skills_figma from '../assets/content/skills/figma.png';
import skills_premiere_pro from '../assets/content/skills/premiere-pro.png';
import skills_aftereffect from '../assets/content/skills/aftereffect.png';
import { teachingPhotos } from './teachingPhotos';

export const works = [
  {
    title: "Illustration",
    description: "Illustration Series",
    imgUrl: works_illustration,
    tags: ["Illustration"],
  },
  {
    title: "Publisher",
    description: "Publisher Book Series",
    imgUrl: works_publisher,
    tags: ["Publisher"],
  },
  {
    title: "Graphic Design",
    description: "Graphic Design series for 4 seasons",
    imgUrl: works_graphic_design,
    tags: ["Graphic"],
  },
  {
    title: "Website Design",
    description: "Website Interface Design using Figma",
    imgUrl: works_website_design,
    tags: ["UI"],
  },
  {
    title: "UI Interface Design",
    description: "UI Interface Design using Figma",
    imgUrl: works_ui_interface_design,
    tags: ["UI"],
  },
  {
    title: "Magazine Layout Design",
    description: "Magazine layout design using InDesign",
    imgUrl: works_magazine_layout_design,
    tags: ["Graphic"],
  },
  {
    title: "Publisher",
    description: "Publisher Book Series",
    imgUrl: works_publisher_2,
    tags: ["Publisher"],
  },
  {
    title: "UI Design",
    description: "UI Personal Brand Design",
    imgUrl: works_ui_design,
    tags: ["UI"],
  },
  {
    title: "Graphic Design",
    description: "Graphic design for personal logo",
    imgUrl: works_graphic_design_2,
    tags: ["Graphic"],
  },
  {
    title: "Illustration",
    description: "Painting Illustration",
    imgUrl: works_illustration_2,
    tags: ["Illustration"],
  },
  {
    title: "Illustration",
    description: "Painting Series II",
    imgUrl: works_illustration_3,
    tags: ["Illustration"],
  },
  {
    title: "Publisher",
    description: "Publisher Book Series",
    imgUrl: works_publisher_3,
    tags: ["Publisher"],
  },
  {
    title: "Publisher",
    description: "Publisher Book Series",
    imgUrl: works_publisher_4,
    tags: ["Publisher"],
  },
  {
    title: "Illustration",
    description: "Illustration series",
    imgUrl: works_illustration_4,
    tags: ["Illustration"],
  },
  {
    title: "Graphic Design",
    description: "Graphic poster design ",
    imgUrl: works_graphic_design_3,
    tags: ["Graphic"],
  },
  {
    title: "Graphic Design",
    description: "Graphic & Illustration design for media cover",
    imgUrl: works_graphic_design_4,
    tags: ["Graphic"],
  },
  {
    title: "UI Interface Design",
    description: "UI Interface Design Series",
    imgUrl: works_ui_interface_design_2,
    tags: ["UI"],
  },
  {
    title: "Publisher",
    description: "Publisher Book Series",
    imgUrl: works_publisher_5,
    tags: ["Publisher"],
  },
  {
    title: "UI Interface Design",
    description: "Coffee shop mock design on desktop and mobile",
    imgUrl: works_ui_interface_design_3,
    tags: ["UI"],
  },
  {
    title: "UI Interface Design",
    description: "UI/UX design for coffee shop using Figma",
    imgUrl: works_ui_interface_design_4,
    tags: ["UI"],
  },
  {
    title: "Illustration",
    description: "Illustration work for magazine",
    imgUrl: works_illustration_5,
    tags: ["Illustration"],
  },
  {
    title: "Graphic Design",
    description: "Graphic Design for Area Map",
    imgUrl: works_graphic_design_5,
    tags: ["Graphic"],
  },
  {
    title: "Publisher",
    description: "Book published",
    imgUrl: works_publisher_6,
    tags: ["Publisher"],
  },
  {
    title: "Illustration ",
    description: "Illustration Series 3",
    imgUrl: works_illustration_6,
    tags: ["Illustration"],
  },
];

export const abouts = [
  {
    title: "Art Teacher",
    description: "Teaching drawing, painting and crafts to young children in the US & Canada",
    // Uses the first photo in src/assets/teaching/
    imgUrl: teachingPhotos[0] ? teachingPhotos[0].src : abouts_illustrator,
  },
  {
    title: "Influencer",
    description: "Vlogger on Red and Tiktok with over 35,000 fans",
    imgUrl: abouts_influencer,
  },
  {
    title: "Designer",
    description: "UI/UX and digital product designer",
    imgUrl: abouts_designer,
  },
  {
    title: "Illustrator",
    description: "Illustrator with published books, magazines",
    imgUrl: abouts_illustrator,
  },
];

export const skills = [
  {
    name: "Html",
    bgColor: "",
    icon: skills_html,
  },
  {
    name: "Adobe XD",
    bgColor: "",
    icon: skills_adobe_xd,
  },
  {
    name: "Photoshop",
    bgColor: "",
    icon: skills_photoshop,
  },
  {
    name: "CSS",
    bgColor: "",
    icon: skills_css,
  },
  {
    name: "Illustrator",
    bgColor: "",
    icon: skills_illustrator,
  },
  {
    name: "InDesign",
    bgColor: "",
    icon: skills_indesign,
  },
  {
    name: "Animation",
    bgColor: "",
    icon: skills_animation,
  },
  {
    name: "Figma",
    bgColor: "",
    icon: skills_figma,
  },
  {
    name: "Premiere Pro",
    bgColor: "",
    icon: skills_premiere_pro,
  },
  {
    name: "AfterEffect",
    bgColor: "",
    icon: skills_aftereffect,
  },
];

export const experiences = [
  {
    year: "2020",
    works: [
      {
        name: "Hubei University of Technology",
        company: "Art Design",
        desc: "Masters graduate from Hubei University of Technology",
      },
      {
        name: "Graphic Designer",
        company: "Beijing Qingjinchuan Culture & Media Co",
        desc: "Focus on Poster making, filming and illustration",
      },
    ],
  },
  {
    year: "2021",
    works: [
      {
        name: "Algonquin College",
        company: "Interactive Media Management",
        desc: "Interactive Media Management feature in user design, Wordpress web development and Photoshop",
      },
      {
        name: "Magazine Designer",
        company: "Eastode Realty",
        desc: "Magazine designer for real estate company",
      },
    ],
  },
  {
    year: "2022",
    works: [
      {
        name: "Sheridan College",
        company: "Digital Product Design",
        desc: "Feature on UI/UX design with digital product design",
      },
      {
        name: "Media Vlogger",
        company: "Red",
        desc: "Chinese Social Media with over 30,000 fans",
      },
    ],
  },
  {
    year: "2023",
    works: [
      {
        name: "Art Instructor & Summer Camp Provider",
        company: "N Art Studio · Toronto, ON",
        desc: "2023 – 2024 · Step-by-step drawing, painting and craft classes, plus full-day summer camp childcare",
      },
    ],
  },
  {
    year: "2024",
    works: [
      {
        name: "Art Teacher & Childcare Provider",
        company: "Galaxy Art Studio & After-School Program · Flushing, NY",
        desc: "2024 – Oct 2026 · Group and 1:1 art classes, full-day childcare and after-school tutoring; coached students to art competition awards",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Added in the 2026 redesign (from the latest resume)
// ---------------------------------------------------------------------------

export const profile = {
  name: "Molly",
  fullName: "Molly Miao",
  location: "Ottawa, ON, Canada",
  // Shown as tags in the hero
  roles: ["Art Teacher", "Early Childhood Educator", "Illustrator", "Graphic Designer", "UI/UX Designer"],
  headline: "I teach little artists to draw, paint and believe in their ideas.",
  summary:
    "Patient, creative educator with over two years of art instruction, full-day childcare, summer camps and after-school tutoring across the United States and Canada, and an illustrator who still draws every day.",
  // Paste a profile link here to make the Instagram button clickable
  instagram: "",
};

export const teaching = {
  title: "Little hands, <em>big</em> imaginations",
  intro:
    "I create safe, warm and engaging classrooms where children build confidence, creativity and social skills, one crayon line at a time.",
  facts: [
    { value: "2+", label: "years teaching young children" },
    { value: "2", label: "art studios in the US & Canada" },
    { value: "1:1", label: "and group classes, camps & after-school" },
    { value: "🏆", label: "students coached to art competition awards" },
  ],
  approach: [
    {
      title: "Step by step",
      text: "Big projects broken into small, doable steps so every child finishes proud of their work.",
      color: "var(--sun)",
    },
    {
      title: "Safe & supportive",
      text: "Calm routines, close supervision and clear communication with parents and directors.",
      color: "var(--leaf)",
    },
    {
      title: "Confidence first",
      text: "Positive reinforcement and individual support tailored to each child's pace and needs.",
      color: "var(--berry)",
    },
    {
      title: "Growing skills",
      text: "Drawing, painting and tactile crafts that build fine motor skills, focus and teamwork.",
      color: "var(--sky)",
    },
  ],
  // The two photo walls. Photos in src/assets/teaching/ whose filename starts with
  // `category` go on that wall; `notes` are the handwritten notes pinned between them.
  walls: [
    {
      category: "01",
      title: "Art classes",
      subtitle: "drawing · painting · crafts",
      color: "var(--sun)",
      notes: [
        "Today we drew our dream castles! 🏰",
        "Every child is an artist ✿",
        "Mistakes become happy little clouds ☁",
      ],
    },
    {
      category: "02",
      title: "Childcare & everyday moments",
      subtitle: "meals · games · celebrations",
      color: "var(--leaf)",
      notes: [
        "Snack time is the best time 🍎",
        "Friends who play together, grow together ♡",
        "Happy birthday to you! 🎂",
      ],
    },
  ],
};

export const coreSkills = [
  {
    group: "Childcare & Education",
    items: [
      "Child Supervision & Safety",
      "Classroom Management",
      "After-School Tutoring",
      "Lesson Planning",
      "Full-Day Camp & Childcare Routines",
      "Positive Reinforcement",
    ],
  },
  {
    group: "Collaboration & Work Style",
    items: ["Team Player", "Clear & Proactive Communication", "Detail-Oriented", "Adaptable", "Dedicated"],
  },
  {
    group: "Creative & Technical",
    items: [
      "Creative Art Instruction",
      "Drawing & Painting",
      "Graphic Design",
      "Visual Storytelling",
      "Adobe Photoshop",
      "Procreate",
    ],
  },
];

export const additionalInfo = [
  "Legally entitled to work in Canada",
  "Ready to complete a Vulnerable Sector Check and First Aid & CPR certification on onboarding",
  "Immunization records available on request",
];
