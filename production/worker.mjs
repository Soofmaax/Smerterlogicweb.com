const routes = [
  ["/", "/en", "Accueil", "Home"],
  ["/services", "/en/services", "Services", "Services"],
  ["/projets", "/en/projects", "Réalisations", "Projects"],
  ["/contact", "/en/contact", "Contact", "Contact"],
  ["/mentions-legales", "/en/legal-notice", "Mentions légales", "Legal notice"],
];
const brand = "Smarter Logic Web";
const canonical = "https://www.smarterlogicweb.com";
function escape(value) {
  return value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const index = env.INDEXING === "approved" && url.origin === canonical;
    const reply = (body, type, status = 200) => new Response(request.method === "HEAD" ? null : body, {
      status, headers: {"Content-Type":type+"; charset=utf-8","X-Robots-Tag": index && status === 200 ? "index, follow" : "noindex, nofollow",
      "Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"}
    });
    if (!["GET","HEAD"].includes(request.method)) return reply("Contact unavailable","text/plain",503);
    if (path === "/robots.txt") return reply(index ? "User-agent: *\nAllow: /\nSitemap: "+canonical+"/sitemap.xml" : "User-agent: *\nDisallow: /","text/plain");
    if (path === "/sitemap.xml") return reply('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.flatMap(r=>r.slice(0,2)).map(p=>"<url><loc>"+canonical+p+"</loc></url>").join("")+"</urlset>","application/xml");
    const clean = path.replace(/\/+$/, "");
    if (clean !== path && routes.some(r=>r.slice(0,2).includes(clean))) return new Response(null,{status:308,headers:{Location:clean+url.search}});
    const row = routes.find(r=>r[0]===path || r[1]===path);
    if (!row) return reply("Page introuvable / Page not found","text/plain",404);
    const en = path === row[1];
    const t = (fr, english) => en ? english : fr;
    const href = n => routes[n][en ? 1 : 0];
    const link = (n,label) => '<a href="'+href(n)+'">'+label+'</a>';
    const nav = routes.slice(0,4).map((r,n)=>link(n,r[en ? 3 : 2])).join(" ");
    const projects = '<article><h2>BMS Ventousage</h2><p>'+t("Site vitrine de prestations de ventousage pour tournages et événements.","A website presenting street reservation services for film shoots and events.")+'</p><a href="https://bmsventouse.fr">BMS Ventousage</a></article><article><h2>Café de Papà</h2><p>'+t("Boutique WooCommerce, catalogue et informations de retrait.","WooCommerce shop with a catalogue and pickup information.")+'</p><a href="https://lacampina.fr/">Café de Papà</a></article>';
    const title = row===routes[0] ? t("Création et mise à jour de sites web pour les commerces de proximité","Website creation and updates for local shops") : row[en?3:2];
    let content;
    if (row===routes[0]) content='<p>'+t("Présentez vos services, affichez vos horaires et facilitez le contact avant la visite.","Present your services, display opening hours and help customers contact you before visiting.")+'</p><nav>'+link(3,t("Parler de mon projet","Discuss my project"))+link(2,t("Voir mes réalisations","See my work"))+'</nav><section>'+projects+'</section>';
    if (row===routes[1]) content='<article id="accompagnement"><h2>'+t("Mise à jour de site et fiche Google","Website and Google Business Profile updates")+'</h2><p>'+t("Une page existante et une fiche Google : horaires, informations et photos fournis par le commerce.","One existing page and one Google Business Profile, using opening hours, information and photographs supplied by the shop.")+'</p></article><article id="vitrine"><h2>'+t("Création de site","Website creation")+'</h2><p>'+t("Sur devis selon les contenus et les pages nécessaires.","Quoted individually according to the content and pages required.")+'</p></article><article id="refonte"><h2>'+t("Refonte sur devis","Website redesign by quotation")+'</h2></article>'+link(3,t("Parler de mon projet","Discuss my project"));
    if (row===routes[2]) content=projects+'<article><h2>MB Fret Services</h2><p>'+t("Présentation des services de fret entre la France, le Congo et l’Angola. Site externe indisponible à la consultation.","Freight services between France, Congo and Angola. The external website is unavailable for review.")+'</p></article>';
    if (row===routes[3]) {
      content='<p>'+t("Le formulaire de contact est temporairement fermé.","The contact form is temporarily closed.")+'</p>';
      try {
        const contact=new URL(env.PUBLIC_CONTACT_URL);
        if(contact.protocol==="https:" && !contact.username && !contact.password) content+='<a href="'+escape(contact.href)+'">'+t("Contacter Smarter Logic Web sur WhatsApp","Contact Smarter Logic Web on WhatsApp")+'</a>';
      } catch {}
    }
    if (row===routes[4]) content='<p>'+t("Siège social","Registered office")+': 32 rue de Paris, 92100 Boulogne-Billancourt.</p><p>SIREN : 994 493 757.</p>';
    return reply('<!doctype html><html lang="'+t("fr","en")+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' · '+brand+'</title><link rel="canonical" href="'+canonical+path+'"><style>body{margin:auto;max-width:68rem;padding:1rem;color:#172238;font:1.1rem/1.6 system-ui}header,nav{display:flex;align-items:center;flex-wrap:wrap;gap:1rem}header{border-bottom:1px solid #bbc8dc;padding-bottom:1rem}a{color:#17487b}h1{line-height:1.1;font-size:clamp(2rem,6vw,4rem);max-width:22ch}article{background:#f1f6fb;border-radius:1rem;padding:1rem 2rem;margin:1rem 0}main{padding:2rem 0}a:focus-visible{outline:3px solid}</style><header><img width="44" height="44" src="/logo.png" alt=""><strong>'+brand+'</strong><nav>'+nav+'</nav><a href="'+row[en?0:1]+'">'+t("English","Français")+'</a></header><main><h1>'+title+'</h1>'+content+'</main><footer>'+link(4,routes[4][en?3:2])+'</footer></html>',"text/html");
  }
};
