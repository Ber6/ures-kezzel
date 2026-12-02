// Nyelvváltó (HU / EN / DE) a nyilvános oldalakhoz.
// Működés: a magyar szövegeket (szövegcsomópontok, placeholder, aria-label, title) a T szótár alapján cseréli.
// Az app.js által később kirajzolt szövegeket MutationObserver fordítja le.
// Ami nincs a szótárban (pl. admin, fiók, kérdőív-kérdések az adatbázisból), magyarul marad.
// Új szöveg fordítása: vegyél fel egy sort a T-be: "magyar szöveg": ["English", "Deutsch"].
(function(){
  "use strict";
  var LANGS = ["hu", "en", "de"];
  var T = {
    // --- navigáció, lábléc ---
    "Hogyan működik": ["How it works", "So funktioniert's"],
    "Csomagok": ["Packages", "Pakete"],
    "Fesztiválok": ["Festivals", "Festivals"],
    "GYIK": ["FAQ", "FAQ"],
    "Belépés": ["Log in", "Anmelden"],
    "Foglalásaim": ["My bookings", "Meine Buchungen"],
    "Fiókom": ["My account", "Mein Konto"],
    "Kijelentkezés": ["Log out", "Abmelden"],
    "Foglalás": ["Book now", "Buchen"],
    "Menü": ["Menu", "Menü"],
    "Üres Kézzel, főoldal": ["Üres Kézzel, home", "Üres Kézzel, Startseite"],
    "Kérdőív −10%": ["Survey −10%", "Umfrage −10%"],
    "Értesítést kérek": ["Notify me", "Benachrichtigen"],
    "Üres Kézzel, egyetemi projekt a PTE KTK-n, 2026": ["Üres Kézzel, a student project at the University of Pécs (PTE KTK), 2026", "Üres Kézzel, ein Studierendenprojekt an der Universität Pécs (PTE KTK), 2026"],
    "Adatkezelési tájékoztató": ["Privacy policy (in Hungarian)", "Datenschutzerklärung (auf Ungarisch)"],
    "E-mail:": ["Email:", "E-Mail:"],

    // --- főoldal ---
    "Hamarosan indulunk": ["Launching soon", "Bald geht's los"],
    "Gyere üres kézzel.": ["Come empty-handed.", "Komm mit leeren Händen."],
    "Bérelj komplett fesztiválcsomagot sátorral, matraccal, székkel, lámpával és powerbankkal. A bejárat előtt átveszed, az utolsó napon ugyanott leadod.":
      ["Rent a complete festival pack with a tent, mattress, chair, lamp and power bank. Pick it up at the entrance and drop it off at the same spot on the last day.",
       "Miete ein komplettes Festivalpaket mit Zelt, Matratze, Stuhl, Lampe und Powerbank. Du holst es vor dem Eingang ab und gibst es am letzten Tag dort wieder zurück."],
    "Csomagot választok": ["Choose a package", "Paket wählen"],
    "Hogyan működik?": ["How does it work?", "Wie funktioniert's?"],
    "Görgess": ["Scroll", "Scrollen"],
    "Négy lépés, és kész.": ["Four steps, done.", "Vier Schritte, fertig."],
    "Részletesen a működésről": ["How it works in detail", "Alles im Detail"],
    "Melyik fesztiválon vagyunk ott?": ["Which festivals will we be at?", "Auf welchen Festivals sind wir?"],
    "Fesztiválok listája": ["List of festivals", "Festivalliste"],
    "és még több": ["and more", "und mehr"],
    "Válaszd ki a csomagod.": ["Choose your package.", "Wähle dein Paket."],
    "Ezekkel a csomagokkal indulunk.": ["These are the packages we're launching with.", "Mit diesen Paketen starten wir."],
    "Az árak a teljes fesztiválra szólnak, nem napidíjasak.": ["Prices cover the whole festival, not per day.", "Die Preise gelten für das ganze Festival, nicht pro Tag."],
    "A várható árak a teljes fesztiválra szólnak, nem napidíjasak. A foglalás hamarosan nyílik.": ["Expected prices cover the whole festival, not per day. Booking opens soon.", "Die voraussichtlichen Preise gelten für das ganze Festival, nicht pro Tag. Buchungen sind bald möglich."],
    "Az árakat az indulás előtt tesszük közzé. A foglalás hamarosan nyílik.": ["We'll publish prices before launch. Booking opens soon.", "Die Preise veröffentlichen wir vor dem Start. Buchungen sind bald möglich."],
    "Bővítsd a csomagod:": ["Add to your pack:", "Erweitere dein Paket:"],
    "Kempingasztal": ["Camping table", "Campingtisch"],
    "Pavilon": ["Gazebo", "Pavillon"],
    "Hűtőtáska": ["Cooler bag", "Kühltasche"],
    "Függőágy": ["Hammock", "Hängematte"],
    "Hálózsák béléssel": ["Sleeping bag with liner", "Schlafsack mit Inlett"],
    "Túlélőcsomag": ["Survival kit", "Survival-Kit"],
    "Segíts 2 percben, és kapsz kedvezményt!": ["Help us in 2 minutes and get a discount!", "Hilf uns in 2 Minuten und erhalte einen Rabatt!"],
    "Kitöltöm, 2–3 perc": ["Fill it in, 2–3 min", "Ausfüllen, 2–3 Min."],
    "Regisztráció nélkül, a végén csak az e-mail-címed kérjük, oda küldjük a kupont. Szólj a barátaidnak is: mindenki saját kódot kap.":
      ["No sign-up needed: we only ask for your email at the end to send the coupon. Tell your friends too, everyone gets their own code. (The survey is in Hungarian.)",
       "Ohne Registrierung: Am Ende brauchen wir nur deine E-Mail-Adresse für den Gutschein. Sag es auch deinen Freunden, jeder bekommt einen eigenen Code. (Die Umfrage ist auf Ungarisch.)"],
    "Idén gyere üres kézzel.": ["This year, come empty-handed.", "Komm dieses Jahr mit leeren Händen."],
    "Foglald le a csomagod, és csak a jókedvet hozd.": ["Book your pack and just bring the good vibes.", "Buch dein Paket und bring nur gute Laune mit."],
    "Hamarosan indulunk. Regisztrálj, és szólunk, amikor lehet foglalni.": ["Launching soon. Sign up and we'll let you know when booking opens.", "Bald geht's los. Registriere dich, und wir sagen Bescheid, sobald du buchen kannst."],
    "Kövess Instagramon: @ures.kezzel": ["Follow us on Instagram: @ures.kezzel", "Folge uns auf Instagram: @ures.kezzel"],
    "Szólj, ha indulunk": ["Tell me when you launch", "Sag Bescheid, wenn's losgeht"],

    // --- csomagkártyák ---
    "A legnépszerűbb": ["Most popular", "Am beliebtesten"],
    "egy teljes fesztiválra": ["for a whole festival", "für ein ganzes Festival"],
    "várhatóan": ["expected", "voraussichtlich"],
    "Ft-tól": ["HUF+", "HUF+"],
    "egy teljes fesztiválra, a jelenlegi tervek szerint": ["for a whole festival, based on current plans", "für ein ganzes Festival, nach aktueller Planung"],
    "Hamarosan": ["Coming soon", "Demnächst"],
    "az árakat az indulás előtt közöljük": ["prices announced before launch", "Preise folgen vor dem Start"],
    "Elfogyott": ["Sold out", "Ausverkauft"],
    "Ezt kérem": ["I want this", "Das nehme ich"],
    "2 fős sátor": ["2-person tent", "2-Personen-Zelt"],
    "3 fős sátor": ["3-person tent", "3-Personen-Zelt"],
    "4 fős sátor": ["4-person tent", "4-Personen-Zelt"],
    "4 fős kupolasátor": ["4-person dome tent", "4-Personen-Kuppelzelt"],
    "Önfelfújó matrac": ["Self-inflating mattress", "Selbstaufblasende Matratze"],
    "2 önfelfújó matrac": ["2 self-inflating mattresses", "2 selbstaufblasende Matratzen"],
    "4 önfelfújó matrac": ["4 self-inflating mattresses", "4 selbstaufblasende Matratzen"],
    "Kempingszék": ["Camping chair", "Campingstuhl"],
    "2 kempingszék": ["2 camping chairs", "2 Campingstühle"],
    "4 kempingszék": ["4 camping chairs", "4 Campingstühle"],
    "LED sátorlámpa": ["LED tent lamp", "LED-Zeltlampe"],
    "2 LED sátorlámpa": ["2 LED tent lamps", "2 LED-Zeltlampen"],
    "Powerbank": ["Power bank", "Powerbank"],
    "2 powerbank": ["2 power banks", "2 Powerbanks"],
    "4 powerbank": ["4 power banks", "4 Powerbanks"],
    "3×3 m-es pavilon": ["3×3 m gazebo", "3×3-m-Pavillon"],

    // --- hogyan működik ---
    "Így működik.": ["Here's how it works.", "So funktioniert's."],
    "A foglalástól a hazaindulásig, cipekedés nélkül.": ["From booking to heading home, with nothing to carry.", "Von der Buchung bis zur Heimfahrt, ohne Schleppen."],
    "Foglald le online": ["Book online", "Online buchen"],
    "Válaszd ki a csomagot és a fesztivált, és foglald le előre. Most még nem kell fizetned.": ["Choose your package and festival and book in advance. No payment needed yet.", "Wähle Paket und Festival und buche im Voraus. Du musst noch nichts bezahlen."],
    "Kiválasztod a csomagot és a fesztivált, és leadod az előfoglalást. Most még nem kell fizetned: előbb felvesszük veled a kapcsolatot. A csomaghoz kaució tartozik, ami a leadás után visszajár: első bérlésnél":
      ["You choose your package and festival and place a pre-booking. No payment needed yet: we'll get in touch first. Each pack comes with a deposit that you get back after returning it: on your first rental",
       "Du wählst Paket und Festival und gibst eine Vorbuchung ab. Du musst noch nichts bezahlen: Wir melden uns zuerst bei dir. Zum Paket gehört eine Kaution, die du nach der Rückgabe zurückbekommst: bei der ersten Miete"],
    ", ha mindent rendben visszahoztál, legközelebb": [", and if you brought everything back in good shape, next time", ", und wenn du alles in Ordnung zurückgebracht hast, beim nächsten Mal"],
    "Vedd át a bejáratnál": ["Pick it up at the entrance", "Am Eingang abholen"],
    "Az érkezés napján a kemping bejárata előtt vár a csomagod. Nem kell semmit cipelned.": ["On arrival day, your pack is waiting in front of the campsite entrance. Nothing to carry.", "Am Anreisetag wartet dein Paket vor dem Campingeingang. Du musst nichts schleppen."],
    "Az érkezés napján a kemping bejárata előtti átvételi ponton vár a csomagod. Vonattal, busszal is könnyen jössz, mert a felszerelés már ott van.":
      ["On arrival day, your pack is waiting at our pickup point in front of the campsite entrance. Coming by train or bus is easy, because the gear is already there.",
       "Am Anreisetag wartet dein Paket an unserem Abholpunkt vor dem Campingeingang. Mit Zug oder Bus kommst du leicht an, denn die Ausrüstung ist schon da."],
    "Táborozz és bulizz": ["Camp and party", "Campen und feiern"],
    "Felállítod a sátrat, és kezdődhet a fesztivál. Minden benne van, ami egy jó éjszakához kell.": ["Pitch the tent and let the festival begin. Everything you need for a good night is included.", "Zelt aufbauen, und das Festival kann beginnen. Alles für eine gute Nacht ist dabei."],
    "Sátor, matrac, szék, lámpa és feltöltött powerbank: minden benne van, ami a kempinghez kell. Felállítod a sátrat, és mehetsz a koncertekre.":
      ["Tent, mattress, chair, lamp and a charged power bank: everything you need for camping. Pitch the tent and head to the concerts.",
       "Zelt, Matratze, Stuhl, Lampe und eine geladene Powerbank: alles, was du zum Campen brauchst. Zelt aufbauen und ab zu den Konzerten."],
    "Add le hazafelé": ["Drop it off on your way home", "Auf dem Heimweg abgeben"],
    "Az utolsó napon ugyanott leadod, koszosan is. A takarítás a mi dolgunk.": ["On the last day, drop it off at the same spot, dirty is fine. Cleaning is on us.", "Am letzten Tag gibst du es dort wieder ab, auch schmutzig. Das Putzen übernehmen wir."],
    "Hazainduláskor ugyanott leadod a csomagot, sárosan, vizesen is. Átnézzük, a kaució visszajár, a mosás és a szárítás pedig a mi dolgunk.":
      ["When you head home, drop the pack off at the same spot, muddy or wet is fine. We check it, you get your deposit back, and washing and drying are on us.",
       "Bei der Heimfahrt gibst du das Paket dort wieder ab, auch schlammig oder nass. Wir prüfen es, du bekommst die Kaution zurück, und Waschen und Trocknen übernehmen wir."],
    "Idén ezekkel nem kell foglalkoznod.": ["This year, you don't have to deal with any of this.", "Darum musst du dich dieses Jahr nicht kümmern."],
    "Nem kell": ["Nothing to", "Nichts"],
    "megvenni": ["buy", "kaufen"],
    "cipelni": ["carry", "schleppen"],
    "tárolni": ["store", "lagern"],
    "takarítani": ["clean", "putzen"],
    "Sátor, matrac és szék ára helyett csak a fesztivál napjaiért fizetsz.": ["Instead of buying a tent, mattress and chair, you only pay for the festival days.", "Statt Zelt, Matratze und Stuhl zu kaufen, zahlst du nur für die Festivaltage."],
    "Vonattal, busszal is könnyen érkezel, a felszerelés a helyszínen vár.": ["Arriving by train or bus is easy, the gear is waiting on site.", "Mit Zug oder Bus reist du leicht an, die Ausrüstung wartet vor Ort."],
    "Nem foglalja a helyet egész évben a koliban vagy a lakásban.": ["It won't take up space in your dorm or flat all year.", "Es nimmt nicht das ganze Jahr Platz im Wohnheim oder in der Wohnung weg."],
    "Sárosan is visszahozhatod, mi kimossuk, kiszárítjuk és átnézzük.": ["Bring it back muddy, we'll wash, dry and check it.", "Bring es ruhig schlammig zurück, wir waschen, trocknen und prüfen es."],
    "És a kempingben sem marad ott egy újabb eldobott sátor.": ["And there's one less abandoned tent left behind at the campsite.", "Und auf dem Campingplatz bleibt kein weiteres weggeworfenes Zelt zurück."],
    "Átvétel": ["Pickup", "Abholung"],
    "Az érkezés napján, a bejárat előtti átvételi pontunkon": ["On arrival day, at our pickup point in front of the entrance", "Am Anreisetag, an unserem Abholpunkt vor dem Eingang"],
    "Leadás": ["Return", "Rückgabe"],
    "Az utolsó napon, ugyanott, az e-mailben megadott időpontig. Az időpont fesztiválonként változik.": ["On the last day, at the same spot, by the time given in your email. The time varies by festival.", "Am letzten Tag, am selben Ort, bis zu der Uhrzeit aus deiner E-Mail. Die Uhrzeit ist je nach Festival unterschiedlich."],
    "Kaució": ["Deposit", "Kaution"],
    "Első bérlésnél": ["On your first rental", "Bei der ersten Miete"],
    ", utána": [", after that", ", danach"],
    ". A leadás után visszajár.": [". You get it back after returning the pack.", ". Du bekommst sie nach der Rückgabe zurück."],

    // --- csomag ---
    "Minden benne van, ami kell.": ["Everything you need is included.", "Alles drin, was du brauchst."],
    "Görgess, és nyisd ki a csomagot. Ezt kapod egy Duo Pack-ben két főre.": ["Scroll to open the pack. This is what you get in a Duo Pack for two.", "Scroll und öffne das Paket. Das bekommst du im Duo Pack für zwei Personen."],
    "Sátor": ["Tent", "Zelt"],
    "3 fős, gyorsan felállítható": ["3-person, quick to pitch", "3 Personen, schnell aufgebaut"],
    "Matrac": ["Mattress", "Matratze"],
    "2 önfelfújó": ["2 self-inflating", "2 selbstaufblasend"],
    "2 darab": ["2 pieces", "2 Stück"],
    "Sátorlámpa": ["Tent lamp", "Zeltlampe"],
    "LED, egész éjszakára": ["LED, lasts all night", "LED, hält die ganze Nacht"],
    "2 darab, feltöltve": ["2 pieces, fully charged", "2 Stück, voll geladen"],
    "Csomagok és árak": ["Packages and prices", "Pakete und Preise"],

    // --- fesztiválok ---
    "Itt vár a csomagod.": ["Your pack will be waiting here.", "Hier wartet dein Paket."],
    "Ezekre a fesztiválokra tervezünk kitelepülni. Mindegyiknél a kemping bejárata előtt veszed át a csomagot.": ["These are the festivals we plan to be at. At each one, you pick up your pack in front of the campsite entrance.", "Auf diesen Festivals wollen wir vor Ort sein. Bei jedem holst du dein Paket vor dem Campingeingang ab."],
    "A végleges listát és az időpontokat hamarosan közzétesszük. Más fesztiválra mennél? Írd meg nekünk Instagramon:": ["We'll publish the final list and dates soon. Going to a different festival? Message us on Instagram:", "Die endgültige Liste und die Termine veröffentlichen wir bald. Du fährst auf ein anderes Festival? Schreib uns auf Instagram:"],
    "Tervezett": ["Planned", "Geplant"],

    // --- GYIK ---
    "Amit még kérdezni szoktak.": ["Frequently asked questions.", "Häufige Fragen."],
    "Mikor indultok?": ["When do you launch?", "Wann geht's los?"],
    "A foglalás még nem nyílt meg, most a csomagokat és a fesztiválokat véglegesítjük. Ha regisztrálsz, e-mailben szólunk, amikor lehet foglalni. Az árak addig is a „várható” árak.":
      ["Booking isn't open yet, we're finalising the packages and festivals. If you sign up, we'll email you when booking opens. Until then, prices are expected prices.",
       "Buchungen sind noch nicht möglich, wir legen gerade Pakete und Festivals fest. Wenn du dich registrierst, schreiben wir dir, sobald du buchen kannst. Bis dahin sind die Preise voraussichtliche Preise."],
    "Tiszta lesz a matrac és a sátor?": ["Will the mattress and tent be clean?", "Sind Matratze und Zelt sauber?"],
    "Minden bérlés után kimossuk, kiszárítjuk és átnézzük a felszerelést. A hálózsákhoz saját bélést adunk.": ["After every rental, we wash, dry and check all the gear. Sleeping bags come with your own liner.", "Nach jeder Miete waschen, trocknen und prüfen wir die Ausrüstung. Zum Schlafsack gibt es ein eigenes Inlett."],
    "Mi van, ha valami megsérül?": ["What if something gets damaged?", "Was ist, wenn etwas kaputtgeht?"],
    "A normál kopás a mi gondunk. Ha valami tönkremegy vagy elveszik, a javítás vagy pótlás költségét a kaucióból vonjuk le.": ["Normal wear and tear is on us. If something breaks or gets lost, the cost of repair or replacement is deducted from the deposit.", "Normale Abnutzung übernehmen wir. Wenn etwas kaputtgeht oder verloren geht, ziehen wir die Reparatur- oder Ersatzkosten von der Kaution ab."],
    "Melyik fesztiválokon vagytok ott?": ["Which festivals will you be at?", "Auf welchen Festivals seid ihr?"],
    "Az első szezonban több nagy hazai fesztiválra tervezünk kitelepülni. A teljes lista a": ["In our first season, we plan to be at several major Hungarian festivals. The full list is on the", "In der ersten Saison wollen wir auf mehreren großen ungarischen Festivals sein. Die vollständige Liste ist auf der Seite"],
    "oldalon van.": ["page.", "zu finden."],
    "Lemondhatom a foglalást?": ["Can I cancel my booking?", "Kann ich meine Buchung stornieren?"],
    "A lemondási feltételeket a foglalás megnyitása előtt tesszük közzé.": ["We'll publish the cancellation terms before booking opens.", "Die Stornobedingungen veröffentlichen wir, bevor Buchungen möglich sind."],

    // --- egyéb ---
    "Betöltés…": ["Loading…", "Wird geladen…"],
    "Pillanat…": ["One moment…", "Einen Moment…"],
    "Üres Kézzel – fesztiválcsomagok bérlése": ["Üres Kézzel – festival pack rental", "Üres Kézzel – Festivalpakete mieten"]
  };
  // számot tartalmazó, az app.js által összerakott szövegek
  var RULES = [
    [/^(\d+) főre$/, function(m, l){ var n = +m[1]; return l === "en" ? "for " + n + (n === 1 ? " person" : " people") : "für " + n + (n === 1 ? " Person" : " Personen"); }],
    [/^Kérdőív −(\d+)%$/, function(m, l){ return (l === "en" ? "Survey −" : "Umfrage −") + m[1] + "%"; }],
    [/^Kitöltöm a kérdőívet, −(\d+)%$/, function(m, l){ return (l === "en" ? "Take the survey, −" : "Zur Umfrage, −") + m[1] + "%"; }],
    [/^Kérdőív, −(\d+)% kupon$/, function(m, l){ return (l === "en" ? "Survey, −" + m[1] + "% coupon" : "Umfrage, −" + m[1] + "% Gutschein"); }],
    [/^(\d+) százalék kedvezmény$/, function(m, l){ return m[1] + (l === "en" ? " percent off" : " Prozent Rabatt"); }]
  ];

  // fordításból vissza magyarra (ha az app.js már lefordított szöveget mentett el)
  var BACK = {};
  Object.keys(T).forEach(function(hu){ T[hu].forEach(function(tr){ if (!(tr in BACK)) BACK[tr] = hu; }); });
  var norm = function(s){ return s.replace(/\s+/g, " ").trim(); };

  var lang = "hu";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0){ lang = q; localStorage.setItem("uk_lang", q); } else lang = localStorage.getItem("uk_lang") || "hu";
  } catch (e) {}
  if (LANGS.indexOf(lang) < 0) lang = "hu";

  // magyar szöveg → az aktuális nyelvre; null, ha nincs fordítás
  function tr(raw){
    var key = norm(raw);
    if (!key) return null;
    var hu = (key in T) ? key : BACK[key];
    var out;
    if (hu !== undefined){
      out = lang === "hu" ? hu : T[hu][LANGS.indexOf(lang) - 1];
    } else {
      for (var i = 0; i < RULES.length && out === undefined; i++){
        var m = key.match(RULES[i][0]);
        if (m) out = lang === "hu" ? key : RULES[i][1](m, lang);
      }
      if (out === undefined){
        // visszafelé a szabályokra: a korábban lefordított szöveget nem ismerjük fel, ilyenkor marad
        return null;
      }
    }
    if (out === key) return raw;
    // az eredeti szóközöket a szöveg két szélén megtartjuk
    var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    return lead + out + trail;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, svg: 1, SVG: 1 };
  var ATTRS = ["placeholder", "aria-label", "title"];
  var SKIPSEL = '[data-view="admin"],[data-view="fiokom"],[data-view="foglalasaim"],[data-view="foglalas"],[data-view="belepes"],[data-view="uj-jelszo"],[data-view="kerdoiv"],[data-view="szamlalo"],[data-view="tovabb"],[data-view="adatkezeles"],[data-i18n-skip]';
  function skipped(n){ var el = n.nodeType === 1 ? n : n.parentElement; return !el || !!el.closest(SKIPSEL); }
  function translateNode(root){
    if (root.nodeType === 3){
      var t = tr(root.nodeValue);
      if (t !== null && t !== root.nodeValue) root.nodeValue = t;
      return;
    }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    // admin és fiók oldalak, kérdőív, adatkezelés: maradnak magyarul
    if (root.matches && root.matches(SKIPSEL)) return;
    if (root.id === "headline"){ translateHeadline(root); return; }
    ATTRS.forEach(function(a){
      if (root.hasAttribute(a)){ var v = tr(root.getAttribute(a)); if (v !== null) root.setAttribute(a, v); }
    });
    for (var c = root.firstChild; c; c = c.nextSibling) translateNode(c);
  }
  // a főcím betűnként animált <span>-ekből áll, ezért egyben cseréljük
  function translateHeadline(h1){
    var cur = h1.getAttribute("aria-label") || h1.textContent;
    var t = tr(cur);
    if (t === null || norm(t) === norm(h1.textContent)) return;
    h1.setAttribute("aria-label", norm(t));
    h1.textContent = norm(t);
  }

  var busy = false;
  function applyAll(){
    busy = true;
    document.documentElement.lang = lang;
    var tt = tr(document.title); if (tt !== null) document.title = tt;
    translateNode(document.body);
    var sel = document.getElementById("lang-select");
    if (sel) sel.value = lang;
    obs.takeRecords();
    busy = false;
  }
  var obs = new MutationObserver(function(recs){
    if (busy || lang === "hu" && !document.documentElement.dataset.i18nTouched) return;
    busy = true;
    recs.forEach(function(r){
      if (r.type === "childList") r.addedNodes.forEach(function(n){ if (!skipped(n)) translateNode(n); });
      else if (!skipped(r.target)) translateNode(r.target);
    });
    obs.takeRecords();
    busy = false;
  });

  function setLang(l){
    if (LANGS.indexOf(l) < 0) return;
    lang = l;
    document.documentElement.dataset.i18nTouched = "1";
    try { localStorage.setItem("uk_lang", l); } catch (e) {}
    applyAll();
  }
  window.UK_setLang = setLang;

  function init(){
    var sel = document.getElementById("lang-select");
    if (sel) sel.addEventListener("change", function(){ setLang(sel.value); });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (lang !== "hu"){ document.documentElement.dataset.i18nTouched = "1"; applyAll(); }
    else if (sel) sel.value = "hu";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
