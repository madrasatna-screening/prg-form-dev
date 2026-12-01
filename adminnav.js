/* One navigation bar for the admin, the same on every page:
   لوحة الأدمن · متابعة الحلقات · سجل التصوير · الاستمارة
   It shows only while the admin is signed in; everyone else never sees it. */
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const ADMIN = "admin@prg.local";
const app = getApps().length ? getApp() : initializeApp({
  apiKey: "AIzaSyBR-MeJoQ1MAIATbB9rW5ut14VXjixpM_c",
  authDomain: "prg-screening.firebaseapp.com",
  projectId: "prg-screening",
  storageBucket: "prg-screening.firebasestorage.app",
  messagingSenderId: "927135609781",
  appId: "1:927135609781:web:c35a1027e813c8734f5ffc"
});

const PAGES = [
  ["admin.html", "🛠️ لوحة الأدمن"],
  ["dashboard.html", "📊 متابعة الحلقات"],
  ["shoot.html", "🎬 سجل التصوير"],
  ["index.html", "📝 الاستمارة"]
];
const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

const css = document.createElement("style");
css.textContent =
  ".anav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 16px;background:#0f1720;direction:rtl;" +
  "font-family:'Segoe UI',Tahoma,Arial,sans-serif}" +
  ".anav span{color:#9fb0c3;font-size:12px;margin-left:6px}" +
  ".anav a{color:#dbe4ee;text-decoration:none;font-size:13.5px;padding:7px 12px;border-radius:6px;min-height:34px;" +
  "display:inline-flex;align-items:center}" +
  ".anav a:hover{background:#243140}" +
  ".anav a.on{background:#1f5fbf;color:#fff;font-weight:600}" +
  ".anav[hidden]{display:none!important}" +
  ".anav .me{margin-right:auto;margin-left:0;color:#dbe4ee;font-size:13px}" +
  ".anav button{background:#3a4756;color:#fff;border:0;border-radius:6px;padding:7px 12px;font-size:13px;min-height:34px;cursor:pointer;font-family:inherit}" +
  ".anav button:hover{background:#4b5a6b}" +
  /* while the admin is signed in, the bar is the only place for the user name and logout:
     hide each page's own copies so they don't repeat */
  "body.is-admin #out,body.is-admin #pwBtn,body.is-admin #who," +
  "body.is-admin .toolbar a[href='admin.html'],body.is-admin .toolbar>span:has(>button[dir=ltr]){display:none!important}" +
  "@media print{.anav{display:none!important}}";
document.head.appendChild(css);

const nav = document.createElement("nav");
nav.className = "anav"; nav.hidden = true; nav.setAttribute("aria-label", "صفحات الأدمن");
nav.innerHTML = "<span>الأدمن:</span>" + PAGES.map(([f, t]) =>
  `<a href="${f}"${f === here ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("") +
  '<span class="me">👤 admin</span><button type="button" id="anavOut">تسجيل خروج</button>';
// right under the orange "test version" strip when there is one, otherwise at the very top
const strip = [...document.body.children].find(el => /b45309/i.test(el.getAttribute("style") || "") || el.classList.contains("devbar"));
if (strip) strip.after(nav); else document.body.prepend(nav);

const auth = getAuth(app);
// use the page's own logout when it has one (the shooting log warns about unsaved changes first)
nav.querySelector("#anavOut").onclick = () => { const o = document.getElementById("out"); if (o) o.click(); else signOut(auth); };

onAuthStateChanged(auth, u => {
  const isAdmin = !!(u && u.email === ADMIN);
  nav.hidden = !isAdmin;
  document.body.classList.toggle("is-admin", isAdmin);
});
