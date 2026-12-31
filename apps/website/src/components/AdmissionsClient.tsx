"use client";

import { useRef, useState } from "react";
import { Download, Phone, Trash2, Upload, User } from "lucide-react";
import type { SchoolSettings, TransportRoutePublic } from "@school-os/shared-types";
import { useLocale } from "@/components/LocaleProvider";
import {
  openPrintableAdmissionForm,
  type AdmissionReceiptData,
} from "@/lib/admission-pdf";

const GRADES = [
  { value: "Bal-Vatika", en: "Bal-Vatika (Pre-Primary)", gu: "બાલવાટીકા", hi: "बालवाटिका" },
  { value: "Std 1", en: "Std 1", gu: "ધોરણ ૧", hi: "कक्षा 1" },
  { value: "Std 2", en: "Std 2", gu: "ધોરણ ૨", hi: "कक्षा 2" },
  { value: "Std 3", en: "Std 3", gu: "ધોરણ ૩", hi: "कक्षा 3" },
  { value: "Std 4", en: "Std 4", gu: "ધોરણ ૪", hi: "कक्षा 4" },
  { value: "Std 5", en: "Std 5", gu: "ધોરણ ૫", hi: "कक्षा 5" },
  { value: "Std 6", en: "Std 6", gu: "ધોરણ ૬", hi: "कक्षा 6" },
  { value: "Std 7", en: "Std 7", gu: "ધોરણ ૭", hi: "कक्षा 7" },
  { value: "Std 8", en: "Std 8", gu: "ધોરણ ૮", hi: "कक्षा 8" },
  { value: "Std 9", en: "Std 9", gu: "ધોરણ ૯", hi: "कक्षा 9" },
  { value: "Std 10", en: "Std 10", gu: "ધોરણ ૧૦", hi: "कक्षा 10" },
  {
    value: "Std 11 General Stream",
    en: "Std 11: General Stream (Arts / Commerce)",
    gu: "ધોરણ ૧૧: સામાન્ય પ્રવાહ",
    hi: "कक्षा 11: सामान्य प्रवाह",
  },
  {
    value: "Std 11 Science Stream",
    en: "Std 11: Science Stream",
    gu: "ધોરણ ૧૧: વિજ્ઞાન પ્રવાહ",
    hi: "कक्षा 11: विज्ञान प्रवाह",
  },
  {
    value: "Std 12 General Stream",
    en: "Std 12: General Stream (Arts / Commerce)",
    gu: "ધોરણ ૧૨: સામાન્ય પ્રવાહ",
    hi: "कक्षा 12: सामान्य प्रवाह",
  },
  {
    value: "Std 12 Science Stream",
    en: "Std 12: Science Stream",
    gu: "ધોરણ ૧૨: વિજ્ઞાન પ્રવાહ",
    hi: "कक्षा 12: विज्ञान प्रवाह",
  },
];

const VILLAGES = [
  { en: "Kesharpura, Ta. Idar", gu: "કેશરપુરા, તા. ઈડર" },
  { en: "Haripura, Ta. Idar", gu: "હરિપુરા, તા. ઈડર" },
  { en: "Zahirpura, Ta. Idar", gu: "ઝહિરપુરા, તા. ઈડર" },
  { en: "Kishorgadh, Ta. Idar", gu: "કિશોરગઢ, તા. ઈડર" },
  { en: "Jethipura, Ta. Idar", gu: "જેઠીપુરા, તા. ઈડર" },
  { en: "Jivapur, Ta. Idar", gu: "જીવાપુર, તા. ઈડર" },
  { en: "Aroda, Ta. Idar", gu: "અરોડા, તા. ઈડર" },
  { en: "Bolundra, Ta. Idar", gu: "બોલુંદ્રા, તા. ઈડર" },
  { en: "Jadar, Ta. Idar", gu: "જાદર, તા. ઈડર" },
  { en: "Daramli, Ta. Idar", gu: "દરામલી, તા. ઈડર" },
  { en: "Davad, Ta. Idar", gu: "દાવડ, તા. ઈડર" },
  { en: "Prempur, Ta. Idar", gu: "પ્રેમપુર, તા. ઈડર" },
  { en: "Gadha, Ta. Himmatnagar", gu: "ગઢા, તા. હિંમતનગર" },
  { en: "Mangadh, Ta. Idar", gu: "માનગઢ, તા. ઈડર" },
  { en: "Vaktapur, Ta. Himmatnagar", gu: "વક્તાપુર, તા. હિંમતનગર" },
  { en: "Deshotar, Ta. Idar", gu: "દેશોતર, તા. ઈડર" },
  { en: "Badoli, Ta. Idar", gu: "બડોલી, તા. ઈડર" },
  { en: "Gambhirpura, Ta. Idar", gu: "ગંભીરપુરા, તા. ઈડર" },
  { en: "Surpur, Ta. Idar", gu: "સુરપુર, તા. ઈડર" },
  { en: "Kabso Gadha, Ta. Idar", gu: "કાબસો ગઢા, તા. ઈડર" },
  { en: "Madhva, Ta. Idar", gu: "માઢવા, તા. ઈડર" },
  { en: "Rangpur, Ta. Idar", gu: "રંગપુર, તા. ઈડર" },
  { en: "Hariom Kampa, Ta. Himmatnagar", gu: "હરિઓમ કંપા, તા. હિંમતનગર" },
  { en: "Finchod, Ta. Idar", gu: "ફિંચોડ, તા. ઈડર" },
  { en: "Sachodar, Ta. Himmatnagar", gu: "સાચોદર, તા. હિંમતનગર" },
  { en: "Pimpodar, Ta. Idar", gu: "પિંપોદર, તા. ઈડર" },
];

const INITIAL_FORM = {
  applyingForGrade: "Std 1",
  studentName: "",
  gender: "MALE" as "MALE" | "FEMALE",
  dateOfBirth: "",
  guardianPhone: "",
  village: "",
  otherVillage: "",
  previousSchool: "",
  guardianName: "",
  guardianEmail: "",
  transportRequired: false,
  preferredRouteCode: "",
  notes: "",
};

interface AdmissionsClientProps {
  settings: SchoolSettings;
  routes: TransportRoutePublic[];
}

export function AdmissionsClient({ settings, routes }: AdmissionsClientProps) {
  const { locale, t } = useLocale();
  const [formLang, setFormLang] = useState<"en" | "gu">(locale === "gu" ? "gu" : "en");
  const isGu = formLang === "gu";
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [trackingResult, setTrackingResult] = useState<AdmissionReceiptData | null>(null);

  const [form, setForm] = useState(INITIAL_FORM);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPhotoError(
        isGu
          ? "ફક્ત JPG, PNG અથવા WEBP ફોટો પસંદ કરો."
          : "Please select a JPG, PNG, or WEBP photo."
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(
        isGu
          ? "ફોટોની સાઈઝ 5 MB થી ઓછી હોવી જોઈએ."
          : "Photo must be 5 MB or smaller."
      );
      return;
    }
    setPhotoError(null);
    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function clearPhoto() {
    setPhotoFile(null);
    setPhotoPreview(null);
    setPhotoError(null);
    if (photoInputRef.current) {
      photoInputRef.current.value = "";
    }
  }

  const [statusCode, setStatusCode] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusData, setStatusData] = useState<{
    trackingCode: string;
    studentName: string;
    applyingForGrade: string;
    status: string;
    publicRemark: string;
    updatedAt: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.village && !form.otherVillage.trim()) {
      setSubmitError(
        isGu
          ? "કૃપા કરીને તમારું ગામ પસંદ કરો અથવા અન્ય ગામનું નામ લખો."
          : "Please select your village or enter your village name below."
      );
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setTrackingResult(null);
    setPopupBlocked(false);

    try {
      let studentPhotoUrl = "";
      if (photoFile) {
        const fd = new FormData();
        fd.append("file", photoFile);
        const uploadRes = await fetch("/api/admissions/photo", {
          method: "POST",
          body: fd,
        });
        const uploadJson = await uploadRes.json();
        if (!uploadRes.ok) {
          setSubmitError(
            uploadJson?.error?.message ||
              (isGu
                ? "વિદ્યાર્થીનો ફોટો અપલોડ થઈ શક્યો નથી."
                : "Could not upload student photo. Please try another image.")
          );
          return;
        }
        studentPhotoUrl = uploadJson.url || "";
      }

      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, studentPhotoUrl }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(
          json?.error?.message || "Could not submit your application. Please check all fields."
        );
        return;
      }
      setTrackingResult(json.data);
      setStatusCode(json.data.trackingCode);
    } catch {
      setSubmitError("Network error while submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCheckStatus(e: React.FormEvent) {
    e.preventDefault();
    setCheckingStatus(true);
    setStatusError(null);
    setStatusData(null);

    try {
      const res = await fetch(
        `/api/admissions/status?code=${encodeURIComponent(statusCode.trim())}`
      );
      const json = await res.json();
      if (!res.ok) {
        setStatusError(json?.error?.message || "Application not found.");
        return;
      }
      setStatusData(json.data);
    } catch {
      setStatusError("Unable to reach the server right now. Please try again.");
    } finally {
      setCheckingStatus(false);
    }
  }

  return (
    <section className="bg-[#FAF8F5] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Official Admission Registration Form */}
          <div className="rounded-[24px] border border-[#DCE2E2] bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
            <div className="flex flex-col gap-4 border-b border-[#E5E8E8] pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
                  {isGu ? "પ્રવેશ રજીસ્ટ્રેશન ફોર્મ" : "Registration Form"}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-[#1F4E4F] sm:text-3xl">
                  {isGu
                    ? "આશિષ વિદ્યાલય: ઓનલાઈન એડમિશન ફોર્મ"
                    : "Ashish Vidhyalay: Admission Registration"}
                </h2>
                <p className="mt-2 text-sm text-[#4F5B5B]">
                  {isGu
                    ? "બાળકની સંપૂર્ણ માહિતી ફોર્મમાં ભરવી. ડોક્યુમેન્ટ્સ જમા કરાવવા ફોન કરીને જાણ કરીશું."
                    : "Fill in the student's complete details below. Our school office will call you to visit for document verification."}
                </p>
              </div>

              {/* Direct Form Language Switcher: English / ગુજરાતી */}
              <div
                className="inline-flex shrink-0 self-start rounded-full border border-[#183D3E]/25 bg-[#F0F6F6] p-1"
                role="group"
                aria-label="Admission form language"
              >
                <button
                  type="button"
                  aria-pressed={formLang === "en"}
                  onClick={() => setFormLang("en")}
                  className={`min-h-[36px] rounded-full px-4 text-xs font-semibold transition-colors ${
                    formLang === "en"
                      ? "bg-[#183D3E] text-[#F2C349]"
                      : "text-[#183D3E] hover:bg-white/70"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  aria-pressed={formLang === "gu"}
                  onClick={() => setFormLang("gu")}
                  className={`min-h-[36px] rounded-full px-4 text-xs font-semibold transition-colors ${
                    formLang === "gu"
                      ? "bg-[#183D3E] text-[#F2C349]"
                      : "text-[#183D3E] hover:bg-white/70"
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
            </div>

            {!settings.admissionsOpen ? (
              <div className="mt-6 border border-[#A31F19]/30 bg-[#FCF5F5] p-4 text-sm text-[#232323]">
                {t.admissions.closedBanner}
              </div>
            ) : trackingResult ? (
              <div className="mt-6 border border-[#1F4E4F]/25 bg-[#F0F6F6] p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#1F4E4F]">
                      {isGu
                        ? "એડમિશન ફોર્મ સફળતાપૂર્વક સબમિટ થયું છે!"
                        : "Registration submitted successfully!"}
                    </p>
                    <p className="mt-2 text-sm text-[#4F5B5B]">
                      {isGu
                        ? "તમારી અરજીનું સ્ટેટસ જોવા માટે આ ટ્રેકિંગ કોડ સાચવી રાખો:"
                        : "Save your tracking code to check admission status updates:"}
                    </p>
                    <p className="mt-3 font-mono text-2xl font-bold tracking-wide text-[#A31F19]">
                      {trackingResult.trackingCode}
                    </p>
                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs text-[#232323] sm:grid-cols-2">
                      <div>
                        <span className="font-semibold text-[#5A6565]">Student:</span>{" "}
                        {trackingResult.studentName}
                      </div>
                      <div>
                        <span className="font-semibold text-[#5A6565]">Standard:</span>{" "}
                        {trackingResult.applyingForGrade}
                      </div>
                      <div>
                        <span className="font-semibold text-[#5A6565]">DOB:</span>{" "}
                        {trackingResult.dateOfBirth}
                      </div>
                      <div>
                        <span className="font-semibold text-[#5A6565]">Mobile:</span>{" "}
                        {trackingResult.guardianPhone}
                      </div>
                      <div className="sm:col-span-2">
                        <span className="font-semibold text-[#5A6565]">Village / Address:</span>{" "}
                        {trackingResult.address}
                      </div>
                    </dl>
                  </div>

                  {photoPreview && (
                    <div className="h-28 w-24 shrink-0 overflow-hidden rounded border-2 border-[#1F4E4F] bg-white shadow-sm">
                      <img
                        src={photoPreview}
                        alt={`${trackingResult.studentName} passport photo`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>

                {popupBlocked && (
                  <p className="mt-4 border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900" role="alert">
                    {isGu
                      ? "તમારા બ્રાઉઝરે પ્રિન્ટ વિન્ડો બ્લોક કરી છે. કૃપા કરીને પોપ-અપ્સ ચાલુ કરો અને ફરીથી Download પર ક્લિક કરો."
                      : "Your browser blocked the print window. Please allow pop-ups for this site and click Download again."}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const opened = openPrintableAdmissionForm(
                        trackingResult,
                        settings,
                        photoPreview || undefined
                      );
                      setPopupBlocked(!opened);
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#183D3E] px-6 text-sm font-bold text-[#F2C349] shadow-sm transition-colors hover:bg-[#A31F19] hover:text-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {isGu
                      ? "એડમિશન ફોર્મ ડાઉનલોડ કરો (PDF)"
                      : "Download Admission Form (PDF)"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTrackingResult(null);
                      setForm(INITIAL_FORM);
                      clearPhoto();
                      setPopupBlocked(false);
                    }}
                    className="min-h-[46px] border border-[#1F4E4F] bg-white px-5 text-sm font-semibold text-[#1F4E4F] hover:bg-[#1F4E4F] hover:text-white"
                  >
                    {isGu ? "બીજું ફોર્મ ભરો" : "Submit Another Registration"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                {submitError && (
                  <div
                    className="border border-red-300 bg-red-50 p-3 text-sm text-red-800"
                    role="alert"
                  >
                    {submitError}
                  </div>
                )}

                {/* 0. Student Passport Photo Upload */}
                <div className="flex flex-col gap-4 rounded-2xl border border-[#DCE2E2] bg-[#FAF8F5] p-4 sm:flex-row sm:items-center">
                  <div className="flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-[#183D3E]/30 bg-white">
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Student passport preview"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 p-2 text-center text-[#5A6565]">
                        <User className="h-7 w-7 text-[#1F4E4F]/60" aria-hidden="true" />
                        <span className="text-[10px] font-semibold leading-tight">
                          {isGu ? "પાસપોર્ટ ફોટો" : "Passport Photo"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="studentPhoto"
                      className="block text-sm font-semibold text-[#232323]"
                    >
                      {isGu
                        ? "વિદ્યાર્થીનો પાસપોર્ટ સાઈઝ ફોટો"
                        : "Student Passport-Size Photo"}
                    </label>
                    <p className="mt-0.5 text-xs text-[#5A6565]">
                      {isGu
                        ? "JPG, PNG અથવા WEBP (મહત્તમ 5 MB). ડાઉનલોડ કરેલા ફોર્મમાં ફોટો આપમેળે આવશે."
                        : "JPG, PNG, or WEBP (max 5 MB). Included automatically on your downloadable PDF form."}
                    </p>
                    <input
                      ref={photoInputRef}
                      id="studentPhoto"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#183D3E]/30 bg-white px-4 text-xs font-semibold text-[#183D3E] transition-colors hover:bg-[#183D3E] hover:text-white"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        {photoPreview
                          ? isGu
                            ? "ફોટો બદલો"
                            : "Change Photo"
                          : isGu
                            ? "ફોટો અપલોડ કરો"
                            : "Upload Student Photo"}
                      </button>
                      {photoPreview && (
                        <button
                          type="button"
                          onClick={clearPhoto}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {isGu ? "દૂર કરો" : "Remove"}
                        </button>
                      )}
                    </div>
                    {photoError && (
                      <p className="mt-2 text-xs font-medium text-red-700" role="alert">
                        {photoError}
                      </p>
                    )}
                  </div>
                </div>

                {/* 1. Standard / Stream */}
                <div>
                  <label
                    htmlFor="applyingForGrade"
                    className="block text-sm font-semibold text-[#232323]"
                  >
                    {isGu
                      ? "આશિષ વિદ્યાલયમાં પ્રવેશ મેળવવા માટે ધોરણ *"
                      : "Standard / Stream Applying For *"}
                  </label>
                  <select
                    id="applyingForGrade"
                    required
                    value={form.applyingForGrade}
                    onChange={(e) => setForm({ ...form, applyingForGrade: e.target.value })}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                  >
                    {GRADES.map((g) => (
                      <option key={g.value} value={g.value}>
                        {isGu ? g.gu : g.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Student Full Name */}
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-semibold text-[#232323]"
                  >
                    {isGu
                      ? "વિદ્યાર્થીનું પૂરું નામ (અટક, નામ અને પિતાનું નામ) *"
                      : "Student Full Name (Surname, First Name & Father's Name) *"}
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder={
                      isGu ? "અટક નામ પિતાનું નામ" : "Surname  First Name  Father's Name"
                    }
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                  />
                </div>

                {/* 3. Gender (Boy / Girl) & 4. Date of Birth */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <fieldset>
                    <legend className="block text-sm font-semibold text-[#232323]">
                      {isGu ? "વિદ્યાર્થીની જાતિ (કુમાર / કન્યા) *" : "Gender (Boy / Girl) *"}
                    </legend>
                    <div className="mt-1.5 grid grid-cols-2 gap-3">
                      {(
                        [
                          { value: "MALE", en: "Boy", gu: "કુમાર" },
                          { value: "FEMALE", en: "Girl", gu: "કન્યા" },
                        ] as const
                      ).map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
                            form.gender === opt.value
                              ? "border-[#183D3E] bg-[#F0F6F6] text-[#183D3E]"
                              : "border-[#DCE2E2] bg-white text-[#4F5B5B]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="gender"
                            value={opt.value}
                            checked={form.gender === opt.value}
                            onChange={() => setForm({ ...form, gender: opt.value })}
                            className="h-4 w-4 accent-[#1F4E4F]"
                          />
                          <span>{isGu ? opt.gu : opt.en}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="dateOfBirth"
                      className="block text-sm font-semibold text-[#232323]"
                    >
                      {isGu ? "જન્મ તારીખ *" : "Date of Birth *"}
                    </label>
                    <input
                      id="dateOfBirth"
                      type="date"
                      required
                      value={form.dateOfBirth}
                      onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                    />
                  </div>
                </div>

                {/* 5. Parent Mobile / WhatsApp Number */}
                <div>
                  <label
                    htmlFor="guardianPhone"
                    className="block text-sm font-semibold text-[#232323]"
                  >
                    {isGu
                      ? "વાલીનો મોબાઈલ / વોટ્સએપ નંબર *"
                      : "Parent Mobile / WhatsApp Number *"}
                  </label>
                  <input
                    id="guardianPhone"
                    type="tel"
                    required
                    value={form.guardianPhone}
                    onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                    placeholder="e.g., 9876543210"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                  />
                </div>

                {/* 6. Village Dropdown & 7. Other Village */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="village"
                      className="block text-sm font-semibold text-[#232323]"
                    >
                      {isGu
                        ? "વિદ્યાર્થીના રહેઠાણનું સરનામું (ગામ)"
                        : "Student Residence Village"}
                    </label>
                    <select
                      id="village"
                      value={form.village}
                      onChange={(e) => setForm({ ...form, village: e.target.value })}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                    >
                      <option value="">
                        {isGu ? "ગામ પસંદ કરો..." : "Select village..."}
                      </option>
                      {VILLAGES.map((v) => (
                        <option key={v.en} value={v.en}>
                          {isGu ? v.gu : v.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="otherVillage"
                      className="block text-sm font-semibold text-[#232323]"
                    >
                      {isGu
                        ? "ઉપર સિવાયના અન્ય ગામ"
                        : "Other Village (if not listed)"}
                    </label>
                    <input
                      id="otherVillage"
                      type="text"
                      value={form.otherVillage}
                      onChange={(e) => setForm({ ...form, otherVillage: e.target.value })}
                      placeholder={isGu ? "ગામ અને તાલુકાનું નામ" : "Village & Taluka name"}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Optional Additional Details */}
                <div className="border-t border-[#E5E8E8] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A6565]">
                    {isGu ? "વધારાની માહિતી (મરજિયાત)" : "Optional Details"}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guardianName"
                        className="block text-xs font-medium text-[#4F5B5B]"
                      >
                        {isGu ? "વાલીનું નામ (મરજિયાત)" : "Parent / Guardian Name (optional)"}
                      </label>
                      <input
                        id="guardianName"
                        type="text"
                        value={form.guardianName}
                        onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                        placeholder={isGu ? "પિતા / માતાનું નામ" : "Father / Mother name"}
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="previousSchool"
                        className="block text-xs font-medium text-[#4F5B5B]"
                      >
                        {isGu ? "અગાઉની શાળા (મરજિયાત)" : "Previous School (optional)"}
                      </label>
                      <input
                        id="previousSchool"
                        type="text"
                        value={form.previousSchool}
                        onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                        placeholder={isGu ? "અગાઉની શાળાનું નામ" : "If transferring from another school"}
                        className="mt-1 min-h-[42px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* School Bus Transport Option */}
                <div className="rounded-xl border border-[#DCE2E2] bg-[#F0F6F6] p-4">
                  <label className="flex items-center gap-3 text-sm font-medium text-[#1F4E4F]">
                    <input
                      type="checkbox"
                      checked={form.transportRequired}
                      onChange={(e) =>
                        setForm({ ...form, transportRequired: e.target.checked })
                      }
                      className="h-4 w-4 accent-[#1F4E4F]"
                    />
                    {isGu
                      ? "સ્કૂલ બસ / ટ્રાન્સપોર્ટ સુવિધા જોઈએ છે"
                      : "Need school bus / transport facility"}
                  </label>

                  {form.transportRequired && routes.length > 0 && (
                    <div className="mt-3">
                      <label
                        htmlFor="preferredRouteCode"
                        className="block text-xs font-medium text-[#4F5B5B]"
                      >
                        Preferred Route (optional)
                      </label>
                      <select
                        id="preferredRouteCode"
                        value={form.preferredRouteCode}
                        onChange={(e) =>
                          setForm({ ...form, preferredRouteCode: e.target.value })
                        }
                        className="mt-1 min-h-[42px] w-full border border-[#DCE2E2] bg-white px-3 text-sm focus:border-[#1F4E4F] focus:outline-none"
                      >
                        <option value="">Select a route (if known)</option>
                        {routes.map((r) => (
                          <option key={r.id} value={r.code}>
                            {r.code} - {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] w-full rounded-full bg-[#183D3E] px-8 text-sm font-bold text-[#F2C349] shadow-sm transition-colors hover:bg-[#A31F19] hover:text-white disabled:opacity-60 sm:w-auto"
                >
                  {submitting
                    ? isGu
                      ? "સબમિટ થાય છે..."
                      : "Submitting..."
                    : isGu
                      ? "એડમિશન ફોર્મ સબમિટ કરો"
                      : "Submit Registration"}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar: Status Checker + Helpline */}
          <div className="space-y-6 lg:col-span-4">
            <aside id="status" className="rounded-[24px] border border-[#DCE2E2] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1F4E4F]">
                {t.admissions.checkStatusTitle}
              </h2>
              <p className="mt-2 text-sm text-[#4F5B5B]">
                Enter the tracking code issued when you submitted your registration.
              </p>
              <form onSubmit={handleCheckStatus} className="mt-4 space-y-3">
                <div>
                  <label htmlFor="statusCode" className="sr-only">
                    Tracking Code
                  </label>
                  <input
                    id="statusCode"
                    type="text"
                    required
                    value={statusCode}
                    onChange={(e) => setStatusCode(e.target.value)}
                    placeholder="ADM-2026-XXXXXX"
                    className="min-h-[44px] w-full rounded-xl border border-[#DCE2E2] px-3.5 font-mono text-sm uppercase focus:border-[#183D3E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={checkingStatus}
                  className="min-h-[44px] w-full rounded-full border border-[#183D3E]/30 bg-[#F0F6F6] px-4 text-sm font-semibold text-[#183D3E] transition-colors hover:bg-[#183D3E] hover:text-white disabled:opacity-60"
                >
                  {checkingStatus ? "Checking..." : t.admissions.checkButton}
                </button>
              </form>

              {statusError && (
                <p
                  className="mt-4 border border-red-200 bg-red-50 p-3 text-xs text-red-800"
                  role="alert"
                >
                  {statusError}
                </p>
              )}

              {statusData && (
                <div className="mt-4 border border-[#DCE2E2] bg-[#FAF8F5] p-4 text-sm">
                  <p className="font-mono text-xs text-[#6B7676]">{statusData.trackingCode}</p>
                  <p className="mt-1 font-bold text-[#1F4E4F]">{statusData.studentName}</p>
                  <p className="text-xs text-[#4F5B5B]">{statusData.applyingForGrade}</p>
                  <p className="mt-3 inline-block border border-[#1F4E4F]/20 bg-white px-2.5 py-1 text-xs font-semibold text-[#1F4E4F]">
                    Status: {statusData.status.replace("_", " ")}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4F5B5B]">
                    {statusData.publicRemark}
                  </p>
                </div>
              )}
            </aside>

            <aside className="rounded-[24px] bg-[#183D3E] p-6 text-white shadow-md">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2C349]">
                Admission Helpline
              </p>
              <h3 className="mt-1.5 text-lg font-bold">Need Help?</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href="tel:9925650820"
                  className="flex items-center gap-2.5 text-white/95 hover:text-white hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F4D6D4]" aria-hidden="true" />
                  <span>Z.M. Sir: 9925650820</span>
                </a>
                <a
                  href="tel:9726151144"
                  className="flex items-center gap-2.5 text-white/95 hover:text-white hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F4D6D4]" aria-hidden="true" />
                  <span>Hardikkumar Chauhan (Bio): 9726151144</span>
                </a>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-white/95 hover:text-white hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F4D6D4]" aria-hidden="true" />
                  <span>Office: {settings.phone}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
