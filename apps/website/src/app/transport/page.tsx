import { ShieldCheck } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

export default function TransportPage() {
  const store = readStore();
  const routes = store.routes.filter((r) => r.isActive);

  return (
    <div>
      <PageHero
        eyebrow="Safe Commute"
        title="School Transport Routes"
        subtitle="Public overview of active route codes, stops, and scheduled departure timings."
        image="/images/school-buses.jpg"
        alt="Ashish Vidhyalay Kesharpura school bus fleet"
        currentLabel="Transport"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex items-start gap-3 rounded-[20px] border border-[#1F4E4F]/20 bg-[#F0F6F6] p-5 text-sm text-[#1F4E4F]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A31F19]" aria-hidden="true" />
            <p>
              For child safety and privacy, this public page displays route codes and stop names only. Transport fees are billed separately from school tuition fees, and student boarding records remain private inside the authenticated Family App.
            </p>
          </div>

          {routes.length === 0 ? (
            <div className="rounded-[20px] border border-[#DCE2E2] bg-[#FAF8F5] p-8 text-sm text-[#4F5B5B]">
              No active bus routes are published yet. Add routes from Admin Panel &gt; Transport Routes.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {routes.map((route) => (
                <section
                  key={route.id}
                  className="rounded-[20px] border border-[#DCE2E2] bg-[#FAF8F5] p-6 shadow-sm"
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#DCE2E2] pb-4">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#A31F19]">
                        {route.code}
                      </span>
                      <h2 className="mt-0.5 text-2xl font-bold text-[#1F4E4F]">
                        {route.name}
                      </h2>
                    </div>
                    <div className="text-right text-xs tabular-nums text-[#4F5B5B]">
                      <p>Morning: {route.morningStart}</p>
                      <p>Afternoon: {route.afternoonDeparture}</p>
                    </div>
                  </div>

                  <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-[#5A6565]">
                    Stops ({route.stops.length})
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-sm text-[#232323]">
                    {route.stops.map((stop, idx) => (
                      <li key={`${route.id}-${idx}`} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#183D3E] text-xs font-semibold tabular-nums text-[#F2C349]">
                          {idx + 1}
                        </span>
                        <span>{stop}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
