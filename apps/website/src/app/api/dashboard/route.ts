import { NextResponse } from "next/server";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore } from "@/lib/store";

export async function GET() {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const store = readStore();
  const pendingAdmissions = store.admissions.filter((a) => a.status === "PENDING").length;
  const underReviewAdmissions = store.admissions.filter((a) => a.status === "UNDER_REVIEW").length;
  const unreadInquiries = store.inquiries.filter((i) => !i.isResolved).length;

  return NextResponse.json({
    data: {
      counts: {
        totalAdmissions: store.admissions.length,
        pendingAdmissions,
        underReviewAdmissions,
        unreadInquiries,
        totalNotices: store.notices.length,
        publishedNotices: store.notices.filter((n) => n.isPublished).length,
        totalEvents: store.events.length,
        totalFaculty: store.faculty.length,
        totalGallery: store.gallery.length,
        activeRoutes: store.routes.filter((r) => r.isActive).length,
      },
      recentAdmissions: store.admissions.slice(0, 5),
      recentInquiries: store.inquiries.slice(0, 5),
      settings: store.settings,
    },
  });
}
