/**
 * iPhone universal links: lets the phone app open https://persisty.app/r/pair
 * links (the QR the computer shows). Apple wants this file at this exact
 * address, with no extension, as JSON and with no redirect; the locale proxy
 * leaves /.well-known alone. Built once, served as a static file.
 */
export const dynamic = "force-static";

const association = {
  applinks: { details: [{ appIDs: ["V678W3CWZF.app.persisty.remote"], components: [{ "/": "/r/pair" }] }] },
};

export function GET() {
  return Response.json(association);
}
