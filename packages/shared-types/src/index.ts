export type Locale = "en" | "gu" | "hi";

export type NoticeCategory = "ACADEMIC" | "ADMISSION" | "EVENT" | "HOLIDAY" | "GENERAL" | "TRANSPORT";

export type AdmissionStatus = "PENDING" | "UNDER_REVIEW" | "APPROVED" | "WAITLISTED" | "REJECTED";

export interface SchoolSettings {
  schoolName: string;
  shortName: string;
  tagline: string;
  locationLabel: string;
  affiliationLabel: string;
  academicYear: string;
  admissionsOpen: boolean;
  admissionSessionLabel: string;
  email: string;
  phone: string;
  address: string;
  officeHours: string;
  principalName: string;
  principalTitle: string;
  principalMessage: string;
  missionStatement: string;
  visionStatement: string;
  aboutSummary: string;
  primaryColor: string;
  accentColor: string;
  logoText: string;
  whatsappNumber?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  updatedAt: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: NoticeCategory;
  publishedAt: string;
  isPinned: boolean;
  isPublished: boolean;
  attachmentLabel?: string;
  attachmentUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  timeLabel: string;
  location: string;
  audience: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  bio: string;
  photoUrl?: string;
  isPublished: boolean;
  displayOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl?: string;
  eventDate: string;
  isPublished: boolean;
}

export interface HeroSlide {
  id: string;
  alt: string;
  desktopImageUrl: string;
  mobileImageUrl?: string;
  displayOrder: number;
  isActive: boolean;
}

export interface TransportRoutePublic {
  id: string;
  code: string;
  name: string;
  morningStart: string;
  afternoonDeparture: string;
  stops: string[];
  isActive: boolean;
}

export interface AdmissionApplication {
  id: string;
  trackingCode: string;
  studentName: string;
  dateOfBirth: string;
  gender: "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";
  applyingForGrade: string;
  previousSchool?: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  address: string;
  transportRequired: boolean;
  preferredRouteCode?: string;
  notes?: string;
  status: AdmissionStatus;
  adminNotes: string;
  submittedAt: string;
  updatedAt: string;
}

export interface ContactInquiry {
  id: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  subject: string;
  message: string;
  isResolved: boolean;
  createdAt: string;
}

export interface SchoolCmsStore {
  settings: SchoolSettings;
  slides: HeroSlide[];
  notices: NoticeItem[];
  events: EventItem[];
  faculty: FacultyMember[];
  gallery: GalleryItem[];
  routes: TransportRoutePublic[];
  admissions: AdmissionApplication[];
  inquiries: ContactInquiry[];
}
