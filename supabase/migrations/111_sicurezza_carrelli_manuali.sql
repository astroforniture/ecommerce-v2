-- Sicurezza / sottocategoria Carrelli manuali (10 carrelli). Prezzi imponibili già maggiorati.

with parent as (
  select id from public.office_catalog_categories where slug = 'sicurezza'
)
insert into public.office_catalog_categories (name, slug, listing_path, cover_image_url, parent_id, sort_order, is_active)
select
  'Carrelli manuali',
  'sicurezza-carrelli-manuali',
  '/office-products?category=Sicurezza&subcategory=Carrelli+manuali',
  'https://odmultimedia.eu/immagini/MD/105525.jpg',
  parent.id,
  100,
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
      '91879',
      'Carrello trasporto leggero Robustus - portata max 200 kg - X-Robust',
      'X-Robust',
      40.73::numeric,
      'https://odmultimedia.eu/immagini/MD/91879.jpg',
      null::jsonb,
      $d$Carrello da trasporto leggero X-Robust Robustus, con telaio in acciaio rinforzato e verniciatura gialla. Le manopole hanno paracolpi e le ruote sono rigide, per spostamenti fino a 200 kg. Misure: 110 × 46 × 56 cm. La ruota di ricambio è il codice 91880. Uso previsto: esclusivamente domestico, non idoneo all’uso pubblico.$d$
    ),
    (
      '91881',
      'Carrello trasporto universale Robustus - portata max 300 kg - X-Robust',
      'X-Robust',
      62.31::numeric,
      'https://odmultimedia.eu/immagini/MD/91881.jpg',
      null::jsonb,
      $d$Carrello universale X-Robust Robustus in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche per uno scorrimento più agevole. Portata massima 300 kg. Misure: 120 × 48 × 61 cm. Ruota di ricambio codice 91882. Destinato solo a uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91883',
      'Carrello trasporto grandi volumi Robustus - portata max 300 kg - 56 x 17 x 110 cm - acciaio verniciato - giallo - X-Robust',
      'X-Robust',
      95.33::numeric,
      'https://odmultimedia.eu/immagini/MD/91883.jpg',
      null::jsonb,
      $d$Carrello X-Robust Robustus per carichi voluminosi, in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche. Portata fino a 300 kg. Ingombro: L 56 × P 17 × H 110 cm, con pala da 50 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91885',
      'Carrello trasporto Robustus - per scale - portata max 250 kg - X-Robust',
      'X-Robust',
      97.92::numeric,
      'https://odmultimedia.eu/immagini/MD/91885.jpg',
      null::jsonb,
      $d$Carrello saliscale X-Robust Robustus in acciaio rinforzato verniciato giallo, con supporto rotante a 6 ruote per salire e scendere i gradini. Portata massima 250 kg. Misure: 123 × 68 × 53 cm. Ruota di ricambio codice 92136. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91869',
      'Carrello trasporto leggero - con ruota rigida - portata max 80 kg - X-Robust',
      'X-Robust',
      27.34::numeric,
      'https://odmultimedia.eu/immagini/MD/91869.jpg',
      null::jsonb,
      $d$Carrello leggero X-Robust in acciaio verniciato blu, con ruote rigide. Pensato per piccoli trasporti domestici fino a 80 kg. Misure: 100 × 38 × 48 cm. Ruota di ricambio codice 91870. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91873',
      'Carrello trasporto grandi volumi - con ruota pneumatica - portata max 250 kg - X-Robust',
      'X-Robust',
      48.53::numeric,
      'https://odmultimedia.eu/immagini/MD/91873.jpg',
      null::jsonb,
      $d$Carrello X-Robust per grandi volumi in acciaio verniciato blu, con pedana ribaltabile, manopole con paracolpi e ruote pneumatiche. Portata massima 250 kg. Misure: 116 × 55 × 68 cm. Ruota di ricambio codice 91874. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91871',
      'Carrello trasporto universale - con ruota pneumatica - portata max 200 kg - X-Robust',
      'X-Robust',
      44.89::numeric,
      'https://odmultimedia.eu/immagini/MD/91871.jpg',
      null::jsonb,
      $d$Carrello universale X-Robust in acciaio verniciato blu, con manopole dotate di paracolpi e ruote pneumatiche. Adatto a carichi fino a 200 kg. Misure: 110 × 47 × 48 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '91875',
      'Carrello trasporto scale - con ruota tris - portata max 120 kg - X-Robust',
      'X-Robust',
      63.27::numeric,
      'https://odmultimedia.eu/immagini/MD/91875.jpg',
      null::jsonb,
      $d$Carrello saliscale X-Robust in acciaio verniciato blu, con sistema rotante a 6 ruote (tris) per superare i gradini. Portata massima 120 kg. Misure: 130 × 50 × 57 cm. Ruota di ricambio codice 91876. Solo uso domestico, non adatto all’uso pubblico.$d$
    ),
    (
      '71784',
      'Carrello portatutto HT2101 - pieghevole - 110 x 39 x 41 cm - portata massima 90 kg - alluminio - Serena Group',
      'Serena Group',
      51.87::numeric,
      'https://odmultimedia.eu/immagini/MD/71784.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/71784_1.jpg"]}'::jsonb,
      $d$Carrello portatutto Serena Group HT2101 in alluminio, pieghevole, con manico telescopico e pala richiudibile. Da chiuso è molto compatto; arriva già montato e pronto all’uso. Aperto misura 41 × 39 × H 110 cm; da chiuso 71,5 × 46 × 14,5 cm. Portata massima 90 kg. Certificazione TÜV-GS.$d$
    ),
    (
      '71782',
      'Carrello portatutto HT200 - 47 x 47 x 120 cm - portata massima 200 kg - Serena Group',
      'Serena Group',
      64.04::numeric,
      'https://odmultimedia.eu/immagini/MD/71782.jpg',
      null::jsonb,
      $d$Carrello portatutto Serena Group HT200 per scatole pesanti, casse e bagagli, utile in furgone o garage. Ha 2 ruote pneumatiche da Ø 26 cm. Misure: 47 × 47 × H 120 cm. Portata massima 200 kg. Certificazione TÜV-GS.$d$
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
