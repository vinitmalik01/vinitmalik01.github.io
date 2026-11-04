/* ============================================================
   Vinit Malik — Portfolio
   Edit PROFILE.links and WRITEUPS below to update your real
   profile URLs and write-ups. Everything else just works.
   ============================================================ */

const PROFILE = {
  email: "vinitmalik264@gmail.com",
  links: {
    GitHub: "https://github.com/yourusername",
    LinkedIn: "https://linkedin.com/in/yourusername",
    HackTheBox: "https://app.hackthebox.com/profile/yourid",
    TryHackMe: "https://tryhackme.com/p/yourusername",
    Medium: "https://medium.com/@vinitmalik264",
    "OffSec Labs": "#"
  }
};

// Add real write-ups here. Each needs a title, href, and a short
// date/tag string. Delete the placeholder entries once you have
// real ones — an empty array renders a "coming soon" line instead.
const WRITEUPS = [
  { title: "Kerberos Authentication, Demystified", href: "https://medium.com/@vinitmalik264/kerberos-authentication-demystified-d74af4d283b7", meta: "2025-10" },
  { title: "Loly (TJNullList)", href: "https://medium.com/@vinitmalik264/loly-tjnulllist-37cd23585223", meta: "2025-10-23" },
  { title: "Katana (TJNullList)", href: "https://medium.com/@vinitmalik264/katana-tjnulllist-3fc118ed1c8d", meta: "2025-10-23" },
  { title: "Vegeta1 (TJNullList)", href: "https://medium.com/@vinitmalik264/vegeta1-tjnulllist-1914666e96e7", meta: "2025-10-22" },
  { title: "BTRSYS 2.1 (TJNullList)", href: "https://medium.com/@vinitmalik264/btrsys-2-1-tjnulllist-6e8d7aeb9c67", meta: "2025-10-21" },
  { title: "DriftingBlue6 (TJNullList)", href: "https://medium.com/@vinitmalik264/driftingblue6-tjnulllist-73296fed8c5a", meta: "2025-10-21" },
  { title: "Monitoring (TJNullList)", href: "https://medium.com/@vinitmalik264/monitoring-tjnull-list-b3cd7ba8d8fb", meta: "2025-10-21" },
  { title: "SQHell: SQLi Writeup", href: "https://medium.com/@vinitmalik264/sqhell-sqli-writeup-721215badd99", meta: "2025-07-02" },
  { title: "Access Granted: A RevEng Walkthrough", href: "https://medium.com/@vinitmalik264/access-granted-a-reveng-walkthrough-fd7c503f2080", meta: "2025-06-29" },
  { title: "(START) Buffer Overflow Exploitation: A Walkthrough", href: "https://medium.com/@vinitmalik264/start-buffer-overflow-exploitation-a-walkthrough-6e5859a778a1", meta: "2025-06-29" },
  { title: "TryHackMe — Q2CTF: ChessIndustry-v2 Write-Up", href: "https://medium.com/@vinitmalik264/tryhackme-q2ctf-chessindustry-v2-write-up-4c0ad88dff6a", meta: "2025-06-28" },
  { title: "Under Construction: A TryHackMe Walkthrough", href: "https://medium.com/@vinitmalik264/under-construction-a-tryhackme-walkthrough-thm-ctf-fccc0b15031e", meta: "2025-06-28" },
  { title: "AUTH: Walkthrough", href: "https://medium.com/@vinitmalik264/auth-walkthrough-a23cedacf12e", meta: "2025-06-28" },
  { title: "From LFI to Root: A Full Exploit Chain (TITANIC HTB)", href: "https://medium.com/@vinitmalik264/from-lfi-to-root-a-full-exploit-chain-titanic-htb-easy-835ebc58215a", meta: "2025-06-21" },
  { title: "HackTheBox — Environment Machine Write-up", href: "https://medium.com/@vinitmalik264/hackthebox-environment-machine-write-up-d9da1654084b", meta: "2025-06-15" },
];

/* ---------- Footer links ---------- */
(function renderFooterLinks(){
  const list = document.getElementById("footerLinks");
  if(!list) return;
  const entries = Object.entries(PROFILE.links);
  entries.forEach(([label, href]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if(href.startsWith("http")){ a.target = "_blank"; a.rel = "noopener"; }
    li.appendChild(a);
    list.appendChild(li);
  });
  const mailLi = document.createElement("li");
  const mailA = document.createElement("a");
  mailA.href = `mailto:${PROFILE.email}`;
  mailA.textContent = "Email";
  mailLi.appendChild(mailA);
  list.appendChild(mailLi);
})();

/* ---------- Write-ups ---------- */
(function renderWriteups(){
  const list = document.getElementById("writeupList");
  if(!list) return;
  if(WRITEUPS.length === 0){
    const li = document.createElement("li");
    li.className = "writeup-empty";
    li.textContent = "No public write-ups yet — check back soon, or follow along on GitHub.";
    list.appendChild(li);
    return;
  }
  WRITEUPS.forEach(w => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "writeup-item";
    a.href = w.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = `<span class="writeup-title">${w.title}</span><span class="writeup-meta">${w.meta}</span>`;
    li.appendChild(a);
    list.appendChild(li);
  });
})();

/* ---------- Dark mode is fixed ---------- */
(function darkModeLock(){
  const root = document.documentElement;
  root.setAttribute("data-theme", "dark");
  localStorage.setItem("vm-theme", "dark");
})();

/* ---------- Mobile nav ---------- */
(function mobileNav(){
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("primary-nav-mobile");
  if(!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

/* ---------- Scroll-spy active nav state ---------- */
(function scrollSpy(){
  const sections = document.querySelectorAll("main [id]");
  const links = document.querySelectorAll('[data-nav]');
  if(!sections.length || !links.length) return;

  const map = new Map();
  links.forEach(l => map.set(l.getAttribute("href").slice(1), l));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const link = map.get(entry.target.id);
      if(!link) return;
      if(entry.isIntersecting){
        links.forEach(l => l.classList.remove("is-active"));
        document.querySelectorAll(`[href="#${entry.target.id}"]`).forEach(l => l.classList.add("is-active"));
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s));
})();

/* ---------- Terminal typing intro ---------- */
(function terminalIntro(){
  const body = document.getElementById("terminalBody");
  if(!body) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lines = [
    { type: "cmd", prompt: "vinit@redteam", text: "whoami" },
    { type: "out", text: "Vinit Malik — Penetration Tester / Red Team Operator" },
    { type: "cmd", prompt: "vinit@redteam", text: "cat certifications.txt" },
    { type: "out", text: "CRTO (Zero Point Security)\nCPTS (HackTheBox)" },
    { type: "cmd", prompt: "vinit@redteam", text: "cat focus.txt" },
    { type: "out", text: "Active Directory · C2 Operations · VAPT\nWeb AppSec · AI/Cloud Security" },
  ];

  function finalRender(){
    body.innerHTML = lines.map(l => {
      if(l.type === "cmd"){
        return `<span class="prompt">${l.prompt}$</span> <span class="cmd">${l.text}</span>`;
      }
      return `<span class="out">${l.text}</span>`;
    }).join("\n");
  }

  if(reduceMotion){
    finalRender();
    return;
  }

  let out = "";
  let li = 0, ci = 0;

  function step(){
    if(li >= lines.length){
      body.innerHTML = out; // drop caret when done
      return;
    }
    const line = lines[li];

    if(line.type === "cmd"){
      if(ci === 0) out += `<span class="prompt">${line.prompt}$</span> `;
      if(ci < line.text.length){
        out += line.text[ci];
        ci++;
        body.innerHTML = out + '<span class="caret"></span>';
        setTimeout(step, 28 + Math.random() * 35);
        return;
      }
      out += "\n";
      li++; ci = 0;
      body.innerHTML = out + '<span class="caret"></span>';
      setTimeout(step, 320);
      return;
    }

    // "out" lines print instantly, pause after
    out += `<span class="out">${line.text}</span>\n`;
    li++;
    body.innerHTML = out + '<span class="caret"></span>';
    setTimeout(step, 260);
  }

  step();
})();

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
