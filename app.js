// ALBYATE JKBMS web app, phase 1: sign in, battery list and live readings.
(function () {
  "use strict";

  // ---------- texts (ar / en / zh) ----------
  var T = {
    ar: {
      signin_hint: "سجّل الدخول بحسابك في منصة JK-BMS", user: "اسم المستخدم أو البريد", pass: "كلمة المرور",
      signin: "تسجيل الدخول", logout: "خروج", slide: "حرّك المؤشر حتى تنطبق القطعة على الفراغ",
      loading_check: "جاري تحميل التحقق…", checking: "جاري التحقق…", piece_failed: "لم تنطبق القطعة، جرّب مرة ثانية",
      enter_account: "أدخل الحساب وكلمة المرور", login_failed: "فشل الدخول: ", conn_error: "حدث خطأ في الاتصال",
      no_devices: "لا توجد بطاريات في الحساب", online: "متصل", offline: "منقطع", updated: "آخر تحديث ", ago: " · منذ ", min: " د",
      device_off: "الجهاز مطفأ أو منقطع", charging: "يشحن", discharging: "يفرّغ", idle: "خامل",
      voltage: "الجهد", current: "التيار", power: "القدرة", mos: "حرارة MOS",
      charge: "شحن: ", discharge: "تفريغ: ", balance: "موازنة: ", on: "يعمل", off: "متوقف", bal_on: "تعمل", bal_off: "متوقفة",
      cells: "جهد الخلايا (V)", hi: "الأعلى", lo: "الأدنى", gap: "الفرق", weakest: "أضعف خلية: ", cycles: "دورات الشحن",
      temps: "الحرارة", session: "انتهت الجلسة، سجّل الدخول من جديد", net_problem: "مشكلة اتصال، أحاول من جديد…",
      setup: "لم يتم ضبط عنوان الوسيط بعد. افتح الملف config.js وضع فيه عنوان Cloudflare Worker.",
      install: "للآيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»", alarm: "تنبيه من البطارية"
    },
    en: {
      signin_hint: "Sign in with your JK-BMS platform account", user: "Username or email", pass: "Password",
      signin: "Sign in", logout: "Sign out", slide: "Slide until the piece fits the gap",
      loading_check: "Loading the check…", checking: "Checking…", piece_failed: "The piece did not fit, try again",
      enter_account: "Enter the account and password", login_failed: "Sign-in failed: ", conn_error: "A connection error occurred",
      no_devices: "No batteries in the account", online: "Online", offline: "Offline", updated: "Updated ", ago: " · ", min: " min ago",
      device_off: "Device is off or offline", charging: "Charging", discharging: "Discharging", idle: "Idle",
      voltage: "Voltage", current: "Current", power: "Power", mos: "MOS temp",
      charge: "Charge: ", discharge: "Discharge: ", balance: "Balance: ", on: "on", off: "off", bal_on: "on", bal_off: "off",
      cells: "Cell voltage (V)", hi: "Max", lo: "Min", gap: "Gap", weakest: "Weakest cell: ", cycles: "Charge cycles",
      temps: "Temperature", session: "Session expired, sign in again", net_problem: "Connection problem, retrying…",
      setup: "The go-between address is not set yet. Open config.js and put your Cloudflare Worker address in it.",
      install: "iPhone: tap Share, then “Add to Home Screen”", alarm: "The battery raised an alarm"
    },
    zh: {
      signin_hint: "使用你的 JK-BMS 平台账号登录", user: "用户名或邮箱", pass: "密码",
      signin: "登录", logout: "退出", slide: "滑动直到拼图块与缺口吻合",
      loading_check: "正在加载检查…", checking: "正在检查…", piece_failed: "拼图块未对准，请重试",
      enter_account: "请输入账号和密码", login_failed: "登录失败：", conn_error: "发生连接错误",
      no_devices: "账号中没有电池", online: "在线", offline: "离线", updated: "更新于 ", ago: " · ", min: " 分钟前",
      device_off: "设备已关机或离线", charging: "充电中", discharging: "放电中", idle: "空闲",
      voltage: "电压", current: "电流", power: "功率", mos: "MOS 温度",
      charge: "充电：", discharge: "放电：", balance: "均衡：", on: "开", off: "关", bal_on: "开", bal_off: "关",
      cells: "电芯电压 (V)", hi: "最高", lo: "最低", gap: "压差", weakest: "最弱电芯：", cycles: "充电循环",
      temps: "温度", session: "登录已过期，请重新登录", net_problem: "连接出现问题，正在重试…",
      setup: "尚未设置中转地址。请打开 config.js，填入你的 Cloudflare Worker 地址。",
      install: "iPhone：点击分享，然后选择“添加到主屏幕”", alarm: "电池发出报警"
    }
  };
  var NEXT = { ar: "en", en: "zh", zh: "ar" };
  var NAMES = { ar: "العربية", en: "English", zh: "中文" };

  // ---------- pure helpers (also tested outside the browser) ----------
  function parseSnap(d) {
    function num(k) { var o = d[k]; var v = o ? Number(o.value) : 0; return isFinite(v) ? v : 0; }
    var n = Math.max(1, Math.min(32, Math.round(num("supportedCellQty")) || 1));
    var arr = d.cellVoltage0To31 && d.cellVoltage0To31.value;
    var cells = [];
    if (arr) for (var i = 0; i < Math.min(n, arr.length); i++) cells.push(Number(arr[i]) || 0);
    return {
      soc: Math.round(num("stateOfCharge")),
      volt: num("batteryTotalVoltage") / 1000,
      amp: num("batteryCurrent") / 1000,
      watt: num("batteryPower") / 1000,
      remain: num("socRemainingCapacity") / 1000,
      full: num("socFullChargeCapacity") / 1000,
      cycles: Math.round(num("socCycleCount")),
      cells: cells,
      mos: num("powerBoardTemp") / 10,
      temps: [["T1", num("batteryTemp1") / 10], ["T2", num("batteryTemp2") / 10], ["T4", num("batteryTemp4") / 10], ["T5", num("batteryTemp5") / 10]],
      chg: num("chargeStatus") !== 0, dsg: num("dischargeStatus") !== 0, bal: num("balancingStatus") !== 0,
      alarm: num("userLayerAlarm") !== 0 || num("userLayerAlarm2") !== 0,
      upd: (d.stateOfCharge && Number(d.stateOfCharge.updateTime)) || 0
    };
  }

  // Short gaps in readings are normal. Show "offline" only after a patient wait, and go back
  // to "online" as soon as a fresh reading arrives.
  var LIMIT = 5 * 60 * 1000, GRACE = 60 * 1000;
  function isStale(upd, now, state, id) {
    var age = now - upd;
    if (!(upd > 0 && age > LIMIT)) { delete state[id]; return false; }
    if (!state[id]) state[id] = now;
    return age > LIMIT * 2 || now - state[id] >= GRACE;
  }

  function kotlinDouble(x) { return Number.isInteger(x) ? x.toFixed(1) : String(x); }

  if (typeof module !== "undefined") { module.exports = { parseSnap: parseSnap, isStale: isStale, kotlinDouble: kotlinDouble }; }
  if (typeof document === "undefined") return;

  // ---------- browser part ----------
  var API = (window.JK_API || "").replace(/\/+$/, "");
  var $ = function (id) { return document.getElementById(id); };
  var lang = localStorage.getItem("jk_lang") || (/^ar/i.test(navigator.language) ? "ar" : /^zh/i.test(navigator.language) ? "zh" : "en");
  var auth = localStorage.getItem("jk_auth") || "";
  var devices = [], curId = localStorage.getItem("jk_dev") || "";
  var lastUpd = {}, staleSince = {}, lastSnap = null, pollTimer = null, polling = false, tick = 0;
  var cap = { token: "", secret: "", scale: 1, busy: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f(n, d) { return Number(n).toFixed(d); }

  function AuthError() { this.name = "AuthError"; }

  async function call(method, path, body, useAuth) {
    var headers = {};
    if (useAuth && auth) headers["Authorization"] = auth;
    if (body) headers["Content-Type"] = "application/json";
    var res = await fetch(API + path, { method: method, headers: headers, body: body ? JSON.stringify(body) : undefined });
    if (res.status === 401) throw new AuthError();
    var j = await res.json();
    if (j && j.code === 401) throw new AuthError();
    return j;
  }
  function pmsg(r) {
    if (lang === "en") return r.enMsg || r.msg || "";
    if (lang === "zh") return r.msg || r.enMsg || "";
    return r.msg || r.enMsg || "";
  }

  // ---------- language ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("langBtn").textContent = NAMES[NEXT[lang]];
    $("outBtn").textContent = t("logout");
    $("loginHint").textContent = t("signin_hint");
    $("user").placeholder = t("user");
    $("pass").placeholder = t("pass");
    $("goBtn").textContent = t("signin");
    $("slideHint").textContent = t("slide");
    $("lV").textContent = t("voltage"); $("lA").textContent = t("current");
    $("lT").textContent = t("mos"); $("lW").textContent = t("power");
    $("cellsTitle").textContent = t("cells");
    $("lHi").textContent = t("hi"); $("lLo").textContent = t("lo"); $("lGap").textContent = t("gap");
    $("lCyc").textContent = t("cycles"); $("lTemps").textContent = t("temps");
    $("setup").textContent = t("setup");
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone;
    $("installHint").textContent = ios ? t("install") : "";
    if (lastSnap) render();
  }
  $("langBtn").onclick = function () {
    lang = NEXT[lang];
    localStorage.setItem("jk_lang", lang);
    applyLang();
  };

  // ---------- views ----------
  function show(view) {
    ["setup", "login", "home"].forEach(function (v) { $(v).classList.toggle("hide", v !== view); });
    $("outBtn").classList.toggle("hide", view !== "home");
  }
  function say(el, text, bad) { el.textContent = text; el.className = "msg" + (bad ? " bad" : ""); }

  // ---------- sign in with the puzzle check ----------
  $("goBtn").onclick = function () {
    if (cap.busy) return;
    if (!$("user").value.trim() || !$("pass").value) { say($("loginMsg"), t("enter_account"), true); return; }
    loadCaptcha();
  };
  $("pass").addEventListener("keydown", function (e) { if (e.key === "Enter") $("goBtn").click(); });

  async function loadCaptcha() {
    cap.busy = true;
    say($("loginMsg"), t("loading_check"));
    try {
      var j = await call("POST", "/admin-api/system/captcha/get", { captchaType: "blockPuzzle" }, false);
      var d = j.repData;
      cap.token = d.token; cap.secret = d.secretKey;
      var bg = $("bgImg"), pc = $("pieceImg");
      await new Promise(function (ok, no) { bg.onload = ok; bg.onerror = no; bg.src = "data:image/png;base64," + d.originalImageBase64; });
      await new Promise(function (ok, no) { pc.onload = ok; pc.onerror = no; pc.src = "data:image/png;base64," + d.jigsawImageBase64; });
      $("puzzleCard").classList.remove("hide");
      var W = Math.min($("puzzleCard").clientWidth, bg.naturalWidth);
      cap.scale = W / bg.naturalWidth;
      var H = Math.round(bg.naturalHeight * cap.scale), PW = Math.round(pc.naturalWidth * cap.scale);
      var box = $("puzzle");
      box.style.width = W + "px"; box.style.height = H + "px";
      bg.style.width = W + "px"; bg.style.height = H + "px";
      pc.style.width = PW + "px"; pc.style.height = H + "px"; pc.style.transform = "translateX(0px)";
      var s = $("slider"); s.max = String(W - PW); s.value = "0";
      say($("loginMsg"), "");
    } catch (e) {
      say($("loginMsg"), t("conn_error"), true);
    }
    cap.busy = false;
  }
  $("slider").addEventListener("input", function () { $("pieceImg").style.transform = "translateX(" + this.value + "px)"; });
  $("slider").addEventListener("change", function () { verify(Number(this.value)); });

  async function verify(px) {
    if (cap.busy || !cap.token) return;
    cap.busy = true;
    say($("loginMsg"), t("checking"));
    var x = Math.round(px / cap.scale * 10) / 10;
    var point = '{"x":' + kotlinDouble(x) + ',"y":5}';
    var tk = cap.token;
    try {
      var chk = await call("POST", "/admin-api/system/captcha/check",
        { captchaType: "blockPuzzle", pointJson: aesEcbBase64(point, cap.secret), token: tk }, false);
      if (!(chk.repData && chk.repData.result)) {
        cap.busy = false;
        say($("loginMsg"), t("piece_failed"), true);
        loadCaptcha();
        return;
      }
      var ver = aesEcbBase64(tk + "---" + point, cap.secret);
      var r = await call("POST", "/admin-api/system/auth/login", {
        username: $("user").value.trim(), password: $("pass").value, captchaVerification: ver, rememberMe: false
      }, false);
      if (r.code === 0 && r.data && r.data.accessToken) {
        auth = "Bearer " + r.data.accessToken;
        localStorage.setItem("jk_auth", auth);
        $("pass").value = "";
        $("puzzleCard").classList.add("hide");
        say($("loginMsg"), "");
        cap.busy = false;
        startHome();
        return;
      }
      $("puzzleCard").classList.add("hide");
      say($("loginMsg"), t("login_failed") + pmsg(r), true);
    } catch (e) {
      say($("loginMsg"), t("conn_error"), true);
    }
    cap.busy = false;
  }

  // ---------- home ----------
  var DEVICES = "/admin-api/device/page?pageNo=1&pageSize=20&searchType=index&type=&keyword=" +
    "&userKeyWord=&sn=&deviceNo=&model=&firmwareVersion=&hardwareVersion=" +
    "&selectedOrgId=all&selectedStatus=all&state=&abnormalState=&mfrId=";

  function logout() {
    auth = ""; localStorage.removeItem("jk_auth");
    clearInterval(pollTimer); pollTimer = null; lastSnap = null;
    show("login");
  }
  $("outBtn").onclick = logout;

  async function loadDevices() {
    var j = await call("GET", DEVICES, null, true);
    var list = (j.data && j.data.list) || [];
    devices = list.map(function (o) { return { id: String(o.deviceId), name: o.deviceNo || o.sn || String(o.deviceId), on: Number(o.state) === 1 }; });
    var sel = $("devSel");
    sel.innerHTML = devices.map(function (d) { return '<option value="' + esc(d.id) + '">' + (d.on ? "● " : "○ ") + esc(d.name) + "</option>"; }).join("");
    if (!devices.length) { sel.classList.add("hide"); $("body").classList.add("hide"); say($("updated"), t("no_devices")); return false; }
    sel.classList.toggle("hide", devices.length < 2);
    $("body").classList.remove("hide");
    if (!devices.some(function (d) { return d.id === curId; })) curId = devices[0].id;
    sel.value = curId;
    return true;
  }
  $("devSel").onchange = function () { curId = this.value; localStorage.setItem("jk_dev", curId); lastSnap = null; poll(); };

  async function poll() {
    if (polling || !curId || document.hidden) return;
    polling = true;
    try {
      if (tick++ % 12 === 0) await loadDevices();
      var j = await call("GET", "/admin-api/device/real-time-data/get?id=" + encodeURIComponent(curId), null, true);
      if (j.data) {
        var s = parseSnap(j.data);
        if (s.upd > (lastUpd[curId] || 0)) lastUpd[curId] = s.upd; else s.upd = lastUpd[curId] || 0;
        lastSnap = s;
        render();
      }
    } catch (e) {
      if (e && e.name === "AuthError") { logout(); say($("loginMsg"), t("session"), true); }
      else if (lastSnap) say($("updated"), t("net_problem"));
    }
    polling = false;
  }

  function render() {
    var s = lastSnap; if (!s) return;
    var now = Date.now();
    var stale = isStale(s.upd, now, staleSince, curId);
    $("body").classList.toggle("stale", stale);
    var chip = $("stateChip");
    chip.textContent = stale ? t("offline") : t("online");
    chip.className = "chip " + (stale ? "bad" : "ok");
    var when = s.upd ? new Date(s.upd).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--";
    var txt = t("updated") + when;
    if (stale) txt += t("ago") + Math.max(1, Math.round((now - s.upd) / 60000)) + t("min");
    $("updated").textContent = txt;

    $("soc").textContent = s.soc + "%";
    $("cap").textContent = s.full > 0 ? f(s.remain, 1) + " / " + f(s.full, 1) + " Ah" : "";
    var arc = $("arc"), len = 251.3;
    arc.setAttribute("stroke-dasharray", (len * Math.max(0, Math.min(100, s.soc)) / 100).toFixed(1) + " 252");
    arc.setAttribute("stroke", s.soc < 20 ? "#F87171" : s.soc < 50 ? "#FFC857" : "#4ADE80");
    var fl = $("flow");
    if (stale) { fl.textContent = t("device_off"); fl.className = "chip bad"; }
    else if (s.alarm) { fl.textContent = t("alarm"); fl.className = "chip bad"; }
    else if (s.amp > 0.05) { fl.textContent = t("charging"); fl.className = "chip ok"; }
    else if (s.amp < -0.05) { fl.textContent = t("discharging"); fl.className = "chip"; }
    else { fl.textContent = t("idle"); fl.className = "chip off"; }

    $("vV").textContent = f(s.volt, 2) + " V";
    $("vA").textContent = f(s.amp, 2) + " A";
    $("vT").textContent = f(s.mos, 1) + " °C";
    $("vW").textContent = f(s.watt, 1) + " W";
    function chipSet(id, label, on, onTxt, offTxt) {
      var e = $(id); e.textContent = label + (on ? onTxt : offTxt); e.className = "chip " + (on ? "ok" : "off");
    }
    chipSet("cChg", t("charge"), s.chg, t("on"), t("off"));
    chipSet("cDsg", t("discharge"), s.dsg, t("on"), t("off"));
    chipSet("cBal", t("balance"), s.bal, t("bal_on"), t("bal_off"));

    var c = s.cells;
    if (c.length) {
      var hi = Math.max.apply(null, c), lo = Math.min.apply(null, c), wi = c.indexOf(lo);
      $("vHi").textContent = f(hi / 1000, 3) + " V";
      $("vLo").textContent = f(lo / 1000, 3) + " V";
      $("vGap").textContent = (hi - lo) + " mV";
      $("weakTxt").textContent = t("weakest") + (wi + 1) + " (" + f(lo / 1000, 3) + " V)";
      $("cells").innerHTML = c.map(function (v, i) {
        return '<div class="cell' + (i === wi ? " weak" : "") + '"><small>' + (i + 1) + "</small>" + f(v / 1000, 3) + "</div>";
      }).join("");
    }
    $("vCyc").textContent = s.cycles;
    $("temps").innerHTML = [["MOS", s.mos]].concat(s.temps).filter(function (x) { return x[1] > -40 && x[1] < 120 && x[1] !== 0; })
      .map(function (x) { return "<span>" + x[0] + " " + f(x[1], 1) + "°C</span>"; }).join("");
  }

  async function startHome() {
    show("home");
    tick = 0;
    try { await loadDevices(); } catch (e) {
      if (e && e.name === "AuthError") { logout(); return; }
    }
    poll();
    clearInterval(pollTimer);
    pollTimer = setInterval(poll, 10000);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && auth) poll(); });

  // ---------- start ----------
  applyLang();
  if (!API || /PUT-YOUR-WORKER/.test(API)) { show("setup"); }
  else if (auth) { startHome(); }
  else { show("login"); }

  if ("serviceWorker" in navigator) { navigator.serviceWorker.register("sw.js").catch(function () {}); }
})();
