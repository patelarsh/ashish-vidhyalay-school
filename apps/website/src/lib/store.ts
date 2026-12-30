import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { SchoolCmsStore } from "@school-os/shared-types";

const DATA_DIR = path.resolve(process.cwd(), "..", "..", "database", "data");
const STORE_PATH = path.join(DATA_DIR, "school-cms-store.json");

export const DEFAULT_SLIDES = [
  {
    alt: "Ashish Vidhyalay Kesharpura school bus fleet parked on campus",
    desktopImageUrl: "/images/school-buses.jpg",
    mobileImageUrl: "",
    displayOrder: 1,
    isActive: true,
  },
  {
    alt: "Ashish Bal-Vatika playground with swings and slides",
    desktopImageUrl: "/images/bal-vatika.jpg",
    mobileImageUrl: "",
    displayOrder: 2,
    isActive: true,
  },
  {
    alt: "Ashish Vidhyalay campus courtyard in morning light",
    desktopImageUrl: "/images/hero-campus.jpg",
    mobileImageUrl: "",
    displayOrder: 3,
    isActive: true,
  },
  {
    alt: "Bright sunlit classroom at Ashish Vidhyalay",
    desktopImageUrl: "/images/classroom.jpg",
    mobileImageUrl: "",
    displayOrder: 4,
    isActive: true,
  },
  {
    alt: "Quiet school library reading hall",
    desktopImageUrl: "/images/library.jpg",
    mobileImageUrl: "",
    displayOrder: 5,
    isActive: true,
  },
];

function createInitialStore(): SchoolCmsStore {
  const now = new Date().toISOString();
  return {
    settings: {
      schoolName: "Ashish Vidhyalay",
      shortName: "Ashish Vidhyalay",
      tagline: "Creativity, Collaboration, and Confidence. Serving Kesharpura since 1983.",
      locationLabel: "Kesharpura, Idar, Gujarat · Est. 1983",
      affiliationLabel: "GSEB · Shri Unnati Education Trust · Gujarati Medium",
      academicYear: "2026-27",
      admissionsOpen: true,
      admissionSessionLabel: "Admissions open for 2026-27",
      email: "info@ashishvidhyalay.com",
      phone: "+91 9426032450",
      address: "At & Po. Kesharpura, Taluka: Idar, District: Sabarkantha (S.K.), Gujarat, PIN: 383230",
      officeHours: "Monday to Saturday, 08:30 to 15:00",
      principalName: "Zulfikarali M. Rajpura",
      principalTitle: "Principal (B.Sc., M.Sc. Mathematics, M.A. Sociology)",
      principalMessage:
        "Welcome to Ashish Vidhyalay, Kesharpura. Managed under Shri Unnati Education Trust and established in 1983, our GSEB school is committed to disciplined academics across Primary, Secondary, and Higher Secondary streams (Science, Arts, and Commerce), nurturing Creativity, Collaboration, and Confidence in every student.",
      missionStatement:
        "To deliver disciplined GSEB (Gujarat Secondary & Higher Secondary Education Board) Gujarati-medium education across Primary, Secondary, and Higher Secondary levels (Science, Arts, and Commerce), nurturing Creativity, Collaboration, and Confidence in every learner.",
      visionStatement:
        "To build a calm, accountable school environment in Kesharpura where students develop strong academic foundations, practical skills, and responsible citizenship.",
      aboutSummary:
        "A GSEB school managed by Shri Unnati Education Trust since 1983 in Kesharpura (Idar, Sabarkantha), Ashish Vidhyalay serves Primary, Secondary, and Higher Secondary students across Science, Arts, and Commerce.",
      primaryColor: "#265657",
      accentColor: "#B3221C",
      logoText: "AV",
      whatsappNumber: "919426032450",
      facebookUrl: "https://www.facebook.com/ashish.vidhyalay",
      instagramUrl: "https://instagram.com/ashishvidhyalay.786",
      youtubeUrl: "https://youtube.com/@ashishvidhyalay",
      updatedAt: now,
    },
    slides: DEFAULT_SLIDES.map((s) => ({ id: crypto.randomUUID(), ...s })),
    notices: [
      {
        id: crypto.randomUUID(),
        title: "Admissions open for academic session 2026-27",
        summary: "Parents can submit an online admission inquiry and track application status directly from this website.",
        body: "Online admission inquiries for the 2026-27 session are now open. Please review the grade requirements on the Admissions page, complete the form, and save the tracking code shown after submission. The school office will contact applicants for document verification.",
        category: "ADMISSION",
        publishedAt: "2026-12-20",
        isPinned: true,
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "Parent-teacher review schedule placeholder",
        summary: "Update this notice from the Admin Panel with your term review dates and classroom timings.",
        body: "This placeholder notice demonstrates the published circular layout. Administrators can edit the text, change the category, pin announcements, or attach downloadable PDF links from the Notices section of the Admin Panel.",
        category: "ACADEMIC",
        publishedAt: "2026-12-18",
        isPinned: false,
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "School bus route schedule verification",
        summary: "Confirm pickup stop timings before the new term starts. Edit routes in the Admin Panel.",
        body: "Public bus route codes and stop sequences listed on the Transport page can be updated directly from Admin > Transport Routes. Student-specific boarding data and live GPS remain private inside the authenticated Family App.",
        category: "TRANSPORT",
        publishedAt: "2026-12-15",
        isPinned: false,
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    events: [
      {
        id: crypto.randomUUID(),
        title: "Campus Open House for Prospective Parents",
        description: "Meet the admissions office, tour classrooms, and review the annual academic calendar.",
        date: "2027-01-16",
        timeLabel: "09:30 to 12:00",
        location: "Main Campus Reception",
        audience: "Prospective Families",
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "Term Academic Orientation",
        description: "Overview of timetable expectations, assessment format, and parent communication channels.",
        date: "2027-02-06",
        timeLabel: "10:00 to 11:30",
        location: "School Auditorium",
        audience: "Parents and Students",
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    faculty: [
      {
        id: crypto.randomUUID(),
        name: "Zulfikarali M. Rajpura",
        designation: "Principal",
        department: "Leadership",
        qualification: "B.Sc. Mathematics, M.Sc. Mathematics, M.A. Sociology",
        bio: "Leading Ashish Vidhyalay, Kesharpura under Shri Unnati Education Trust with a focus on academic discipline and student growth.",
        photoUrl: "/images/zulfikarali-rajpura.webp",
        isPublished: true,
        displayOrder: 1,
      },
      {
        id: crypto.randomUUID(),
        name: "Hardik A. Chauhan",
        designation: "Biology Teacher",
        department: "Science",
        qualification: "B.Sc. Biology, M.Sc. Biology",
        bio: "Higher Secondary Science Department.",
        photoUrl: "/images/faculty/hardik-chauhan.jpg",
        isPublished: true,
        displayOrder: 2,
      },
      {
        id: crypto.randomUUID(),
        name: "Keyur J. Patel",
        designation: "Maths Teacher",
        department: "Science",
        qualification: "B.Sc. Maths, M.Sc. Maths",
        bio: "Higher Secondary Science Department.",
        photoUrl: "/images/faculty/keyur-patel.jpg",
        isPublished: true,
        displayOrder: 3,
      },
      {
        id: crypto.randomUUID(),
        name: "Rahul V. Upadhyay",
        designation: "Chemistry Teacher",
        department: "Science",
        qualification: "B.Sc. Chemistry, M.Sc. Chemistry",
        bio: "Higher Secondary Science Department.",
        photoUrl: "/images/faculty/rahul-upadhyay.jpg",
        isPublished: true,
        displayOrder: 4,
      },
      {
        id: crypto.randomUUID(),
        name: "Smit B. Soni",
        designation: "Physics Teacher",
        department: "Science",
        qualification: "B.Sc. Physics, M.Sc. Physics",
        bio: "Higher Secondary Science Department.",
        photoUrl: "/images/faculty/smit-soni.jpg",
        isPublished: true,
        displayOrder: 5,
      },
      {
        id: crypto.randomUUID(),
        name: "Ahsan S. Aglodiya",
        designation: "Commerce Department Teacher",
        department: "Arts & Commerce",
        qualification: "M.Com, B.Ed",
        bio: "Higher Secondary Arts & Commerce Department.",
        photoUrl: "/images/faculty/ahsan-aglodiya.png",
        isPublished: true,
        displayOrder: 6,
      },
      {
        id: crypto.randomUUID(),
        name: "Najar F. Dodiya",
        designation: "Arts Department Teacher",
        department: "Arts & Commerce",
        qualification: "M.A, B.Ed",
        bio: "Higher Secondary Arts & Commerce Department.",
        photoUrl: "/images/faculty/najar-dodiya.jpg",
        isPublished: true,
        displayOrder: 7,
      },
      {
        id: crypto.randomUUID(),
        name: "Sayma M. Matadar",
        designation: "Arts Department Teacher",
        department: "Arts & Commerce",
        qualification: "M.A, B.Ed",
        bio: "Higher Secondary Arts & Commerce Department.",
        photoUrl: "/images/faculty/sayma-matadar.jpg",
        isPublished: true,
        displayOrder: 8,
      },
      {
        id: crypto.randomUUID(),
        name: "Shokat I. Rajpura",
        designation: "Arts Department Teacher",
        department: "Arts & Commerce",
        qualification: "M.A, B.Ed",
        bio: "Higher Secondary Arts & Commerce Department.",
        photoUrl: "/images/faculty/shokat-rajpura.jpg",
        isPublished: true,
        displayOrder: 9,
      },
      {
        id: crypto.randomUUID(),
        name: "Manjur M. Masiya",
        designation: "Sports Teacher",
        department: "Secondary",
        qualification: "M.A, B.PEd",
        bio: "Secondary Department — Physical Education & Sports.",
        photoUrl: "/images/faculty/manjur-masiya.png",
        isPublished: true,
        displayOrder: 10,
      },
      {
        id: crypto.randomUUID(),
        name: "Jigisha V. Patel",
        designation: "Subject Teacher",
        department: "Secondary",
        qualification: "M.A, B.Ed",
        bio: "Secondary Department.",
        photoUrl: "/images/faculty/jigisha-patel.png",
        isPublished: true,
        displayOrder: 11,
      },
      {
        id: crypto.randomUUID(),
        name: "Rita M. Patel",
        designation: "Subject Teacher",
        department: "Secondary",
        qualification: "M.A, B.Ed",
        bio: "Secondary Department.",
        photoUrl: "/images/faculty/rita-patel.jpg",
        isPublished: true,
        displayOrder: 12,
      },
      {
        id: crypto.randomUUID(),
        name: "Janak R. Rahevar",
        designation: "Subject Teacher",
        department: "Secondary",
        qualification: "M.A, B.Ed",
        bio: "Secondary Department.",
        photoUrl: "",
        isPublished: true,
        displayOrder: 13,
      },
    ],
    gallery: [
      {
        id: crypto.randomUUID(),
        title: "School Bus Fleet",
        category: "Transport",
        caption: "Dedicated Ashish Vidhyalay Kesharpura school buses serving student routes.",
        imageUrl: "/images/school-buses.jpg",
        eventDate: "2026-12-27",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Ashish Bal-Vatika Playground",
        category: "Campus",
        caption: "Dedicated fenced playground with swings and slides for younger students.",
        imageUrl: "/images/bal-vatika.jpg",
        eventDate: "2026-12-27",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Main Campus Courtyard",
        category: "Campus",
        caption: "Welcoming campus exterior and landscaped courtyard. Replace anytime from Admin > Gallery.",
        imageUrl: "/images/hero-campus.jpg",
        eventDate: "2026-12-01",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Sunlit Classrooms",
        category: "Learning Spaces",
        caption: "Bright, well-ventilated classroom environment designed for focused daily learning.",
        imageUrl: "/images/classroom.jpg",
        eventDate: "2026-12-05",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Library and Reading Hall",
        category: "Facilities",
        caption: "Quiet reading tables and stocked shelves supporting reading habits across all grades.",
        imageUrl: "/images/library.jpg",
        eventDate: "2026-12-08",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Science Laboratory",
        category: "Labs",
        caption: "Practical science benches with microscopes and supervised equipment.",
        imageUrl: "/images/science-lab.jpg",
        eventDate: "2026-12-10",
        isPublished: true,
      },
      {
        id: crypto.randomUUID(),
        title: "Outdoor Sports Ground",
        category: "Athletics",
        caption: "Maintained sports field and running track bordered by shaded trees.",
        imageUrl: "/images/sports-ground.jpg",
        eventDate: "2026-12-12",
        isPublished: true,
      },
    ],
    papers: [],
    results: [],
    resultSheets: [],
    notifications: [],
    achievements: [],
    routes: [
      {
        id: crypto.randomUUID(),
        code: "R-01",
        name: "Route 01 (Editable Sample)",
        morningStart: "07:05",
        afternoonDeparture: "14:20",
        stops: ["Stop A (Update in Admin)", "Stop B (Update in Admin)", "Stop C (Update in Admin)", "Main Campus"],
        isActive: true,
      },
      {
        id: crypto.randomUUID(),
        code: "R-02",
        name: "Route 02 (Editable Sample)",
        morningStart: "07:15",
        afternoonDeparture: "14:20",
        stops: ["Stop D (Update in Admin)", "Stop E (Update in Admin)", "Main Campus"],
        isActive: true,
      },
    ],
    admissions: [],
    inquiries: [],
  };
}

function ensureStoreFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = createInitialStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
  }
}

export function readStore(): SchoolCmsStore {
  ensureStoreFile();
  const raw = fs.readFileSync(STORE_PATH, "utf8");
  const parsed = JSON.parse(raw) as Partial<SchoolCmsStore>;
  let dirty = false;
  if (!Array.isArray(parsed.slides)) {
    parsed.slides = DEFAULT_SLIDES.map((s) => ({ id: crypto.randomUUID(), ...s }));
    dirty = true;
  }
  if (!Array.isArray(parsed.papers)) {
    parsed.papers = [];
    dirty = true;
  }
  if (!Array.isArray(parsed.results)) {
    parsed.results = [];
    dirty = true;
  }
  if (!Array.isArray(parsed.resultSheets)) {
    parsed.resultSheets = [];
    dirty = true;
  }
  if (!Array.isArray(parsed.notifications)) {
    parsed.notifications = [];
    dirty = true;
  }
  if (!Array.isArray(parsed.achievements)) {
    parsed.achievements = [];
    dirty = true;
  }
  if (dirty) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(parsed, null, 2), "utf8");
  }
  return parsed as SchoolCmsStore;
}

export function writeStore(store: SchoolCmsStore): void {
  ensureStoreFile();
  const tempPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), "utf8");
  fs.renameSync(tempPath, STORE_PATH);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function generateTrackingCode(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ADM-${year}-${suffix}`;
}
