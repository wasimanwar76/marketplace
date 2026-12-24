/* Africa Market Place — free on-site FAQ assistant (no API / tracking / external dependencies). */
(() => {
  "use strict";
  if (window.__ampSupportBotLoaded) return;
  window.__ampSupportBotLoaded = true;
  const helpEmail = "contact@africamarketplace.org";
  const content = [
    {
      id: "visitor",
      label: "Buyer / visitor account",
      terms: [
        "buyer",
        "visitor",
        "account",
        "sign up",
        "signup",
        "register",
        "create account",
        "login",
        "log in",
        "sign in",
        "connexion",
        "compte",
        "acheteur",
      ],
      answer:
        "Browsing the Marketplace is available to visitors. To save listings and contact sellers, use Visitor Login or Sign up on the Marketplace page.",
      links: [
        ["Visitor login", "marketplace.html?login=1"],
        ["Explore marketplace", "marketplace.html"],
      ],
    },
    {
      id: "seller",
      label: "Become a seller",
      terms: [
        "seller",
        "selling",
        "sell",
        "post",
        "listing",
        "advertise",
        "business",
        "vendor",
        "vendeur",
        "vendre",
        "publier",
      ],
      answer:
        "Create a seller account from the homepage, then use your Seller Dashboard to manage listings, photos and membership. Listings are subject to your account and membership permissions.",
      links: [
        ["Seller registration", "index.html#top"],
        ["Membership details", "index.html#subscriptions"],
      ],
    },
    {
      id: "photos",
      label: "Upload product photos",
      terms: [
        "photo",
        "photos",
        "pictures",
        "image",
        "images",
        "upload",
        "gallery",
        "picture",
        "picture not",
        "photo not",
        "photo produit",
      ],
      answer:
        "In the Seller Dashboard, open the listing form and select your product photos. The Marketplace listing detail can display multiple saved pictures. If images are missing, confirm they finished uploading and were saved with the listing.",
      links: [["Open marketplace", "marketplace.html"]],
    },
    {
      id: "price",
      label: "Price in FCFA / XOF",
      terms: [
        "fcfa",
        "xof",
        "currency",
        "price",
        "cost",
        "150000",
        "prix",
        "money",
        "amount",
        "togo",
      ],
      answer:
        "For Togo, enter the full price amount: 150000 means 150,000 FCFA (XOF). Avoid abbreviating it as 150. You can edit an incorrectly saved listing from your Seller Dashboard.",
      links: [
        [
          "Seller help by email",
          "mailto:" + helpEmail + "?subject=Seller%20price%20question",
        ],
      ],
    },
    {
      id: "membership",
      label: "Membership plans",
      terms: [
        "membership",
        "plan",
        "annual",
        "subscription",
        "subscribe",
        "premium",
        "payment",
        "paypal",
        "tmoney",
        "moov",
        "flooz",
        "pay",
        "adhesion",
        "abonnement",
      ],
      answer:
        "Africa Seller membership is listed at $20/year, and Minnesota AMP premium membership at $60/year. Available payment methods and eligibility are shown during seller checkout. Check your Seller Dashboard for your actual membership status.",
      links: [["View membership plans", "index.html#subscriptions"]],
    },
    {
      id: "location",
      label: "Countries and locations",
      terms: [
        "country",
        "countries",
        "location",
        "ghana",
        "kenya",
        "nigeria",
        "minnesota",
        "africa",
        "region",
        "city",
        "pays",
        "ville",
      ],
      answer:
        "Browse by category and location in the Marketplace. You can select or change your location to discover listings in different countries and regions.",
      links: [
        ["Browse countries", "index.html#countries"],
        ["Marketplace", "marketplace.html"],
      ],
    },
    {
      id: "contact",
      label: "Contact the team",
      terms: [
        "contact",
        "support",
        "help",
        "human",
        "agent",
        "email",
        "phone",
        "address",
        "call",
        "fax",
        "assistance",
        "aide",
      ],
      answer:
        "For account, seller, advertising or payment questions, contact Africa Market Place at contact@africamarketplace.org or call +1 (651) 666-5094. Office: 1600 University Ave W, Suite 5E, St. Paul, MN 55104, USA.",
      links: [
        ["Email support", "mailto:" + helpEmail],
        ["Call support", "tel:+16516665094"],
        ["Contact details", "index.html#contact"],
      ],
    },
  ];
  const escapeHTML = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const normalize = (s) =>
    String(s || "")
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  const getResult = (text) => {
    const q = normalize(text);
    if (!q) return null;
    if (
      /^(hi|hello|hey|bonjour|salut|good morning|good evening|thanks|thank you|merci)[!. ]*$/.test(
        q,
      )
    )
      return {
        answer:
          "Hello! 👋 I can help with buyer accounts, selling, photos, FCFA pricing, membership plans and contact details. Choose a topic below or type a question.",
        links: [],
      };
    const scores = content
      .map((c) => ({
        c,
        score: c.terms.reduce(
          (n, t) =>
            n + (q.includes(normalize(t)) ? (t.includes(" ") ? 4 : 2) : 0),
          0,
        ),
      }))
      .sort((a, b) => b.score - a.score);
    return scores[0]?.score
      ? scores[0].c
      : {
          answer:
            "I’m an automated FAQ assistant, so I may not know that answer. Please email our team for personal help. Do not send passwords, OTP codes or payment details here.",
          links: [["Email Africa Market Place", "mailto:" + helpEmail]],
        };
  };
  function mount() {
    if (document.querySelector("#amp-faq-chat-root")) return;
    const host = document.createElement("div");
    host.id = "amp-faq-chat-root";
    document.body.append(host);
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>
      :host{font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#172033;position:fixed;bottom:18px;right:18px;z-index:2147483000;font-size:14px}*{box-sizing:border-box}
      button{font:inherit;cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #fca5a5;outline-offset:2px}
      #launcher{display:flex;align-items:center;gap:10px;border:0;background:#b91c1c;color:white;border-radius:999px;padding:14px 19px;font-weight:750;box-shadow:0 12px 35px #3f101041}#launcher:hover{background:#991b1b}#launcher svg{width:21px;height:21px}
      #panel{display:none;flex-direction:column;width:min(375px,calc(100vw - 24px));height:min(570px,calc(100dvh - 105px));min-height:320px;margin-bottom:12px;background:#fff;border:1px solid #e5e7eb;border-radius:20px;box-shadow:0 20px 60px #0f172a35;overflow:hidden}#panel.open{display:flex}
      header{background:linear-gradient(120deg,#991b1b,#dc2626);color:#fff;padding:15px 17px;display:flex;align-items:center;justify-content:space-between;gap:12px}header strong{font-size:15px}header small{display:block;margin-top:3px;opacity:.9;font-size:11px}#close{background:transparent;border:0;color:white;padding:5px;font-size:25px;line-height:1}
      #messages{flex:1;overflow:auto;background:#f8fafc;padding:15px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}.bubble{max-width:93%;padding:11px 13px;border-radius:14px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}.bot{background:#fff;border:1px solid #e5e7eb;align-self:flex-start}.user{background:#b91c1c;color:#fff;align-self:flex-end}.bubble a{display:inline-flex;margin:8px 7px 0 0;font-size:12px;font-weight:700;color:#991b1b;text-decoration:underline}.bubble a:hover{color:#7f1d1d}
      #topics{display:flex;gap:7px;overflow-x:auto;padding:10px 12px;background:#fff;border-top:1px solid #f1f5f9;scrollbar-width:thin}#topics button{white-space:nowrap;background:#fff7f7;color:#991b1b;border:1px solid #fecaca;border-radius:999px;font-size:11px;font-weight:750;padding:7px 11px}#topics button:hover{background:#fee2e2}
      form{display:flex;padding:10px;gap:8px;border-top:1px solid #e5e7eb;background:#fff}input{flex:1;min-width:0;border:1px solid #cbd5e1;border-radius:11px;padding:12px;font:inherit;font-size:13px}form button{border:0;border-radius:10px;background:#b91c1c;color:#fff;padding:0 15px;font-weight:750}form button:hover{background:#991b1b}
      footer{background:#fff;padding:0 13px 10px;color:#64748b;text-align:center;font-size:10px}
      @media(max-width:480px){:host{bottom:10px;right:10px}#panel{height:min(70dvh,560px);width:calc(100vw - 20px)}#launcher{padding:13px 16px}}
    </style>
    <section id="panel" role="dialog" aria-modal="false" aria-label="Africa Market Place support assistant">
      <header><div><strong>💬 Africa Market Place Help</strong><small>Free automated FAQ assistant · Not a live agent</small></div><button id="close" aria-label="Close chatbot" type="button">×</button></header>
      <div id="messages" role="log" aria-live="polite" aria-relevant="additions"></div>
      <div id="topics" aria-label="Suggested help topics"></div>
      <form id="chat-form"><input id="question" maxlength="350" aria-label="Ask a question" placeholder="Ask about selling, login, FCFA..." autocomplete="off"/><button type="submit">Send</button></form>
      <footer>No passwords, OTPs or payment details · <a href="mailto:${helpEmail}">Human support</a></footer>
    </section>
    <button id="launcher" type="button" aria-haspopup="dialog" aria-controls="panel" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 11.5a8.5 8.5 0 01-8.5 8.5 9 9 0 01-4-.9L3 21l1.9-5.5a9 9 0 01-.9-4A8.5 8.5 0 0112.5 3a8.5 8.5 0 018.5 8.5z"/></svg>Chat with us</button>`;
    const panel = shadow.querySelector("#panel"),
      launcher = shadow.querySelector("#launcher"),
      msg = shadow.querySelector("#messages"),
      input = shadow.querySelector("#question");
    const topicRow = shadow.querySelector("#topics");
    function addMessage(s, who, links) {
      const b = document.createElement("div");
      b.className = "bubble " + who;
      const txt = document.createElement("div");
      txt.textContent = s;
      b.append(txt);
      (links || []).forEach(([label, href]) => {
        const a = document.createElement("a");
        a.textContent = label;
        a.href = href;
        if (href.startsWith("http")) a.rel = "noopener noreferrer";
        b.append(a);
      });
      msg.append(b);
      msg.scrollTop = msg.scrollHeight;
    }
    function answer(s) {
      addMessage(s, "user");
      const r = getResult(s);
      if (r) addMessage(r.answer, "bot", r.links);
    }
    function toggle(open) {
      panel.classList.toggle("open", open);
      launcher.setAttribute("aria-expanded", String(open));
      launcher.style.display = open ? "none" : "flex";
      if (open) {
        input.focus();
      } else {
        launcher.focus();
      }
    }
    launcher.addEventListener("click", () => toggle(true));
    shadow
      .querySelector("#close")
      .addEventListener("click", () => toggle(false));
    shadow.querySelector("#chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const s = input.value.trim();
      if (!s) return;
      input.value = "";
      answer(s);
      input.focus();
    });
    shadow.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("open")) toggle(false);
    });
    for (const c of content) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c.label;
      b.addEventListener("click", () => answer(c.label));
      topicRow.append(b);
    }
    addMessage(
      "Welcome to Africa Market Place! 👋 How can I help you today? Choose a topic below or type your question.",
      "bot",
    );
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
