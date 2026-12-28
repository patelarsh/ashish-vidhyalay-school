import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { AdmissionsClient } from "@/components/AdmissionsClient";

export const dynamic = "force-dynamic";

export default function AdmissionsPage() {
  const store = readStore();
  return (
    <div>
      <PageHero
        eyebrow={`Session ${store.settings.academicYear} · Open Inquiry`}
        title="Admissions"
        subtitle="Submit an online admission inquiry for Ashish Vidhyalay and track application status with your reference code."
        image="/images/classroom.jpg"
        alt="Sunlit classroom at Ashish Vidhyalay"
        currentLabel="Admissions"
      />
      <AdmissionsClient
        settings={store.settings}
        routes={store.routes.filter((r) => r.isActive)}
      />
    </div>
  );
}
