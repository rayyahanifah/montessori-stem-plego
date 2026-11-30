// Vercel Serverless Function: /api/upload-drive
// Forwards mission photo uploads from tutors to the Google Apps Script Web App
// without exposing the Apps Script endpoint configuration in client bundles.

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzmKvJe0iLV9xSg1oGK_93NfP3KfhyW1IH17VxHq7HKRi6UliYBzReYdnuh2TOK9IYK/exec';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '12mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const appsScriptUrl = (process.env.GOOGLE_DRIVE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL).trim();

  try {
    const {
      base64Data,
      mimeType,
      schoolName,
      className,
      studentName,
      missionName,
      date,
    } = req.body || {};

    if (!base64Data || !mimeType || !studentName) {
      return res.status(400).json({
        error: { message: 'Missing required fields: base64Data, mimeType, or studentName.' },
      });
    }

    const payload = {
      base64Data: String(base64Data),
      mimeType: String(mimeType),
      schoolName: String(schoolName || 'PLEGO STEM'),
      className: String(className || 'General'),
      studentName: String(studentName),
      missionName: String(missionName || 'STEM Mission'),
      date: String(date || new Date().toISOString().slice(0, 10)),
    };

    const scriptRes = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow',
      body: JSON.stringify(payload),
    });

    const rawText = await scriptRes.text();
    let parsed = {};
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { raw: rawText };
    }

    if (!scriptRes.ok || parsed.error || parsed.status === 'error') {
      return res.status(502).json({
        error: {
          message: parsed?.error?.message || parsed?.message || parsed?.error || `Apps Script HTTP ${scriptRes.status}`,
        },
      });
    }

    const driveFileId =
      parsed.drive_file_id || parsed.fileId || parsed.file_id || parsed.id || null;
    const driveViewUrl =
      parsed.drive_view_url ||
      parsed.viewUrl ||
      parsed.webViewLink ||
      parsed.fileUrl ||
      parsed.url ||
      (driveFileId ? `https://drive.google.com/file/d/${driveFileId}/view` : null);

    const uploadedAt = new Date();
    const expiresAt = new Date(uploadedAt.getTime() + 14 * 24 * 60 * 60 * 1000);

    return res.status(200).json({
      success: true,
      drive_file_id: driveFileId,
      drive_view_url: driveViewUrl,
      drive_uploaded_at: uploadedAt.toISOString(),
      drive_expires_at: expiresAt.toISOString(),
      raw: parsed,
    });
  } catch (err) {
    return res.status(500).json({
      error: { message: err?.message || 'Internal server error during Drive upload' },
    });
  }
}
