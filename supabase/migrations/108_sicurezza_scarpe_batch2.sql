-- Sicurezza / sottocategoria Scarpe: secondo lotto (11 calzature). Prezzi imponibili già maggiorati.

with rows(sku, name, brand, price, image_url, variants, description) as (
  values
    (
      '102146',
      'Calzatura bassa da lavoro Ecofitz S1P LOW - maglia riciclata - nero - Safety Jogger',
      'Safety Jogger',
      36.71::numeric,
      'https://odmultimedia.eu/immagini/MD/102146.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica bassa ESD e antiscivolo realizzata con maglia riciclata. Dotata di puntale in acciaio, lamina antiperforazione in acciaio inox e plantare interno rimovibile in schiuma per un comfort duraturo. Certificazione: EN ISO 20345:2022 (S1P).$d$
    ),
    (
      '89726',
      'Calzatura di sicurezza Infinity S3 - pelle nabuk naturale - grigio - U-Power',
      'U-Power',
      100.33::numeric,
      'https://odmultimedia.eu/immagini/MD/89726.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/89726_2.jpg","https://odmultimedia.eu/immagini/MD/89726_1.jpg","https://odmultimedia.eu/immagini/MD/89726_3.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica alta linea RedLion (art. RL10023 Infinity ESD) traspirante e idrorepellente, con tomaia in morbida pelle nabuk naturale bottalato e collarino "no stress". Puntale AirToe® Aluminium, lamina antiperforazione tessile Save & Flex PLUS (no metal), fodera traspirante WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con tecnologia Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).$d$
    ),
    (
      '89736',
      'Calzatura di sicurezza Kick S3 - pelle nabuk naturale - grigio - U-Power',
      'U-Power',
      97.54::numeric,
      'https://odmultimedia.eu/immagini/MD/89736.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/89736_2.jpg","https://odmultimedia.eu/immagini/MD/89736_1.jpg","https://odmultimedia.eu/immagini/MD/89736_3.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea RedLion (art. RL20023 Kick ESD) leggera, traspirante e idrorepellente, con tomaia in morbida pelle nabuk naturale bottalato e soffietto in nylon imbottito. Puntale AirToe® Aluminium, soletta antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).$d$
    ),
    (
      '101599',
      'Calzatura di sicurezza Jackson S3 - Putek Plus/PU - nero - U-Power',
      'U-Power',
      52.34::numeric,
      'https://odmultimedia.eu/immagini/MD/101599.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica bassa e metal free con tomaia in Putek Plus ad alta resistenza all’abrasione e puntalino di rinforzo in PU. Puntale AirToe Composite (circa 50 g), sistema antiperforazione Save & Flex PLUS, fodera traspirante WingTex, sottopiede lavabile e antibatterico New ErgoDry e suola in PU compatto con isolamento dal freddo (fino a -10 °C). Classe di protezione: S3S CI FO SR. Ideale per ambienti freddi e umidi (logistica, officina, elettricisti, falegnami e industria).$d$
    ),
    (
      '97663',
      'Calzatura di sicurezza Ben - S3 SRC CI ESD RedLeve - nero - U-Power',
      'U-Power',
      84.46::numeric,
      'https://odmultimedia.eu/immagini/MD/97663.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica bassa idrorepellente (linea RedLeve, S3 SRC CI ESD) con tomaia in morbida microfibra effetto nabuk e suola in PU di nuova generazione ultraleggera con protezione dal freddo. Completa di puntale AirToe® Aluminium (circa 54 g), sottopiede antiforo tessile leggero, fodera traspirante WingTex e soletta anatomica U-Power Original. Adatta a uomo e donna nei settori logistica, trasporti, elettricisti, falegnami e artigiani. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '89714',
      'Calzatura di sicurezza Strong S3 - Putek Plus idrorepellente - grigio/verde scuro - U-Power',
      'U-Power',
      92.94::numeric,
      'https://odmultimedia.eu/immagini/MD/89714.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/89714_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea RedLion (art. RL20356 Strong ESD) leggera e traspirante, con tomaia in Putek Plus ad elevata resistenza all’abrasione e soffietto in nylon imbottito. Puntale AirToe® Aluminium, soletta antiperforazione tessile Save & Flex PLUS (no metal), fodera WingTex, coprisottopiede Memory in Elastopan di BASF e intersuola in PU espanso con tecnologia Infinergy®. Suola PU/PU e tacco polifunzionale per aderenza e stabilità. Calzata Natural Confort 11 Mondopoint. Certificazione: EN ISO 20345:2011 (S3 CI SRC).$d$
    ),
    (
      '97694',
      'Calzatura di sicurezza Matt - S3 SRC CI ESD RedLeve - nero/giallo - U-Power',
      'U-Power',
      87.74::numeric,
      'https://odmultimedia.eu/immagini/MD/97694.jpg',
      null::jsonb,
      $d$Scarpa antinfortunistica ultraleggera (linea RedLeve, S3 SRC CI ESD) con tomaia in Putek Star idrorepellente, traspirante e resistente all’abrasione, e film protettivo in punta. Dotata di puntale AirToe® Aluminium, sottopiede antiforo tessile leggero, suola in PU di nuova generazione isolante dal freddo, fodera WingTex e sottopiede anatomico antibatterico U-Power Original. Ideale per artigiani, elettricisti, falegnami, magazzinieri e logistica.$d$
    ),
    (
      '86358',
      'Calzatura di sicurezza Yoda S3 SRC Red Lion - pelle nabuk idrorepellente - grigio scuro/verde - U-Power',
      'U-Power',
      97.54::numeric,
      'https://odmultimedia.eu/immagini/MD/86358.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/86358_2.jpg","https://odmultimedia.eu/immagini/MD/86358_1.jpg","https://odmultimedia.eu/immagini/MD/86358_3.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa linea RedLion (art. RL20174 Yoda ESD) leggera e confortevole, con tomaia in morbida pelle nabuk naturale bottalato idrorepellente e soffietto in nylon imbottito. Puntale AirToe Aluminium, lamina antiperforazione tessile Save & Flex PLUS (no metal), fodera traspirante WingTex, sottopiede anatomico antibatterico Polysoft e intersuola in PU espanso con Infinergy®. Suola in PU compatto antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC).$d$
    ),
    (
      '86395',
      'Calzatura di sicurezza Texas UK S3 SRC Rock&Roll - pelle grana mina idrorepellente - nero - U-Power',
      'U-Power',
      43.86::numeric,
      'https://odmultimedia.eu/immagini/MD/86395.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/86395_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica alta alla caviglia (linea Rock&Roll, art. RR10443 Texas UK RS) totalmente metal free, con tomaia in pelle grana mina idrorepellente e inserti in mesh traspirante. Dotata di puntale AirToe Composite, soletta antiperforazione Save & Flex PLUS, fodera traspirante WingTex, coprisottopiede anatomico antimicotico Action Dry e suola PU/PU antiscivolo, antiolio, antiabrasione e antistatica. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 CI SRC). Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '86406',
      'Calzatura di sicurezza Arizona UK S3 SRC Rock&Roll - pelle grana mina idrorepellente - nero - U-Power',
      'U-Power',
      43.67::numeric,
      'https://odmultimedia.eu/immagini/MD/86406.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/86406_1.jpg"]}'::jsonb,
      $d$Scarpa antinfortunistica bassa totalmente metal free (linea Rock&Roll, art. RR20443 Arizona UK) con tomaia in pelle grana mina idrorepellente e inserti in mesh traspirante. Dotata di puntale AirToe Composite, antiperforazione Save & Flex PLUS, fodera WingTex, coprisottopiede anatomico antimicotico Action Dry e suola PU/PU antiscivolo, antiolio e antiabrasione. Calzata Natural Confort 11 Mondopoint. Taglie: 35–48. Certificazione: EN ISO 20345:2011 (S3 SRC). Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '92234',
      'Stivali di sicurezza Bronze2 S5 SRA - verde - Deltaplus',
      'Deltaplus',
      22.17::numeric,
      'https://odmultimedia.eu/immagini/MD/92234.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/92234_1.jpg","https://odmultimedia.eu/immagini/MD/92234_2.jpg"]}'::jsonb,
      $d$Stivale antinfortunistico pensato per l’industria agroalimentare, con tomaia in PVC verde/nero, fodera in poliestere, protezione dei malleoli e aletta di scalzata. Dotato di puntale in acciaio inox, suola antiperforazione in PVC e battistrada nitrile carrarmato. Categoria DPI: 2. Certificazioni: CE, EN ISO 20344:2011, EN ISO 20345:2011 (S5 SRA). Prodotto su ordinazione non annullabile.$d$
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
