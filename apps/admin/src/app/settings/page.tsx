"use client";

import { useEffect, useState } from "react";
import type { SchoolSettings } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SchoolSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/site")
      .then((res) => res.json())
      .then((json) => setForm(json.data))
      .catch(() => setError("Could not load school settings."))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSavedMsg(null);
    setError(null);

    try {
      const res = await fetch("/api/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Failed to save settings.");
        return;
      }
      setForm(json.data);
      setSavedMsg("Settings saved. The public school website now shows your updated details.");
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">School Settings</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Customize school identity, affiliation, admission status, principal message, and contact information.
          </p>
        </div>

        {loading || !form ? (
          <div className="rounded border border-canvas-border bg-white p-6 text-sm text-ink-muted">
            {error || "Loading settings..."}
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6 rounded border border-canvas-border bg-white p-6 sm:p-8">
            {savedMsg && (
              <div className="rounded border border-forest/30 bg-forest-tint p-3 text-sm text-forest">
                {savedMsg}
              </div>
            )}
            {error && (
              <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800" role="alert">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="s-name" className="block text-sm font-medium text-ink">School Name *</label>
                <input id="s-name" required value={form.schoolName} onChange={(e) => setForm({ ...form, schoolName: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="s-logo" className="block text-sm font-medium text-ink">Monogram (1-4 chars)</label>
                <input id="s-logo" maxLength={4} value={form.logoText} onChange={(e) => setForm({ ...form, logoText: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="s-tag" className="block text-sm font-medium text-ink">Tagline *</label>
              <input id="s-tag" required value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="s-loc" className="block text-sm font-medium text-ink">Location Label *</label>
                <input id="s-loc" required value={form.locationLabel} onChange={(e) => setForm({ ...form, locationLabel: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="s-aff" className="block text-sm font-medium text-ink">Board Affiliation *</label>
                <input id="s-aff" required value={form.affiliationLabel} onChange={(e) => setForm({ ...form, affiliationLabel: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="s-yr" className="block text-sm font-medium text-ink">Academic Year *</label>
                <input id="s-yr" required value={form.academicYear} onChange={(e) => setForm({ ...form, academicYear: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="s-adml" className="block text-sm font-medium text-ink">Admission Label</label>
                <input id="s-adml" required value={form.admissionSessionLabel} onChange={(e) => setForm({ ...form, admissionSessionLabel: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>

            <label className="flex items-center gap-3 rounded border border-canvas-border bg-canvas p-3 text-sm font-medium text-ink">
              <input
                type="checkbox"
                checked={form.admissionsOpen}
                onChange={(e) => setForm({ ...form, admissionsOpen: e.target.checked })}
                className="h-4 w-4 accent-forest"
              />
              Accept online admission inquiries on the public website
            </label>

            <div className="grid grid-cols-1 gap-4 border-t border-canvas-border pt-5 sm:grid-cols-2">
              <div>
                <label htmlFor="s-email" className="block text-sm font-medium text-ink">Office Email *</label>
                <input id="s-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="s-phone" className="block text-sm font-medium text-ink">Office Phone *</label>
                <input id="s-phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="s-addr" className="block text-sm font-medium text-ink">Campus Address *</label>
              <textarea id="s-addr" rows={2} required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
            </div>

            <div>
              <label htmlFor="s-hrs" className="block text-sm font-medium text-ink">Office Hours *</label>
              <input id="s-hrs" required value={form.officeHours} onChange={(e) => setForm({ ...form, officeHours: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>

            <div className="space-y-4 border-t border-canvas-border pt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="s-pname" className="block text-sm font-medium text-ink">Principal Name *</label>
                  <input id="s-pname" required value={form.principalName} onChange={(e) => setForm({ ...form, principalName: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
                </div>
                <div>
                  <label htmlFor="s-ptitle" className="block text-sm font-medium text-ink">Title *</label>
                  <input id="s-ptitle" required value={form.principalTitle} onChange={(e) => setForm({ ...form, principalTitle: e.target.value })} className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="s-pmsg" className="block text-sm font-medium text-ink">Principal&apos;s Message *</label>
                <textarea id="s-pmsg" rows={4} required value={form.principalMessage} onChange={(e) => setForm({ ...form, principalMessage: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
              </div>
              <div>
                <label htmlFor="s-about" className="block text-sm font-medium text-ink">About Summary *</label>
                <textarea id="s-about" rows={3} required value={form.aboutSummary} onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
              </div>
              <div>
                <label htmlFor="s-mission" className="block text-sm font-medium text-ink">Mission Statement *</label>
                <textarea id="s-mission" rows={2} required value={form.missionStatement} onChange={(e) => setForm({ ...form, missionStatement: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
              </div>
              <div>
                <label htmlFor="s-vision" className="block text-sm font-medium text-ink">Vision Statement *</label>
                <textarea id="s-vision" rows={2} required value={form.visionStatement} onChange={(e) => setForm({ ...form, visionStatement: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
              </div>
            </div>

            <div className="space-y-4 border-t border-canvas-border pt-5">
              <h2 className="font-display text-lg font-semibold text-ink">
                WhatsApp &amp; Official Social Media
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="s-wa" className="block text-sm font-medium text-ink">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    id="s-wa"
                    placeholder="919426032450"
                    value={form.whatsappNumber || ""}
                    onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="s-fb" className="block text-sm font-medium text-ink">
                    Facebook Page URL
                  </label>
                  <input
                    id="s-fb"
                    type="url"
                    placeholder="https://facebook.com/..."
                    value={form.facebookUrl || ""}
                    onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="s-ig" className="block text-sm font-medium text-ink">
                    Instagram Profile URL
                  </label>
                  <input
                    id="s-ig"
                    type="url"
                    placeholder="https://instagram.com/..."
                    value={form.instagramUrl || ""}
                    onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="s-yt" className="block text-sm font-medium text-ink">
                    YouTube Channel URL
                  </label>
                  <input
                    id="s-yt"
                    type="url"
                    placeholder="https://youtube.com/..."
                    value={form.youtubeUrl || ""}
                    onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                    className="mt-1 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="min-h-[48px] rounded bg-forest px-6 text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save School Settings"}
            </button>
          </form>
        )}
      </div>
    </AdminShell>
  );
}
