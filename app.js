// ALBYATE JKBMS web app, phase 1: sign in, battery list and live readings.
(function () {
  "use strict";

  // ---------- texts (ar / en / zh) ----------
  var T = {
    ar: {
      loc_nologin: "اتصال محلي (بدون حساب)",
      reg_link: "إنشاء حساب جديد", back_login: "لدي حساب، تسجيل الدخول", reg_name: "الاسم", reg_email: "البريد الإلكتروني", reg_pass2: "تأكيد كلمة المرور",
      send_code: "إرسال رمز التحقق", fill_all: "املأ كل الحقول", bad_email: "البريد غير صالح", pass_mismatch: "كلمتا المرور غير متطابقتين",
      sending_code: "جاري إرسال الرمز…", code_sent: "أرسلنا الرمز إلى ", code_ph: "رمز التحقق من البريد", create_btn: "إنشاء الحساب", creating: "جاري إنشاء الحساب…",
      enter_code: "أدخل الرمز الذي وصلك", send_failed: "تعذّر إرسال الرمز: ", create_failed: "تعذّر إنشاء الحساب: ", created: "تم إنشاء الحساب، سجّل الدخول",
      nav_about: "حول", about_ver: "نسخة الموقع ", owner: "المهندس ماجد البياتي", tagline: "صيانة إنفيرترات الطاقة الشمسية وبيع قطع غيار الانفيرترات",
      phone: "الهاتف", email: "البريد", terms_t: "شروط الاستخدام",
      terms: ["هذا الموقع من تطوير ALBYATE، وجميع حقوقه محفوظة.", "يُسمح باستخدامه للأغراض الشخصية والمهنية المشروعة فقط.", "يُمنع نسخه أو إعادة توزيعه أو بيعه أو تعديله دون إذن كتابي من ALBYATE.", "الموقع غير تابع رسميًا للشركة المصنّعة لأجهزة JK-BMS، ويعتمد على منصة iot.jk-bms.com. قد يتوقف أو يتغير إذا غيّرت المنصة خدمتها.", "لا يحفظ الموقع كلمة المرور، ويُحفظ فقط رمز الدخول في متصفحك.", "لا تشارك حسابك أو بيانات الدخول مع أحد."],
      visitors: "عدد الزوار", visits: "عدد مرات الفتح",
      priv_count: "يُحصى عدد زيارات الموقع بشكل مجهول، بدون أسماء أو كلمات مرور.",
      nav_over: "نظرة عامة", chart_title: "المخطط", m_soc: "النسبة", r1: "ساعة", r6: "6 ساعات",
      chart_note: "يُسجَّل المخطط والصفحة مفتوحة فقط", chart_empty: "لا توجد بيانات كافية بعد، اترك الصفحة مفتوحة قليلاً",
      scan_btn: "مسح QR / باركود", scan_cancel: "إلغاء", scan_point: "وجّه الكاميرا إلى رمز البطارية",
      scan_read: "تمت قراءة الرمز، تأكد من الرقم قبل الإضافة", scan_empty: "لم أستطع قراءة رقم من الرمز", scan_denied: "لم يُسمح باستخدام الكاميرا",
      scan_none: "المسح غير مدعوم في هذا المتصفح. اكتب الرقم يدوياً، أو امسح الرمز بتطبيق الكاميرا وانسخ الرقم.",
      nav_home: "الرئيسية", nav_local: "اتصال محلي", loc_title: "صفحة البطارية المحلية", custom_ip: "عنوان IP يدوي",
      loc_hint: "اربط جوالك بشبكة البطارية (أو بنفس شبكة البيت)، ثم اضغط الزر. تفتح صفحة البطارية الأصلية بكل الإعدادات: القراءات والتحكم والإعدادات والواي فاي.",
      loc_open: "فتح صفحة البطارية", loc_note: "تفتح الصفحة بتبويب جديد، لأن المتصفح يمنع عرضها داخل الموقع. إذا لم يعمل jkbms.local جرّب 192.168.4.1 (عند الاتصال بشبكة البطارية نفسها) أو اكتب عنوان IP الذي أعطاه لها الراوتر.",
      manage: "إدارة", back: "رجوع", add_title: "إضافة بطارية", sn_ph: "الرقم التسلسلي (SN)", name_ph: "اسم البطارية (اختياري)",
      add_btn: "إضافة", adding: "جاري الإضافة…", added: "تمت إضافة البطارية", add_failed: "تعذّرت الإضافة: ", sn_short: "أدخل الرقم التسلسلي كاملاً",
      remove: "إزالة", removed: "تمت الإزالة", remove_failed: "تعذّرت الإزالة: ", remove_confirm: "ستُزال البطارية {n} من حسابك. يمكنك إضافتها لاحقاً بالرقم التسلسلي.", empty: "لا توجد بطاريات في الحساب",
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
      loc_nologin: "Local connection (no account)",
      reg_link: "Create a new account", back_login: "I have an account, sign in", reg_name: "Name", reg_email: "Email", reg_pass2: "Confirm password",
      send_code: "Send the code", fill_all: "Fill in all the fields", bad_email: "The email is not valid", pass_mismatch: "The passwords do not match",
      sending_code: "Sending the code…", code_sent: "We sent the code to ", code_ph: "Code from the email", create_btn: "Create the account", creating: "Creating the account…",
      enter_code: "Enter the code you received", send_failed: "Could not send the code: ", create_failed: "Could not create the account: ", created: "Account created, sign in",
      nav_about: "About", about_ver: "Site version ", owner: "Eng. Majid Al-Bayati", tagline: "Solar inverter repair and spare parts",
      phone: "Phone", email: "Email", terms_t: "Terms of use",
      terms: ["This site is developed by ALBYATE. All rights reserved.", "It may be used for lawful personal and professional purposes only.", "Copying, redistributing, selling or modifying it without written permission from ALBYATE is not allowed.", "The site is not officially affiliated with the manufacturer of JK-BMS devices and relies on the iot.jk-bms.com platform. It may stop working or change if the platform changes its service.", "The site does not store your password. Only the sign-in token is kept in your browser.", "Do not share your account or sign-in details with anyone."],
      visitors: "Visitors", visits: "Total visits",
      priv_count: "Visits to this site are counted anonymously, without names or passwords.",
      nav_over: "Overview", chart_title: "History", m_soc: "Charge", r1: "1 h", r6: "6 h",
      chart_note: "The chart records only while the page is open", chart_empty: "Not enough data yet, leave the page open for a while",
      scan_btn: "Scan QR / barcode", scan_cancel: "Cancel", scan_point: "Point the camera at the battery's code",
      scan_read: "Code read, check the number before adding", scan_empty: "Could not read a number from the code", scan_denied: "Camera permission was not given",
      scan_none: "Scanning is not supported in this browser. Type the number, or scan the code with the Camera app and copy the number.",
      nav_home: "Home", nav_local: "Local", loc_title: "Battery local page", custom_ip: "Enter IP address",
      loc_hint: "Connect your phone to the battery's WiFi (or the same home WiFi), then tap the button. The battery's own page opens with every setting: readings, control, settings and WiFi.",
      loc_open: "Open the battery page", loc_note: "The page opens in a new tab because the browser does not allow showing it inside this site. If jkbms.local does not work, try 192.168.4.1 (when on the battery's own WiFi) or type the IP address your router gave it.",
      manage: "Manage", back: "Back", add_title: "Add a battery", sn_ph: "Serial number (SN)", name_ph: "Battery name (optional)",
      add_btn: "Add", adding: "Adding…", added: "The battery was added", add_failed: "Could not add: ", sn_short: "Enter the full serial number",
      remove: "Remove", removed: "Removed", remove_failed: "Could not remove: ", remove_confirm: "The battery {n} will be unlinked from your account. You can add it again later with its serial number.", empty: "No batteries in the account",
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
      loc_nologin: "本地连接（无需账号）",
      reg_link: "创建新账号", back_login: "已有账号，去登录", reg_name: "你的名字", reg_email: "邮箱", reg_pass2: "确认密码",
      send_code: "发送验证码", fill_all: "请填写所有字段", bad_email: "邮箱格式无效", pass_mismatch: "两次输入的密码不一致",
      sending_code: "正在发送验证码…", code_sent: "验证码已发送到 ", code_ph: "邮件中的验证码", create_btn: "创建账号", creating: "正在创建账号…",
      enter_code: "请输入收到的验证码", send_failed: "无法发送验证码：", create_failed: "无法创建账号：", created: "账号已创建，请登录",
      nav_about: "关于", about_ver: "网站版本 ", owner: "Eng. Majid Al-Bayati", tagline: "太阳能逆变器维修及配件销售",
      phone: "电话", email: "邮箱", terms_t: "使用条款",
      terms: ["本网站由 ALBYATE 开发，保留所有权利。", "仅可用于合法的个人和专业用途。", "未经 ALBYATE 书面许可，禁止复制、再分发、出售或修改。", "本网站与 JK-BMS 设备制造商没有官方关联，依赖 iot.jk-bms.com 平台；如果平台更改服务，本网站可能停止工作或发生变化。", "本网站不会保存你的密码，只在浏览器中保存登录令牌。", "请勿与他人共享你的账号或登录信息。"],
      visitors: "访客数", visits: "总访问次数",
      priv_count: "本网站会匿名统计访问量，不涉及姓名或密码。",
      nav_over: "总览", chart_title: "历史曲线", m_soc: "电量", r1: "1 小时", r6: "6 小时",
      chart_note: "页面打开期间才会记录曲线", chart_empty: "数据还不够，请让页面保持打开一会儿",
      scan_btn: "扫描二维码/条形码", scan_cancel: "取消", scan_point: "请将相机对准电池上的代码",
      scan_read: "已读取代码，添加前请核对序列号", scan_empty: "无法从代码中读取序列号", scan_denied: "未获得相机权限",
      scan_none: "此浏览器不支持扫描。请手动输入序列号，或用相机应用扫描后复制序列号。",
      nav_home: "首页", nav_local: "本地连接", loc_title: "电池本地页面", custom_ip: "手动输入 IP",
      loc_hint: "将手机连接到电池自己的 WiFi（或同一家庭 WiFi），然后点击按钮。会打开电池自带的页面，包含全部功能：数据、控制、设置和 WiFi。",
      loc_open: "打开电池页面", loc_note: "页面会在新标签页打开，因为浏览器不允许在本站内显示它。如果 jkbms.local 打不开，请试试 192.168.4.1（连接电池自己的 WiFi 时），或输入路由器分配给它的 IP 地址。",
      manage: "管理", back: "返回", add_title: "添加电池", sn_ph: "序列号 (SN)", name_ph: "电池名称（可选）",
      add_btn: "添加", adding: "正在添加…", added: "电池已添加", add_failed: "添加失败：", sn_short: "请输入完整序列号",
      remove: "移除", removed: "已移除", remove_failed: "移除失败：", remove_confirm: "电池 {n} 将从你的账号中解除绑定。以后可以用序列号重新添加。", empty: "账号中没有电池",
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


  // Builds the SVG inside the chart. points = [[time, soc, volt, amp], ...]
  var METRICS = { soc: { i: 1, color: "#4ADE80", unit: "%", d: 0 }, volt: { i: 2, color: "#38BDF8", unit: " V", d: 2 }, amp: { i: 3, color: "#FFC857", unit: " A", d: 1 } };
  function chartSvg(points, metric, rangeMs, now) {
    var m = METRICS[metric] || METRICS.soc;
    var pts = points.filter(function (p) { return p[0] >= now - rangeMs; });
    if (pts.length < 2) return "";
    if (pts.length > 160) { var step = pts.length / 160, out = []; for (var k = 0; k < 160; k++) out.push(pts[Math.floor(k * step)]); out.push(pts[pts.length - 1]); pts = out; }
    var W = 320, H = 130, L = 40, R = 6, T = 8, B = 14;
    var vals = pts.map(function (p) { return p[m.i]; });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
    var t0 = pts[0][0], t1 = pts[pts.length - 1][0] || t0 + 1;
    if (t1 <= t0) t1 = t0 + 1;
    function X(t) { return L + (t - t0) / (t1 - t0) * (W - L - R); }
    function Y(v) { return T + (hi - v) / (hi - lo) * (H - T - B); }
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[m.i]).toFixed(1); }).join(" ");
    function fmt(v) { return v.toFixed(m.d) + m.unit; }
    var grid = "";
    [0, 0.5, 1].forEach(function (f) {
      var y = T + f * (H - T - B), v = hi - f * (hi - lo);
      grid += '<line x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (W - R) + '" y2="' + y.toFixed(1) + '" stroke="#1B3556" stroke-width="1"/>' +
        '<text x="' + (L - 4) + '" y="' + (y + 3).toFixed(1) + '" fill="#8EA3C0" font-size="9" text-anchor="end">' + fmt(v) + "</text>";
    });
    return grid + '<path d="' + d + '" fill="none" stroke="' + m.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  function kotlinDouble(x) { return Number.isInteger(x) ? x.toFixed(1) : String(x); }

  if (typeof module !== "undefined") { module.exports = { parseSnap: parseSnap, isStale: isStale, kotlinDouble: kotlinDouble, chartSvg: chartSvg }; }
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
    $("langSel").value = lang;
    $("outBtn").textContent = t("logout");
    $("loginHint").textContent = t("signin_hint");
    $("user").placeholder = t("user");
    $("pass").placeholder = t("pass");
    $("goBtn").textContent = t("signin");
    $("slideHint").textContent = t("slide"); $("rSlideHint").textContent = t("slide");
    $("loginLocBtn").textContent = t("loc_nologin"); $("locBack").textContent = t("back");
    $("regLink").textContent = t("reg_link"); $("regTitle").textContent = t("reg_link"); $("rBack").textContent = t("back_login");
    $("rName").placeholder = t("reg_name"); $("rEmail").placeholder = t("reg_email"); $("rPass").placeholder = t("pass"); $("rPass2").placeholder = t("reg_pass2");
    $("rSendBtn").textContent = t("send_code"); $("rCode").placeholder = t("code_ph"); $("rCreateBtn").textContent = t("create_btn");
    $("lV").textContent = t("voltage"); $("lA").textContent = t("current");
    $("lT").textContent = t("mos"); $("lW").textContent = t("power");
    $("cellsTitle").textContent = t("cells");
    $("lHi").textContent = t("hi"); $("lLo").textContent = t("lo"); $("lGap").textContent = t("gap");
    $("lCyc").textContent = t("cycles"); $("lTemps").textContent = t("temps");
    $("setup").textContent = t("setup");
    $("navOvT").textContent = t("nav_over"); $("chartTitle").textContent = t("chart_title");
    $("mSoc").textContent = t("m_soc"); $("mV").textContent = t("voltage"); $("mA").textContent = t("current");
    $("r1").textContent = t("r1"); $("r6").textContent = t("r6"); $("chartNote").textContent = t("chart_note");
    $("navHomeT").textContent = t("nav_home"); $("navManT").textContent = t("manage"); $("navLocT").textContent = t("nav_local");
    $("locTitle").textContent = t("loc_title"); $("locHint").textContent = t("loc_hint"); $("locNote").textContent = t("loc_note");
    $("locHost").options[2].textContent = t("custom_ip"); $("locGo").textContent = t("loc_open");
    $("addTitle").textContent = t("add_title"); $("sn").placeholder = t("sn_ph"); $("bname").placeholder = t("name_ph");
    $("addBtn").textContent = t("add_btn"); $("scanBtn").textContent = t("scan_btn");
    $("scanCancel").textContent = t("scan_cancel"); $("scanPoint").textContent = t("scan_point");
    if (!$("manage").classList.contains("hide")) renderManage();
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone;
    $("installHint").textContent = ios ? t("install") : "";
    renderAbout();
    if (lastSnap) render();
    if (ovLast) renderOverview(ovLast);
  }
  $("langSel").onchange = function () {
    lang = this.value;
    localStorage.setItem("jk_lang", lang);
    applyLang();
  };

  // ---------- views ----------
  var NAVVIEWS = { home: "navHome", overview: "navOv", manage: "navMan", local: "navLoc", about: "navAbout" };
  var curView = "";
  function show(view) {
    curView = view;
    if (view !== "manage") stopScan();
    ["setup", "login", "register", "home", "overview", "manage", "local", "about"].forEach(function (v) { $(v).classList.toggle("hide", v !== view); });
    var inApp = !!NAVVIEWS[view] && !!auth;   // the menu and logout only show after signing in
    $("outBtn").classList.toggle("hide", !inApp);
    $("nav").classList.toggle("hide", !inApp);
    $("locBack").classList.toggle("hide", !(view === "local" && !auth));
    Object.keys(NAVVIEWS).forEach(function (v) { $(NAVVIEWS[v]).classList.toggle("on", v === view); });
  }
  function say(el, text, bad) { el.textContent = text; el.className = "msg" + (bad ? " bad" : ""); }

  // ---------- the puzzle check (used by sign in and by create account) ----------
  // ids: names of the page elements; msgId: where messages go; onVerified(ver): what to do when the puzzle is solved.
  function makeCaptcha(ids, msgId, onVerified) {
    var cap = { token: "", secret: "", scale: 1, busy: false };
    var card = $(ids.card), box = $(ids.box), bg = $(ids.bg), pc = $(ids.piece), sl = $(ids.slider), msg = $(msgId);

    async function start() {
      cap.busy = true;
      say(msg, t("loading_check"));
      try {
        var j = await call("POST", "/admin-api/system/captcha/get", { captchaType: "blockPuzzle" }, false);
        var d = j.repData;
        cap.token = d.token; cap.secret = d.secretKey;
        await new Promise(function (ok, no) { bg.onload = ok; bg.onerror = no; bg.src = "data:image/png;base64," + d.originalImageBase64; });
        await new Promise(function (ok, no) { pc.onload = ok; pc.onerror = no; pc.src = "data:image/png;base64," + d.jigsawImageBase64; });
        card.classList.remove("hide");
        var W = Math.min(card.clientWidth, bg.naturalWidth);
        cap.scale = W / bg.naturalWidth;
        var H = Math.round(bg.naturalHeight * cap.scale), PW = Math.round(pc.naturalWidth * cap.scale);
        box.style.width = W + "px"; box.style.height = H + "px";
        bg.style.width = W + "px"; bg.style.height = H + "px";
        pc.style.width = PW + "px"; pc.style.height = H + "px"; pc.style.transform = "translateX(0px)";
        sl.max = String(W - PW); sl.value = "0";
        say(msg, "");
      } catch (e) {
        say(msg, t("conn_error"), true);
      }
      cap.busy = false;
    }

    async function verify(px) {
      if (cap.busy || !cap.token) return;
      cap.busy = true;
      say(msg, t("checking"));
      var x = Math.round(px / cap.scale * 10) / 10;
      var point = '{"x":' + kotlinDouble(x) + ',"y":5}';
      var tk = cap.token;
      try {
        var chk = await call("POST", "/admin-api/system/captcha/check",
          { captchaType: "blockPuzzle", pointJson: aesEcbBase64(point, cap.secret), token: tk }, false);
        if (!(chk.repData && chk.repData.result)) {
          cap.busy = false;
          say(msg, t("piece_failed"), true);
          start();
          return;
        }
        var ver = aesEcbBase64(tk + "---" + point, cap.secret);
        await onVerified(ver);
      } catch (e) {
        say(msg, t("conn_error"), true);
      }
      cap.busy = false;
    }

    sl.addEventListener("input", function () { pc.style.transform = "translateX(" + this.value + "px)"; });
    sl.addEventListener("change", function () { verify(Number(this.value)); });
    return { start: start, hide: function () { card.classList.add("hide"); }, isBusy: function () { return cap.busy; } };
  }

  // ---------- sign in ----------
  var loginCap = makeCaptcha({ card: "puzzleCard", box: "puzzle", bg: "bgImg", piece: "pieceImg", slider: "slider" }, "loginMsg", async function (ver) {
    var r = await call("POST", "/admin-api/system/auth/login", {
      username: $("user").value.trim(), password: $("pass").value, captchaVerification: ver, rememberMe: false
    }, false);
    loginCap.hide();
    if (r.code === 0 && r.data && r.data.accessToken) {
      auth = "Bearer " + r.data.accessToken;
      localStorage.setItem("jk_auth", auth);
      $("pass").value = "";
      say($("loginMsg"), "");
      startHome();
    } else {
      say($("loginMsg"), t("login_failed") + pmsg(r), true);
    }
  });
  $("goBtn").onclick = function () {
    if (loginCap.isBusy()) return;
    if (!$("user").value.trim() || !$("pass").value) { say($("loginMsg"), t("enter_account"), true); return; }
    loginCap.start();
  };
  $("pass").addEventListener("keydown", function (e) { if (e.key === "Enter") $("goBtn").click(); });

  // ---------- create a new account ----------
  var regCap = makeCaptcha({ card: "rPuzzleCard", box: "rPuzzle", bg: "rBgImg", piece: "rPieceImg", slider: "rSlider" }, "rMsg", async function (ver) {
    var email = $("rEmail").value.trim();
    say($("rMsg"), t("sending_code"));
    var r = await call("POST", "/admin-api/system/auth/send-register-email-code", { email: email, captchaVerification: ver, lang: "en" }, false);
    regCap.hide();
    if (r.code === 0) {
      say($("rMsg"), t("code_sent") + email);
      $("rCodeBox").classList.remove("hide");
    } else {
      say($("rMsg"), t("send_failed") + pmsg(r), true);
    }
  });
  $("regLink").onclick = function () { show("register"); say($("rMsg"), ""); };
  $("rBack").onclick = function () { show("login"); };
  $("loginLocBtn").onclick = function () { show("local"); };
  $("locBack").onclick = function () { show("login"); };
  $("rSendBtn").onclick = function () {
    if (regCap.isBusy()) return;
    var name = $("rName").value.trim(), email = $("rEmail").value.trim(), p1 = $("rPass").value, p2 = $("rPass2").value;
    if (!name || !email || !p1) { say($("rMsg"), t("fill_all"), true); return; }
    if (email.indexOf("@") < 0 || email.indexOf(".") < 0) { say($("rMsg"), t("bad_email"), true); return; }
    if (p1 !== p2) { say($("rMsg"), t("pass_mismatch"), true); return; }
    regCap.start();
  };
  var regBusy = false;
  $("rCreateBtn").onclick = async function () {
    if (regBusy) return;
    var code = $("rCode").value.trim();
    if (!code) { say($("rMsg"), t("enter_code"), true); return; }
    regBusy = true;
    say($("rMsg"), t("creating"));
    try {
      var r = await call("POST", "/admin-api/system/auth/register-by-email",
        { name: $("rName").value.trim(), email: $("rEmail").value.trim(), password: $("rPass").value, code: code }, false);
      if (r.code === 0) {
        $("user").value = $("rEmail").value.trim();
        ["rName", "rPass", "rPass2", "rCode"].forEach(function (id) { $(id).value = ""; });
        $("rCodeBox").classList.add("hide");
        say($("rMsg"), "");
        show("login");
        say($("loginMsg"), t("created"));
      } else {
        say($("rMsg"), t("create_failed") + pmsg(r), true);
      }
    } catch (e) { say($("rMsg"), t("conn_error"), true); }
    regBusy = false;
  };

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

  // ---------- history (kept in this browser, only while the page is open) ----------
  var HIST_MS = 6 * 3600 * 1000, hist = {}, histSaved = {}, chartMetric = "soc", chartRange = 3600 * 1000;
  function histLoad(id) {
    if (hist[id]) return hist[id];
    var a = [];
    try { a = JSON.parse(localStorage.getItem("jk_hist_" + id) || "[]"); } catch (e) { a = []; }
    hist[id] = Array.isArray(a) ? a : [];
    return hist[id];
  }
  function histPush(id, s) {
    if (!(s.upd > 0)) return;
    var h = histLoad(id), last = h.length ? h[h.length - 1][0] : 0;
    if (s.upd - last < 15000) return;
    h.push([s.upd, s.soc, Math.round(s.volt * 100) / 100, Math.round(s.amp * 100) / 100]);
    var cut = s.upd - HIST_MS;
    while (h.length && (h[0][0] < cut || h.length > 1500)) h.shift();
    if (Date.now() - (histSaved[id] || 0) > 60000) {
      histSaved[id] = Date.now();
      try { localStorage.setItem("jk_hist_" + id, JSON.stringify(h)); } catch (e) {}
    }
  }
  function drawChart() {
    var svg = chartSvg(histLoad(curId), chartMetric, chartRange, Date.now());
    $("chart").innerHTML = svg || '<text x="160" y="68" fill="#8EA3C0" font-size="12" text-anchor="middle">' + esc(t("chart_empty")) + "</text>";
  }
  function setChart(metric, range) {
    if (metric) chartMetric = metric;
    if (range) chartRange = range;
    $("mSoc").classList.toggle("on", chartMetric === "soc"); $("mV").classList.toggle("on", chartMetric === "volt"); $("mA").classList.toggle("on", chartMetric === "amp");
    $("r1").classList.toggle("on", chartRange === 3600 * 1000); $("r6").classList.toggle("on", chartRange === 6 * 3600 * 1000);
    drawChart();
  }
  $("mSoc").onclick = function () { setChart("soc"); };
  $("mV").onclick = function () { setChart("volt"); };
  $("mA").onclick = function () { setChart("amp"); };
  $("r1").onclick = function () { setChart(null, 3600 * 1000); };
  $("r6").onclick = function () { setChart(null, 6 * 3600 * 1000); };
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) Object.keys(hist).forEach(function (id) { try { localStorage.setItem("jk_hist_" + id, JSON.stringify(hist[id])); } catch (e) {} });
  });

  // ---------- overview of all batteries ----------
  var ovLast = null;
  function onAuthFail(e) {
    if (e && e.name === "AuthError") { logout(); say($("loginMsg"), t("session"), true); return true; }
    return false;
  }
  async function overviewTick() {
    polling = true;
    try {
      if (tick++ % 12 === 0 || !devices.length) await loadDevices();
      var res = await Promise.all(devices.map(function (d) {
        return call("GET", "/admin-api/device/real-time-data/get?id=" + encodeURIComponent(d.id), null, true)
          .then(function (j) { return j.data ? parseSnap(j.data) : null; })
          .catch(function (e) { if (e && e.name === "AuthError") throw e; return null; });
      }));
      ovLast = devices.map(function (d, i) { return { dev: d, snap: res[i] }; });
      renderOverview(ovLast);
    } catch (e) { onAuthFail(e); }
    polling = false;
  }
  function renderOverview(list) {
    var box = $("ovList");
    if (!list || !list.length) { box.innerHTML = '<div class="card muted">' + esc(t("no_devices")) + "</div>"; return; }
    var now = Date.now();
    box.innerHTML = list.map(function (it) {
      var d = it.dev, s = it.snap;
      if (!s) return '<div class="ov" data-id="' + esc(d.id) + '"><b><bdi>' + esc(d.name) + "</bdi></b><div class=\"muted\">--</div></div>";
      if (s.upd > (lastUpd[d.id] || 0)) lastUpd[d.id] = s.upd; else s.upd = lastUpd[d.id] || 0;
      histPush(d.id, s);
      var stale = isStale(s.upd, now, staleSince, d.id);
      var color = s.soc < 20 ? "#F87171" : s.soc < 50 ? "#FFC857" : "#4ADE80";
      var state = stale ? t("offline") : s.alarm ? t("alarm") : s.amp > 0.05 ? t("charging") : s.amp < -0.05 ? t("discharging") : t("idle");
      return '<div class="ov' + (stale ? " stale" : "") + '" data-id="' + esc(d.id) + '">' +
        '<div class="row" style="justify-content:space-between"><b><bdi>' + esc(d.name) + '</bdi></b><span class="chip ' + (stale ? "bad" : "ok") + '">' + esc(stale ? t("offline") : t("online")) + "</span></div>" +
        '<div style="margin-top:8px"><span class="big">' + s.soc + '%</span></div>' +
        '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, s.soc)) + "%;background:" + color + '"></i></div>' +
        '<div class="ovrow"><span>' + f(s.volt, 2) + " V</span><span>" + f(s.amp, 2) + " A</span><span>" + f(s.watt, 0) + " W</span></div>" +
        '<div class="muted" style="margin-top:6px">' + esc(state) + "</div></div>";
    }).join("");
  }
  $("ovList").addEventListener("click", function (e) {
    var c = e.target.closest(".ov");
    if (!c) return;
    curId = c.getAttribute("data-id");
    localStorage.setItem("jk_dev", curId);
    $("devSel").value = curId;
    show("home"); lastSnap = null; poll();
  });
  $("navOv").onclick = function () { show("overview"); poll(); };

  async function poll() {
    if (polling || document.hidden || !auth) return;
    if (curView === "overview") { overviewTick(); return; }
    if (curView !== "home" || !curId) return;
    polling = true;
    try {
      if (tick++ % 12 === 0) await loadDevices();
      var j = await call("GET", "/admin-api/device/real-time-data/get?id=" + encodeURIComponent(curId), null, true);
      if (j.data) {
        var s = parseSnap(j.data);
        if (s.upd > (lastUpd[curId] || 0)) lastUpd[curId] = s.upd; else s.upd = lastUpd[curId] || 0;
        lastSnap = s;
        histPush(curId, s);
        render();
      }
    } catch (e) {
      if (!onAuthFail(e) && lastSnap) say($("updated"), t("net_problem"));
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
    var when = s.upd ? new Date(s.upd).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }) : "--";
    // <bdi> keeps numbers in the right order when Arabic and English texts are mixed
    var txt = esc(t("updated")) + "<bdi>" + when + "</bdi>";
    if (stale) txt += esc(t("ago")) + "<bdi>" + Math.max(1, Math.round((now - s.upd) / 60000)) + "</bdi>" + esc(t("min"));
    $("updated").innerHTML = txt;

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
    drawChart();
    $("vCyc").textContent = s.cycles;
    $("temps").innerHTML = [["MOS", s.mos]].concat(s.temps).filter(function (x) { return x[1] > -40 && x[1] < 120 && x[1] !== 0; })
      .map(function (x) { return "<span>" + x[0] + " " + f(x[1], 1) + "°C</span>"; }).join("");
  }


  // ---------- add / remove batteries ----------
  var manBusy = false;
  $("navMan").onclick = function () { show("manage"); say($("manMsg"), ""); loadDevices().then(renderManage).catch(function (e) { onManErr(e); }); };
  $("navHome").onclick = function () { show("home"); lastSnap = null; poll(); };
  $("navLoc").onclick = function () { show("local"); };
  $("navAbout").onclick = function () { show("about"); };

  // ---------- local battery page (opens the battery's own web page in a new tab) ----------
  function cleanHost(v) { return String(v || "").trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "").replace(/[^A-Za-z0-9.\-:]/g, ""); }
  function updLocal() {
    var sel = $("locHost").value, ip = $("locIp");
    ip.classList.toggle("hide", sel !== "custom");
    var host = sel === "custom" ? cleanHost(ip.value) : sel;
    localStorage.setItem("jk_lhost", sel); localStorage.setItem("jk_lip", ip.value);
    var go = $("locGo");
    if (host) { go.href = "http://" + host + "/"; go.style.opacity = ""; } else { go.removeAttribute("href"); go.style.opacity = ".5"; }
  }
  $("locHost").onchange = updLocal;
  $("locIp").addEventListener("input", updLocal);
  (function () {
    var sh = localStorage.getItem("jk_lhost");
    if (sh === "jkbms.local" || sh === "192.168.4.1" || sh === "custom") $("locHost").value = sh;
    $("locIp").value = localStorage.getItem("jk_lip") || "";
    updLocal();
  })();

  function onManErr(e) {
    if (e && e.name === "AuthError") { logout(); say($("loginMsg"), t("session"), true); }
    else say($("manMsg"), t("conn_error"), true);
  }

  function renderManage() {
    var box = $("manList");
    if (!devices.length) { box.innerHTML = '<span class="muted">' + esc(t("empty")) + "</span>"; return; }
    box.innerHTML = devices.map(function (d) {
      return '<div class="dev"><div><span style="color:' + (d.on ? "var(--ok)" : "var(--muted)") + '">' + (d.on ? "●" : "○") + "</span> <bdi>" + esc(d.name) +
        '</bdi></div><button class="btn small" data-id="' + esc(d.id) + '">' + esc(t("remove")) + "</button></div>";
    }).join("");
  }
  $("manList").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-id]");
    if (!b || manBusy) return;
    var id = b.getAttribute("data-id");
    var dev = devices.filter(function (d) { return d.id === id; })[0];
    if (!dev || !window.confirm(t("remove_confirm").replace("{n}", dev.name))) return;
    removeDevice(id);
  });

  async function removeDevice(id) {
    manBusy = true;
    try {
      var r = await call("POST", "/admin-api/device/batch-remove-bind-user", { deviceIds: [id] }, true);
      if (r.code === 0) {
        if (curId === id) { curId = ""; localStorage.removeItem("jk_dev"); }
        say($("manMsg"), t("removed"));
        await loadDevices(); renderManage();
      } else say($("manMsg"), t("remove_failed") + pmsg(r), true);
    } catch (e) { onManErr(e); }
    manBusy = false;
  }

  $("addBtn").onclick = async function () {
    if (manBusy) return;
    var sn = $("sn").value.trim().toUpperCase();
    if (sn.length < 6) { say($("manMsg"), t("sn_short"), true); return; }
    manBusy = true;
    say($("manMsg"), t("adding"));
    try {
      var r = await call("POST", "/admin-api/device/create", {
        sn: sn, deviceNo: $("bname").value.trim(), mfrId: "1", type: 1, model: "",
        mfgDate: new Date().toISOString().slice(0, 10), firmwareVersion: "", hardwareVersion: ""
      }, true);
      if (r.code === 0) {
        say($("manMsg"), t("added"));
        $("sn").value = ""; $("bname").value = "";
        await loadDevices(); renderManage();
      } else say($("manMsg"), t("add_failed") + pmsg(r), true);
    } catch (e) { onManErr(e); }
    manBusy = false;
  };


  // ---------- scan the battery label (uses the browser's own barcode reader) ----------
  var canScan = "BarcodeDetector" in window && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  var scanStream = null, scanTimer = null;
  $("scanBtn").onclick = startScan;
  $("scanCancel").onclick = stopScan;

  async function startScan() {
    if (!canScan) { say($("manMsg"), t("scan_none"), true); return; }
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    } catch (e) { say($("manMsg"), t("scan_denied"), true); return; }
    var v = $("scanVideo");
    v.srcObject = scanStream;
    try { await v.play(); } catch (e) {}
    $("scanBox").classList.remove("hide");
    var want = ["qr_code", "code_128", "code_39", "code_93", "ean_13", "ean_8", "itf", "codabar", "data_matrix", "pdf417", "upc_a", "upc_e"];
    var det;
    try {
      var sup = await window.BarcodeDetector.getSupportedFormats();
      var use = sup.filter(function (x) { return want.indexOf(x) >= 0; });
      det = use.length ? new window.BarcodeDetector({ formats: use }) : new window.BarcodeDetector();
    } catch (e) { stopScan(); say($("manMsg"), t("scan_none"), true); return; }
    clearInterval(scanTimer);
    scanTimer = setInterval(async function () {
      try {
        var found = await det.detect(v);
        if (found && found.length) gotCode(found[0].rawValue);
      } catch (e) {}
    }, 300);
  }

  function stopScan() {
    clearInterval(scanTimer); scanTimer = null;
    if (scanStream) { scanStream.getTracks().forEach(function (tr) { tr.stop(); }); scanStream = null; }
    $("scanVideo").srcObject = null;
    $("scanBox").classList.add("hide");
  }

  function gotCode(text) {
    // keep only letters and digits, like the Android app does
    var c = String(text || "").trim().replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    stopScan();
    if (c) { $("sn").value = c; say($("manMsg"), t("scan_read")); }
    else say($("manMsg"), t("scan_empty"), true);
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


  // ---------- about page (owner details are the same as in the Android app) ----------
  var WEB_VERSION = "1.6";
  var OWNER = { phone: "07705087309", whatsapp: "9647705087309", email: "majid.a505@gmail.com" };
  function renderAbout() {
    $("navAboutT").textContent = t("nav_about");
    $("abVer").textContent = t("about_ver") + WEB_VERSION;
    $("abOwner").textContent = t("owner");
    $("abTag").textContent = t("tagline");
    var rows = [
      [t("phone"), OWNER.phone, "tel:" + OWNER.phone],
      ["WhatsApp", "+" + OWNER.whatsapp, "https://wa.me/" + OWNER.whatsapp],
      [t("email"), OWNER.email, "mailto:" + OWNER.email]
    ];
    $("abRows").innerHTML = rows.map(function (r) {
      return '<div class="abrow"><span class="muted">' + esc(r[0]) + '</span><a href="' + esc(r[2]) + '" target="_blank" rel="noopener">' + esc(r[1]) + "</a></div>";
    }).join("");
    $("abTermsT").textContent = t("terms_t");
    $("abTerms").innerHTML = (T[lang].terms || T.en.terms).map(function (x) { return "<div>• " + esc(x) + "</div>"; }).join("");
    $("abPriv").textContent = t("priv_count");
    $("abVisT").textContent = t("visitors");
    $("abVisitsT").textContent = t("visits");
    loadVisits();
  }

  // ---------- visitor counter (kept by the Worker in Workers KV) ----------
  var visitsCounted = false, visitData = null;
  function showVisits() {
    if (!visitData) return;
    var f = function (n) {
      try { return Number(n).toLocaleString(lang === "zh" ? "zh-CN" : "en"); } catch (e) { return String(n); }
    };
    $("abVis").textContent = f(visitData.visitors);
    $("abVisits").textContent = f(visitData.visits);
    $("abVisCard").style.display = "";
  }
  function loadVisits() {
    if (!API || /PUT-YOUR-WORKER/.test(API)) return;
    if (visitData) { showVisits(); return; }
    var first = !visitsCounted;      // count only once per page load
    visitsCounted = true;
    var seen = "";
    try { seen = localStorage.getItem("jk_seen") || ""; } catch (e) {}
    var url = API + "/visit" + (first ? "?fresh=" + (seen ? "0" : "1") : "");
    fetch(url, { method: first ? "POST" : "GET" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { visitsCounted = false; return; }
        if (first && !seen) { try { localStorage.setItem("jk_seen", "1"); } catch (e) {} }
        visitData = d; showVisits();
      }).catch(function () { visitsCounted = false; });
  }

  // ---------- start ----------
  applyLang();
  if (!API || /PUT-YOUR-WORKER/.test(API)) { show("setup"); }
  else if (auth) { startHome(); }
  else { show("login"); }

  if ("serviceWorker" in navigator) { navigator.serviceWorker.register("sw.js").catch(function () {}); }
})();
