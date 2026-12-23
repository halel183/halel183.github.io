// Downloads the resume Word doc from a OneDrive share link and writes it as
// structured JSON for the resume page. Phone numbers and emails are dropped.
//
// RESUME_SHARE_URL: an "Anyone with the link can view" OneDrive link (no password).
// Without it, the committed src/data/resume.json is kept as is.

// The anonymous token OneDrive's own web viewer uses to open shared files
const TOKEN_URL = 'https://api-badgerp.svc.ms/v1.0/token';
const VIEWER_APP_ID = '5cbed6ac-a083-4e14-b191-b4ba07653de2';
const SHARES_API = 'https://my.microsoftpersonalcontent.com/_api/v2.0/shares';

async function downloadDocx(shareUrl: string): Promise<Buffer> {
  const tokenRes = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ appId: VIEWER_APP_ID }),
  });
  if (!tokenRes.ok) throw new Error(`OneDrive guest token request failed: ${tokenRes.status}`);
  const { token } = (await tokenRes.json()) as { token: string };

  const shareId = 'u!' + Buffer.from(shareUrl).toString('base64url');
  const fileRes = await fetch(`${SHARES_API}/${shareId}/driveitem/content`, {
    headers: { Authorization: `Badger ${token}`, Prefer: 'autoredeem' },
  });
  if (!fileRes.ok) {
    throw new Error(
      `OneDrive download failed: ${fileRes.status} ${await fileRes.text()}\n` +
        'Check the link is "Anyone with the link can view", with no password or expiry.',
    );
  }
  const bytes = Buffer.from(await fileRes.arrayBuffer());
  // A .docx is a zip file; anything else is an error page
  if (bytes.subarray(0, 2).toString() !== 'PK') throw new Error('OneDrive did not return a Word file');
  return bytes;
}
