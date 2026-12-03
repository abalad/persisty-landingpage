import { describe, expect, it } from "vitest";
import { GET as appleAppSiteAssociation } from "../src/app/.well-known/apple-app-site-association/route";
import { GET as assetLinks } from "../src/app/.well-known/assetlinks.json/route";
import { config } from "../src/proxy";

/**
 * The phone app's links: Apple and Google fetch these two files from
 * persisty.app to let the app open https://persisty.app/r/pair. Both must be
 * JSON, at these exact addresses, with no redirect, byte for byte what the app
 * session asked for.
 */

const AASA = '{"applinks":{"details":[{"appIDs":["V678W3CWZF.app.persisty.remote"],"components":[{"/":"/r/pair"}]}]}}';
// The first fingerprint is the Play signing key (the one on the phones), the second the upload key.
const ASSET_LINKS =
  '[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"app.persisty.remote","sha256_cert_fingerprints":["7C:CB:66:F5:EB:66:25:CB:19:67:76:66:74:A7:7D:E7:55:7E:61:36:75:05:82:0A:35:13:89:01:9A:87:F0:9F","FF:BC:D9:A9:48:ED:9D:6B:EF:03:01:C5:15:A7:C5:1C:82:EC:40:59:34:3F:E1:B0:17:45:F8:A8:0B:E7:2A:01"]}}]';

describe("/.well-known/apple-app-site-association", () => {
  it("is the exact JSON, served as JSON", async () => {
    const res = appleAppSiteAssociation();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/json");
    expect(res.headers.get("location")).toBeNull();
    expect(await res.text()).toBe(AASA);
  });
});

describe("/.well-known/assetlinks.json", () => {
  it("is the exact JSON, with both fingerprints, served as JSON", async () => {
    const res = assetLinks();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/json");
    expect(res.headers.get("location")).toBeNull();
    expect(await res.text()).toBe(ASSET_LINKS);
  });
});

describe("the locale proxy", () => {
  const matches = (path: string) => new RegExp(`^${config.matcher}$`).test(path);

  it("leaves /.well-known alone, so it is never prefixed or redirected", () => {
    expect(matches("/.well-known/apple-app-site-association")).toBe(false);
    expect(matches("/.well-known/assetlinks.json")).toBe(false);
    expect(matches("/.well-known/anything-else")).toBe(false);
  });
});
