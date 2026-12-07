// Cloudflare Worker: a small go-between for the JK-BMS web app.
// The browser cannot talk to the platform directly (it is plain http and blocks browsers),
// so the web app talks to this Worker, and the Worker talks to the platform.
//
// Only the few paths the app needs are allowed. Nothing is stored or logged.
// Optional setting: ALLOWED_ORIGIN = your site address (for example https://yourname.github.io)

const PLATFORM = "http://iot.jk-bms.com";

const ALLOWED = [
  { method: "POST", path: "/admin-api/system/captcha/get" },
  { method: "POST", path: "/admin-api/system/captcha/check" },
  { method: "POST", path: "/admin-api/system/auth/login" },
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
    const origin = env.ALLOWED_ORIGIN ? env.ALLOWED_ORIGIN : "*";
    const reqOrigin = request.headers.get("Origin") || "";

    // If an allowed site is set, refuse other sites.
    if (env.ALLOWED_ORIGIN && reqOrigin && reqOrigin !== env.ALLOWED_ORIGIN) {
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
