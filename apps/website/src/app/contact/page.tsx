import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { ContactClient } from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const store = readStore();
  const { settings } = store;

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch with Us"
        subtitle={`Reach ${settings.schoolName}, Kesharpura for admission guidance, campus visits, transport routes, or general inquiries.`}
        image="/images/hero-campus.jpg"
        alt="Ashish Vidhyalay campus exterior"
        currentLabel="Contact Us"
        primaryCta={{ label: "Inquire Now", href: "#inquiry-form" }}
        secondaryCta={{ label: "Online Admission Form", href: "/admissions" }}
      />
      <ContactClient settings={settings} />
    </div>
  );
}
