import quadruped from "@/assets/p-quadruped.jpg";
import tableCleaner from "@/assets/p-table-cleaner.jpg";
import infoStation from "@/assets/p-info-station.jpg";
import waterTank from "@/assets/p-water-tank.jpg";
import streetLight from "@/assets/p-street-light.jpg";
import counter from "@/assets/p-counter.jpg";
import neonHighway from "@/assets/p-neon-highway.jpg";
import portfolio from "@/assets/p-portfolio.jpg";
import plateRobotics from "@/assets/plate-robotics.jpg";
import plateElectronics from "@/assets/plate-electronics.jpg";
import plateWeb from "@/assets/plate-web.jpg";

/*
 * PROJECT ARTICLES
 * To add a story: copy one block below, change the text, and point `gallery`
 * at your images in src/assets. To use a real photograph, replace the image
 * file and update its caption. Nothing else needs to change.
 */

export const categories = ["Robotics", "Electronics", "Web"] as const;
export type Category = (typeof categories)[number];

export type GalleryImage = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  status: "Concept" | "Project" | "In progress";
  dek: string;
  article: string[];
  components: string[];
  technologies: string[];
  gallery: GalleryImage[];
};

const ILLUSTRATION = "Concept illustration — not a photograph of the build.";

const plates: Record<Category, GalleryImage> = {
  Robotics: {
    src: plateRobotics,
    alt: "Robot parts laid out on a workbench",
    caption: "From the robotics bench. Illustrative image.",
  },
  Electronics: {
    src: plateElectronics,
    alt: "A breadboard with jumper wires and small sensors",
    caption: "From the electronics bench. Illustrative image.",
  },
  Web: {
    src: plateWeb,
    alt: "A laptop on a desk showing lines of code",
    caption: "From the web desk. Illustrative image.",
  },
};

export const projects: Project[] = [
  {
    slug: "quadruped-walking-robot",
    title: "Quadruped Walking Robot",
    category: "Robotics",
    status: "In progress",
    dek: "A four-legged Arduino Uno robot concept with two joints per leg and front-facing obstacle detection.",
    article: [
      "Four legs, two joints each. That is the plan on the drawing board for a walking robot built around an Arduino Uno.",
      "Each leg is designed to bend at two points, giving the robot eight joints to coordinate into a walking pattern. At the front, the concept adds obstacle detection so the robot can notice what is ahead of it.",
      "This story is filed as work in progress: Hardik is working on the robot now, and it is described here as a build under way, not as a finished machine.",
    ],
    components: ["Arduino Uno", "Four legs, two joints per leg", "Front-facing obstacle detection"],
    technologies: ["Arduino programming", "Mechanical design", "Obstacle avoidance"],
    gallery: [
      { src: quadruped, alt: "Ink drawing of a four-legged walking robot", caption: ILLUSTRATION },
      plates.Robotics,
    ],
  },
  {
    slug: "robotic-arm",
    title: "Robotic Arm",
    category: "Robotics",
    status: "In progress",
    dek: "A robotic arm, now being worked on at the robotics bench.",
    article: [
      "There is a second machine on the bench. Alongside the quadruped walking robot, Hardik is working on a robotic arm.",
      "The build is under way, so this story is filed as work in progress. The parts, the design and the pictures will be reported here as the work moves forward.",
    ],
    components: ["To be announced"],
    technologies: ["Robotics"],
    gallery: [plates.Robotics],
  },
  {
    slug: "table-cleaning-robot",
    title: "Table Cleaning Robot",
    category: "Robotics",
    status: "Project",
    dek: "An Arduino-based robot designed to move across a table and assist with cleaning.",
    article: [
      "Tables get messy. This Arduino-based robot is designed to travel across a table top and lend a hand with the cleaning.",
      "The idea is simple and practical: a small machine that moves over the surface so that the work of tidying gets a little easier.",
    ],
    components: ["Arduino board", "Motors"],
    technologies: ["Arduino programming", "Robot building"],
    gallery: [
      { src: tableCleaner, alt: "Ink drawing of a small wheeled robot on a table", caption: ILLUSTRATION },
      plates.Robotics,
    ],
  },
  {
    slug: "smart-information-station",
    title: "Smart Information Station",
    category: "Electronics",
    status: "Project",
    dek: "A sensor-based information system using DHT11, LDR, PIR and I2C LCD.",
    article: [
      "One small station, several senses. This project brings a group of sensors together and reports what they find on a display.",
      "A DHT11 reads temperature and humidity, an LDR responds to light and a PIR sensor notices movement. The information is shown on an I2C LCD screen.",
    ],
    components: ["DHT11 sensor", "LDR", "PIR sensor", "I2C LCD"],
    technologies: ["Arduino programming", "Sensors", "Circuits"],
    gallery: [
      { src: infoStation, alt: "Ink drawing of sensors wired to a small display", caption: ILLUSTRATION },
      plates.Electronics,
    ],
  },
  {
    slug: "water-tank-overflow-alert",
    title: "Water Tank Overflow Alert",
    category: "Electronics",
    status: "Concept",
    dek: "A smart water-level monitoring and alert concept.",
    article: [
      "A tank that fills too far wastes water. This concept watches the water level and raises an alert before the tank overflows.",
      "It is filed as a concept: an idea for smart monitoring that turns a rising water level into a clear warning.",
    ],
    components: ["Water-level monitoring", "Alert signal"],
    technologies: ["Sensors", "Circuits"],
    gallery: [
      { src: waterTank, alt: "Ink drawing of a water tank with a level sensor", caption: ILLUSTRATION },
      plates.Electronics,
    ],
  },
  {
    slug: "smart-street-light",
    title: "Smart Street Light",
    category: "Electronics",
    status: "Project",
    dek: "An automatic lighting system using an LDR sensor.",
    article: [
      "Street lights should not need a switch. This automatic lighting system uses an LDR, a sensor that responds to light, to decide when the lamp is needed.",
      "When the surroundings grow dark the light comes on, and when daylight returns it rests.",
    ],
    components: ["LDR sensor", "Light"],
    technologies: ["Sensors", "Circuits"],
    gallery: [
      { src: streetLight, alt: "Ink drawing of a street lamp with a light sensor", caption: ILLUSTRATION },
      plates.Electronics,
    ],
  },
  {
    slug: "digital-counter",
    title: "Digital Counter",
    category: "Electronics",
    status: "Project",
    dek: "An Arduino seven-segment display counting project.",
    article: [
      "Seven small segments can draw every digit. In this project an Arduino drives a seven-segment display and counts.",
      "It is a compact exercise in how a program turns numbers into the right pattern of lit segments.",
    ],
    components: ["Arduino", "Seven-segment display"],
    technologies: ["Arduino programming", "Circuits"],
    gallery: [
      { src: counter, alt: "Ink drawing of a seven-segment display on a breadboard", caption: ILLUSTRATION },
      plates.Electronics,
    ],
  },
  {
    slug: "neon-highway",
    title: "Neon Highway",
    category: "Web",
    status: "Project",
    dek: "An interactive browser game made using HTML, CSS and JavaScript.",
    article: [
      "Not everything on the desk has wires. Neon Highway is an interactive game that runs in the browser.",
      "It is made with the three languages of the web: HTML for structure, CSS for style and JavaScript for the action.",
    ],
    components: ["Browser game"],
    technologies: ["HTML", "CSS", "JavaScript"],
    gallery: [
      { src: neonHighway, alt: "Ink drawing of a highway stretching to the horizon", caption: ILLUSTRATION },
      plates.Web,
    ],
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    category: "Web",
    status: "Project",
    dek: "My own website development project.",
    article: [
      "Every maker needs a place to show their work. This portfolio is a website development project in its own right.",
      "It gathers the ideas, robots, circuits and experiments into one place, and it is the paper you are reading now.",
    ],
    components: ["Website"],
    technologies: ["HTML", "CSS", "JavaScript"],
    gallery: [
      { src: portfolio, alt: "Ink drawing of a web page layout on a screen", caption: ILLUSTRATION },
      plates.Web,
    ],
  },
];
