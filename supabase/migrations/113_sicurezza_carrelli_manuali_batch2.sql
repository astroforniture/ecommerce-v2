-- Sicurezza / Carrelli manuali: secondo lotto (7 carrelli). Prezzi imponibili già maggiorati.

with rows(sku, name, brand, price, image_url, variants, description) as (
  values
    (
      '76423',
      'Carrello portatutto HT200A - 47 x 47 x 120 cm - portata massima 150 kg - alluminio - Serena Group',
      'Serena Group',
      102.53::numeric,
      'https://odmultimedia.eu/immagini/MD/76423.jpg',
      null::jsonb,
      $d$Carrello portatutto in alluminio con doppio manico, ultraleggero, solido e molto maneggevole. Ideale per trasportare scatole, casse e bagagli. Dotato di ruote pneumatiche da 26 × 8,5 cm. Dimensioni: 47 × 47 × H 120 cm. Portata massima: 150 kg.$d$
    ),
    (
      '105525',
      'Carrello portatutto - portata 150 kg - 110 x 42 x 42 cm - Verdelook',
      'Verdelook',
      34.88::numeric,
      'https://odmultimedia.eu/immagini/MD/105525.jpg',
      null::jsonb,
      $d$Carrello portatutto in metallo verniciato con tubolare di grande diametro per una maggiore robustezza. Equipaggiato con ruote pneumatiche (cod. ricambio 105526) e manopole in gomma con paracolpi. Dimensioni: 110 × 42 × 42 cm. Portata massima: 150 kg.$d$
    ),
    (
      '101094',
      'Carrello pieghevole per scale - 100 x 50,5 x 42 cm - portata massima 70 kg - acciaio - X-Robust',
      'X-Robust',
      45.47::numeric,
      'https://odmultimedia.eu/immagini/MD/101094.jpg',
      null::jsonb,
      $d$Carrello saliscale pieghevole in acciaio, leggero e compatto (peso: 4,1 kg). Dotato di 6 ruote per scale da 10 cm (4") e pedana in alluminio da 38,5 × 28 cm. Dimensioni aperto: 100 × 50,5 × 42 cm. Ingombro da chiuso: 73 × 50 × 11,5 cm. Portata massima: 70 kg. Fornito da assemblare.$d$
    ),
    (
      '99063',
      'Carrello saliscale - 50 x 40 x 132 cm - max 280 kg - acciaio - grigio/giallo - Tecnotelai',
      'Tecnotelai',
      357.50::numeric,
      'https://odmultimedia.eu/immagini/MD/99063.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/99063_1.jpg"]}'::jsonb,
      $d$Carrello saliscale professionale in tubo di acciaio verniciato grigio (RAL 9022) con pala gialla (RAL 1028). Equipaggiato con 6 ruote da 15 cm in gomma piena con cuscinetti. Portata massima: 280 kg su piano (200 kg su scala). Dimensioni: L 50 × P 40 × H 132 cm. Fornito già montato.$d$
    ),
    (
      '91888',
      'Carrello trasporto piatto Robustus - portata max 500 kg - X-Robust',
      'X-Robust',
      177.15::numeric,
      'https://odmultimedia.eu/immagini/MD/91888.jpg',
      null::jsonb,
      $d$Carrello a pianale in lamiera rinforzata verniciata blu con una sponda in acciaio, progettato per carichi pesanti fino a 500 kg. Dotato di 4 ruote (2 fisse e 2 girevoli). Peso: 38 kg. Dimensioni: 90 × 60 × 121 cm (dimensioni imballo: 13 × 128 × 64 cm). Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.$d$
    ),
    (
      '105527',
      'Carrello portapacchi - portata max 200 kg - Valex',
      'Valex',
      45.64::numeric,
      'https://odmultimedia.eu/immagini/MD/105527.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/105527_1.jpg"]}'::jsonb,
      $d$Carrello portapacchi compatto a 6 ruote con pratico pulsante per lo sblocco della base e manico estensibile fino a 97,5 cm. Portata massima: 200 kg. Dimensioni da chiuso: 31,5 × 11,5 × 42,5 cm. Dimensioni aperto: 31,5 × 11,5 × 56 cm.$d$
    ),
    (
      '71785',
      'Carrello portatutto PZS150 - pieghevole - 74 x 48 x 83 cm - portata massima 150 kg - bianco/blu - Serena Group',
      'Serena Group',
      51.57::numeric,
      'https://odmultimedia.eu/immagini/MD/71785.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/71785_1.jpg"]}'::jsonb,
      $d$Carrello a pianale in lamiera rinforzata con maniglia tubolare ripiegabile tramite comando a piede. Piano di carico rivestito in materiale antiscivolo con piattaforma bordata in gomma. Dotato di ruote in gomma piena (anteriori fisse e posteriori girevoli). Dimensioni: L 74 × P 48 × H 83 cm. Portata massima: 150 kg.$d$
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
  'Carrelli manuali',
  r.description,
  r.variants,
  100
from rows as r
where not exists (select 1 from public.products p where p.sku = r.sku);
