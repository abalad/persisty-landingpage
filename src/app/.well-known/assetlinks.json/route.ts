/**
 * Android app links: lets the phone app open https://persisty.app/r/pair
 * links (the QR the computer shows). The first fingerprint is the Play signing
 * key (the one on the phones), the second the upload key. JSON with no
 * redirect; the locale proxy leaves /.well-known alone. Built once, served as
 * a static file.
 */
export const dynamic = "force-static";

const links = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "app.persisty.remote",
      sha256_cert_fingerprints: [
        "7C:CB:66:F5:EB:66:25:CB:19:67:76:66:74:A7:7D:E7:55:7E:61:36:75:05:82:0A:35:13:89:01:9A:87:F0:9F",
        "FF:BC:D9:A9:48:ED:9D:6B:EF:03:01:C5:15:A7:C5:1C:82:EC:40:59:34:3F:E1:B0:17:45:F8:A8:0B:E7:2A:01",
      ],
    },
  },
];

export function GET() {
  return Response.json(links);
}
