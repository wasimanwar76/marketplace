/* Africa Market Place — on-site help assistant.
   Local, curated FAQ search. No external API, live-agent claims, tracking or persistent message storage. */
(() => {
  "use strict";
  if (window.__ampSupportBotLoaded) return;
  window.__ampSupportBotLoaded = true;

  const knowledge = {"categories":[["start","Getting started","compass"],["buy","Buying & browsing","bag"],["sell","Selling & listings","store"],["plans","Membership & billing","card"],["ads","Advertising","megaphone"],["help","Account & support","headset"]],"items":[{"id":"about","category":"start","question":"What is Africa Market Place?","terms":["what is africa market place","about amp","how does amp work","what is amp","platform","market place","marketplace meaning","about africa marketplace"],"summary":"Africa Market Place connects independent businesses, sellers and buyers across Africa and the African community in Minnesota. Discover goods, services and opportunities, or present your own business to prospective customers.","steps":[],"links":[["Explore marketplace","marketplace.html"],["Become a seller","index.html#subscriptions"]],"related":["visitor","seller","locations"]},{"id":"who","category":"start","question":"Who can use Africa Market Place?","terms":["who can use","eligible","eligibility","who can join","entrepreneur","small businesses","independent professional"],"summary":"The platform is designed for buyers, small businesses, entrepreneurs and independent professionals. Sellers can offer products, services, property, vehicles, jobs or events, while visitors can explore available listings.","steps":[],"links":[["Explore marketplace","marketplace.html"],["Become a seller","index.html#subscriptions"]],"related":["visitor","seller","categories"]},{"id":"visitor","category":"start","question":"How do I create a visitor account?","terms":["visitor account","buyer account","visitor registration","visitor login","buyer login","visitor sign up","buyer signup","create visitor account","register buyer","register visitor","visitor","buyer","acheteur","compte visiteur"],"summary":"Visitors can browse listings without buying a seller membership. Register or sign in on the Marketplace page to use the available account and conversation features.","steps":["Open the Marketplace and choose Visitor Login or Sign up.","Complete the requested details and follow any verification instructions.","Sign in to your visitor account when ready."],"links":[["Visitor login","marketplace.html?login=1"],["Explore marketplace","marketplace.html"]],"related":["visitor_free","login","message_seller"]},{"id":"visitor_free","category":"start","question":"Do visitors need a seller membership?","terms":["visitor free","buyer free","free account","visitor membership","buyer membership","browse free","do visitors need","buy without membership","free to browse"],"summary":"No seller membership is required for visitors to browse the marketplace or register for a visitor account. Annual seller memberships are intended for businesses that want to publish and manage listings.","steps":[],"links":[["Explore marketplace","marketplace.html"],["View membership plans","index.html#subscriptions"]],"related":["visitor","membership","message_seller"]},{"id":"seller","category":"start","question":"How do I become a seller?","terms":["become a seller","seller registration","seller signup","seller sign up","seller account","register seller","create seller account","start selling","join seller","seller login","vendeur","vendre","vendor","sell"],"summary":"To sell on AMP, create a seller profile and select the membership that matches your business location. Your dashboard is where you manage your listings and customer enquiries.","steps":["Start with the seller registration or membership options on the homepage.","Complete your profile and follow the membership checkout steps.","Open your seller dashboard and submit your first listing for review."],"links":[["Become a seller","index.html#subscriptions"],["Seller dashboard","africa-marketplace-seller-dashboard.html"]],"related":["membership","post","approval"]},{"id":"locations","category":"buy","question":"Which countries and locations can I browse?","terms":["countries","country","locations","location","nigeria","ghana","kenya","south africa","tanzania","rwanda","minnesota","togo","city","region","pays","ville","africa"],"summary":"Use the homepage country shortcuts or marketplace location filter to find listings. Featured markets include Nigeria, Ghana, Kenya, South Africa and Minnesota; Tanzania and Rwanda are shown as coming soon on the homepage. Availability depends on current listings.","steps":["Select a featured location or enter the city or region you want.","Combine location and category filters to narrow your search."],"links":[["Explore countries","index.html#countries"],["Explore marketplace","marketplace.html"]],"related":["search","categories","message_seller"]},{"id":"search","category":"buy","question":"How do I find products and services?","terms":["search listings","find products","find services","search product","browse listings","filter","filter listings","search","browse","find product","find listing"],"summary":"Use marketplace search to find items, services and local businesses. You can refine results with a category or location.","steps":["Enter the product or service name in the search box.","Choose a location or category to narrow the results.","Open a listing to review its photos and details."],"links":[["Explore marketplace","marketplace.html"]],"related":["locations","categories","message_seller"]},{"id":"categories","category":"buy","question":"What categories are available on AMP?","terms":["categories","category","what can i list","what can i sell","listing category","choose category","category selection","jobs","housing","autos","services","events"],"summary":"AMP includes six main marketplace categories: For Sale, Autos, Services, Jobs, Housing and Events. Choose the category that best matches the item or opportunity.","steps":["Use For Sale for ordinary physical products.","Choose the relevant category for vehicles, property, jobs, professional services or community events."],"links":[["Browse categories","index.html#categories"],["Explore marketplace","marketplace.html"]],"related":["search","post","edit"]},{"id":"message_seller","category":"buy","question":"How do I contact a seller?","terms":["contact seller","message seller","chat seller","seller contact","send message","ask seller","buyer contact","inquire","enquiry seller","inquiry seller","send enquiry","conversation","chat","how do buyers contact"],"summary":"Open a listing and use the available Message Seller or enquiry option. Sign in with your visitor account so sellers can reply directly to your inbox.","steps":["Review the product description and seller details.","Ask about availability, price or collection arrangements.","Open Inbox in the marketplace to read replies and send follow-up messages."],"links":[["Explore marketplace","marketplace.html"],["Visitor login","marketplace.html?login=1"]],"related":["messages","visitor","purchase"]},{"id":"purchase","category":"buy","question":"How do I arrange a purchase or delivery?","terms":["purchase","buy product","buy item","order product","delivery","shipping","collection","pickup","how to buy","place order","checkout product"],"summary":"AMP connects buyers with sellers. Purchase arrangements, availability, delivery or collection should be confirmed with the individual seller; the support assistant cannot place orders or confirm delivery.","steps":["Ask the seller about the final price and availability.","Agree on the payment, delivery or collection details before proceeding.","Contact support if you have a platform-related question."],"links":[["Explore marketplace","marketplace.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["message_seller","report","currency"]},{"id":"saved","category":"buy","question":"How do I save a listing for later?","terms":["save listing","saved listing","saved listings","favorites","favourites","favorite","bookmark","save product","wishlist"],"summary":"Sign in as a visitor and use the listing’s available save or favourite control. Reopen your saved items from the relevant marketplace account area if that feature is available.","steps":[],"links":[["Explore marketplace","marketplace.html"],["Visitor login","marketplace.html?login=1"]],"related":["visitor","search","message_seller"]},{"id":"post","category":"sell","question":"How do I publish my first listing?","terms":["publish listing","post listing","create listing","add listing","new listing","first listing","post product","upload product","list product","how to post","publish","posting","listing","post","publier"],"summary":"Use your seller dashboard to create and submit a listing. Your account and membership must permit posting.","steps":["Choose the category and enter a clear title and description.","Add price, currency, location and product photos where applicable.","Submit your listing and check its review status in the dashboard."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Become a seller","index.html#subscriptions"]],"related":["photos","approval","edit"]},{"id":"photos","category":"sell","question":"How do I add or fix product photos?","terms":["product photos","photo upload","upload photos","upload image","photo not showing","images missing","picture not showing","photo","pictures","images","image","gallery","upload","photo produit"],"summary":"Open the listing form in your seller dashboard and choose clear, well-lit product images. Wait for each image to finish uploading before saving.","steps":["Check your connection and confirm the image was selected successfully.","Use the image format and limits shown in the listing form.","Save the listing and reopen it to check that the photos appear."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["post","edit","technical"]},{"id":"currency","category":"sell","question":"How do I enter prices in FCFA or other currencies?","terms":["fcfa","xof","currency","togo price","price currency","150000","150 000","price","prix","amount"],"summary":"Enter the full numeric amount and choose the correct currency. For example, 150000 in XOF means 150,000 FCFA; do not enter 150 unless that is the actual amount.","steps":["Select the currency appropriate to your listing.","Review the displayed price before saving.","Edit the listing if the saved price is incorrect."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["post","edit","membership"]},{"id":"edit","category":"sell","question":"How can I edit or remove a listing?","terms":["edit listing","update listing","change listing","delete listing","remove listing","edit product","delete product","mark sold","change price","modify listing","edit","delete listing"],"summary":"Find the listing in your seller dashboard and use the available edit or delete controls. Change the description, price, photos or other details as needed.","steps":["Open your seller listings.","Select the listing and make the required changes.","Save changes or follow the confirmation shown to remove it."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"]],"related":["post","photos","approval"]},{"id":"approval","category":"sell","question":"Why is my listing pending or rejected?","terms":["pending listing","listing pending","listing not visible","listing not showing","rejected listing","listing rejected","approval","approve","pending","rejected","review status","moderation","not published"],"summary":"Listings may need admin review before appearing publicly. A pending listing is not necessarily rejected. Check the status and any displayed rejection reason in your seller dashboard.","steps":["Review the listing details, photos and selected category.","Check whether your account and membership permit publishing.","Correct any issue shown and follow the available resubmission instructions, or contact support."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["post","edit","membership"]},{"id":"messages","category":"sell","question":"Where can sellers view customer messages?","terms":["seller messages","customer messages","customer enquiries","customer inquiries","seller inbox","receive messages","reply to buyer","reply to visitor","buyer messages","my messages","messages","inbox","replies"],"summary":"Sellers can manage customer enquiries from the seller dashboard. Visitors use the conversation features available in the Marketplace. The homepage support assistant is separate from private buyer-seller messaging.","steps":["Sign in as the relevant seller.","Open the dashboard inbox or customer enquiry section.","Select a conversation to review messages and reply if the messaging feature is enabled."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Explore marketplace","marketplace.html"]],"related":["message_seller","login","technical"]},{"id":"dashboard","category":"sell","question":"What can I do in the seller dashboard?","terms":["seller dashboard","manage business","seller portal","my listings","manage listings","business profile","dashboard"],"summary":"Your seller dashboard brings together business profile management, listings, customer enquiries and membership details. The controls you see depend on your account and membership status.","steps":[],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Become a seller","index.html#subscriptions"]],"related":["post","messages","membership"]},{"id":"membership","category":"plans","question":"What are the annual seller membership prices?","terms":["membership prices","membership cost","subscription price","plan price","how much membership","membership fee","annual price","seller fee","membership","plan","annual","subscription","premium","abonnement","adhesion"],"summary":"The homepage lists Africa Seller at $20 USD per year and Minnesota Seller at $60 USD per year. Review the current offer and final amount in seller checkout before paying.","steps":["Choose the plan that fits your business location.","Sign in to the seller dashboard to review checkout and renewal details."],"links":[["View membership plans","index.html#subscriptions"],["Seller dashboard","africa-marketplace-seller-dashboard.html"]],"related":["payment","renew","visitor_free"]},{"id":"plan_features","category":"plans","question":"What is included in a seller membership?","terms":["membership benefits","plan features","what is included","membership includes","seller features","difference between plans","benefits","features","africa seller plan","minnesota seller plan"],"summary":"The listed plans include a seller dashboard and business profile, listing creation and management, direct customer enquiries, and membership status and renewal information. The plan is selected according to the marketplace where you operate.","steps":[],"links":[["View membership plans","index.html#subscriptions"],["Seller dashboard","africa-marketplace-seller-dashboard.html"]],"related":["membership","seller","renew"]},{"id":"payment","category":"plans","question":"Which payment methods are available?","terms":["payment methods","pay membership","how to pay","payment options","paypal","mobile money","tmoney","t money","moov","flooz","payment","pay","checkout"],"summary":"The available membership payment methods and regional eligibility are shown during seller checkout. PayPal or regional Mobile Money options may be offered where configured. Always use the instructions in your seller dashboard.","steps":["Select your plan in the seller dashboard.","Review the amount, currency and available payment options.","Keep any payment reference for checking your membership status."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["View membership plans","index.html#subscriptions"]],"related":["payment_issue","membership","renew"]},{"id":"payment_issue","category":"plans","question":"What if my payment fails or membership is not active?","terms":["payment failed","payment failure","payment pending","payment not confirmed","paid but not active","payment error","membership not active","subscription not active","payment proof","payment verification","refund","charged","double charge"],"summary":"If a payment does not confirm, first check your membership and payment status in the seller dashboard. The support assistant cannot verify transfers or activate memberships.","steps":["Avoid paying again until you have checked the previous transaction status.","Contact the AMP team with your account email and a non-sensitive payment reference if required.","Do not send passwords, OTPs, full card numbers or sensitive payment information in this chat."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["payment","renew","contact"]},{"id":"renew","category":"plans","question":"How do I renew my seller membership?","terms":["renew membership","renew subscription","renew plan","membership expired","subscription expired","renewal","expiry","expire","expired","renew"],"summary":"Open the membership or subscription area in your seller dashboard. Review the current plan, status, expiration information and renewal options presented there.","steps":["Sign in with your seller account.","Select the applicable renewal option and review the final amount.","Check the updated membership status after payment confirmation."],"links":[["Seller dashboard","africa-marketplace-seller-dashboard.html"],["View membership plans","index.html#subscriptions"]],"related":["payment","payment_issue","membership"]},{"id":"ads","category":"ads","question":"How does AMP advertising work?","terms":["advertising","advertise","promotion","advertisement","business promotion","promote business","marketing","sponsored","promote"],"summary":"AMP offers business advertising and social promotion opportunities. Discuss your products, services, target audience and campaign goals with the team to find the right option.","steps":["Prepare your business name, product information and photographs.","Contact the team to discuss pricing, available channels and content formats.","Confirm the agreed campaign details before starting."],"links":[["Advertising information","index.html#advertise"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["social","ads_separate","contact"]},{"id":"social","category":"ads","question":"How does social media promotion work?","terms":["social media","facebook","instagram","tiktok","reels","stories","social promotion","social marketing","social posts"],"summary":"AMP describes promotional content such as posts, reels and stories for channels including Facebook, Instagram and TikTok. Ask the team about the current advertising options and what is included in a campaign.","steps":[],"links":[["Advertising information","index.html#advertise"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["ads","ads_separate","contact"]},{"id":"ads_separate","category":"ads","question":"Can I use advertising and selling separately?","terms":["advertising separately","advertising and selling","advertise without selling","sell without advertising","advertising separately","separate advertising","advertise only","independent services"],"summary":"Yes. Advertising and selling are separate services. Use either service independently, or combine them to help direct interested customers to your marketplace listings.","steps":[],"links":[["Advertising information","index.html#advertise"],["View membership plans","index.html#subscriptions"]],"related":["ads","seller","membership"]},{"id":"events","category":"ads","question":"Where can I learn about business events?","terms":["business events","showcase","makers market","masterclass","event date","upcoming events","events","workshop","classes"],"summary":"Check the homepage events and community section. Contact the AMP team about confirmed dates, availability and participation details before making plans.","steps":[],"links":[["Community events","index.html#events"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["ads","locations","contact"]},{"id":"login","category":"help","question":"What should I do if I cannot sign in?","terms":["cannot login","cannot log in","cant login","can t login","login failed","login error","cannot sign in","sign in problem","forgot password","reset password","password reset","locked account","login","sign in","log in","password","connexion"],"summary":"Check that you are using the correct login for your account type: visitor or seller. The automated assistant cannot access, reset or verify account credentials.","steps":["Check your email address and password carefully.","Use the available password recovery option if shown.","If you still cannot access your account, contact the AMP team from your registered email address."],"links":[["Visitor login","marketplace.html?login=1"],["Seller dashboard","africa-marketplace-seller-dashboard.html"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["visitor","seller","contact"]},{"id":"technical","category":"help","question":"What if a page or feature is not working?","terms":["not working","site error","page error","page not loading","blank page","website problem","technical issue","error","loading","slow","bug","failed"],"summary":"Try refreshing the page and checking your internet connection. If the issue continues, tell support which page or feature is affected and what you were trying to do.","steps":["Try another browser or reload the page.","Note the exact error message and the steps that caused it.","Contact support with a description or screenshot, without including passwords or private information."],"links":[["Email AMP support","mailto:contact@africamarketplace.org"],["Contact details","index.html#contact"]],"related":["login","photos","payment_issue"]},{"id":"report","category":"help","question":"How do I report a suspicious listing or problem?","terms":["report listing","report seller","suspicious listing","scam","fraud","fake listing","abuse","inappropriate","complaint","report"],"summary":"Report concerns to the AMP team. Include the listing title or link, a clear description of the problem and any relevant non-sensitive evidence. Avoid sharing private account or payment credentials.","steps":[],"links":[["Email AMP support","mailto:contact@africamarketplace.org"],["Contact details","index.html#contact"]],"related":["message_seller","purchase","contact"]},{"id":"privacy","category":"help","question":"What information should I avoid sharing in chat?","terms":["privacy","private information","personal data","security","otp","verification code","credit card","card number","safe information"],"summary":"This is an automated help assistant. Do not share passwords, one-time codes, full payment card details, private documents or sensitive personal information. Use the official contact channels for account-specific assistance.","steps":[],"links":[["Contact details","index.html#contact"],["Email AMP support","mailto:contact@africamarketplace.org"]],"related":["contact","login","report"]},{"id":"contact","category":"help","question":"How can I contact the AMP team?","terms":["human support","real person","live agent","contact support","contact team","customer service","help desk","office address","phone number","email address","contact","support","human","agent","email","phone","call","fax","address","assistance","aide"],"summary":"For personal assistance, contact Africa Market Place by email at contact@africamarketplace.org or phone at +1 (651) 666-5094. The office address is 1600 University Ave W, Suite 5E, St. Paul, MN 55104, USA. This assistant is automated and cannot connect you to a live agent inside the chat.","steps":[],"links":[["Email AMP support","mailto:contact@africamarketplace.org"],["Call AMP support","tel:+16516665094"],["Contact details","index.html#contact"]],"related":["technical","login","payment_issue"]}]};
  const categories = knowledge.categories;
  const content = knowledge.items;
  const byId = new Map(content.map(item => [item.id, item]));
  const email = "contact@africamarketplace.org";
  const topQuestions = ["visitor", "seller", "membership", "post", "payment_issue", "contact"];
  const normalize = text => String(text || "").normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  function corrected(text) {
    return normalize(text).replace(/\b(loggin|loging|logn)\b/g,"login")
      .replace(/\b(membeship|memership|memberhsip|membrship)\b/g,"membership")
      .replace(/\b(paymant|pament|payement)\b/g,"payment")
      .replace(/\b(photoss|phots|phtos)\b/g,"photos")
      .replace(/\b(registar|regester|registation)\b/g,"register")
      .replace(/\b(mesage|messsage|mesages)\b/g,"message");
  }
  const prepared = content.map(item => ({item, title: normalize(item.question), terms:item.terms.map(normalize)}));
  const fallback = {id:"fallback",summary:"I couldn't find a close match in AMP’s help guide. Try a topic such as seller registration, membership fees, listing approval or payments. For personal assistance, contact the AMP team.",steps:[],links:[["Email AMP support","mailto:"+email],["Contact details","index.html#contact"]],related:["membership","technical","contact"]};
  const greeting = {id:"greeting",summary:"Welcome! I can guide you through buying, seller accounts, listings, membership, payments and advertising. Choose a suggested question or type what you need help with.",steps:[],links:[],related:["visitor","seller","membership"]};
  const thanks = {id:"thanks",summary:"You're very welcome. If you have another question about Africa Market Place, I'm happy to help you find the relevant information.",steps:[],links:[],related:["search","seller","contact"]};

  function getResult(text) {
    const q = corrected(text);
    if (!q) return fallback;
    if (/^(hi|hello|hey|bonjour|salut|good morning|good afternoon|good evening|how are you)$/.test(q)) return greeting;
    if (/^(thanks|thank you|thankyou|merci|ok|okay|great)$/.test(q)) return thanks;
    const exact = prepared.find(x=>x.title===q || x.terms.includes(q));
    // Exact question is deterministic; overlapping short aliases are ranked with context below.
    const exactTitle=prepared.find(x=>x.title===q);
    if(exactTitle) return exactTitle.item;
    // Interpret common natural-language follow-ups, where contextual words are separated.
    if(/\b(payment|paid|transaction|charged|charge)\b/.test(q) && /\b(fail(?:ed|ure)?|pending|error|wrong|rejected|twice|duplicate|not active|not activated|not confirmed|not updated|not showing|isn t active)\b/.test(q)) return byId.get("payment_issue");
    if(/\b(renew|renewal|expired|expiry|expire)\b/.test(q) && /\b(membership|subscription|plan)\b/.test(q)) return byId.get("renew");
    if(/\b(facebook|instagram|tiktok|reels|social media)\b/.test(q) && /\b(promote|promotion|advertis(?:e|ing)|marketing|work|post|content|reels|social media)\b/.test(q)) return byId.get("social");
    if(/\b(seller inbox|customer messages|customer enquiries|customer inquiries|reply to buyer|reply to visitor|buyer messages)\b/.test(q)) return byId.get("messages");
    if(/\b(seller)\b/.test(q) && /\b(message|chat|contact|ask|enquiry|inquiry|conversation)\b/.test(q)) return byId.get("message_seller");
    const padded=" "+q+" ";
    const tokens=q.split(" ");
    const stop=new Set(["the","is","a","an","i","to","my","can","do","how","what","of","for","in","on","and","or","are","me","with","does","it","am","your","you","need","amp","africa","market","place","please"]);
    const meaningful=tokens.filter(t=>t.length>2&&!stop.has(t));
    const ranked=prepared.map(({item,title,terms},order)=>{
      const matches=terms.filter(t=>t&&padded.includes(" "+t+" "));
      const phraseMatches=matches.filter(t=>t.includes(" "));
      const best=Math.max(0,...matches.map(t=> t.includes(" ")? 8+t.split(" ").length*3 : 3));
      const matchedWords=new Set(matches.flatMap(t=>t.split(" ")));
      const coverage=meaningful.filter(t=>matchedWords.has(t)).length;
      const titleWords=new Set(title.split(" "));
      const overlap=meaningful.filter(t=>titleWords.has(t)).length;
      const score=best+Math.min(coverage,5)*2+Math.min(phraseMatches.length,3)*2+(overlap>=2?overlap*2:0);
      return {item,score,order,best};
    }).filter(x=>x.best>0).sort((a,b)=>b.score-a.score||a.order-b.order);
    return ranked[0]?.score>=5 ? ranked[0].item : (exact?.item || fallback);
  }

  const icons = {
    chat:'<path d="M20.5 11.4a8.5 8.5 0 0 1-8.5 8.5 8.6 8.6 0 0 1-4.1-1L3 21l1.8-5a8.5 8.5 0 1 1 15.7-4.6Z"/><path d="M8.5 11.5h7M8.5 8.5h4"/>',
    headset:'<path d="M3 13v-1a9 9 0 0 1 18 0v1M3 13v3a2 2 0 0 0 2 2h2v-7H5a2 2 0 0 0-2 2Zm18 0v3a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2ZM17 18c0 2-2 3-5 3"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
    send:'<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="m22 2-11 11"/>',
    arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    list:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="7" rx="1"/><rect x="14" y="15" width="7" height="7" rx="1"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>'
  };
  const svg = (name,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  const css = `:host{--brand:#b91c24;--dark:#193d34;--ink:#182522;--muted:#62716a;--line:#e6eae5;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink);position:fixed;right:max(20px,env(safe-area-inset-right));bottom:calc(max(20px,env(safe-area-inset-bottom)) + var(--vv-offset,0px));z-index:2147483000;font-size:14px;line-height:1.45}
*{box-sizing:border-box}button,input,textarea{font:inherit}button{cursor:pointer}button:disabled{cursor:not-allowed}button,a,input,textarea{-webkit-tap-highlight-color:transparent}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #e68d8f;outline-offset:3px}a{color:inherit;text-decoration:none}[hidden]{display:none!important}.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
#launcher{margin-left:auto;display:flex;align-items:center;gap:10px;padding:8px 19px 8px 8px;border:1px solid #b91c24;background:linear-gradient(130deg,#c1252c,#a7161b);color:white;font-weight:750;border-radius:999px;min-height:54px;box-shadow:0 9px 27px #791b263b;transition:opacity .2s,transform .25s,box-shadow .25s}
.launch-icon{display:grid;place-items:center;width:37px;height:37px;border-radius:50%;background:#ffffff20;flex:none}
#launcher:hover{transform:translateY(-3px);box-shadow:0 13px 28px #791b2650}#launcher:active{transform:translateY(0)}:host(.chat-open) #launcher{visibility:hidden;pointer-events:none;opacity:0;transform:scale(.94)}
#panel{position:absolute;bottom:0;right:0;display:flex;flex-direction:column;width:min(424px,calc(100vw - 28px));height:min(665px,calc(100vh - 40px));height:min(665px,calc(100dvh - 40px));height:min(665px,var(--vv-height,calc(100dvh - 40px)));max-width:calc(100vw - 28px);background:#fff;border:1px solid #dbe4dc;border-radius:23px;box-shadow:0 22px 80px #17292335;overflow:hidden;transform-origin:bottom right;opacity:0;visibility:hidden;pointer-events:none;transform:translateY(14px) scale(.96);transition:opacity .24s ease,transform .28s cubic-bezier(.2,.8,.2,1),visibility .28s}
:host(.chat-open) #panel{opacity:1;visibility:visible;pointer-events:auto;transform:translateY(0) scale(1)}
.chat-header{display:flex;align-items:center;background:linear-gradient(120deg,#193d34,#285346);color:white;padding:14px;gap:10px;flex:none}
.header-avatar{display:grid;place-items:center;width:44px;height:44px;border-radius:15px;background:#fff;color:#b91c24;flex:none;box-shadow:0 4px 12px #10291e25}
.header-title{flex:1;min-width:0}.header-title strong{display:block;line-height:1.2;font-size:16px;font-weight:800;letter-spacing:-.025em}.header-title small{display:block;font-size:11px;color:#dae9df;margin-top:4px;font-weight:500}
.icon-button{display:grid;place-items:center;width:34px;height:34px;background:#ffffff12;border:1px solid #ffffff28;color:white;border-radius:10px;transition:background .2s,transform .2s;flex:none}.icon-button:hover{background:#ffffff26;transform:translateY(-1px)}
.chat-body{flex:1;min-height:0;position:relative;display:flex;flex-direction:column;background:#f5f7f4}
#messages{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ccd8cf transparent;padding:15px 13px 12px;display:flex;flex-direction:column;gap:13px}
.date-label{font-size:11px;color:#7d8a80;text-align:center;font-weight:650;margin-bottom:0}
.message-row{display:flex;align-items:flex-start;gap:7px;max-width:100%;animation:msgIn .23s cubic-bezier(.2,.8,.2,1) both}
.message-row.user{justify-content:flex-end}.message-avatar{display:grid;place-items:center;background:#e3ebe5;border:1px solid #d7e3db;border-radius:10px;width:30px;height:30px;flex:0 0 30px;color:#275143;margin-top:3px}
.message-stack{max-width:calc(100% - 36px);min-width:0;display:flex;flex-direction:column;gap:4px}
.user .message-stack{max-width:84%;align-items:flex-end}
.message-bubble{color:var(--ink);background:white;border:1px solid #e0e8e0;padding:12px 13px;border-radius:4px 15px 15px 15px;line-height:1.58;font-size:13px;box-shadow:0 2px 6px #193d3405;overflow-wrap:anywhere;white-space:pre-wrap}
.user .message-bubble{background:var(--brand);color:#fff;border:1px solid var(--brand);border-radius:15px 4px 15px 15px;font-size:13px}
.timestamp{font-size:10px;color:#77877b;padding:0 2px;font-weight:500}
.message-steps{padding:0 0 0 19px;margin:10px 0 0;display:grid;gap:7px;list-style:decimal;white-space:normal}.message-steps li{padding-left:2px}
.message-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;white-space:normal}.message-link{display:inline-flex;align-items:center;gap:7px;color:var(--dark);font-size:11px;font-weight:750;line-height:1.3;padding:8px 10px;border:1px solid #dbe5db;background:#f4f8f4;border-radius:8px;transition:background .18s,border-color .18s,color .18s}.message-link:hover{border-color:#8aa79a;background:#eaf1eb;color:#193d34}.action-arrow{display:flex;flex:none}
.typing-bubble{display:flex;align-items:center;gap:5px;background:white;border:1px solid #e0e8e0;padding:15px 17px;border-radius:4px 15px 15px 15px;min-height:40px}.typing-bubble span{width:7px;height:7px;border-radius:50%;background:#849d8b;animation:typingDot 1.05s infinite ease-in-out}.typing-bubble span:nth-child(2){animation-delay:.13s}.typing-bubble span:nth-child(3){animation-delay:.26s}
#suggestions{flex:none;padding:9px 12px 11px;background:#fff;border-top:1px solid var(--line)}.suggestions-label{display:flex;align-items:center;justify-content:space-between;color:#66766d;font-size:10px;font-weight:700;gap:10px;margin:0 0 7px}
#browse{display:inline-flex;align-items:center;gap:5px;padding:3px 5px;border:0;color:var(--brand);background:transparent;font-size:11px;font-weight:750;border-radius:6px}
#browse:hover{background:#f9eded}
#quick-replies{display:flex;flex-wrap:wrap;gap:5px;max-height:79px;overflow:auto;scrollbar-width:thin}
.quick-chip{border:1px solid #e1e8df;border-radius:8px;background:#f8faf7;color:#33483c;font-size:11px;font-weight:650;text-align:left;padding:7px 9px;line-height:1.3;transition:background .18s,border-color .18s,color .18s,transform .18s}
.quick-chip:not(:disabled):hover{background:#fff3f1;border-color:#e9b9b4;color:var(--brand);transform:translateY(-1px)}.quick-chip:disabled{opacity:.55}
#chat-form{background:#fff;padding:8px 12px 6px;flex:none;border-top:1px solid var(--line)}
.composer{display:flex;align-items:flex-end;gap:8px;border:1px solid #d6e1d7;border-radius:13px;padding:5px 5px 5px 10px;background:#fff;transition:box-shadow .18s,border-color .18s}
.composer:focus-within{border-color:#b5c9b8;box-shadow:0 0 0 3px #eaf2eb}
#question{display:block;resize:none;min-width:0;flex:1;border:0;outline:none!important;background:transparent;line-height:1.55;font-size:13px;padding:9px 0 8px;max-height:106px;min-height:36px;color:var(--ink);overflow:auto}
#question::placeholder{color:#819088}
#send{display:grid;place-items:center;flex:none;width:38px;height:38px;border:0;border-radius:10px;color:#fff;background:var(--brand);transition:background .2s,transform .2s;box-shadow:0 2px 6px #b91c241c}
#send:not(:disabled):hover{background:#991b20;transform:translateY(-1px)}#send:disabled{background:#c6d2c7;box-shadow:none;color:white}
footer{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:2px 13px 10px;background:white;color:#69796e;font-size:10px;line-height:1.4;flex:none}
footer a{color:var(--brand);font-weight:750;white-space:nowrap}footer a:hover{text-decoration:underline}
#topic-menu{position:absolute;inset:0;background:white;z-index:2;display:flex;flex-direction:column;padding:13px;gap:10px;animation:msgIn .2s ease-out}
.topic-head{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--ink);flex:none}.topic-head strong{font-size:16px}.topic-head small{display:block;color:var(--muted);font-size:11px;margin-top:2px}
.subtle-button{display:grid;place-items:center;width:33px;height:33px;color:var(--dark);background:#f2f5ef;border:1px solid #e3e9e1;border-radius:9px}
.topic-search{display:flex;align-items:center;gap:8px;background:#f7f9f6;color:#63776a;border:1px solid #dfe7dd;padding:9px 10px;border-radius:9px;flex:none}.topic-search input{flex:1;min-width:0;background:none;border:none;outline:none;font-size:12px;color:var(--ink)}
#topic-categories{display:flex;gap:5px;flex-wrap:wrap;flex:none}
.topic-chip{padding:6px 8px;font-size:10px;font-weight:650;border:1px solid #e2e9df;border-radius:7px;background:#fff;color:#45604e;transition:all .18s}
.topic-chip[aria-pressed=true]{background:#fcefed;border-color:#e6b9b4;color:var(--brand)}
#topic-results{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;display:flex;flex-direction:column;gap:6px}
.topic-result{display:flex;align-items:center;justify-content:space-between;gap:9px;width:100%;color:var(--ink);font-size:12px;font-weight:650;line-height:1.4;background:#fff;border:1px solid #e2e9df;text-align:left;border-radius:9px;padding:10px;transition:background .18s,border-color .18s}.topic-result:hover{background:#f7faf5;border-color:#c9d9cc}.topic-arrow{display:flex;color:var(--brand)}
.empty-topic{font-size:12px;color:var(--muted);padding:12px;text-align:center}
@keyframes msgIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes typingDot{0%,60%,100%{opacity:.45;transform:translateY(0)}30%{opacity:1;transform:translateY(-4px)}}
@media(max-width:600px){:host{right:max(10px,env(safe-area-inset-right));bottom:calc(max(10px,env(safe-area-inset-bottom)) + var(--vv-offset,0px))}#panel{width:min(440px,calc(100vw - 20px));max-width:calc(100vw - 20px);height:min(720px,calc(100dvh - 20px));height:min(720px,var(--vv-height,calc(100dvh - 20px)));border-radius:18px}.chat-header{padding:11px;gap:8px}.header-title strong{font-size:15px}.header-avatar{width:39px;height:39px;border-radius:12px}.icon-button{width:32px;height:32px}#messages{padding:12px 10px;gap:11px}.message-bubble{padding:10px 12px;font-size:13px}#launcher{min-height:50px;padding:6px 14px 6px 6px;font-size:13px}.launch-icon{width:34px;height:34px}#quick-replies{max-height:72px}.quick-chip{padding:6px 7px;font-size:11px}footer{font-size:9px}}
@media(max-height:420px){#panel{height:min(350px,calc(100dvh - 12px));height:min(350px,var(--vv-height,calc(100dvh - 12px)))}#quick-replies{max-height:35px}.chat-header{padding:8px 10px}.header-avatar{width:34px;height:34px}.header-title small{margin-top:2px}footer{padding-bottom:5px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.message-row{transform:none!important;opacity:1!important}}

.message-copy[aria-busy=true]::after{content:"";display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-2px;background:#b91c24;animation:ampCaret .8s steps(1,end) infinite}@keyframes ampCaret{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.message-copy[aria-busy=true]::after{display:none}}
`;

  function mount() {
    if (document.getElementById("amp-faq-chat-root")) return;
    const host=document.createElement("div");
    host.id="amp-faq-chat-root";
    document.body.append(host);
    const shadow=host.attachShadow({mode:"open"});
    shadow.innerHTML=`<style>${css}</style>
    <section id="panel" role="dialog" aria-modal="false" aria-label="AMP automated support assistant" aria-hidden="true" inert>
      <header class="chat-header">
        <span class="header-avatar">${svg("headset",25)}</span>
        <div class="header-title"><strong>AMP Support</strong><small>Automated help assistant</small></div>
        <button class="icon-button" id="reset" type="button" title="Start a new chat" aria-label="Start a new chat">${svg("refresh",19)}</button>
        <button class="icon-button" id="close" type="button" title="Close support chat" aria-label="Close support chat">${svg("close",21)}</button>
      </header>
      <div class="chat-body">
        <div id="messages" role="log" aria-label="Conversation history" aria-live="off"></div>
        <div id="suggestions" aria-label="Suggested questions">
          <div class="suggestions-label"><span>Suggested questions</span><button type="button" id="browse" aria-expanded="false">${svg("list",14)} All topics</button></div>
          <div id="quick-replies"></div>
        </div>
        <div id="topic-menu" hidden>
          <div class="topic-head"><div><strong>Help topics</strong><small>Find a question by category</small></div><button id="topic-close" class="subtle-button" type="button" aria-label="Return to conversation">${svg("close",19)}</button></div>
          <label class="topic-search">${svg("search",18)}<input id="topic-search" type="search" placeholder="Search help topics" aria-label="Search help topics"></label>
          <div id="topic-categories" aria-label="Help topic categories"></div>
          <div id="topic-results"></div>
        </div>
      </div>
      <form id="chat-form" autocomplete="off">
        <div class="composer">
          <textarea id="question" rows="1" maxlength="500" placeholder="Type your question..." aria-label="Type your support question"></textarea>
          <button type="submit" id="send" title="Send message" aria-label="Send message" disabled>${svg("send",19)}</button>
        </div>
      </form>
      <footer><span>Never share passwords or payment details.</span><a href="mailto:${email}">Contact team</a></footer>
      <div id="announcer" class="sr-only" role="status" aria-live="polite" aria-atomic="true"></div>
    </section>
    <button id="launcher" type="button" aria-haspopup="dialog" aria-controls="panel" aria-expanded="false"><span class="launch-icon">${svg("chat",23)}</span><span>Chat with us</span></button>`;

    const $=selector=>shadow.querySelector(selector);
    const panel=$("#panel"), launcher=$("#launcher"), msg=$("#messages"), form=$("#chat-form"), input=$("#question"), send=$("#send"), quick=$("#quick-replies"), browse=$("#browse"), menu=$("#topic-menu"), menuSearch=$("#topic-search"), categoryRow=$("#topic-categories"), results=$("#topic-results"), announcer=$("#announcer");
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let open=false, busy=false, generation=0, selectedCategory="all", previousFocus=null, typingTimer=0, typingFrame=0;
    const now=()=>new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
    const delay=(ms,token)=>new Promise(resolve=>{typingTimer=setTimeout(()=>resolve(token===generation),ms)});
    const make=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
    const scrollBottom=(smooth=false)=>{msg.scrollTo({top:msg.scrollHeight,behavior:smooth&&!reduced.matches?"smooth":"auto"})};
    function changeSend(){
      send.disabled=busy||!input.value.trim();
      quick.querySelectorAll("button").forEach(b=>b.disabled=busy);
      input.style.height="auto";input.style.height=Math.min(input.scrollHeight,106)+"px";
    }
    function actionLinks(links){
      const row=make("div","message-actions");
      links.forEach(([label,href])=>{const a=make("a","message-link",label);a.href=href;const i=make("span","action-arrow");i.innerHTML=svg("arrow",14);a.append(i);row.append(a)});
      return row;
    }
    function bubble(who,text){
      const row=make("div","message-row "+who);
      if(who==="bot"){const avatar=make("div","message-avatar");avatar.innerHTML=svg("headset",17);avatar.setAttribute("aria-hidden","true");row.append(avatar)}
      const stack=make("div","message-stack");
      const body=make("div","message-bubble");
      const copy=make("div","message-copy",text);
      body.append(copy);stack.append(body);
      const time=make("span","timestamp",(who==="bot"?"AMP Support · ":"You · ")+now());stack.append(time);row.append(stack);msg.append(row);
      scrollBottom();
      return {row,body,copy,time};
    }
    function appendDetails(b,result){
      if(result.steps?.length){const ol=make("ol","message-steps");result.steps.forEach(t=>ol.append(make("li","",t)));b.body.append(ol)}
      if(result.links?.length)b.body.append(actionLinks(result.links));
    }
    function suggestions(ids){
      quick.replaceChildren();
      (ids?.length?ids:topQuestions.slice(0,3)).filter((id,i,a)=>a.indexOf(id)===i&&byId.has(id)).slice(0,4).forEach(id=>{
        const item=byId.get(id), b=make("button","quick-chip",item.question);b.type="button";b.disabled=busy;b.addEventListener("click",()=>ask(item.question,id));quick.append(b);
      });
    }
    function setBusy(value){busy=value;panel.classList.toggle("busy",busy);changeSend();if(!menu.hidden)renderTopics();}
    function typingIndicator(){
      const row=make("div","message-row bot typing-row");
      const avatar=make("div","message-avatar");avatar.innerHTML=svg("headset",17);avatar.setAttribute("aria-hidden","true");
      const indicator=make("div","typing-bubble");indicator.setAttribute("aria-hidden","true");indicator.innerHTML='<span></span><span></span><span></span>';
      row.append(avatar,indicator);msg.append(row);scrollBottom();return row;
    }
    function typeText(node,text,token){
      if(reduced.matches||!open){node.textContent=text;return Promise.resolve(token===generation)}
      const duration=Math.min(1450,Math.max(400,text.length*5)),start=performance.now();
      return new Promise(resolve=>{
        function frame(ts){
          if(token!==generation){resolve(false);return}
          const progress=Math.max(0,Math.min(1,(ts-start)/duration));
          node.textContent=text.slice(0,Math.floor(text.length*progress));
          if(progress<1&&open&&!reduced.matches){if(progress<0.2||Math.floor(progress*24)!==Math.floor((progress-0.025)*24))scrollBottom();typingFrame=requestAnimationFrame(frame)}
          else{node.textContent=text;scrollBottom();resolve(true)}
        }
        typingFrame=requestAnimationFrame(frame);
      });
    }
    async function ask(raw,forcedId){
      const text=String(raw||"").trim().slice(0,500);
      if(!text||busy)return false;
      if(!open)toggle(true);
      closeTopics();
      input.value="";setBusy(true);
      bubble("user",text);
      announcer.textContent="AMP Support is preparing a reply.";
      const token=generation, result=(forcedId&&byId.get(forcedId))||getResult(text);
      const dots=typingIndicator();
      const ready=await delay(reduced.matches?0:390,token);
      if(!ready||token!==generation)return false;
      dots.remove();
      const b=bubble("bot","");
      b.copy.setAttribute("aria-busy","true");
      const finished=await typeText(b.copy,result.summary,token);
      if(!finished||token!==generation)return false;
      b.copy.removeAttribute("aria-busy");
      appendDetails(b,result);
      suggestions(result.related);
      setBusy(false);
      scrollBottom(true);
      announcer.textContent="AMP Support: "+result.summary+(result.steps?.length?" "+result.steps.join(" "):"");
      return true;
    }
    function reset(){
      generation++;
      clearTimeout(typingTimer);cancelAnimationFrame(typingFrame);
      msg.replaceChildren();input.value="";closeTopics();
      setBusy(false);
      const label=make("div","date-label","Today");msg.append(label);
      const b=bubble("bot","Hello! Welcome to Africa Market Place. I can help you find information about buying, selling, listings, memberships, payments and advertising.");
      appendDetails(b,{links:[]});
      suggestions(topQuestions.slice(0,4));
      announcer.textContent="New AMP support conversation.";
    }
    function adjustViewport(){
      const vv=window.visualViewport;
      if(!vv)return;
      const offset=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
      if(open&&matchMedia("(max-width: 600px)").matches){
        host.style.setProperty("--vv-height",Math.max(260,vv.height-18)+"px");
        host.style.setProperty("--vv-offset",offset+"px");
      }else{host.style.removeProperty("--vv-height");host.style.removeProperty("--vv-offset")}
    }
    function toggle(value){
      if(open===value)return;
      open=value;
      if(open){
        previousFocus=document.activeElement;
        host.classList.add("chat-open");panel.inert=false;panel.setAttribute("aria-hidden","false");launcher.setAttribute("aria-expanded","true");launcher.tabIndex=-1;
        adjustViewport();scrollBottom();
        // Avoid opening the mobile keyboard before the user chooses to type.
        if(!matchMedia("(max-width: 600px)").matches)input.focus({preventScroll:true});
        else $("#close").focus({preventScroll:true});
      }else{
        closeTopics();host.classList.remove("chat-open");panel.inert=true;panel.setAttribute("aria-hidden","true");launcher.setAttribute("aria-expanded","false");launcher.tabIndex=0;
        input.blur();adjustViewport();
        if(previousFocus&&previousFocus!==host&&previousFocus.isConnected)previousFocus.focus({preventScroll:true});
        else launcher.focus({preventScroll:true});
      }
    }
    function renderTopicCategories(){
      categoryRow.replaceChildren();
      [["all","All topics"],...categories.map(c=>[c[0],c[1]])].forEach(([id,label])=>{
        const b=make("button","topic-chip",label);b.type="button";b.setAttribute("aria-pressed",String(selectedCategory===id));b.addEventListener("click",()=>{selectedCategory=id;renderTopicCategories();renderTopics()});categoryRow.append(b)
      })
    }
    function renderTopics(){
      const q=normalize(menuSearch.value);
      const list=content.filter(item=>(selectedCategory==="all"||item.category===selectedCategory)&&(!q||q.split(" ").every(t=>normalize(item.question+" "+item.terms.join(" ")+" "+item.summary).includes(t))));
      results.replaceChildren();
      if(!list.length){results.append(make("p","empty-topic","No matching questions. Try another search, or contact the AMP team."));return}
      list.forEach(item=>{const b=make("button","topic-result");b.type="button";b.disabled=busy;b.append(make("span","",item.question));const arrow=make("span","topic-arrow");arrow.innerHTML=svg("chevron",17);b.append(arrow);b.addEventListener("click",()=>ask(item.question,item.id));results.append(b)});
    }
    function openTopics(){
      menu.hidden=false;browse.setAttribute("aria-expanded","true");renderTopicCategories();renderTopics();
      if(!matchMedia("(max-width: 600px)").matches)menuSearch.focus({preventScroll:true});
    }
    function closeTopics(){menu.hidden=true;browse.setAttribute("aria-expanded","false")}
    launcher.addEventListener("click",()=>toggle(true));
    $("#close").addEventListener("click",()=>toggle(false));
    $("#reset").addEventListener("click",()=>{reset();if(!matchMedia("(max-width:600px)").matches)input.focus()});
    browse.addEventListener("click",()=>menu.hidden?openTopics():closeTopics());
    $("#topic-close").addEventListener("click",()=>{closeTopics();browse.focus()});
    menuSearch.addEventListener("input",renderTopics);
    input.addEventListener("input",changeSend);
    input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!send.disabled)form.requestSubmit()}});
    form.addEventListener("submit",e=>{e.preventDefault();ask(input.value)});
    shadow.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){e.stopPropagation();if(!menu.hidden){closeTopics();browse.focus()}else toggle(false)}});
    window.visualViewport?.addEventListener("resize",adjustViewport,{passive:true});
    window.visualViewport?.addEventListener("scroll",adjustViewport,{passive:true});
    window.AMPSupport=Object.freeze({open(question){toggle(true);if(typeof question==="string"&&question.trim())ask(question);},close(){toggle(false)}});
    document.addEventListener("click",e=>{const trigger=e.target.closest?.("[data-amp-support]");if(trigger){e.preventDefault();window.AMPSupport.open(trigger.getAttribute("data-amp-support")||undefined)}});
    reset();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
