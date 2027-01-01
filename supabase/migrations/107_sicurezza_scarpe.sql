-- Sicurezza / sottocategoria Scarpe (25 calzature). Prezzi imponibili già maggiorati.

with parent as (
  select id from public.office_catalog_categories where slug = 'sicurezza'
)
insert into public.office_catalog_categories (name, slug, listing_path, cover_image_url, parent_id, sort_order, is_active)
select
  'Scarpe',
  'sicurezza-scarpe',
  '/office-products?category=Sicurezza&subcategory=Scarpe',
  'https://odmultimedia.eu/immagini/MD/101645.jpg',
  parent.id,
  90,
  true
from parent
on conflict (slug) do update set
  name = excluded.name,
  listing_path = excluded.listing_path,
  cover_image_url = excluded.cover_image_url,
  parent_id = excluded.parent_id,
  sort_order = excluded.sort_order,
  is_active = true,
  updated_at = now();

with rows(sku, name, brand, price, image_url, variants, description) as (
  values
    (
      '103518',
      'Zoccolo Sonic - bianco - Safety Jogger',
      'Safety Jogger',
      23.23::numeric,
      'https://odmultimedia.eu/immagini/MD/103518.jpg',
      null::jsonb,
      $d$Zoccolo professionale antistatico (ESD), idrorepellente e antibatterico. Leggero e flessibile, è pensato per offrire comfort e sicurezza negli ambienti umidi. Pratico da igienizzare: lavabile in lavatrice a 30°C e sterilizzabile chimicamente o ai raggi UV. Certificazioni: CE, ASTM F2892:2018, EN ISO 20347:2022.$d$
    ),
    (
      '104390',
      'Zoccolo ortopedico Dany - nero - Safety Jogger',
      'Safety Jogger',
      44.92::numeric,
      'https://odmultimedia.eu/immagini/MD/104390.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104390_2.jpg"]}'::jsonb,
      $d$Zoccolo ortopedico antistatico (ESD) progettato per il massimo comfort e supporto posturale. Dotato di plantare ortopedico estraibile antibatterico (Neskrid) e tomaia traspirante che regola umidità e temperatura mantenendo il piede fresco. Calzatura vegana, ideale per i settori medico, ristorazione e pulizie, con ottima tenuta su superfici asciutte e molto scivolose. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '103336',
      'Calzatura sabot Maubec 4 SB FO EA SR - microfibra - bianco - Deltaplus',
      'Deltaplus',
      45.97::numeric,
      'https://odmultimedia.eu/immagini/MD/103336.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/103336_2.jpg"]}'::jsonb,
      $d$Sabot antinfortunistico in microfibra pensato per il settore agroalimentare, ho.re.ca. e produzione. Dotato di cinturino regolabile e removibile con chiusura a velcro (senza lacci), suola a doppia densità leggera e ad alta aderenza, puntale in acciaio inox e soletta estraibile lavabile. Superficie liscia per una pulizia quotidiana rapida. Peso: 485 g per scarpa. Taglie: 35–48. Protezione antistatica, urti e scivolamento. Certificazioni: CE, EN ISO 20345 (SB FO A E SR). Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '104446',
      'Calzatura bassa Atum OB - grigio chiaro - Safety Jogger',
      'Safety Jogger',
      49.47::numeric,
      'https://odmultimedia.eu/immagini/MD/104446.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104446_1.jpg","https://odmultimedia.eu/immagini/MD/104446_2.jpg"]}'::jsonb,
      $d$Scarpa da lavoro bassa con tomaia traspirante e plantare estraibile, studiata per offrire leggerezza e praticità durante tutto il turno. Ideale per assemblaggio, logistica, settore medicale e ristorazione. Certificazioni: CE, EN ISO 20347:2022+A1:2024. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '103736',
      'Sneaker basse Elis ESD SRC - bianco - Safety Jogger',
      'Safety Jogger',
      37.38::numeric,
      'https://odmultimedia.eu/immagini/MD/103736.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/103736_2.jpg","https://odmultimedia.eu/immagini/MD/103736_1.jpg","https://odmultimedia.eu/immagini/MD/103736_3.jpg"]}'::jsonb,
      $d$Sneaker da lavoro leggere e confortevoli, interamente metal free, con suola antiscivolo e plantare estraibile. Tomaia idrorepellente e fodera in mesh 3D traspirante; l’ampia calzata e l’assorbimento di energia nel tallone la rendono ideale per chi resta molte ore in piedi nei settori ristorazione, pulizie e medicale. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO 20347:2012. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '103750',
      'Sneaker basse Elis ESD SRC - nero - Safety Jogger',
      'Safety Jogger',
      37.38::numeric,
      'https://odmultimedia.eu/immagini/MD/103750.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/103750_2.jpg","https://odmultimedia.eu/immagini/MD/103750_1.jpg"]}'::jsonb,
      $d$Sneaker da lavoro leggere e confortevoli, interamente metal free, con suola antiscivolo e plantare estraibile. Tomaia idrorepellente e fodera in mesh 3D traspirante; l’ampia calzata e l’assorbimento di energia nel tallone la rendono ideale per chi resta molte ore in piedi nei settori ristorazione, pulizie e medicale. Taglie: 35–47. Certificazioni: CE, ESD, ASTM F2892:2018, EN ISO 20347:2012. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '101695',
      'Calzatura Juno - nero - Safety Jogger',
      'Safety Jogger',
      39.73::numeric,
      'https://odmultimedia.eu/immagini/MD/101695.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/101695_1.jpg"]}'::jsonb,
      $d$Scarpa professionale antistatica (ESD) con tomaia traspirante per regolare umidità e temperatura. Dotata di plantare antistatico rimovibile ad alto assorbimento urti su tallone e avampiede e suola in gomma con tecnologia Oxytraction, certificata antiscivolo SRC (SRA+SRB) anche su superfici bagnate in acciaio e ceramica. Certificazione CE.$d$
    ),
    (
      '104077',
      'Calzatura Logan - nero - Safety Jogger',
      'Safety Jogger',
      46.05::numeric,
      'https://odmultimedia.eu/immagini/MD/104077.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104077_1.jpg"]}'::jsonb,
      $d$Scarpa da lavoro slip-on ultraleggera e metal free, con lacci elastici, tomaia traspirante e plantare estraibile. La suola esterna resiste al calore (HRO), agli oli e ai carburanti. Ideale per logistica, settore medico e ristorazione. Taglie: 35–48. Certificazioni: CE, ESD, HRO, ASTM F2892:2018, EN ISO 20347:2022+A1:2024. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '97716',
      'Calzatura di sicurezza Bruce - S1PS FO SR ESD - nero/arancione - U-Power',
      'U-Power',
      85.67::numeric,
      'https://odmultimedia.eu/immagini/MD/97716.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/97716_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica estiva ultraleggera (classe S1PS FO SR ESD) con tomaia in nylon traspirante e protezione anti-abrasione in punta. Integra puntale AirToe® Aluminium, soletta antiperforazione leggera, sottopiede anatomico U-Power Original antibatterico, fodera traspirante WingTex e suola in mescola PU di nuova generazione antiscivolo, antiolio e antistatica. Ideale per magazzinieri, logistica, elettricisti, falegnami e artigiani.$d$
    ),
    (
      '97705',
      'Calzatura di sicurezza Michelle - S1PS FO SR ESD RedLeve - nero/rosa - U-Power',
      'U-Power',
      85.67::numeric,
      'https://odmultimedia.eu/immagini/MD/97705.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/97705_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica da donna ultraleggera (linea RedLeve, S1PS FO SR ESD) con tomaia in nylon ultra-traspirante, dettagli rosa e film anti-abrasione sulla punta. Dotata di puntale AirToe® Aluminium, sottopiede antiforo leggero, suola in PU di nuova generazione, soletta anatomica U-Power Original e fodera WingTex a tunnel d’aria. Ideale in ambienti asciutti per magazzino, logistica, elettricisti, falegnami e artigiani. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '89784',
      'Calzatura di sicurezza Point S1P SRC - nylon/pelle scamosciata - grigio/verde - U-Power',
      'U-Power',
      86.93::numeric,
      'https://odmultimedia.eu/immagini/MD/89784.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/89784_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea RedLion (art. RL20036 Point ESD) leggera e traspirante, con tomaia in nylon e pelle scamosciata. Puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con sistema Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P CI SRC). Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '86447',
      'Calzatura di sicurezza Summer S1P SRC Red Lion - pelle scamosciata morbida - grigio/verde - U-Power',
      'U-Power',
      83.33::numeric,
      'https://odmultimedia.eu/immagini/MD/86447.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica bassa RedLion (art. RL20346 Summer ESD) super leggera e traspirante, con tomaia in AirNet® e pelle scamosciata morbida. Puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS, fodera WingTex, sottopiede Polysoft® antibatterico e intersuola PU espanso con tecnologia Infinergy®. Suola in PU compatto antiolio, antiscivolo, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).$d$
    ),
    (
      '86475',
      'Calzatura di sicurezza Brezza S1P SRC Rock&Roll - pelle scamosciata morbida - grigio - U-Power',
      'U-Power',
      52.53::numeric,
      'https://odmultimedia.eu/immagini/MD/86475.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica bassa totalmente metal free della linea Rock&Roll (art. RR20196 Brezza), con tomaia in morbida pelle scamosciata, aeratore laterale e inserti in mesh traspirante. Dotata di puntale AirToe Composite, soletta antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede anatomico Action Dry e suola PU/PU antiabrasione, antiolio, antiscivolo e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).$d$
    ),
    (
      '101654',
      'Calzatura di sicurezza Denver S1P - pelle scamosciata/mesh - nero/verde - U-Power',
      'U-Power',
      60.93::numeric,
      'https://odmultimedia.eu/immagini/MD/101654.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/101654_1.jpg"]}'::jsonb,
      $d$Scarpa da lavoro metal free con tomaia in pelle scamosciata forata, inserti in mesh e fodera traspirante WingTex. Il sottopiede WOW2 con inserto antifatica favorisce una migliore distribuzione del peso e riduce lo stress posturale. Completa di puntale AirToe Composite, soletta antiforo Save & Flex PLUS e suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '89797',
      'Calzatura di sicurezza Yellow S1P SRC - nylon/pelle scamosciata - grigio/giallo - U-Power',
      'U-Power',
      86.93::numeric,
      'https://odmultimedia.eu/immagini/MD/89797.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/89797_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea RedLion (art. RL20386 Yellow ESD) leggera e traspirante, con tomaia in nylon e pelle scamosciata. Dotata di puntale AirToe® Aluminium, antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola PU espanso con tecnologia Infinergy®. Suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S1P SRC).$d$
    ),
    (
      '101639',
      'Calzatura di sicurezza Egon S1P - nylon/pelle scamosciata - nero/verde - U-Power',
      'U-Power',
      101.13::numeric,
      'https://odmultimedia.eu/immagini/MD/101639.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/101639_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa e confortevole con tomaia in nylon traspirante e microfibra scamosciata, copripuntale di rinforzo in PU e fodera interna in morbida pelle di vitello bianca. Completa di puntale AirToe Aluminium, sistema antiperforazione tessile Save & Flex PLUS, suola antiscivolo e tecnologia Infinergy® che restituisce oltre il 55% di energia ad ogni passo. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '101624',
      'Calzatura di sicurezza Taylor S1P S - pelle scamosciata - nero/verde - U-Power',
      'U-Power',
      55.54::numeric,
      'https://odmultimedia.eu/immagini/MD/101624.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica unisex traspirante e metal free, con tomaia in pelle scamosciata forata e puntalino di rinforzo in poliuretano. Sistema antiperforazione Save & Flex PLUS, fodera a tunnel d’aria WingTex, sottopiede anatomico lavabile e antibatterico. Antiscivolo, antiabrasione, antiolio e antistatica. Ideale per artigiani, elettricisti, falegnami, logistica e industria meccanica. Certificazione: EN ISO 20345:2022. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '104754',
      'Calzatura di sicurezza Como2 S1P SR - pelle scamosciata/poliestere mesh - blu - Deltaplus',
      'Deltaplus',
      45.36::numeric,
      'https://odmultimedia.eu/immagini/MD/104754.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104754_1.jpg"]}'::jsonb,
      $d$Scarpa bassa antinfortunistica leggera con tomaia in pelle scamosciata e mesh in poliestere, linguetta imbottita anti-pressione e soletta estraibile preformata (poliestere su EVA) facile da lavare. Puntale in acciaio inox e suola in PU iniettato ad alta aderenza. Certificazioni: CE, EN ISO 20345 (S1P FO A E SR).$d$
    ),
    (
      '94182',
      'Calzatura di sicurezza Ryder S1P SRC ESD Red 360 - bassa - U-Power',
      'U-Power',
      99.93::numeric,
      'https://odmultimedia.eu/immagini/MD/94182.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/94182_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea Red 360 (S1P SRC ESD) con tomaia in nylon traspirante e pelle scamosciata, collarino in fibra Lycra® e tallonetta anti-shock. Dotata di puntale AirToe Aluminium, antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede WOW e intersuola PU/PU con tecnologia Infinergy®. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '90986',
      'Calzatura di sicurezza Jet3 S1P SRC - pelle crosta pigmentata - nero - Deltaplus',
      'Deltaplus',
      24.44::numeric,
      'https://odmultimedia.eu/immagini/MD/90986.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/90986_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica con tomaia in pelle crosta pigmentata, fodera in poliammide mesh e soletta estraibile preformata in poliestere su EVA. Suola in PU a doppia densità antiscivolo, puntale resistente agli urti e protezione antistatica. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '91521',
      'Calzatura di sicurezza Rimini 4 S1P SRC - pelle scamosciata perforata - blu/arancio - Deltaplus',
      'Deltaplus',
      38.44::numeric,
      'https://odmultimedia.eu/immagini/MD/91521.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/91521_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa con tomaia in pelle scamosciata perforata, fodera in poliammide assorbente e soletta estraibile (poliammide su EVA). Dotata di puntale di sicurezza in acciaio inox e suola iniettata in PU a doppia densità. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011.$d$
    ),
    (
      '103324',
      'Calzatura di sicurezza Mitch Red Ego S3S ESD - nero/verde - U-Power',
      'U-Power',
      82.80::numeric,
      'https://odmultimedia.eu/immagini/MD/103324.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/103324_2.jpg","https://odmultimedia.eu/immagini/MD/103324_1.jpg","https://odmultimedia.eu/immagini/MD/103324_3.jpg"]}'::jsonb,
      $d$Scarpa da lavoro robusta e totalmente metal free, ideale per condizioni impegnative. Tomaia in Putek Hexagon idrorepellente, traspirante e resistente all’abrasione. Puntale Fibertoe, sottopiede antiforo ultraleggero e suola in EVA/gomma nera ad elevato grip su superfici scivolose. Taglie: 35–48. Classe di protezione: S3S CI HI HRO FO SR (ESD). Certificazione: EN ISO 20345:2022+A1:2024.$d$
    ),
    (
      '103849',
      'Calzatura di sicurezza Stinger Red Ego S3S ESD - nero/azzurro - U-Power',
      'U-Power',
      82.80::numeric,
      'https://odmultimedia.eu/immagini/MD/103849.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/103849_2.jpg","https://odmultimedia.eu/immagini/MD/103849_1.jpg","https://odmultimedia.eu/immagini/MD/103849_4.jpg"]}'::jsonb,
      $d$Scarpa da lavoro robusta e interamente metal free con tomaia in Putek Hexagon idrorepellente, traspirante e ad alta resistenza all’abrasione. Dotata di puntale Fibertoe e sottopiede antiforo ultraleggero per protezione e comfort prolungato. Taglie: 35–48. Classe di protezione: S3S CI HI HRO FO SR (ESD).$d$
    ),
    (
      '104064',
      'Calzatura di sicurezza Maverick Red Ego S3S ESD - nero/giallo - U-Power',
      'U-Power',
      82.80::numeric,
      'https://odmultimedia.eu/immagini/MD/104064.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104064_2.jpg","https://odmultimedia.eu/immagini/MD/104064_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica totalmente metal free con tomaia in Putek Hexagon resistente all’abrasione e idrorepellente. Completa di puntale Fibertoe, sottopiede antiforo ultraleggero e suola stabile in EVA e gomma gialla. Taglie: 35–48. Classe di protezione: S3S HRO HI FO SR CI (ESD). Certificazione: EN ISO 20345:2022+A1:2024.$d$
    ),
    (
      '104528',
      'Calzatura di sicurezza MARATONA S1PS SR - maglia/poliuretano - nero/giallo - Deltaplus',
      'Deltaplus',
      81.37::numeric,
      'https://odmultimedia.eu/immagini/MD/104528.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/104528_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica dal design ergonomico studiata per stabilità e comfort nella camminata. Dotata di assorbimento degli urti nel tallone, linguetta imbottita anti-pressione e suola a doppia densità. Protegge da urti, freddo, scivolamento e rischio antistatico. Certificazioni: CE, EN ISO 20345 (S3S CI WPA FO A E ESD SR — da confermare se S1PS o S3S).$d$
    )
)
insert into public.products (sku, name, price, image_url, brand, category, subcategory, description, variants, stock)
select
  r.sku,
  r.name,
  r.price,
  r.image_url,
  r.brand,
  'Sicurezza',
  'Scarpe',
  r.description,
  r.variants,
  100
from rows as r
where not exists (select 1 from public.products p where p.sku = r.sku);
