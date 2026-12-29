import type { SchoolSettings } from "./index";

export interface AdmissionReceiptData {
  trackingCode: string;
  studentName: string;
  applyingForGrade: string;
  dateOfBirth: string;
  gender: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail?: string;
  address: string;
  previousSchool?: string;
  transportRequired: boolean;
  preferredRouteCode?: string;
  studentPhotoUrl?: string;
  status?: string;
  submittedAt: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatGender(gender: string): string {
  if (gender === "MALE") return "Boy (Male)";
  if (gender === "FEMALE") return "Girl (Female)";
  return "Other";
}

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function openPrintableAdmissionForm(
  data: AdmissionReceiptData,
  settings: SchoolSettings,
  photoPreviewSrc?: string
): boolean {
  const origin = window.location.origin;
  const logoSrc = `${origin}/images/ashish-vidhyalay-logo.png`;
  const resolvedPhotoUrl = data.studentPhotoUrl
    ? data.studentPhotoUrl.startsWith("http")
      ? data.studentPhotoUrl
      : `${origin}${data.studentPhotoUrl}`
    : "";
  const rawPhoto = photoPreviewSrc || resolvedPhotoUrl;
  const safePhoto = rawPhoto ? escapeHtml(rawPhoto) : "";

  const submittedLabel = formatDate(data.submittedAt);
  const dobLabel = data.dateOfBirth ? formatDate(data.dateOfBirth) : "-";
  const statusLabel = data.status ? data.status.replaceAll("_", " ") : "Pending Verification";
  const transportText = data.transportRequired
    ? `Yes${data.preferredRouteCode ? ` (Route: ${data.preferredRouteCode})` : ""}`
    : "No";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admission Form - ${escapeHtml(data.trackingCode)} - ${escapeHtml(settings.schoolName)}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      background: #f1f4f4;
      color: #1c2525;
      line-height: 1.45;
    }
    .toolbar {
      max-width: 794px;
      margin: 0 auto 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      background: #183d3e;
      color: #fff;
      border-radius: 10px;
    }
    .toolbar-note {
      font-size: 13px;
      opacity: 0.92;
    }
    .toolbar-actions {
      display: flex;
      gap: 8px;
    }
    .btn {
      cursor: pointer;
      border: none;
      border-radius: 8px;
      padding: 9px 16px;
      font-size: 13px;
      font-weight: 700;
    }
    .btn-gold {
      background: #f2c349;
      color: #141414;
    }
    .btn-ghost {
      background: rgba(255,255,255,0.14);
      color: #fff;
      border: 1px solid rgba(255,255,255,0.28);
    }
    .sheet {
      max-width: 794px;
      margin: 0 auto;
      background: #fff;
      border: 1.5px solid #183d3e;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0,0,0,0.08);
    }
    .header-top {
      background: #183d3e;
      color: #fff;
      padding: 20px 26px;
      display: flex;
      align-items: center;
      gap: 18px;
      border-bottom: 4px solid #f2c349;
    }
    .logo-box {
      width: 82px;
      height: 82px;
      background: #fff;
      border-radius: 12px;
      padding: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .logo-box img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .school-meta {
      flex: 1;
      min-width: 0;
    }
    .trust-line {
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #f2c349;
      font-weight: 700;
      margin: 0 0 3px;
    }
    .school-name {
      margin: 0;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.01em;
      line-height: 1.15;
    }
    .school-sub {
      margin: 3px 0 0;
      font-size: 12px;
      color: rgba(255,255,255,0.9);
    }
    .title-bar {
      background: #a31f19;
      color: #fff;
      padding: 8px 26px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .content {
      padding: 22px 26px 26px;
    }
    .meta-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      padding: 12px 14px;
      background: #f5f8f8;
      border: 1px solid #d5dfdf;
      border-radius: 6px;
      margin-bottom: 20px;
    }
    .meta-item span {
      display: block;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #5b6868;
      font-weight: 700;
    }
    .meta-item strong {
      display: block;
      margin-top: 2px;
      font-size: 13.5px;
      color: #183d3e;
    }
    .code-mono {
      font-family: "Courier New", monospace;
      color: #a31f19 !important;
      font-size: 14px !important;
    }
    .profile-row {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      margin-bottom: 20px;
    }
    .profile-main {
      flex: 1;
      min-width: 0;
    }
    .photo-frame {
      width: 122px;
      height: 152px;
      border: 1.5px dashed #183d3e;
      border-radius: 4px;
      background: #fafcfc;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      text-align: center;
      padding: 4px;
    }
    .photo-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }
    .photo-placeholder {
      font-size: 10px;
      color: #5b6868;
      font-weight: 600;
      line-height: 1.4;
      padding: 8px;
    }
    .section-title {
      margin: 0 0 10px;
      padding-bottom: 5px;
      border-bottom: 1.5px solid #183d3e;
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #183d3e;
    }
    table.details {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 18px;
    }
    table.details th,
    table.details td {
      border: 1px solid #d5dfdf;
      padding: 8px 11px;
      font-size: 13px;
      vertical-align: top;
      text-align: left;
    }
    table.details th {
      width: 34%;
      background: #f5f8f8;
      color: #364545;
      font-weight: 700;
    }
    table.details td {
      color: #141c1c;
      font-weight: 600;
    }
    .checklist {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 7px 16px;
      padding: 12px 14px;
      border: 1px solid #d5dfdf;
      background: #fafcfc;
      border-radius: 6px;
      margin-bottom: 18px;
      font-size: 12px;
    }
    .check-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .box {
      width: 13px;
      height: 13px;
      border: 1.5px solid #183d3e;
      display: inline-block;
      flex-shrink: 0;
    }
    .declaration {
      font-size: 11.5px;
      color: #3d4a4a;
      background: #fcf5f5;
      border-left: 3px solid #a31f19;
      padding: 10px 14px;
      margin-bottom: 26px;
    }
    .signatures {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      margin-top: 28px;
    }
    .sig-box {
      border-top: 1px solid #183d3e;
      padding-top: 7px;
      font-size: 11.5px;
      font-weight: 700;
      color: #183d3e;
      text-align: center;
    }
    .sig-box span {
      display: block;
      font-weight: 400;
      color: #5b6868;
      margin-top: 2px;
      font-size: 10.5px;
    }
    .footer-note {
      border-top: 1px solid #dce2e2;
      background: #f5f8f8;
      padding: 10px 26px;
      font-size: 10.5px;
      color: #4f5b5b;
      display: flex;
      justify-content: space-between;
      gap: 12px;
    }
    @media print {
      body {
        background: #fff;
        padding: 0;
      }
      .toolbar {
        display: none !important;
      }
      .sheet {
        border: 1.5px solid #183d3e;
        box-shadow: none;
        max-width: none;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-note">
      Ready to save as PDF or print. Choose <strong>"Save as PDF"</strong> in the print dialog.
    </div>
    <div class="toolbar-actions">
      <button type="button" class="btn btn-gold" onclick="window.print()">Download / Save PDF</button>
      <button type="button" class="btn btn-ghost" onclick="window.close()">Close</button>
    </div>
  </div>

  <main class="sheet">
    <header class="header-top">
      <div class="logo-box">
        <img src="${escapeHtml(logoSrc)}" alt="${escapeHtml(settings.schoolName)} Logo" />
      </div>
      <div class="school-meta">
        <p class="trust-line">Shree Unnati Education Trust &bull; GSEB &bull; Gujarati Medium</p>
        <h1 class="school-name">${escapeHtml(settings.schoolName)}</h1>
        <p class="school-sub">${escapeHtml(settings.address)}</p>
        <p class="school-sub">Phone: ${escapeHtml(settings.phone)} &nbsp;|&nbsp; Email: ${escapeHtml(settings.email)}</p>
      </div>
    </header>

    <div class="title-bar">
      <span>Official Admission Registration Form</span>
      <span>Academic Session ${escapeHtml(settings.academicYear)}</span>
    </div>

    <div class="content">
      <div class="meta-strip">
        <div class="meta-item">
          <span>Application Tracking Code</span>
          <strong class="code-mono">${escapeHtml(data.trackingCode)}</strong>
        </div>
        <div class="meta-item">
          <span>Submission Date</span>
          <strong>${escapeHtml(submittedLabel)}</strong>
        </div>
        <div class="meta-item">
          <span>Current Status</span>
          <strong>${escapeHtml(statusLabel)}</strong>
        </div>
      </div>

      <h2 class="section-title">1. Student Information</h2>
      <div class="profile-row">
        <div class="profile-main">
          <table class="details" style="margin-bottom:0;">
            <tr>
              <th>Standard / Stream</th>
              <td>${escapeHtml(data.applyingForGrade)}</td>
            </tr>
            <tr>
              <th>Student Full Name</th>
              <td>${escapeHtml(data.studentName)}</td>
            </tr>
            <tr>
              <th>Gender</th>
              <td>${escapeHtml(formatGender(data.gender))}</td>
            </tr>
            <tr>
              <th>Date of Birth</th>
              <td>${escapeHtml(dobLabel)}</td>
            </tr>
            <tr>
              <th>Previous School</th>
              <td>${escapeHtml(data.previousSchool || "N/A")}</td>
            </tr>
          </table>
        </div>
        <div class="photo-frame">
          ${
            safePhoto
              ? `<img src="${safePhoto}" alt="Student Passport Photo" />`
              : `<div class="photo-placeholder">Affix Recent<br/>Passport Size<br/>Photo Here</div>`
          }
        </div>
      </div>

      <h2 class="section-title">2. Parent / Guardian &amp; Contact Details</h2>
      <table class="details">
        <tr>
          <th>Parent / Guardian Name</th>
          <td>${escapeHtml(data.guardianName || "Parent / Guardian")}</td>
        </tr>
        <tr>
          <th>Mobile / WhatsApp No.</th>
          <td>${escapeHtml(data.guardianPhone)}</td>
        </tr>
        ${
          data.guardianEmail
            ? `<tr>
          <th>Email Address</th>
          <td>${escapeHtml(data.guardianEmail)}</td>
        </tr>`
            : ""
        }
        <tr>
          <th>Village / Residence</th>
          <td>${escapeHtml(data.address)}</td>
        </tr>
        <tr>
          <th>School Bus Transport</th>
          <td>${escapeHtml(transportText)}</td>
        </tr>
      </table>

      <h2 class="section-title">3. Documents to Bring for Verification</h2>
      <div class="checklist">
        <div class="check-item"><span class="box"></span><span>Student Birth Certificate Copy</span></div>
        <div class="check-item"><span class="box"></span><span>Previous School Marksheet / Result</span></div>
        <div class="check-item"><span class="box"></span><span>School Leaving Certificate (LC), if applicable</span></div>
        <div class="check-item"><span class="box"></span><span>Student &amp; Parent Aadhaar Card Copy</span></div>
        <div class="check-item"><span class="box"></span><span>Residence Proof Copy</span></div>
        <div class="check-item"><span class="box"></span><span>2 Recent Passport-Size Photographs</span></div>
      </div>

      <div class="declaration">
        <strong>Declaration:</strong> I hereby declare that all details entered in this admission registration form are true and accurate to the best of my knowledge. I understand that final admission is subject to original document verification at the school office.
      </div>

      <div class="signatures">
        <div class="sig-box">
          Parent / Guardian Signature
          <span>Date: _____ / _____ / 20____</span>
        </div>
        <div class="sig-box">
          Principal / Authorized Signatory
          <span>${escapeHtml(settings.schoolName)}, Kesharpura (Office Stamp)</span>
        </div>
      </div>
    </div>

    <div class="footer-note">
      <span>Helpline: 9925650820 (Z.M. Sir) &bull; 9726151144 (Hardikkumar Chauhan)</span>
      <span>${escapeHtml(settings.schoolName)} &bull; Est. 1983</span>
    </div>
  </main>

  <script>
    window.addEventListener("load", function () {
      var imgs = Array.prototype.slice.call(document.images);
      Promise.all(imgs.map(function (img) {
        if (img.complete) return Promise.resolve();
        return new Promise(function (resolve) {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      })).then(function () {
        setTimeout(function () { window.print(); }, 250);
      });
    });
  </script>
</body>
</html>`;

  const win = window.open("", "_blank", "width=900,height=1000");
  if (!win) return false;
  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}
