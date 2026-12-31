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
          <div className="mb-10 flex items-start gap-3 rounded-[18px] bg-[#F0F6F6] p-5 text-sm leading-relaxed text-[#183D3E]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A31F19]" aria-hidden="true" />
            <p>
              For child safety and privacy, this public page displays route codes and stop names only. Transport fees are billed separately from school tuition fees, and student boarding records remain private with the school office.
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
                  className="overflow-hidden rounded-[20px] border border-[#DCE2E2] bg-white shadow-xs"
                >
                  <div className="flex items-start justify-between gap-4 bg-[#183D3E] px-6 py-5 text-white">
                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2C349]">
                        {route.code}
                      </span>
                      <h2 className="mt-1 text-xl font-bold leading-snug text-white sm:text-2xl">
                        {route.name}
                      </h2>
                    </div>
                    <div className="shrink-0 text-right text-xs tabular-nums text-white/85">
                      <p>Morning: <strong className="text-white">{route.morningStart}</strong></p>
                      <p className="mt-0.5">Return: <strong className="text-white">{route.afternoonDeparture}</strong></p>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A6565]">
                      Stops ({route.stops.length})
                    </h3>
                    <ol className="relative mt-4 space-y-3.5 text-sm text-[#232323]">
                      {route.stops.length > 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 left-[11px] top-3 w-px bg-[#DCE2E2]"
                        />
                      )}
                      {route.stops.map((stop, idx) => (
                        <li key={`${route.id}-${idx}`} className="relative flex items-center gap-3.5">
                          <span className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#183D3E] text-[11px] font-bold tabular-nums text-[#F2C349]">
                            {idx + 1}
                          </span>
                          <span className="font-medium text-[#2B3535]">{stop}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
