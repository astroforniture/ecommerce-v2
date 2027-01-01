-- Bonifica encoding U+FFFD sui prodotti inseriti nelle migration 107-114.
-- Testi ripristinati in UTF-8: accenti e simboli tipografici.

update public.products
set
  description = 'Carrello saliscale pieghevole in acciaio, leggero e compatto (peso: 4,1 kg). Dotato di 6 ruote per scale da 10 cm (4") e pedana in alluminio da 38,5 × 28 cm. Dimensioni aperto: 100 × 50,5 × 42 cm. Ingombro da chiuso: 73 × 50 × 11,5 cm. Portata massima: 70 kg. Fornito da assemblare.',
  name = 'Carrello pieghevole per scale - 100 x 50,5 x 42 cm - portata massima 70 kg - acciaio - X-Robust'
where sku = '101094';

update public.products
set
  description = 'Jeans da lavoro 5 tasche Slim-Fit in tessuto elasticizzato, dotati di tascone laterale, tasca porta metro, fettuccia porta martello, chiusura con zip e nastro rosso/reflex sul passante tubolare posteriore. Prodotto su ordinazione non annullabile, taglie da S a 3XL.',
  name = 'Jeans da lavoro Jam - blu chiaro - U-Power'
where sku = '101201';

update public.products
set
  description = 'Pantaloni cargo Slim-Fit in tessuto TC stretch con rinforzi in poly-oxford sulle tasche laterali, ginocchia preformate, elastico in vita e carré posteriore accentuato per proteggere la zona lombare. Completi di due tasche anteriori, due ampie tasche laterali multifunzionali, due tasche posteriori (una con pattina e una con velcro), nastro rosso/reflex sul passante tubolare posteriore, triple cuciture e chiusura centrale con zip e bottone antigraffio. Ideali per agricoltori, installatori, magazzinieri e muratori. Prodotto su ordinazione non annullabile, taglie da S a 3XL.',
  name = 'Pantaloni cargo Crazy - blu - U-Power'
where sku = '101211';

update public.products
set
  description = 'Pantaloni cargo Slim-Fit in tessuto TC stretch con rinforzi in poly-oxford sulle tasche laterali, ginocchia preformate, elastico in vita e carré posteriore accentuato per proteggere la zona lombare. Completi di due tasche anteriori, due ampie tasche laterali multifunzionali, due tasche posteriori (una con pattina e una con velcro), nastro rosso/reflex sul passante tubolare posteriore, triple cuciture e chiusura centrale con zip e bottone antigraffio. Ideali per agricoltori, installatori, magazzinieri e muratori. Su ordinazione, taglie da S a 3XL.',
  name = 'Pantaloni cargo Crazy - grigio scuro - U-Power'
where sku = '101216';

update public.products
set
  description = 'Piumino da lavoro 2 in 1 antivento e idrorepellente contro la pioggia leggera, con rivestimento in PU traspirante e maniche removibili per adattarsi facilmente alle variazioni di temperatura. Prodotto su ordinazione non annullabile, taglie da S a 3XL.',
  name = 'Piumino 2 in 1 Randers2 - blu - Deltaplus'
where sku = '101482';

update public.products
set
  description = 'Scarpa antinfortunistica bassa e metal free con tomaia in Putek Plus ad alta resistenza all’abrasione e puntalino di rinforzo in PU. Puntale AirToe Composite (circa 50 g), sistema antiperforazione Save & Flex PLUS, fodera traspirante WingTex, sottopiede lavabile e antibatterico New ErgoDry e suola in PU compatto con isolamento dal freddo (fino a -10 °C). Classe di protezione: S3S CI FO SR. Ideale per ambienti freddi e umidi (logistica, officina, elettricisti, falegnami e industria).',
  name = 'Calzatura di sicurezza Jackson S3 - Putek Plus/PU - nero - U-Power'
where sku = '101599';

update public.products
set
  description = 'Scarpa antinfortunistica unisex traspirante e metal free, con tomaia in pelle scamosciata forata e puntalino di rinforzo in poliuretano. Sistema antiperforazione Save & Flex PLUS, fodera a tunnel d’aria WingTex, sottopiede anatomico lavabile e antibatterico. Antiscivolo, antiabrasione, antiolio e antistatica. Ideale per artigiani, elettricisti, falegnami, logistica e industria meccanica. Certificazione: EN ISO 20345:2022. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Taylor S1P S - pelle scamosciata - nero/verde - U-Power'
where sku = '101624';

update public.products
set
  description = 'Scarpa antinfortunistica bassa e confortevole con tomaia in nylon traspirante e microfibra scamosciata, copripuntale di rinforzo in PU e fodera interna in morbida pelle di vitello bianca. Completa di puntale AirToe Aluminium, sistema antiperforazione tessile Save & Flex PLUS, suola antiscivolo e tecnologia Infinergy® che restituisce oltre il 55% di energia ad ogni passo. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Egon S1P - nylon/pelle scamosciata - nero/verde - U-Power'
where sku = '101639';

update public.products
set
  description = 'Scarpa da lavoro metal free con tomaia in pelle scamosciata forata, inserti in mesh e fodera traspirante WingTex. Il sottopiede WOW2 con inserto antifatica favorisce una migliore distribuzione del peso e riduce lo stress posturale. Completa di puntale AirToe Composite, soletta antiforo Save & Flex PLUS e suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Denver S1P - pelle scamosciata/mesh - nero/verde - U-Power'
where sku = '101654';

update public.products
set
  description = 'Scarpa professionale antistatica (ESD) con tomaia traspirante per regolare umidità e temperatura. Dotata di plantare antistatico rimovibile ad alto assorbimento urti su tallone e avampiede e suola in gomma con tecnologia Oxytraction, certificata antiscivolo SRC (SRA+SRB) anche su superfici bagnate in acciaio e ceramica. Certificazione CE.',
  name = 'Calzatura Juno - nero - Safety Jogger'
where sku = '101695';

update public.products
set
  description = 'Scarpa antinfortunistica bassa ESD e antiscivolo realizzata con maglia riciclata. Dotata di puntale in acciaio, lamina antiperforazione in acciaio inox e plantare interno rimovibile in schiuma per un comfort duraturo. Certificazione: EN ISO 20345:2022 (S1P).',
  name = 'Calzatura bassa da lavoro Ecofitz S1P LOW - maglia riciclata - nero - Safety Jogger'
where sku = '102146';

update public.products
set
  description = 'Scarpa da lavoro robusta e totalmente metal free, ideale per condizioni impegnative. Tomaia in Putek Hexagon idrorepellente, traspirante e resistente all’abrasione. Puntale Fibertoe, sottopiede antiforo ultraleggero e suola in EVA/gomma nera ad elevato grip su superfici scivolose. Taglie: 35–48. Classe di protezione: S3S CI HI HRO FO SR (ESD). Certificazione: EN ISO 20345:2022+A1:2024.',
  name = 'Calzatura di sicurezza Mitch Red Ego S3S ESD - nero/verde - U-Power'
where sku = '103324';

update public.products
set
  description = 'Sabot antinfortunistico in microfibra pensato per il settore agroalimentare, ho.re.ca. e produzione. Dotato di cinturino regolabile e removibile con chiusura a velcro (senza lacci), suola a doppia densità leggera e ad alta aderenza, puntale in acciaio inox e soletta estraibile lavabile. Superficie liscia per una pulizia quotidiana rapida. Peso: 485 g per scarpa. Taglie: 35–48. Protezione antistatica, urti e scivolamento. Certificazioni: CE, EN ISO 20345 (SB FO A E SR). Prodotto su ordinazione non annullabile.',
  name = 'Calzatura sabot Maubec 4 SB FO EA SR - microfibra - bianco - Deltaplus'
where sku = '103336';

update public.products
set
  description = 'Zoccolo professionale antistatico (ESD), idrorepellente e antibatterico. Leggero e flessibile, è pensato per offrire comfort e sicurezza negli ambienti umidi. Pratico da igienizzare: lavabile in lavatrice a 30°C e sterilizzabile chimicamente o ai raggi UV. Certificazioni: CE, ASTM F2892:2018, EN ISO 20347:2022.',
  name = 'Zoccolo Sonic - bianco - Safety Jogger'
where sku = '103518';

update public.products
set
  description = 'Sneaker da lavoro leggere e confortevoli, interamente metal free, con suola antiscivolo e plantare estraibile. Tomaia idrorepellente e fodera in mesh 3D traspirante; l’ampia calzata e l’assorbimento di energia nel tallone la rendono ideale per chi resta molte ore in piedi nei settori ristorazione, pulizie e medicale. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO 20347:2012. Prodotto su ordinazione non annullabile.',
  name = 'Sneaker basse Elis ESD SRC - bianco - Safety Jogger'
where sku = '103736';

update public.products
set
  description = 'Sneaker da lavoro leggere e confortevoli, interamente metal free, con suola antiscivolo e plantare estraibile. Tomaia idrorepellente e fodera in mesh 3D traspirante; l’ampia calzata e l’assorbimento di energia nel tallone la rendono ideale per chi resta molte ore in piedi nei settori ristorazione, pulizie e medicale. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO 20347:2012. Prodotto su ordinazione non annullabile.',
  name = 'Sneaker basse Elis ESD SRC - nero - Safety Jogger'
where sku = '103750';

update public.products
set
  description = 'Scarpa da lavoro robusta e interamente metal free con tomaia in Putek Hexagon idrorepellente, traspirante e ad alta resistenza all’abrasione. Dotata di puntale Fibertoe e sottopiede antiforo ultraleggero per protezione e comfort prolungato. Taglie: 35–48. Classe di protezione: S3S CI HI HRO FO SR (ESD).',
  name = 'Calzatura di sicurezza Stinger Red Ego S3S ESD - nero/azzurro - U-Power'
where sku = '103849';

update public.products
set
  description = 'Scarpa antinfortunistica totalmente metal free con tomaia in Putek Hexagon resistente all’abrasione e idrorepellente. Completa di puntale Fibertoe, sottopiede antiforo ultraleggero e suola stabile in EVA e gomma gialla. Taglie: 35–48. Classe di protezione: S3S HRO HI FO SR CI (ESD). Certificazione: EN ISO 20345:2022+A1:2024.',
  name = 'Calzatura di sicurezza Maverick Red Ego S3S ESD - nero/giallo - U-Power'
where sku = '104064';

update public.products
set
  description = 'Scarpa da lavoro slip-on ultraleggera e metal free, con lacci elastici, tomaia traspirante e plantare estraibile. La suola esterna resiste al calore (HRO), agli oli e ai carburanti. Ideale per logistica, settore medico e ristorazione. Taglie: 35–48. Certificazioni: CE, ESD, HRO, ASTM F2892:2018, EN ISO 20347:2022+A1:2024. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura Logan - nero - Safety Jogger'
where sku = '104077';

update public.products
set
  description = 'Zoccolo ortopedico antistatico (ESD) progettato per il massimo comfort e supporto posturale. Dotato di plantare ortopedico estraibile antibatterico (Neskrid) e tomaia traspirante che regola umidità e temperatura mantenendo il piede fresco. Calzatura vegana, ideale per i settori medico, ristorazione e pulizie, con ottima tenuta su superfici asciutte e molto scivolose. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO. Prodotto su ordinazione non annullabile.',
  name = 'Zoccolo ortopedico Dany - nero - Safety Jogger'
where sku = '104390';

update public.products
set
  description = 'Scarpa da lavoro bassa con tomaia traspirante e plantare estraibile, studiata per offrire leggerezza e praticità durante tutto il turno. Ideale per assemblaggio, logistica, settore medicale e ristorazione. Certificazioni: CE, EN ISO 20347:2022+A1:2024. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura bassa Atum OB - grigio chiaro - Safety Jogger'
where sku = '104446';

update public.products
set
  description = 'Scarpa antinfortunistica dal design ergonomico studiata per stabilità e comfort nella camminata. Dotata di assorbimento degli urti nel tallone, linguetta imbottita anti-pressione e suola a doppia densità. Protegge da urti, freddo, scivolamento e rischio antistatico. Certificazioni: CE, EN ISO 20345 (S3S CI WPA FO A E ESD SR — da confermare se S1PS o S3S).',
  name = 'Calzatura di sicurezza MARATONA S1PS SR - maglia/poliuretano - nero/giallo - Deltaplus'
where sku = '104528';

update public.products
set
  description = 'Giacca da lavoro in softshell mechanical stretch, traspirante, antivento e idrorepellente. Dispone di due pratiche tasche frontali con zip, cappuccio staccabile con cerniera per adattarsi al meteo, maniche preformate con inserti reflex sul gomito per migliorare la visibilità in condizioni di scarsa luce, coulisse e polsini regolabili. Certificazione: CE EN ISO 13688. Su ordinazione, taglie da S a 5XL.',
  name = 'Giacca da lavoro Kyra - nero - U-Power'
where sku = '104529';

update public.products
set
  description = 'Scarpa bassa antinfortunistica leggera con tomaia in pelle scamosciata e mesh in poliestere, linguetta imbottita anti-pressione e soletta estraibile preformata (poliestere su EVA) facile da lavare. Puntale in acciaio inox e suola in PU iniettato ad alta aderenza. Certificazioni: CE, EN ISO 20345 (S1P FO A E SR).',
  name = 'Calzatura di sicurezza Como2 S1P SR - pelle scamosciata/poliestere mesh - blu - Deltaplus'
where sku = '104754';

update public.products
set
  description = 'Carrello portatutto in metallo verniciato con tubolare di grande diametro per una maggiore robustezza. Equipaggiato con ruote pneumatiche (cod. ricambio 105526) e manopole in gomma con paracolpi. Dimensioni: 110 × 42 × 42 cm. Portata massima: 150 kg.',
  name = 'Carrello portatutto - portata 150 kg - 110 x 42 x 42 cm - Verdelook'
where sku = '105525';

update public.products
set
  description = 'Carrello portapacchi compatto a 6 ruote con pratico pulsante per lo sblocco della base e manico estensibile fino a 97,5 cm. Portata massima: 200 kg. Dimensioni da chiuso: 31,5 × 11,5 × 42,5 cm. Dimensioni aperto: 31,5 × 11,5 × 56 cm.',
  name = 'Carrello portapacchi - portata max 200 kg - Valex'
where sku = '105527';

update public.products
set
  description = 'Conta e dividi monete Euro a 8 cassetti con display LCD. I cassetti raccoglimonete sono sostituibili con 8 vaschette a tubo o convogliatore di monete. Funzioni integrate: Batch (imposta una quantità predefinita di monete e arresta il conteggio al raggiungimento), Report (visualizza a display i risultati suddivisi per taglio) e Print (stampa del report tramite stampante termica dedicata cod. 87185, optional). Dimensioni: 35,5 × 33 × 26,6 cm.',
  name = 'Conta monete CM022 - 35,5 x 33 x 26,6 cm - nero - HolenBurg',
  format = '35,5 × 33 × 26,6 cm'
where sku = '105536';

update public.products
set
  description = 'Pantalone da lavoro Slim-Fit in cotone elasticizzato, pensato per offrire comfort e libertà di movimento. Dotato di ginocchia preformate, elastico in vita con carré posteriore accentuato per una migliore protezione lombare, battitacco rinforzato anti-usura, fettuccia porta martello, triple cuciture e chiusura centrale con zip e bottone antigraffio. Include due tasche anteriori, due ampie tasche laterali multifunzionali e una tasca posteriore. Su ordinazione, taglie da S a 5XL.',
  name = 'Pantalone da lavoro Guapo - nero - U-Power'
where sku = '105593';

update public.products
set
  description = 'Pantaloni da lavoro invernali foderati, realizzati in resistente tessuto poliestere/cotone con rinforzi in poliestere oxford antiabrasione per unire calore, durata e comfort. Dotati di piping riflettente per una migliore visibilità, mezza vita elasticizzata con elastico interno antiscivolo, tasche porta ginocchiere con apertura superiore, 6 ampie tasche (di cui due laterali, una cargo di facile accesso, due posteriori una aperta e una con pattina), tasca porta metro, tasca porta chiavi e aggancio porta martello. Lunghezza delle gambe estendibile (da 31" a 33"). Lavabili in lavatrice a 60°C. Taglie: 44–64. Prodotto su ordinazione non annullabile.',
  name = 'Pantaloni da lavoro PW358 - foderati - nero - Portwest'
where sku = '105659';

update public.products
set
  description = 'Carrello portatutto Serena Group HT200 per scatole pesanti, casse e bagagli, utile in furgone o garage. Ha 2 ruote pneumatiche da Ø 26 cm. Misure: 47 × 47 × H 120 cm. Portata massima 200 kg. Certificazione TÜV-GS.',
  name = 'Carrello portatutto HT200 - 47 x 47 x 120 cm - portata massima 200 kg - Serena Group'
where sku = '71782';

update public.products
set
  description = 'Carrello portatutto Serena Group HT2101 in alluminio, pieghevole, con manico telescopico e pala richiudibile. Da chiuso è molto compatto; arriva già montato e pronto all’uso. Aperto misura 41 × 39 × H 110 cm; da chiuso 71,5 × 46 × 14,5 cm. Portata massima 90 kg. Certificazione TÜV-GS.',
  name = 'Carrello portatutto HT2101 - pieghevole - 110 x 39 x 41 cm - portata massima 90 kg - alluminio - Serena Group'
where sku = '71784';

update public.products
set
  description = 'Carrello a pianale in lamiera rinforzata con maniglia tubolare ripiegabile tramite comando a piede. Piano di carico rivestito in materiale antiscivolo con piattaforma bordata in gomma. Dotato di ruote in gomma piena (anteriori fisse e posteriori girevoli). Dimensioni: L 74 × P 48 × H 83 cm. Portata massima: 150 kg.',
  name = 'Carrello portatutto PZS150 - pieghevole - 74 x 48 x 83 cm - portata massima 150 kg - bianco/blu - Serena Group'
where sku = '71785';

update public.products
set
  description = 'Carrello portatutto in alluminio con doppio manico, ultraleggero, solido e molto maneggevole. Ideale per trasportare scatole, casse e bagagli. Dotato di ruote pneumatiche da 26 × 8,5 cm. Dimensioni: 47 × 47 × H 120 cm. Portata massima: 150 kg.',
  name = 'Carrello portatutto HT200A - 47 x 47 x 120 cm - portata massima 150 kg - alluminio - Serena Group'
where sku = '76423';

update public.products
set
  description = 'Conta e rileva banconote a singola denominazione (Euro o USD selezionabili a display) con caricamento posteriore e pannello touch screen. Controlli su fibre riflettenti, inchiostro magnetico, infrarossi, spessore, larghezza e filo metallico. Supporta modalità SORT MODE (verifica e conteggio pezzi per singolo taglio) e ONLY COUNT MODE (conteggio semplice di banconote, buoni pasto, ticket e biglietti), segnalando automaticamente banconote sovrapposte, tagliate, incomplete o passaggi multipli. Funzioni: Batch (con ripartenza automatica alla rimozione del mazzo), Add e Cur (selezione valuta). Dotata di porte RS232 e USB, schede di memoria potenziate e slot micro SD per aggiornamenti. Già aggiornata per le banconote in circolazione (per aggiornamenti futuri: micro SD cod. 80961 o cavetto cod. 73178). Dimensioni: 31,1 × 26,1 × 19,5 cm.',
  name = 'Conta/Verifica banconote HT2280 - 31,1 x 26,1 x 19,5 cm - nero - HolenBecky',
  format = '31,1 × 26,1 × 19,5 cm'
where sku = '77725';

update public.products
set
  description = 'Conta e verifica banconote Euro compatto dotato di 16 sensori a infrarossi e 2 testine magnetiche. Esegue controlli su inchiostro magnetico, infrarossi, immagine, filo di sicurezza, dimensioni (lunghezza e larghezza) e colore. Consente l’inserimento delle banconote in qualsiasi verso e orientamento, con allarme visivo e sonoro in caso di banconota sospetta. Report a display con quantità e taglio delle banconote verificate. Alimentazione a rete elettrica con predisposizione per batteria ricaricabile dedicata. Già aggiornato per le banconote in circolazione (per futuri aggiornamenti è disponibile il cavetto cod. 73179). Dimensioni: 11,7 × 13,6 × 7,1 cm.',
  name = 'Conta/verifica banconote Pixel S2 - 11,7 x 13,6 x 7,1 cm - nero - Iternet',
  format = '11,7 × 13,6 × 7,1 cm'
where sku = '85875';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea RedLion (art. RL20174 Yoda ESD) leggera e confortevole, con tomaia in morbida pelle nabuk naturale bottalato idrorepellente e soffietto in nylon imbottito. Puntale AirToe Aluminium, lamina antiperforazione tessile Save & Flex PLUS (no metal), fodera traspirante WingTex, sottopiede anatomico antibatterico Polysoft e intersuola in PU espanso con Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).',
  name = 'Calzatura di sicurezza Yoda S3 SRC Red Lion - pelle nabuk idrorepellente - grigio scuro/verde - U-Power'
where sku = '86358';

update public.products
set
  description = 'Scarpa antinfortunistica alta alla caviglia (linea Rock&Roll, art. RR10443 Texas UK RS) totalmente metal free, con tomaia in pelle grana mina idrorepellente e inserti in mesh traspirante. Dotata di puntale AirToe Composite, soletta antiperforazione Save & Flex PLUS, fodera traspirante WingTex, coprisottopiede anatomico antimicotico Action Dry e suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC). Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Texas UK S3 SRC Rock&Roll - pelle grana mina idrorepellente - nero - U-Power'
where sku = '86395';

update public.products
set
  description = 'Scarpa antinfortunistica bassa totalmente metal free (linea Rock&Roll, art. RR20443 Arizona UK) con tomaia in pelle grana mina idrorepellente e inserti in mesh traspirante. Dotata di puntale AirToe Composite, antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede anatomico antimicotico Action Dry e suola PU/PU antiscivolo, antiolio e antiabrasione. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 SRC). Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Arizona UK S3 SRC Rock&Roll - pelle grana mina idrorepellente - nero - U-Power'
where sku = '86406';

update public.products
set
  description = 'Scarpa antinfortunistica bassa RedLion (art. RL20346 Summer ESD) super leggera e traspirante, con tomaia in AirNet® e pelle scamosciata morbida. Puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS, fodera WingTex, sottopiede Polysoft® antibatterico e intersuola PU espanso con tecnologia Infinergy®. Suola in PU compatto antiolio, antiscivolo, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).',
  name = 'Calzatura di sicurezza Summer S1P SRC Red Lion - pelle scamosciata morbida - grigio/verde - U-Power'
where sku = '86447';

update public.products
set
  description = 'Scarpa antinfortunistica bassa totalmente metal free della linea Rock&Roll (art. RR20196 Brezza), con tomaia in morbida pelle scamosciata, aeratore laterale e inserti in mesh traspirante. Dotata di puntale AirToe Composite, soletta antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede anatomico Action Dry e suola PU/PU antiabrasione, antiolio, antiscivolo e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).',
  name = 'Calzatura di sicurezza Brezza S1P SRC Rock&Roll - pelle scamosciata morbida - grigio - U-Power'
where sku = '86475';

update public.products
set
  description = 'Conta e dividi monete Euro a 8 cassetti, silenziosa, veloce e intuitiva. Funzioni principali: Batch (arresto automatico al raggiungimento della quantità impostata; in modalità conteggio libero si arresta tramite tasto START/STOP), Report (riepilogo a display dei conteggi per taglio) e Print (stampa del report su stampante termica dedicata cod. 87185). Dimensioni: 35,5 × 33 × 26,6 cm.',
  name = 'Conta monete CM012 - 35,5 x 33 x 26,6 cm - nero - HolenBecky',
  format = '35,5 × 33 × 26,6 cm'
where sku = '87067';

update public.products
set
  description = 'Conta-rileva banconote di ultima generazione dal design compatto ed essenziale, con apertura laterale del coperchio superiore e display retroilluminato blu ad alta leggibilità anche in scarsa luce. Le schede elettroniche di nuova generazione ottimizzano le prestazioni riducendo usura, consumi e manutenzione per una maggiore affidabilità nel tempo. Dotato di slot esterno per micro SD card che semplifica aggiornamenti e raccolta dati, oltre ad aggiornamento via cavo ad alta velocità. Disponibile nei colori bianco o nero.',
  name = 'Conta/verifica banconote HT 7.0 - nero - Holenbecky',
  format = 'HT 7.0'
where sku = '88305';

update public.products
set
  description = 'Parka in poliestere rivestito in PVC studiato per freddo estremo (fino a -20°C), con cuciture impermeabili, chiusura zip anti-freddo sotto patta con bottoni a pressione e vita regolabile con elastico. Dotato di 4 tasche, fodera in taffetà di poliestere, cappuccio imbottito staccabile, polsini interni antivento a costine, strisce retroriflettenti decorative davanti e dietro e porta badge mobile incluso. Categoria DPI: 2. Certificazioni: CE, EN 342:2017 (0,273 m²·K/W (B) Icler, classe permeabilità aria 2, classe penetrazione acqua X) e EN ISO 13688:2013. Prodotto su ordinazione non annullabile.',
  name = 'Parka Helsinki2 per freddo estremo - poliestere - blu - Deltaplus'
where sku = '88813';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea RedLion (art. RL20356 Strong ESD) leggera e traspirante, con tomaia in Putek Plus ad elevata resistenza all’abrasione e soffietto in nylon imbottito. Puntale AirToe® Aluminium, soletta antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con tecnologia Infinergy®. Suola PU/PU e tacco polifunzionale per aderenza e stabilità. Calzata Natural Confort 11 Mondopoint. Certificazione: EN ISO 20345:2011 (S3 CI SRC).',
  name = 'Calzatura di sicurezza Strong S3 - Putek Plus idrorepellente - grigio/verde scuro - U-Power'
where sku = '89714';

update public.products
set
  description = 'Scarpa antinfortunistica alta linea RedLion (art. RL10023 Infinity ESD) traspirante e idrorepellente, con tomaia in morbida pelle nabuk naturale bottalato e collarino "no stress". Puntale AirToe® Aluminium, lamina antiperforazione tessile Save & Flex PLUS (no metal), fodera traspirante WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con tecnologia Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).',
  name = 'Calzatura di sicurezza Infinity S3 - pelle nabuk naturale - grigio - U-Power'
where sku = '89726';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea RedLion (art. RL20023 Kick ESD) leggera, traspirante e idrorepellente, con tomaia in morbida pelle nabuk naturale bottalato e soffietto in nylon imbottito. Puntale AirToe® Aluminium, soletta antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).',
  name = 'Calzatura di sicurezza Kick S3 - pelle nabuk naturale - grigio - U-Power'
where sku = '89736';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea RedLion (art. RL20036 Point ESD) leggera e traspirante, con tomaia in nylon e pelle scamosciata. Puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con sistema Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P CI SRC). Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Point S1P SRC - nylon/pelle scamosciata - grigio/verde - U-Power'
where sku = '89784';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea RedLion (art. RL20386 Yellow ESD) leggera e traspirante, con tomaia in nylon e pelle scamosciata. Dotata di puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola PU espanso con tecnologia Infinergy®. Suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).',
  name = 'Calzatura di sicurezza Yellow S1P SRC - nylon/pelle scamosciata - grigio/giallo - U-Power'
where sku = '89797';

update public.products
set
  description = 'Conta e verifica banconote miste professionale a caricamento anteriore (avancarica), con sensori di immagine CIS (rosso e verde) e IR ad alta risoluzione e testina magnetica ad elevate prestazioni per il controllo del filo di sicurezza (prima e seconda generazione). La modalità MIX VALUTA gestisce banconote miste per taglio e valuta. Coperchio superiore ad apertura facilitata. Funzioni principali: Batch, Add (somma di conteggi consecutivi), Rep (dettaglio per taglio e valore) e Prt (stampa report e valorizzazione tramite stampante termica cod. 87185 / cod. 04860). Software aggiornabile. Alimentazione a rete elettrica (cavo incluso). Dimensioni: 263 × 268 × 255 mm.',
  name = 'Conta/verifica/valorizza banconote miste HT3000 - Holenburg Iternet',
  format = '263 × 268 × 255 mm'
where sku = '90290';

update public.products
set
  description = 'Scarpa antinfortunistica con tomaia in pelle crosta pigmentata, fodera in poliammide mesh e soletta estraibile preformata in poliestere su EVA. Suola in PU a doppia densità antiscivolo, puntale resistente agli urti e protezione antistatica. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Jet3 S1P SRC - pelle crosta pigmentata - nero - Deltaplus'
where sku = '90986';

update public.products
set
  description = 'Scarpa antinfortunistica bassa con tomaia in pelle scamosciata perforata, fodera in poliammide assorbente e soletta estraibile (poliammide su EVA). Dotata di puntale di sicurezza in acciaio inox e suola iniettata in PU a doppia densità. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011.',
  name = 'Calzatura di sicurezza Rimini 4 S1P SRC - pelle scamosciata perforata - blu/arancio - Deltaplus'
where sku = '91521';

update public.products
set
  description = 'Carrello leggero X-Robust in acciaio verniciato blu, con ruote rigide. Pensato per piccoli trasporti domestici fino a 80 kg. Misure: 100 × 38 × 48 cm. Ruota di ricambio codice 91870. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto leggero - con ruota rigida - portata max 80 kg - X-Robust'
where sku = '91869';

update public.products
set
  description = 'Carrello universale X-Robust in acciaio verniciato blu, con manopole dotate di paracolpi e ruote pneumatiche. Adatto a carichi fino a 200 kg. Misure: 110 × 47 × 48 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto universale - con ruota pneumatica - portata max 200 kg - X-Robust'
where sku = '91871';

update public.products
set
  description = 'Carrello X-Robust per grandi volumi in acciaio verniciato blu, con pedana ribaltabile, manopole con paracolpi e ruote pneumatiche. Portata massima 250 kg. Misure: 116 × 55 × 68 cm. Ruota di ricambio codice 91874. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto grandi volumi - con ruota pneumatica - portata max 250 kg - X-Robust'
where sku = '91873';

update public.products
set
  description = 'Carrello saliscale X-Robust in acciaio verniciato blu, con sistema rotante a 6 ruote (tris) per superare i gradini. Portata massima 120 kg. Misure: 130 × 50 × 57 cm. Ruota di ricambio codice 91876. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto scale - con ruota tris - portata max 120 kg - X-Robust'
where sku = '91875';

update public.products
set
  description = 'Carrello da trasporto leggero X-Robust Robustus, con telaio in acciaio rinforzato e verniciatura gialla. Le manopole hanno paracolpi e le ruote sono rigide, per spostamenti fino a 200 kg. Misure: 110 × 46 × 56 cm. La ruota di ricambio è il codice 91880. Uso previsto: esclusivamente domestico, non idoneo all’uso pubblico.',
  name = 'Carrello trasporto leggero Robustus - portata max 200 kg - X-Robust'
where sku = '91879';

update public.products
set
  description = 'Carrello universale X-Robust Robustus in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche per uno scorrimento più agevole. Portata massima 300 kg. Misure: 120 × 48 × 61 cm. Ruota di ricambio codice 91882. Destinato solo a uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto universale Robustus - portata max 300 kg - X-Robust'
where sku = '91881';

update public.products
set
  description = 'Carrello X-Robust Robustus per carichi voluminosi, in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche. Portata fino a 300 kg. Ingombro: L 56 × P 17 × H 110 cm, con pala da 50 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto grandi volumi Robustus - portata max 300 kg - 56 x 17 x 110 cm - acciaio verniciato - giallo - X-Robust'
where sku = '91883';

update public.products
set
  description = 'Carrello saliscale X-Robust Robustus in acciaio rinforzato verniciato giallo, con supporto rotante a 6 ruote per salire e scendere i gradini. Portata massima 250 kg. Misure: 123 × 68 × 53 cm. Ruota di ricambio codice 92136. Solo uso domestico, non adatto all’uso pubblico.',
  name = 'Carrello trasporto Robustus - per scale - portata max 250 kg - X-Robust'
where sku = '91885';

update public.products
set
  description = 'Carrello a pianale in lamiera rinforzata verniciata blu con una sponda in acciaio, progettato per carichi pesanti fino a 500 kg. Dotato di 4 ruote (2 fisse e 2 girevoli). Peso: 38 kg. Dimensioni: 90 × 60 × 121 cm (dimensioni imballo: 13 × 128 × 64 cm). Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.',
  name = 'Carrello trasporto piatto Robustus - portata max 500 kg - X-Robust'
where sku = '91888';

update public.products
set
  description = 'Stivale antinfortunistico pensato per l’industria agroalimentare, con tomaia in PVC verde/nero, fodera in poliestere, protezione dei malleoli e aletta di scalzata. Dotato di puntale in acciaio inox, suola antiperforazione in PVC e battistrada nitrile carrarmato. Categoria DPI: 2. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011 (S5 SRA). Prodotto su ordinazione non annullabile.',
  name = 'Stivali di sicurezza Bronze2 S5 SRA - verde - Deltaplus'
where sku = '92234';

update public.products
set
  description = 'Scarpa antinfortunistica bassa linea Red 360 (S1P SRC ESD) con tomaia in nylon traspirante e pelle scamosciata, collarino in fibra Lycra® e tallonetta anti-shock. Dotata di puntale AirToe Aluminium, antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede WOW e intersuola PU/PU con tecnologia Infinergy®. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Ryder S1P SRC ESD Red 360 - bassa - U-Power'
where sku = '94182';

update public.products
set
  description = 'Pantalone da lavoro Slim-Fit in tessuto tecnico U-4 (U-Power 4-way stretch), idrorepellente, traspirante, morbido sulla pelle e ad asciugatura rapida. Dotato di elastico in vita con regolazione a scomparsa, carré posteriore accentuato per proteggere la zona lombare e nastro reflex sul passante tubolare posteriore. Dispone di due ampie tasche anteriori, tasca laterale multifunzionale porta utensili con porta badge a scomparsa, due tasche con zip (sul tascone laterale e sulla tasca frontale destra), due tasche posteriori (una con pattina e una con velcro) e battitacco rinforzato in Polyoxford 600D. Triple cuciture, bottone antigraffio e zip YKK. Composizione: 86% nylon, 14% spandex (140 g/mq). Taglie: XS–5XL. Prodotto su ordinazione non annullabile.',
  name = 'Pantalone da lavoro World - nero - U-Power'
where sku = '94208';

update public.products
set
  description = 'Giacca ibrida idrorepellente, traspirante e antivento, pensata per chi lavora in modo dinamico in ambienti freddi o temperati senza rinunciare alla libertà di movimento. Dotata di chiusura centrale con zip impermeabile, cappuccio fisso regolabile, polsini elasticizzati e piumino trapuntato con tecnologia seamless. Fodera interna in nylon e micropile con stampa serigrafica. Completa di due ampie tasche frontali con zip fluo, tasca sul petto con zip impermeabile, due ampie tasche interne, fondo sagomato, piping fluo sulla schiena e logo U-Power tono su tono. Composizione: busto e maniche in 96% poliestere / 4% spandex con membrana TPU (320 g/mq); petto, spalle e cappuccio in 100% nylon 20D. Taglie: S–4XL. Prodotto su ordinazione non annullabile.',
  name = 'Giacca ibrida Spock - idrorepellente - nero/giallo - U-Power'
where sku = '94220';

update public.products
set
  description = 'Scarpa antinfortunistica bassa idrorepellente (linea RedLeve, S3 SRC CI ESD) con tomaia in morbida microfibra effetto nabuk e suola in PU di nuova generazione ultraleggera con protezione dal freddo. Completa di puntale AirToe® Aluminium (circa 54 g), sottopiede antiforo tessile leggero, fodera traspirante WingTex e soletta anatomica U-Power Original. Adatta a uomo e donna nei settori logistica, trasporti, elettricisti, falegnami e artigiani. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Ben - S3 SRC CI ESD RedLeve - nero - U-Power'
where sku = '97663';

update public.products
set
  description = 'Scarpa antinfortunistica ultraleggera (linea RedLeve, S3 SRC CI ESD) con tomaia in Putek Star idrorepellente, traspirante e resistente all’abrasione, e film protettivo in punta. Dotata di puntale AirToe® Aluminium, sottopiede antiforo tessile leggero, suola in PU di nuova generazione isolante dal freddo, fodera WingTex e sottopiede anatomico antibatterico U-Power Original. Ideale per artigiani, elettricisti, falegnami, magazzinieri e logistica.',
  name = 'Calzatura di sicurezza Matt - S3 SRC CI ESD RedLeve - nero/giallo - U-Power'
where sku = '97694';

update public.products
set
  description = 'Scarpa antinfortunistica da donna ultraleggera (linea RedLeve, S1PS FO SR ESD) con tomaia in nylon ultra-traspirante, dettagli rosa e film anti-abrasione sulla punta. Dotata di puntale AirToe® Aluminium, sottopiede antiforo leggero, suola in PU di nuova generazione, soletta anatomica U-Power Original e fodera WingTex a tunnel d’aria. Ideale in ambienti asciutti per magazzino, logistica, elettricisti, falegnami e artigiani. Prodotto su ordinazione non annullabile.',
  name = 'Calzatura di sicurezza Michelle - S1PS FO SR ESD RedLeve - nero/rosa - U-Power'
where sku = '97705';

update public.products
set
  description = 'Scarpa antinfortunistica estiva ultraleggera (classe S1PS FO SR ESD) con tomaia in nylon traspirante e protezione anti-abrasione in punta. Integra puntale AirToe® Aluminium, soletta antiperforazione leggera, sottopiede anatomico U-Power Original antibatterico, fodera traspirante WingTex e suola in mescola PU di nuova generazione antiscivolo, antiolio e antistatica. Ideale per magazzinieri, logistica, elettricisti, falegnami e artigiani.',
  name = 'Calzatura di sicurezza Bruce - S1PS FO SR ESD - nero/arancione - U-Power'
where sku = '97716';

update public.products
set
  description = 'Giacca invernale tecnica e idrorepellente con imbottitura in grafene, leggera e resistente, progettata per distribuire il calore in modo uniforme. Dotata di cappuccio fisso regolabile con coulisse, zip centrale, collo interno in morbido microfleece, fondo regolabile e polsini con velcro e polsino antivento interno con foro passa-pollice. Multitasche: due scaldamani con fori di drenaggio, due tasche verticali frontali, una tasca verticale sul petto (tutte con zip) e due ampie tasche interne (una con cerniera). Bande e loghi reflective (U-Power sul petto e U-Supremacy sulla schiena). Apertura interna posteriore per agevolare personalizzazioni con stampe o ricami. Ideale per logistica, edilizia, industria, artigiani, elettricisti, idraulici e agricoltura. Prodotto su ordinazione non annullabile.',
  name = 'Giacca Wink - idrorepellente - nero/giallo - U-Power'
where sku = '98079';

update public.products
set
  description = 'Carrello saliscale professionale in tubo di acciaio verniciato grigio (RAL 9022) con pala gialla (RAL 1028). Equipaggiato con 6 ruote da 15 cm in gomma piena con cuscinetti. Portata massima: 280 kg su piano (200 kg su scala). Dimensioni: L 50 × P 40 × H 132 cm. Fornito già montato.',
  name = 'Carrello saliscale - 50 x 40 x 132 cm - max 280 kg - acciaio - grigio/giallo - Tecnotelai'
where sku = '99063';
