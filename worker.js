// Cloudflare Worker: a small go-between for the JK-BMS web app.
// The browser cannot talk to the platform directly (it is plain http and blocks browsers),
// so the web app talks to this Worker, and the Worker talks to the platform.
//
// Only the few paths the app needs are allowed. Nothing is stored or logged.
// Only this site may use the Worker. To use another site, set a variable ALLOWED_ORIGIN in Cloudflare.

const PLATFORM = "http://iot.jk-bms.com";

// The site that is allowed to use this Worker (no slash and no path at the end).
const DEFAULT_ORIGIN = "https://majid90.github.io";

const ALLOWED = [
  { method: "POST", path: "/admin-api/system/captcha/get" },
  { method: "POST", path: "/admin-api/system/captcha/check" },
  { method: "POST", path: "/admin-api/system/auth/login" },
  { method: "POST", path: "/admin-api/system/auth/send-register-email-code" },
  { method: "POST", path: "/admin-api/system/auth/register-by-email" },
  { method: "POST", path: "/admin-api/device/create" },
  { method: "POST", path: "/admin-api/device/batch-remove-bind-user" },
  { method: "GET", path: "/admin-api/device/page" },
  { method: "GET", path: "/admin-api/device/real-time-data/get" },
];

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = env.ALLOWED_ORIGIN || DEFAULT_ORIGIN;
    const reqOrigin = request.headers.get("Origin") || "";

    // Refuse other sites.
    if (reqOrigin && reqOrigin !== origin) {
      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors(origin) });
    }

    const ok = ALLOWED.some((a) => a.method === request.method && a.path === url.pathname);
    if (!ok) {
      return new Response("Not allowed", { status: 404, headers: cors(origin) });
    }

    const headers = new Headers();
    headers.set("client", "manager");
    headers.set("Accept", "application/json, text/plain, */*");
    headers.set("Accept-Language", "en");
    const auth = request.headers.get("Authorization");
    if (auth) headers.set("Authorization", auth);
    if (request.method === "POST") headers.set("Content-Type", "application/json");

    const init = { method: request.method, headers: headers };
    if (request.method === "POST") init.body = await request.text();

    let upstream;
    try {
      upstream = await fetch(PLATFORM + url.pathname + url.search, init);
    } catch (e) {
      return new Response(JSON.stringify({ code: -1, msg: "Platform unreachable", enMsg: "Platform unreachable" }), {
        status: 502,
        headers: { ...cors(origin), "Content-Type": "application/json" },
      });
    }

    const body = await upstream.text();
    return new Response(body, {
      status: upstream.status,
      headers: { ...cors(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  },
};
