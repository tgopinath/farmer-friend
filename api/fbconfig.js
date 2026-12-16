// GET /api/fbconfig → the public Firebase web config for the community board, from FIREBASE_WEB_CONFIG
// (the JSON the Firebase console shows for a web app on project gopinath-apps). These values are public by
// design; access is controlled by the ff_ block of the Firestore rules (firebase/ff.rules).
import { json } from './_http.js';

export function GET() {
  const raw = process.env.FIREBASE_WEB_CONFIG;
  if (!raw) return json({ error: 'not_configured' }, 503);
  try {
    const c = JSON.parse(raw);
    if (!c.apiKey || !c.projectId) throw new Error();
    return json({ apiKey: c.apiKey, authDomain: c.authDomain, projectId: c.projectId, appId: c.appId }, 200, { 'cache-control': 'public, max-age=3600' });
  } catch { return json({ error: 'not_configured' }, 503); }
}
