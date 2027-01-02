'use strict';
{
const MAIL = 'admin@soberhackingtools.com';
const $ = s => document.querySelector(s);
const nodes = [...document.querySelectorAll('[data-t]')];

// English lives in index.html and is read from there. Texts that only the script uses are added here.
const T = {
en: {
  ...Object.fromEntries(nodes.map(n => [n.dataset.t, n.textContent])),
  size16: 'Darkweb AI, or one to three small models (2–5 GB each).',
  size32: 'Darkweb AI with room to spare, or several models up to medium size (about 9 GB).',
  size256: 'A whole library, including large models of 40 GB or more. They need a powerful computer.',
  picAlt: 'Darkweb AI logo',
  remove: 'Remove', suggest: 'please suggest models', models: 'models',
  subject: 'Order from darkwebai.net', hello: 'Hello! I would like to order:', country: 'Ship to', message: 'Message',
  bye: 'Please reply with the total price, shipping and payment details.',
  added: 'Added to your order.', copied: 'Copied. Paste it into an email to ' + MAIL + '.',
  copyFail: 'Could not copy. Write to ' + MAIL + ' instead.', needCountry: 'Fill in the country to ship to.'
},
sv: {
  skip: 'Hoppa till innehållet', navProject: 'Projektet', navSticks: 'Minnena', navShop: 'Beställ', navContact: 'Kontakt',
  heroTitle: 'En privat AI för dark web, på ett USB-minne',
  heroText: 'Sätt i det, skriv din 10-siffriga kod och fråga. Darkweb AI har en egen AI-modell, Tor och en sökagent som letar igenom onionsidor åt dig. Ingen installation och inga administratörsrättigheter behövs.',
  heroOrder: 'Beställ ett minne', heroMore: 'Se hur det fungerar',
  picAlt: 'Darkweb AI:s logotyp', capH: 'Allt finns på minnet', capP: 'AI-modell, Tor och sökagent, allt krypterat',
  fact1: 'kryptering', fact2: 'sökmotorer', fact3: 'gigabyte, USB eller SD',
  ePro: 'Projektet', eSt: 'Minnena', eSh: 'Butik', eCo: 'Kontakt',
  f5h: 'Lägg till en tillfällig sökmotor', f5p: 'Hittat en ny sökmotor? Lägg in adressen och använd den direkt. Den finns kvar under sessionen och glöms när du stänger programmet.',
  f6h: 'Eller bara chatta', f6p: 'Slå på Chat så är Darkweb AI en vanlig AI-chatt på din egen dator. Den söker inte och behöver inte Tor.',
  f7h: 'Spara dina egna filer krypterat', f7p: 'Lägg dokument och kod i mappen My files. De krypteras på minnet och syns bara medan Darkweb AI är öppet.',
  f8h: 'Få hjälp med kod', f8p: 'Be AI:n skriva, förklara eller rätta små skript och enkla webbsidor, utan internet. Den kan göra fel, så läs koden innan du kör den.',
  admH: 'Inga administratörsrättigheter behövs', admP: 'Inget behöver installeras, så du kan flytta minnet mellan datorer. Det enda kravet är att datorn tillåter program från USB-minnen, vilket en del arbetsplatser och skolor spärrar.',
  encH: 'Så är minnet krypterat', encP: 'Minnet använder AES-256, samma krypteringsalgoritm som VeraCrypt använder som standard, i vårt eget program som inte behöver VeraCrypt. Bara de små filerna som startar det är okrypterade. Din unika kod ligger i en textfil på minnet. Skriv av den och radera filen, för den som har både minnet och koden kan öppna det. En borttappad kod går inte att återskapa.',
  projTitle: 'Det här är projektet',
  projText: 'Onionsidor är svåra att söka bland: sökmotorer kommer och går, och träffarna är fulla av skräp. Darkweb AI frågar flera motorer samtidigt, läser sidorna och svarar på vanligt språk. AI:n körs på din egen dator, inte i en molntjänst.',
  s1h: 'Lås upp', s1p: 'Starta programmet från minnet och skriv din 10-siffriga kod. AI:n, verktygen och inställningarna ligger på minnet med AES-256-kryptering.',
  s2h: 'Fråga', s2p: 'Skriv din fråga i webbläsarfönstret som öppnas. Välj Chat för att bara prata med AI:n, eller låt den söka.',
  s3h: 'Få svar', s3p: 'Agenten söker genom Tor, öppnar sidorna som verkar relevanta och visar vilka sidor svaret kommer från.',
  featTitle: 'Det här kan du göra',
  f1h: 'Sök i många motorer på en gång', f1p: 'Ahmia, Torch, Tordex, OnionSearch och fler genomsöks parallellt. Du kryssar i dem du vill använda.',
  f2h: 'Läs och genomsök onionsidor', f2p: 'Hämta en sida som text, samla dess länkar eller följ dem vidare.',
  f3h: 'Välj din AI', f3p: 'Använd modellen på minnet, eller en egen API-nyckel till tjänster som OpenRouter, OpenAI, Anthropic eller Mistral.',
  f4h: 'Finjustera', f4p: 'Ställ in temperatur, svarslängd och systemprompt, och anslut MCP-servrar för fler verktyg.',
  ruleH: 'En regel som inte går att stänga av',
  ruleP: 'Sexuellt material med barn är spärrat. En sådan fråga låser AI:n tills den startas om, och sökresultat filtreras innan de visas. Filtret bygger på ord och kan inte fånga allt, så anmäl det som slinker igenom till polisen eller en tipslinje.',
  sizeTitle: 'Vilken storlek passar till vad',
  sizeText: 'Alla storlekar finns som USB-minne eller SD-kort. Ett större rymmer fler och större AI-modeller, men datorns arbetsminne avgör vilka som går bra att köra.',
  size16: 'Darkweb AI, eller en till tre små modeller (2–5 GB styck).',
  size32: 'Darkweb AI med gott om plats över, eller flera modeller upp till mellanstorlek (cirka 9 GB).',
  size256: 'Ett helt bibliotek, även stora modeller på 40 GB eller mer. De kräver en kraftfull dator.',
  sizeNote: 'Modellstorlekarna är ungefärliga och gäller komprimerade versioner (4 bitar). Det användbara utrymmet är alltid lite mindre än storleken på etiketten.',
  reqH: 'Det här behöver du', req1: 'En dator med 64-bitars Windows 10 eller 11 och cirka 7 GB ledigt diskutrymme för Darkweb AI. Administratörsrättigheter behövs inte', req2: 'En ledig USB-port eller en SD-kortläsare',
  req3: 'Tålamod med första svaret, som kan ta några minuter på en långsammare dator',
  knowH: 'Bra att veta', know1: 'Medan du använder minnet packas filerna upp på datorn, och de raderas när du avslutar. Raderade filer kan ibland återskapas, så använd en dator du litar på. Dina egna filer krypteras när du lägger dem i mappen My files, som bara syns medan Darkweb AI är öppet.',
  know2: 'Om du använder en extern AI-tjänst eller MCP-server får den det du skickar, utanför Tor.',
  know3: 'Inget verktyg gör dig helt anonym. Vad du skriver och klickar på spelar fortfarande roll.',
  shopTitle: 'Beställ', shopText: 'Välj vad du vill ha och skicka beställningen med e-post. Vi svarar med totalpris, frakt och hur du betalar. Inget är bindande förrän du har godkänt det svaret.',
  lProduct: 'Produkt', p1: 'För entusiaster: hela paketet med AI, Tor och sökagent, krypterat och öppnas med din egen kod.', p1price: 'Från 1 099 kr / 109 €',
  p2h: 'AI-modeller att ta med', p2: 'Ett minne eller kort med de öppna AI-modeller du väljer, för användning utan internet. Utan Tor och sökagent.', p2price: 'Pris på förfrågan',
  lForm: 'Typ', usb: 'USB-minne', sd: 'SD-kort', lSize: 'Storlek', lModels: 'AI-modeller',
  modelHint: 'Lämna alla tomma så föreslår vi modeller som passar din dator.', lQty: 'Antal', add: 'Lägg till',
  cartH: 'Din beställning', cartEmpty: 'Inget tillagt än.', lCountry: 'Land att skicka till', lMsg: 'Meddelande (valfritt)',
  sendBtn: 'Skriv beställningsmejlet', copyBtn: 'Kopiera beställningstexten',
  sendNote: 'Ditt e-postprogram öppnas med beställningen ifylld. Du skickar den själv till admin@soberhackingtools.com.',
  contactH: 'Frågor?', contactP: 'Skriv på svenska, engelska eller finska om projektet, en särskild storlek eller en modell som inte finns med.',
  sobH: 'Skapat av SoberHackingTools', sobP: 'SoberHackingTools gör verktyg för säkerhetstestning och utbildning: portabla USB-minnen och SD-kort, skräddarsydda appar, skript och säkerhetskontroller i webbläsaren, för auktoriserad och etisk användning.',
  sobL: 'Besök soberhackingtools.com',
  legal: 'Endast för laglig användning. Sidan sätter inga spårningskakor och laddar inget från andra webbplatser. Darkweb AI har ingen koppling till Tor Project, VeraCrypt eller AI-modellernas tillverkare.',
  remove: 'Ta bort', suggest: 'föreslå gärna modeller', models: 'modeller',
  subject: 'Beställning från darkwebai.net', hello: 'Hej! Jag vill beställa:', country: 'Skickas till', message: 'Meddelande',
  bye: 'Svara gärna med totalpris, frakt och betalningsuppgifter.',
  added: 'Tillagt i beställningen.', copied: 'Kopierat. Klistra in det i ett mejl till ' + MAIL + '.',
  copyFail: 'Det gick inte att kopiera. Skriv till ' + MAIL + ' i stället.', needCountry: 'Fyll i vilket land vi ska skicka till.'
},
fi: {
  skip: 'Siirry sisältöön', navProject: 'Projekti', navSticks: 'Muistit', navShop: 'Tilaa', navContact: 'Yhteys',
  heroTitle: 'Yksityinen tekoäly pimeään verkkoon, USB-tikulla',
  heroText: 'Kytke tikku, kirjoita 10-numeroinen koodisi ja kysy. Darkweb AI sisältää oman tekoälymallin, Torin ja hakuagentin, joka etsii puolestasi onion-sivustoilta. Asennusta tai järjestelmänvalvojan oikeuksia ei tarvita.',
  heroOrder: 'Tilaa tikku', heroMore: 'Katso, miten se toimii',
  picAlt: 'Darkweb AI:n logo', capH: 'Kaikki on tikulla', capP: 'Tekoälymalli, Tor ja hakuagentti, kaikki salattuna',
  fact1: 'salaus', fact2: 'hakukonetta', fact3: 'gigatavua, USB tai SD',
  ePro: 'Projekti', eSt: 'Muistit', eSh: 'Kauppa', eCo: 'Yhteys',
  f5h: 'Lisää tilapäinen hakukone', f5p: 'Löysitkö uuden hakukoneen? Lisää sen osoite ja käytä sitä heti. Se on käytössä istunnon ajan ja unohtuu, kun suljet ohjelman.',
  f6h: 'Tai vain keskustele', f6p: 'Ota Chat käyttöön, niin Darkweb AI on tavallinen tekoälychat omalla tietokoneellasi. Se ei hae mitään eikä tarvitse Toria.',
  f7h: 'Säilytä omat tiedostosi salattuina', f7p: 'Laita asiakirjat ja koodi My files -kansioon. Ne salataan tikulle ja näkyvät vain Darkweb AI:n ollessa auki.',
  f8h: 'Apua koodaamiseen', f8p: 'Pyydä tekoälyä kirjoittamaan, selittämään tai korjaamaan pieniä skriptejä ja yksinkertaisia verkkosivuja ilman internetiä. Se voi tehdä virheitä, joten lue koodi ennen kuin suoritat sen.',
  admH: 'Järjestelmänvalvojan oikeuksia ei tarvita', admP: 'Mitään ei tarvitse asentaa, joten voit siirtää tikkua tietokoneelta toiselle. Ainoa vaatimus on, että tietokone sallii ohjelmien käynnistämisen USB-tikulta. Jotkin työpaikat ja koulut estävät sen.',
  encH: 'Näin tikku on salattu', encP: 'Tikku käyttää AES-256:ta, samaa salausalgoritmia kuin VeraCrypt oletuksena, omassa ohjelmassamme, joka ei tarvitse VeraCryptiä. Vain ohjelman käynnistävät pienet tiedostot ovat salaamattomia. Yksilöllinen koodisi on tikulla tekstitiedostossa. Kirjoita se muistiin ja poista tiedosto, sillä kuka tahansa, jolla on sekä tikku että koodi, voi avata sen. Kadonnutta koodia ei voi palauttaa.',
  projTitle: 'Mistä projektissa on kyse',
  projText: 'Onion-sivustoilta on vaikea hakea: hakukoneita tulee ja menee, ja tulokset ovat täynnä roskaa. Darkweb AI kysyy usealta hakukoneelta yhtä aikaa, lukee sivut ja vastaa selkeällä kielellä. Tekoäly toimii omalla tietokoneellasi, ei pilvipalvelussa.',
  s1h: 'Avaa lukitus', s1p: 'Käynnistä ohjelma tikulta ja kirjoita 10-numeroinen koodisi. Tekoäly, työkalut ja asetukset ovat tikulla AES-256-salattuina.',
  s2h: 'Kysy', s2p: 'Kirjoita kysymyksesi avautuvaan selainikkunaan. Valitse Chat, jos haluat vain keskustella tekoälyn kanssa, tai anna sen hakea.',
  s3h: 'Saat vastauksen', s3p: 'Agentti hakee Torin kautta, avaa olennaisilta vaikuttavat sivut ja näyttää, miltä sivustoilta vastaus on peräisin.',
  featTitle: 'Mitä sillä voi tehdä',
  f1h: 'Hae monella hakukoneella kerralla', f1p: 'Ahmia, Torch, Tordex, OnionSearch ja muita käytetään rinnakkain. Valitset itse, mitkä ovat mukana.',
  f2h: 'Lue ja käy läpi onion-sivuja', f2p: 'Hae sivu tekstinä, kerää sen linkit tai seuraa niitä eteenpäin.',
  f3h: 'Valitse tekoälysi', f3p: 'Käytä tikulla olevaa mallia tai omaa API-avaintasi esimerkiksi OpenRouteriin, OpenAI:hin, Anthropiciin tai Mistraliin.',
  f4h: 'Säädä', f4p: 'Aseta lämpötila, vastauksen pituus ja järjestelmäkehote, ja liitä MCP-palvelimia lisätyökaluiksi.',
  ruleH: 'Yksi sääntö, jota ei voi poistaa käytöstä',
  ruleP: 'Lapsiin liittyvä seksuaalinen aineisto on estetty. Tällainen kysymys lukitsee tekoälyn uudelleenkäynnistykseen asti, ja hakutulokset suodatetaan ennen näyttämistä. Suodatin perustuu sanoihin eikä voi havaita kaikkea, joten ilmoita läpi päässeestä aineistosta poliisille tai vihjelinjalle.',
  sizeTitle: 'Mikä koko sopii mihinkin',
  sizeText: 'Kaikki koot ovat saatavilla USB-tikkuna tai SD-korttina. Suurempaan mahtuu enemmän ja isompia tekoälymalleja, mutta tietokoneen keskusmuisti ratkaisee, mitkä niistä toimivat hyvin.',
  size16: 'Darkweb AI tai yhdestä kolmeen pientä mallia (2–5 Gt kukin).',
  size32: 'Darkweb AI ja reilusti tilaa, tai useita malleja keskikokoisiin asti (noin 9 Gt).',
  size256: 'Kokonainen kirjasto, myös suuria, vähintään 40 Gt:n malleja. Ne vaativat tehokkaan tietokoneen.',
  sizeNote: 'Mallien koot ovat arvioita pakatuista (4-bittisistä) versioista. Käytettävissä oleva tila on aina hieman pienempi kuin etiketissä.',
  reqH: 'Mitä tarvitset', req1: 'Darkweb AI:ta varten tietokone, jossa on 64-bittinen Windows 10 tai 11 ja noin 7 Gt vapaata levytilaa. Järjestelmänvalvojan oikeuksia ei tarvita', req2: 'Vapaa USB-portti tai SD-kortinlukija',
  req3: 'Kärsivällisyyttä: ensimmäinen vastaus voi kestää hitaalla koneella muutaman minuutin',
  knowH: 'Hyvä tietää', know1: 'Käytön aikana tiedostot puretaan tietokoneelle ja poistetaan, kun lopetat. Poistettuja tiedostoja voi joskus palauttaa, joten käytä tietokonetta, johon luotat. Omat tiedostosi salataan, kun laitat ne My files -kansioon, joka näkyy vain Darkweb AI:n ollessa auki.',
  know2: 'Jos käytät ulkoista tekoälypalvelua tai MCP-palvelinta, se saa lähettämäsi tiedot Torin ulkopuolella.',
  know3: 'Mikään työkalu ei tee sinusta täysin nimetöntä. Sillä, mitä kirjoitat ja napsautat, on yhä merkitystä.',
  shopTitle: 'Tilaa', shopText: 'Kokoa haluamasi tilaus ja lähetä se sähköpostilla. Vastaamme ja kerromme kokonaishinnan, toimituskulut ja maksutavan. Mikään ei sido sinua ennen kuin olet hyväksynyt vastauksen.',
  lProduct: 'Tuote', p1: 'Harrastajille: täydellinen paketti, jossa ovat tekoäly, Tor ja hakuagentti. Se on salattu ja avataan omalla koodillasi.', p1price: 'Alkaen 1 099 SEK / 109 €',
  p2h: 'Tekoälymallit mukaan', p2: 'Tikku tai kortti, jolla ovat valitsemasi avoimet tekoälymallit käytettäväksi ilman internetiä. Ei sisällä Toria eikä hakuagenttia.', p2price: 'Hinta pyynnöstä',
  lForm: 'Tyyppi', usb: 'USB-tikku', sd: 'SD-kortti', lSize: 'Koko', lModels: 'Tekoälymallit',
  modelHint: 'Jätä kaikki valitsematta, niin ehdotamme tietokoneellesi sopivia malleja.', lQty: 'Määrä', add: 'Lisää tilaukseen',
  cartH: 'Tilauksesi', cartEmpty: 'Ei vielä tuotteita.', lCountry: 'Toimitusmaa', lMsg: 'Viesti (valinnainen)',
  sendBtn: 'Kirjoita tilausviesti', copyBtn: 'Kopioi tilauksen teksti',
  sendNote: 'Sähköpostiohjelmasi avautuu tilaus valmiiksi täytettynä. Lähetät sen itse osoitteeseen admin@soberhackingtools.com.',
  contactH: 'Kysyttävää?', contactP: 'Kirjoita suomeksi, ruotsiksi tai englanniksi projektista, erikoiskoosta tai mallista, jota ei ole luettelossa.',
  sobH: 'Tekijä: SoberHackingTools', sobP: 'SoberHackingTools tekee työkaluja tietoturvatestaukseen ja koulutukseen: kannettavia USB-tikkuja ja SD-kortteja, räätälöityjä sovelluksia, skriptejä ja selaimessa toimivia tietoturvatarkistuksia luvalliseen ja eettiseen käyttöön.',
  sobL: 'Siirry sivustolle soberhackingtools.com',
  legal: 'Vain lailliseen käyttöön. Sivusto ei aseta seurantaevästeitä eikä lataa mitään muilta sivustoilta. Darkweb AI ei ole sidoksissa Tor Projectiin, VeraCryptiin eikä tekoälymallien tekijöihin.',
  remove: 'Poista', suggest: 'ehdottakaa sopivia malleja', models: 'mallit',
  subject: 'Tilaus sivustolta darkwebai.net', hello: 'Hei! Haluaisin tilata:', country: 'Toimitusmaa', message: 'Viesti',
  bye: 'Vastatkaa ja kertokaa kokonaishinta, toimituskulut ja maksutiedot.',
  added: 'Lisätty tilaukseen.', copied: 'Kopioitu. Liitä teksti sähköpostiin osoitteeseen ' + MAIL + '.',
  copyFail: 'Kopiointi ei onnistunut. Kirjoita osoitteeseen ' + MAIL + '.', needCountry: 'Täytä toimitusmaa.'
}};

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};
let lang = 'en';
const cart = [];
const t = k => T[lang][k] ?? T.en[k];
const unit = () => lang === 'fi' ? 'Gt' : 'GB';
const say = k => { $('#status').textContent = k ? t(k) : ''; };

const line = i => `${i.qty} × ${i.product === 'dw' ? 'Darkweb AI' : t('p2h')}, ${t(i.form)}, ${i.size} ${unit()}` +
  (i.product === 'ai' ? ` (${i.models.length ? t('models') + ': ' + i.models.join(', ') : t('suggest')})` : '');

function drawCart() {
  $('#cart').replaceChildren(...cart.map((item, n) => {
    const li = document.createElement('li'), text = document.createElement('span'), b = document.createElement('button');
    text.textContent = line(item);
    b.type = 'button'; b.className = 'quiet'; b.textContent = t('remove');
    b.setAttribute('aria-label', `${t('remove')}: ${line(item)}`);
    b.onclick = () => { cart.splice(n, 1); say(); drawCart(); };
    li.append(text, b);
    return li;
  }));
  $('#empty').hidden = cart.length > 0;
  $('#send').hidden = !cart.length;
}

function drawSizes() {
  $('#sizes').replaceChildren(...[16, 32, 256].map(gb => {
    const row = document.createElement('div'), b = document.createElement('b'), bar = document.createElement('div'), p = document.createElement('p');
    row.className = 'size'; bar.className = 'bar'; bar.style.width = gb / 2.56 + '%';
    b.textContent = `${gb} ${unit()}`; p.textContent = t('size' + gb);
    row.append(b, bar, p);
    return row;
  }));
  document.querySelectorAll('[name=size]').forEach(r => { r.nextElementSibling.textContent = `${r.value} ${unit()}`; });
}

function setLang(l) {
  lang = T[l] ? l : 'en';
  document.documentElement.lang = lang;
  nodes.forEach(n => { n.textContent = t(n.dataset.t); });
  $('[data-alt]').alt = t('picAlt');
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  say(); drawSizes(); drawCart();
}

const order = () => [t('hello'), '', ...cart.map(i => '- ' + line(i)), '', `${t('country')}: ${$('#country').value.trim()}`,
  ...($('#msg').value.trim() ? [`${t('message')}: ${$('#msg').value.trim()}`] : []), '', t('bye')].join('\r\n');
const ready = () => { if ($('#country').value.trim()) return true; say('needCountry'); $('#country').focus(); return false; };

document.querySelectorAll('[data-lang]').forEach(b => { b.onclick = () => { setLang(b.dataset.lang); store.set('lang', lang); }; });
$('#form').onchange = () => { const ai = $('#form').elements.product.value === 'ai'; $('#models').hidden = !ai; };
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const item = { product: f.get('product'), form: f.get('form'), size: f.get('size'), models: f.get('product') === 'ai' ? f.getAll('model') : [] };
  const same = cart.find(c => ['product', 'form', 'size'].every(k => c[k] === item[k]) && c.models.join() === item.models.join());
  if (same) same.qty += Number(f.get('qty')); else cart.push({ ...item, qty: Number(f.get('qty')) });
  drawCart(); say('added');
};
$('#mail').onclick = () => {
  if (!ready()) return;
  say();
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(t('subject'))}&body=${encodeURIComponent(order())}`;
};
$('#copy').onclick = async () => {
  if (!ready()) return;
  try { await navigator.clipboard.writeText(order()); say('copied'); } catch { say('copyFail'); }
};

// A link can choose the language: darkwebai.net/?lang=sv
setLang(new URLSearchParams(location.search).get('lang') || store.get('lang') || 'en');
$('#form').onchange();
}
