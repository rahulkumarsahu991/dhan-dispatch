# Dhan Dispatch App - Setup Guide

Gaadi kahan se kahan gayi (uparjan kendra se warehouse tak), uski entry phone se, seedhe
Google Sheet ke **DISPATCH SHEET** tab me. Net slow ho ya na ho, entry phone me save rehti
hai aur net milte hi apne aap sheet me chali jaati hai.

## Is folder me kya hai

| File | Kaam |
|---|---|
| `index.html` | Entry wala page (phone, tablet, computer sab par apne aap adjust). 3 tab: New Trip, Running, Completed |
| `admin.html` | Admin panel (PIN se khulta hai): Dashboard, Running Vehicles, All Trips, Report |
| `config.js` | Yahan Apps Script ka URL daalna hai (ek line) |
| `apps-script/Code.gs` | Google Sheet ke andar lagne wala code (server) |
| `bg.svg`, `logo-128.png`, `icon-*.png`, `favicon-*.png`, `apple-touch-icon.png` | Dhan ke khet wala background aur naya Dhan Dispatch logo (app icon, tab icon) |
| `og-image.png` | WhatsApp par link bhejne par dikhne wala photo |
| `install.js` | "📲 Download App" button (phone aur computer me app daalne ke liye) |
| `sw.js`, `manifest.webmanifest`, `admin.webmanifest` | Net ke bina app khulne ke liye; entry app aur admin app alag-alag install hote hain |

Data kahan se aata hai:
- **Enter By naam** aur **gaadi number**: Dispatch wali sheet ka `CALLING SHEET` tab ("Caller Assigned" aur "Vehicle Number" column)
- **Driver naam, ID, phone**: attendance sheet ka `All Month Attendace` tab. Gaadi chunte hi, us gaadi par aaj (ya pichhle 10 din me sabse naya) jo driver tha, wo apne aap bhar jaata hai
- **Entry jaati hai**: Dispatch wali sheet ka `DISPATCH SHEET` tab, agli khali row me

---

## Step 1: Google Sheet me code lagao (10 minute, sirf ek baar)

1. Wo Google Sheet kholo jisme `DISPATCH SHEET` aur `CALLING SHEET` tab hain (edit wala link, published wala nahi).
2. Upar menu: **Extensions → Apps Script**.
3. Jo code pehle se dikhe use poora hata do. `apps-script/Code.gs` file Notepad me kholo, sab copy karo, wahan paste karo.
4. Code me upar `ADMIN_PIN: '1234'` dikhega. **1234 ko apne PIN se badlo.** Phir 💾 Save dabao.
5. Upar function wale dropdown me **testSetup** chuno aur **▶ Run** dabao.
   - Google permission maangega: **Review permissions → apna account chuno**.
   - "Google hasn't verified this app" aaye to: **Advanced → Go to ... (unsafe) → Allow**. (Ye aapka khud ka code hai, isliye ye message aata hai.)
   - Neeche "Execution log" me columns, Enter By naam, gaadi aur driver ki ginti dikhegi. "DHYAN DO" likha aaye to wo padho.
6. Upar right me **Deploy → New deployment**.
   - ⚙️ (Select type) → **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy** dabao, phir **Web app URL** copy karo (`https://script.google.com/macros/s/.../exec`).

## Step 2: URL ko config.js me daalo

`config.js` Notepad me kholo. Is line me dono `'` ke beech URL paste karo:

```
window.DHAN_API_URL = 'https://script.google.com/macros/s/XXXXXXXX/exec';
```

Save karo.

## Step 3: Website online karo (taaki sab phone par khule)

Sabse aasaan: GitHub Pages (jaise tyre app chal raha hai).
1. github.com par naya repository banao, jaise `dhan-dispatch`.
2. **Add file → Upload files**: is folder ki saari files daalo, **`apps-script` folder ko chhod kar** (usme admin PIN likha hai).
3. Repository **Settings → Pages → Branch: main → Save**. 1-2 minute baad link milega, jaise
   `https://<aapka-naam>.github.io/dhan-dispatch/`
4. Entry ke liye ye link team ko do. Admin panel: link ke aage `admin.html` lagao.

Hamari website (25-12-2026 se): **https://rahulkumarsahu991.github.io/dhan-dispatch/**
Admin panel: **https://rahulkumarsahu991.github.io/dhan-dispatch/admin.html**
(GitHub repository: rahulkumarsahu991/dhan-dispatch. Website `gh-pages` branch se chalti hai: badlaav ke baad
`git push origin main main:gh-pages`.)

Link sirf apni team ko dena, kyunki link wala koi bhi entry kar sakta hai.

## Step 4: Phone me app download karo

Link kholte hi upar **📲 Download App** ki patti dikhti hai (admin panel me upar peela button).
- **Android / computer (Chrome, Edge):** Download dabao → Install. Phone me Dhan Dispatch ka icon aa jaata hai.
- **iPhone:** Download dabane par steps dikhte hain: Safari me kholo → Share ⬆ → Add to Home Screen.
- App ek baar daalne ke baad patti apne aap chhup jaati hai. ✕ dabaane par 7 din ke liye chhup jaati hai.
- Admin panel se Download karoge to alag "Dhan Admin" app banega, jo seedha admin panel kholta hai.

Play Store ki zaroorat nahi. App icon se seedha khulega, aur net na ho tab bhi khulega.

**WhatsApp link photo:** `index.html` me `og:image` wali line me site ka pata
`https://rahulkumarsahu991.github.io/dhan-dispatch/` likha hai. Repository ka naam ya account alag ho to ye pata badal dena.

---

## Roz kaise chalana hai

**New Trip (gaadi load hokar nikli):**
1. Vehicle No likho ya list se chuno. Driver ka naam, ID, phone apne aap aa jaata hai.
   **Trip Number** bhi turant aa jaata hai. Har gaadi ki apni ginti hoti hai: gaadi CG08BE0911 ki pehli trip **BE090001**,
   agli **BE090002** ... (series + number ke pehle 2 ank + 4 ank ki ginti). Phone ye number pichhli trip se khud nikaal
   leta hai, isliye bina net ke bhi dikhta hai. Pakka number sheet deti hai: usi gaadi ki doosri entry beech me kisi aur
   phone se ho gayi ho to sheet agla number deti hai, aur phone wahi dikha deta hai.
   Ek gaadi par 2 driver mile to neeche chip dikhengi, sahi wala tap karo.
2. Enter By me apna naam chuno (agli baar yaad rehta hai).
3. Gate pass, Quantity, jila, kahan se, kahan tak, hamal toli bharo. Quantity daalte hi **Bags (Quantity × 2.5)** aur
   **MT (Quantity ÷ 10)** apne aap bhar jaate hain. Trip start date/time pehle se bhara hota hai.
   **Gate Pass / TO / Quantity** sheet ke **TO SHEET** tab se aate hain: gaadi number daalte hi us gaadi ke wo gate pass
   dikhte hain jinki entry abhi tak nahi hui (jo gate pass DISPATCH SHEET me pehle se hai, wo nahi aata).
   Ek hi gate pass baaki ho to teeno box apne aap bhar jaate hain; do ya zyada hon to chip dikhti hai, tap karke chuno.
   Gate pass haath se likhoge aur wo TO SHEET me us gaadi ka hai, to TO aur Quantity khud bhar jaate hain.
   **Ek gaadi me 2 parchi** (do gate pass / TO, alag-alag loading quantity, par gaadi ek baar khaali hoti hai): Quantity ke neeche
   **➕ 2nd parchi** dabao. "Parchi 2" box me Gate Pass No. 2, TO No. 2, Quantity 2 bharo (TO SHEET ki chip dabao to khud
   bhar jaata hai; gaadi ka ek hi aur gate pass baaki ho to ➕ dabate hi aa jaata hai). Bags aur MT **dono parchi ka total** dikhate hain.
   DISPATCH SHEET me ek hi line jaati hai: Gate Pass `TGP1 / TGP2`, TO `TO1 / TO2` (dono same ho to ek baar), QTY `400 / 200`,
   BAG aur MT total (600 qtl = 1500 bags = 60 MT). Unloading me **Parchi WT ek hi** (merge) daalo - difference total loading se banta hai.
   Running trip kholne par dono parchi wapas alag box me dikhti hain. Admin, TO SHEET list aur Pending me dono gate pass "entered" gine jaate hain.
4. **✔ SAVE** dabao. "Completed" tab ke upar "Not in sheet yet" me number dikhe to matlab entry abhi phone me hai, net aate hi jayegi.

Page refresh karne (ya app band karke kholne) par New Trip ka form khaali milta hai. Adhoora bhara form wapas nahi aata,
sirf "Enter By" ka naam yaad rehta hai. Jo trip SAVE ho chuki hai wo kabhi nahi mitti.

**Trip khatam (gaadi warehouse pahunch gayi):**
1. **Running** tab → gaadi par tap karo.
   Form me **⚖️ Unloading at Warehouse (गोदाम में उतराई)** ka hissa dikhega (ye sirf chalti trip kholne par aata hai).
2. **Parchi Net Weight in Kg** box me warehouse ki parchi ka **Net (Kg)** wala number daalo (jaise 40720).
   Gross (truck + maal) ya Tare (khaali truck) nahi. App khud **Parchi WT in Quintal** = Kg ÷ 100 bhar deta hai
   (40720 → 407.2), kyunki Loading Quantity bhi quintal me hai (400 quintal = 1000 bori). Loading wali Quantity waisi hi rehti hai.
   **Parchi WT in Quintal** box me likh nahi sakte (Unloading Bags jaisa auto box), wo sirf Kg box se bharta hai.
   Galti badalni ho to Kg box me number theek karo. Trip lock hone ke baad sirf admin ✎ Edit se badal sakte hain.
   Apne aap bhar jaata hai: **Unloading Bags** = loading wali Bags hi (bora 40 kg ka, ginti nahi badalti),
   **Unloading MT** (Parchi WT ÷ 10) aur **Difference in MT** = Loading MT − Unloading MT (fark sirf wajan me).
   Jaise loading 40 MT, parchi 40720 kg = 40.72 MT: Difference = −0.72 MT (720 kg zyada utra, 1.8%).
   Neeche laal box = kami (shortage), peela = zyada utra, hara = koi antar nahi; teeno me MT, kg aur % dikhta hai.
3. **✔ Trip Completed** dabao (end date, time aur status bhar jaata hai), hamali payment badlo.
4. **✔ UPDATE** dabao. Sirf badle hue box sheet me jaate hain.
   Parchi WT pehli baar bhara hai to app ek baar poochta hai: "save ke baad trip lock ho jayegi". OK dabao.
   End date / time / status khaali hon to apne aap bhar jaate hain.

**✅ Completed** tab: sirf **puri hui trip** (jinka Parchi WT for Unloading bhar diya gaya), chhote card me:
gaadi, trip number, From → To, Loading, Unloading, Diff (अंतर) aur khatam hone ka samay.
**🔒 Puri hui trip lock ho jaati hai:** entry app se na badal sakte, na Running me dikhti. Galti ho to **admin**
panel me "✎ Edit" se theek hoti hai. Yahan **sheet ki haal ki 60 puri trip** (sab phone ki) dikhti hain, naya sabse upar; upar search box aur ↻ Refresh.
(Ye list naye `Code.gs` deploy ke baad aati hai. Kitni trip dikhein: `Code.gs` me `DONE_ROWS: 60`.)

**🚚 Running kab tak:** trip tab tak Running me rehti hai jab tak **Parchi WT** nahi bharta. Sirf **Trip End Date** ya
"Completed" status bharne se trip khatam nahi maani jaati (pehle aisi trip Running aur Completed dono se gayab ho jaati thi).
Cancelled trip Running me nahi dikhti. Ye rule entry app, admin panel aur server teeno me same hai (naya `Code.gs` deploy zaroori).
Running tab me har chalti gaadi ka **chhota card**: phone par 2 ek line me, laptop par 4-5. Upar likha aata hai kitni gaadi chalu
hain aur kitni 24 ghante se zyada. Card ke left ka rang: **hara** 4 ghante tak, **peela** 4-24 ghante, **lal** 24 ghante se zyada.
**4 ghante se zyada** chal rahi gaadi ka card **halka laal, tez blink** karta hai (0.8 second, text kaala hi rehta hai; har minute apne aap update). Ghante badalne ho to `index.html` me `BLINK_H = 4`.
Jo entry net na hone se abhi sheet me nahi gayi (⏳ Waiting / ⚠ Error), woh upar "Not in sheet yet"
me alag dikhti hai, taaki atki entry chhupe nahi. Use badal, bhej ya hata sakte ho.

## Admin panel kaise padhein

- **5 hare box:** Dashboard (सारांश), Running Vehicles (चालू गाड़ी, upar ginti), Completed Trips (पूरी ट्रिप), All Trips (सभी ट्रिप), Report (रिपोर्ट). Computer par ye upar dikhte hain; phone par neeche tab bar ki tarah (jaise mobile apps me), aur kuch type karte waqt bar chhup jaata hai.
  Jo box khula hai uska kinara peela hota hai.
- **Upar filter:** (phone par "🔍 Filters" button dabane par khulte hain; button par likha rehta hai kya chuna hai) Days (aaj / kal / 7 din …), District (जिला), Society (समिति), Warehouse (गोदाम), Entered By aur Search.
  District chunoge to Society aur Warehouse ki list me sirf usi jile ke naam aayenge. Warehouse chunoge to Society me
  sirf us warehouse me jaane wali samitiyan aayengi, aur Society chunoge to Warehouse me sirf uske warehouse. "✕ Clear filters" se sab hat jaata hai.
- **📊 Full status (पूरा हिसाब) - Dashboard ke sabse upar:** poore season ka hisaab, 2 line me 6 box. Ye box **filter se
  nahi badalte** (sab din, poori sheet). Kisi bhi box par tap karo to uski list khulti hai.
  - **Line 1 - TO SHEET → DISPATCH SHEET (TO कटा → डिस्पैच चढ़ा):**
    **In TO SHEET** (kitne gate pass ka TO kata, quintal / MT, kitne TO number) ·
    **In DISPATCH SHEET** (kitni trip chadhi, unme TO SHEET ke kitne gate pass) ·
    **Pending** (TO SHEET me hai par dispatch nahi chadha). Neeche patti aur hisaab: *TO SHEET 41 = 16 chadha + 25 baaki*.
  - **Line 2 - Trip weight (लोडिंग → उतराई):**
    **Loading WT entered** (kitni trip ka loading wajan dala; nahi dala to laal me) ·
    **UN WT not entered (running)** (raste me, Parchi WT baaki) ·
    **Completed (UN WT entered)** (loading → unloading quintal aur difference MT).
    Hisaab: *DISPATCH 17 trips = 4 completed + 12 running + 1 cancelled*.
  - **📋 TO SHEET list** (box ke neeche, tap karke kholo): **Pending list** (kis gaadi ka kaunsa gate pass baaki, gaadi ka **Caller**, sabse
    purana upar), **👤 Caller-wise**, **TO-wise**, **Vehicle-wise**, **Day-wise**, **Society-wise**, **🔎 Check entries**, aur **⬇ CSV**.
    **⬇ CSV · 20** = sirf wahi list jo abhi khuli hai, utni hi lines (Pending kholo to sirf Pending, Search lagao to sirf woh).
    Excel me khul jaati hai.
    Milan **gaadi number + gate pass number** se hota hai (space / dash ka farak nahi padta). Wahi gate pass / TO number doosri
    gaadi ke saath ho to woh alag line hai, galti nahi. Isme sirf Search lagta hai.
    Caller ka naam **CALLING SHEET** ke "Caller Assigned" se aata hai (gaadi number se milan). Search me caller ka naam bhi daal sakte ho.
  - **🔎 Check entries (एंट्री जाँचें):** DISPATCH SHEET ki woh entry jo TO SHEET se gaadi + gate pass se nahi milti. Ye sirf
    TO SHEET list ke is tab me dikhti hai, dashboard par **laal patti nahi aati**. Ye baatein dikhata hai:
    **ek hi gaadi, ek gate pass 2 trip me**, **is gaadi ka gate pass TO SHEET me nahi**
    (galat type, ya TO SHEET me line abhi nahi chadhi), aur **gate pass khaali**. Doosri gaadi ke saath same gate pass / TO = sahi.
    - Ek gate pass 2 trip me ho to **jis trip ki society (aur warehouse) TO SHEET ki line se milti hai, wahi sahi** (ℹ️), doosri par ⚠.
      Card me trip ka "kahan se → kahan tak" aur TO SHEET wala bhi dikhta hai.
    - Doosri trip ka raasta, TO number aur samay bhi wahi ho to **"Same trip entered twice?"** (ek hi trip do baar chadhi):
      use ✎ Edit → Trip Status → CANCELLED karo.
    - **👉 Maybe ...** = TO SHEET me usi gaadi ki baaki line, **sirf usi society ki** (Hindi naam bhi milta hai: अरमरीकला = Armarikala,
      जगतरा फड = Jagtara). Doosri society ki line kabhi nahi batata. Pehle same TO number, phir same quantity, phir paas wali date.
      Maybe na aaye to gate pass paper (parchi) se dekho. **✎ Edit** se seedha sahi gate pass daal sakte ho.
  - **Pending - not dispatched** me sirf woh gate pass aata hai jiski **gaadi DISPATCH SHEET me hai hi nahi** (koi trip nahi chadhi).
    Agar trip chadh gayi par gate pass galat / khaali / dobara dala hai, to us trip ki "👉 Maybe" wali line Pending me nahi gini jaati.
  - **🚚 Vehicle in DISPATCH (गाड़ी चढ़ी, गेट पास नहीं):** jis gaadi ki trip DISPATCH me chadh chuki hai, uska baaki gate pass Pending me
    nahi, is alag list me aata hai (row 1 ke neeche **peeli patti**, tap karke kholo). Har line ke saath gaadi ki chadhi trips dikhti hain
    (trip no., date, Running / Completed, gate pass). Aksar matlab: agli trip ki entry baaki hai, ya kisi trip me gate pass galat dala hai.
    Hisaab: *TO SHEET = dispatch chadha + Pending + Vehicle in DISPATCH*. TO-wise / Vehicle-wise wali table me iska alag column hai.
  - **👤 Caller-wise (कॉलर: बाकी + मिसिंग):** har caller ka **⏳ Pending** (gaadi DISPATCH me nahi) aur **🚚 Missing dispatch**
    (gaadi chadhi, par ye gate pass kisi trip me nahi) **ek saath**: ginti + quintal, Total left, kitni gaadi, kitni entry hui.
    Sabse zyada baaki wala caller upar. Neeche har caller ke baaki gate pass ki list (gaadi, gate pass, TO, quintal, date, kahan se → kahan).
    Caller ke naam par tap karo = sirf uski list (dobara tap ya **✕ All callers** = sab). Dashboard par row 1 ke neeche **neeli patti**
    "👤 Caller-wise ..." se seedha khulta hai. **⬇ CSV** = Excel: upar caller-wise ginti (Total ke saath), phir har baaki gate pass ki line
    (naam chuna ho to sirf us caller ka).
  - Dispatch / Running / Completed box se list khulti hai to din ka filter **All days** ho jaata hai (box bhi sab din ka hai).
  - Naya `Code.gs` deploy na ho to TO SHEET wale box me "Needs the new Code.gs" likha aata hai. Caller ke liye bhi naya Code.gs chahiye
    (purane server par Caller column me "-" aata hai).
  - **Phone par:** har line ke 3 box ek saath chhote dikhte hain - sirf naam, badi ginti, quintal aur laal chetavni. Poori
    jaankari (MT, TO numbers ...) computer par ya box tap karke list me.
- **Longest running trips:** sabse der se chal rahi 5 trips. Jo trip chune hue ghante (6 / 12 / 24 / 48) se zyada
  der se chal rahi hai wo **laal hokar blink** karti hai. Running Vehicles tab ke upar laal dot bhi dikhta hai.
- **📅 Chune hue din ka hisaab (neeche):** Filters (Days / District / Society ...) ke hisaab se 8 box: Trips, Gate Passes,
  Quantity (quintal + MT), Bags, Completed, **Unloaded MT**, **Difference MT** (kami MT me, % aur kg), Hamali Pending.
  Report tab me bhi **Unloaded** aur **Difference MT** column aate hain.
- **Completed Trips tab:** sirf woh trip jinka **Parchi WT for Unloading** bhar diya gaya. Har trip ki puri hone ki
  tarikh-samay, gaadi, From → To, Loading, Unloading, **Difference** (kami ho to laal ⚠ aur %), trip me laga samay,
  driver, hamali bhugtan. Upar kul Loading / Unloading / Difference. Din ka filter yahan **trip khatam hone ki tarikh**
  se chalta hai (aaj = aaj puri hui trip). Naya sabse upar. CSV download bhi.
- **✎ Edit (admin):** Running, Completed aur All Trips me har trip ke aage **✎ Edit** button. Form me sheet ke saare box
  aate hain; badla hua box peela ho jaata hai aur **sirf badle box** sheet me jaate hain. Gaadi number, trip number,
  Sr No. aur sheet formula wale box nahi badalte. Parchi WT / Quantity badloge to Bags, MT aur Difference apne aap.
  Agar usi waqt kisi aur ne wahi box badal diya ho to save nahi hota, "Refresh karke phir karo" aata hai.
  Is ke liye naya `Code.gs` deploy hona zaroori hai (neeche "Lock aur Admin Edit").
- **Report tab:** Society, District, Warehouse, Vehicle, Driver … ke hisaab se total, aur CSV download.

## Unloading wajan (Parchi WT) - sheet ke column

Naya `Code.gs` deploy karne ke baad server DISPATCH SHEET ke aakhir me ye 4 column khud jod deta hai (sirf ek baar):
`PARCHI WT FOR UN`, `UN BAG`, `UN QTY IN MT`, `WT DIFFERENCE`. Inka naam mat badalna. Agar column khud banana chaho to
sheet me inhi naam se heading daal do; tab server dobara nahi banayega. `UN BAG` = loading wali bori (wahi ginti),
`WT DIFFERENCE` = Loading MT − Unloading MT (MT me). Jab tak ye column sheet me nahi hain, form me
Unloading ka hissa nahi dikhta (taaki wajan kahin kho na jaaye).

## Entry delete karna (admin)

**Pehle ek baar ye karna zaroori hai:** `apps-script/Code.gs` ko dobara Apps Script me paste karo (poora purana
code hata kar) → Save → **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. URL wahi
rahega. Jab tak ye nahi karoge, Delete dabane par "Delete needs the new server code" dikhega.
(Admin PIN `setAdminPin` se rakha hai to wo nahi badlega.)

Delete kaise karein:
1. Admin panel → **All Trips** ya **Running Vehicles** tab → upar **Search** me gaadi number likho
   (Days me "All days" chuno taaki purani entry bhi dikhe) → jis entry ko hatana hai uski line me **🗑 Delete**.
2. Box me trip ki detail dikhegi. Sahi entry hai, ye dekh lo.
3. **Delete password** daalo (`Code.gs` me `DELETE_PASSWORD` me likha hai), chaho to kaaran likho → **Delete**.

Suraksha:
- Password website ki kisi file me nahi hai, sirf Google ke server (Apps Script) me hai. GitHub par koi nahi dekh sakta.
- 10 baar galat password daalne par 10 minute ke liye delete band ho jaata hai.
- Delete hui entry DISPATCH SHEET se hat kar sheet ke **DELETE** tab me chali jaati hai (kab hati, kaaran ke saath).
  Admin panel ke kisi tab me wo nahi dikhti. Galti se hat jaaye to DELETE tab se row copy karke DISPATCH SHEET me wapas daal sakte ho.
  (Pehle ye chhupa hua "APP DELETED" tab tha; naya Code.gs use apne aap DELETE naam dekar dikha deta hai.)
- Entry app se bhi hat jaati hai: phone khulte ya refresh hote hi wo trip Running aur My Entries se hat jaati hai.
  Kisi phone se us trip ka update baad me aaye to wo sheet me nahi jaata, phone par "deleted by admin" dikhta hai.
- Agar beech me kisi ne wahi entry badal di ho, to delete nahi hoga aur "press Refresh" aayega. Refresh karke dobara karo.
- Password badalna ho: `Code.gs` me `DELETE_PASSWORD: '...'` badlo aur New version deploy karo. `''` (khali) karne par delete band.

## Saari entry hatakar naye sire se shuru (Fresh start)

Testing khatam hone par, asli kaam shuru karne se pehle ek baar:
1. Naya `Code.gs` Apps Script me paste karo → Save → **Deploy → Manage deployments → ✏️ Edit → New version → Deploy**.
2. Apps Script me upar function ki list se **freshStart** chuno → **▶ Run** (pehli baar Google permission maange to Allow).
3. Neeche "Execution log" me likha aayega: kitni entry hati aur backup copy ka link.

Isse kya hota hai:
- Sabse pehle poori Google Sheet ki ek **BACKUP copy** aapki Google Drive me banti hai (naam me "BACKUP before fresh start" aur
  tareekh). Copy na ban paaye to kuch nahi hatta. Purana data chahiye to wahi copy kholo.
- DISPATCH SHEET ki saari entry saaf. Row 1 ki heading, rang aur dropdown waise hi rehte hain.
- DELETE tab aur APP LOG khaali (heading rehti hai). Attendance aur CALLING SHEET ko ye nahi chhoota.
- Trip number phir har gaadi ke liye **0001** se (jaise BE090001), Sr No. 1 se.
- Har phone agli baar app khulte hi apni purani "My Entries" list aur purana trip number saaf kar deta hai.

## Speed

- Har request me Google ka apna 2 second lagta hai, ise koi kam nahi kar sakta. Isliye app sab kuch pehle phone me
  rakhta hai: SAVE turant hota hai, list purani wali turant dikhti hai aur peeche se nayi aati hai.
- Server sheet ka hissa 60 second yaad rakhta hai: kai phone ek saath kholein to sheet baar-baar nahi padhi jaati.
  Koi entry, update ya delete hote hi ye yaad mit jaati hai, isliye purana data nahi dikhta.
- Admin panel ka font peeche se aata hai, isliye page turant khul jaata hai.

## Kuch zaroori baatein

- **Formula wale column**: sheet ki row 2 me jis column me formula hai (jaise BAG, QTY IN MT),
  app usme kuch nahi likhta, aur nayi row me wahi formula upar se copy kar deta hai. Bags aur MT box
  form me Quantity se apne aap bhar jaate hain (sirf dikhane ke liye), baaki formula box me "Auto from sheet formula" likha dikhega.
- **Double entry nahi hogi**: net beech me toot jaye aur entry dobara jaye, to bhi sheet me ek hi
  row banti hai. Iske liye sheet me ek chhupa hua tab `APP LOG` apne aap banta hai. Use mat mitana.
- **Trip Number**: har gaadi ka alag, apne aap: CG08BE0911 -> BE090001, BE090002 ... Ek number kabhi dobara nahi milta
  (trip delete ho jaye tab bhi nahi). Purani DT00001 jaisi trips waisi hi rehti hain. Gaadi number ajeeb ho (jaise
  CG08BE0911 jaisa na ho) to DT wala number milta hai. Do gaadiyon ka code same bane (jaise BE0911 aur BE0955 dono BE09)
  to dono ki ginti ek saath chalti hai, number phir bhi kabhi double nahi hota. Sr No. bhi apne aap.
- **From / To suggestion**: sirf sheet ke tab **SOSAYATI NAME** ke naam aate hain (ab English me). Usme do column hain:
  **Procurement Centre (FROM)** = society aur **Collection Centre (TO)** = warehouse (ek line = ye society is warehouse me jaati hai).
  Dispatch sheet me pehle bhare purane naam (jaise KAUWGONDI ya Hindi naam) ab suggestion me nahi aate.
  "From" box me society chuno: uska ek hi warehouse ho to "To" apne aap bhar jaata hai; do ya zyada hon to neeche
  unki chip dikhti hai, tap karke chuno. Nayi society ya warehouse jodna ho to bas us tab me nayi line likh do.
  Spelling thodi alag ho to bhi naam milta hai: "kuwagondi" likhoge to "Kuagondi" aata hai (Hindi me likhoge to bhi).
  Poora naam likh kar box chhodoge aur tab me ek hi naam milta ho, to wo apne aap tab wali spelling ban jaata hai.
  Sheet me naam CAPITAL me jaata hai (jaise KUAGONDI), pehle jaisa.
  List 30 minute yaad rehti hai; turant chahiye to Apps Script me `clearCache` Run karo.

- **Dropdown**: sheet me TRIP STATUS, VEHICLE STATUS ya HAMALI PAYMENT STATUS par dropdown
  (data validation) laga ho to app wahi options dikhata hai.
- Naya column sheet me jodoge to app me uska box apne aap aa jayega (pehli row me naam hona chahiye).
- App kholne par driver/gaadi ki nayi list aati hai (server par list 10 minute tak yaad rehti hai).
  Attendance badli aur turant chahiye to Apps Script me `clearCache` Run karo.

## Code badla to (Apps Script)

Apps Script me code badalne ke baad: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
URL wahi rehta hai, config.js badalna nahi padta.

Admin PIN baad me badalna ho: Apps Script me `setAdminPin` function me naya PIN likho, Run karo
(isme naya deploy nahi chahiye).

Website ki file (index.html, admin.html) badli to GitHub par dobara upload karo aur `sw.js` me
`dd-v1` ko `dd-v2` kar do, taaki phones nayi file le lein. Phone par 2 baar app kholne par naya
version aata hai.

## Dikkat aaye to

| Kya dikha | Kya karo |
|---|---|
| "Setup baaki hai" | config.js me URL nahi hai, ya purani file cache me hai. URL daalo, page 2 baar reload karo |
| "Server se sahi jawab nahi aaya" | Deploy me "Who has access" **Anyone** rakho, naya version deploy karo |
| "Tab nahi mila: DISPATCH SHEET" | Tab ka naam sheet me bilkul same hona chahiye (CONFIG me badal sakte ho) |
| "Attendance sheet: ..." | Jis Google account se script deploy kiya, us account ke paas attendance sheet kholne ki permission honi chahiye |
| Entry "⏳ Waiting" me ruki hai | Net check karo. Completed → "Send now" |
| "Trip completed - locked" | Puri hui trip entry app se nahi badalti. Admin panel → ✎ Edit. Atki entry ko 🗑 Delete karo |
| Admin Edit par "Server is old" | Naya `Code.gs` paste karke New version deploy karo |
| Admin "Wrong PIN" | Code.gs me ADMIN_PIN dekho. 15 baar galat PIN par 10 minute ke liye band ho jaata hai |

## TO SHEET se Gate Pass suggestion (naya Code.gs zaroori)

Server `TO SHEET` tab padhta hai (CONFIG me `TO_TAB`). Heading wali row pehli 15 row me kahin bhi ho sakti hai; usme
**Vehicle Number**, **Gate Pass Number**, **TO Number** aur **Estimated Qty (Qtl)** column chahiye (Entry Date ho to wo bhi
chip par dikhta hai). Jo **gaadi + gate pass** DISPATCH SHEET me pehle se hai, wo usi gaadi ke suggestion me nahi
aata. Wahi gate pass doosri gaadi ki TO SHEET line me ho to us gaadi ke liye suggestion me aata rehta hai. Ek baar me sabse nayi 300 baaki gate pass phone par jaati hain (`TO_MAX`). Iske liye naya `Code.gs` paste karke
**New version** deploy karo (apna asli `ADMIN_PIN` aur delete password wapas daalna mat bhoolna).

## Lock aur Admin Edit (naya Code.gs zaroori)

Puri hui trip ka lock aur admin ka ✎ Edit server (Apps Script) me bhi hai. Iske liye `apps-script/Code.gs`
ko Apps Script me paste karo → Save → **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
Paste karte waqt apna asli `ADMIN_PIN` aur delete password wapas daalna mat bhoolna.
Deploy na karo to bhi entry app me lock chalega, bas admin ka ✎ Edit "Server is old" bolega.

## Server message English me (jab time mile)

Website ke saare button aur message ab English me hain, saath me bracket me Hindi. Apps Script
(`Code.gs`) ke kuch error message bhi English (हिंदी) kar diye hain. Ye tabhi dikhenge jab
`apps-script/Code.gs` ko dobara Apps Script me paste karke **Deploy → Manage deployments → ✏️ →
Version: New version → Deploy** karoge. Na karo to bhi app theek chalega, bas kuch rare error Hinglish me dikhenge.
Dhyan rahe: paste karte waqt apna asli `ADMIN_PIN` wapas daalna mat bhoolna.

**Bags aur MT ka formula:** sheet ke `BAG` aur `QTY IN MT` column me abhi formula hai, isliye sheet me wahi
value jaati hai jo sheet ka formula banata hai. Entry form aur admin dono `Bags = Quantity × 2.5` aur
`MT = Quantity ÷ 10` maante hain. Agar sheet ka formula kuch aur hai, to sheet me formula badal do
(row 2 me, jaise `=J2*2.5` aur `=J2/10`, J ki jagah QTY wala column).
