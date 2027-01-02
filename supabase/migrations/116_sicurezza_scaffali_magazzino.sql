-- Sicurezza / sottocategoria Scaffali per magazzino (9 scaffali). Prezzi imponibili già maggiorati.

with parent as (
  select id from public.office_catalog_categories where slug = 'sicurezza'
)
insert into public.office_catalog_categories (name, slug, listing_path, cover_image_url, parent_id, sort_order, is_active)
select
  'Scaffali per magazzino',
  'sicurezza-scaffali-magazzino',
  '/office-products?category=Sicurezza&subcategory=Scaffali+per+magazzino',
  'https://odmultimedia.eu/immagini/MD/91863.jpg',
  parent.id,
  110,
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
      '64846',
      'Scaffale Rang''Eco180 - modulo base - 5 ripiani - portata ripiano 180 kg - 100 x 35 x 200 cm - acciaio - grigio/blu - Paperflow',
      'Paperflow',
      158.70::numeric,
      'https://odmultimedia.eu/immagini/MD/64846.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/64846_1.jpg"]}'::jsonb,
      $d$Scaffale da magazzino regolabile e ad alta capacità con montaggio ad incastro senza attrezzi, realizzato in acciaio 12,5/10 con verniciatura epossidica. Portata massima: 180 kg per ripiano. Dimensioni: L 100 × P 35 × H 200 cm. Il modulo base include 5 ripiani (staffe metalliche longitudinali con attacco a 2 ganci) regolabili ogni 5 cm. Ampliabile con uno o più moduli aggiuntivi (cod. OD 64847) e compatibile con il set di 5 copriripiani in truciolato (cod. OD 64848). Garanzia: 5 anni.$d$
    ),
    (
      '68254',
      'Scaffale Rang''Eco300 - modulo base - 3 ripiani - portata ripiano 300 kg - 100 x 60 x 200 cm - acciaio - grigio/blu - Paperflow',
      'Paperflow',
      216.65::numeric,
      'https://odmultimedia.eu/immagini/MD/68254_1.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/68254.jpg"]}'::jsonb,
      $d$Scaffale da magazzino ad alta portata con montaggio ad incastro senza attrezzi, realizzato in acciaio 15/10 con verniciatura epossidica e rinforzi in acciaio 12/10 alla base. Piedi preforati per l'eventuale fissaggio a pavimento. Portata massima: 300 kg per ripiano. Dimensioni: L 100 × P 60 × H 200 cm. Il modulo base comprende 3 ripiani (staffe metalliche longitudinali con attacco a 3 ganci) regolabili ogni 5 cm. Ampliabile con moduli aggiuntivi (cod. OD 68255) e set di 3 copriripiani in metallo (cod. OD 68256). Garanzia: 5 anni.$d$
    ),
    (
      '74485',
      'Scaffale - 5 ripiani - 119 x 45 x 185 cm - PPL/metallo - grigio/nero - Terry',
      'Terry',
      138.76::numeric,
      'https://odmultimedia.eu/immagini/MD/74485.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/74485_1.jpg"]}'::jsonb,
      $d$Scaffale robusto composto da 4 montanti verticali in plastica nera con piedini regolabili in altezza e 5 ripiani in metallo regolabili (profondità 45 cm) con portata massima di 120 kg per ripiano. Dimensioni: 119 × 45 × 185 cm. Montaggio rapido e possibilità di fissaggio a parete.$d$
    ),
    (
      '61674',
      'Scaffale 3060/4 - 4 ripiani - 60 x 30 x 132 cm - PPL - nero - Terry',
      'Terry',
      28.05::numeric,
      'https://odmultimedia.eu/immagini/MD/61674.jpg',
      null::jsonb,
      $d$Scaffale modulare in polipropilene nero a 4 ripiani con montanti inclusi. Portata massima: 25 kg per ripiano uniformemente distribuiti. Dimensioni: 60 × 30 × 132 cm.$d$
    ),
    (
      '82993',
      'Kit scaffale Archimede Outdoor - 3 ripiani - 36 x 60 x 75 cm - acciaio zincato - cromato - Serena Group',
      'Serena Group',
      73.87::numeric,
      'https://odmultimedia.eu/immagini/MD/82993.jpg',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/82993_1.jpg"]}'::jsonb,
      $d$Scaffale robusto in acciaio zincato verniciato a polvere cromata, progettato per uso esterno con elevata resistenza agli agenti atmosferici. Dotato di tubolari Ø 2,54 cm e piedini regolabili. Dimensioni: P 36 × L 60 × H 75 cm. Portata massima: 100 kg per ripiano.$d$
    ),
    (
      '91860',
      'Scaffale in metallo - 4 ripiani - X-Robust',
      'X-Robust',
      19.93::numeric,
      'https://odmultimedia.eu/immagini/MD/91860.jpg',
      null::jsonb,
      $d$Scaffale in metallo galvanizzato con fissaggio a bulloni e 4 ripiani (spessore 0,4 mm; struttura 0,55 mm). Portata massima: 45 kg per ripiano uniformemente distribuiti. Dimensioni: L 75 × P 30 × H 147 cm. Prodotto da assemblare. Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.$d$
    ),
    (
      '91861',
      'Scaffale in metallo e MDF - 4 ripiani - X-Robust',
      'X-Robust',
      25.86::numeric,
      'https://odmultimedia.eu/immagini/MD/91861.jpg',
      null::jsonb,
      $d$Scaffale in metallo galvanizzato con montaggio ad incastro e 4 ripiani in MDF (spessore 4 mm; struttura 0,63 mm). Portata massima: 150 kg per ripiano uniformemente distribuiti. Dimensioni: L 80 × P 40 × H 160 cm. Prodotto da assemblare. Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.$d$
    ),
    (
      '91862',
      'Scaffale in metallo - 5 ripiani - X-Robust',
      'X-Robust',
      37.96::numeric,
      'https://odmultimedia.eu/immagini/MD/91862.jpg',
      null::jsonb,
      $d$Scaffale in metallo galvanizzato con fissaggio a bulloni e 5 ripiani (spessore 0,5 mm; struttura 0,55 mm). Portata massima: 50 kg per ripiano uniformemente distribuiti. Dimensioni: L 100 × P 30 × H 187 cm. Prodotto da assemblare. Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.$d$
    ),
    (
      '91863',
      'Scaffale - 5 ripiani - 180 x 40 x 90 cm - metallo/MDF - X-Robust',
      'X-Robust',
      29.51::numeric,
      'https://odmultimedia.eu/immagini/MD/91863.jpg',
      null::jsonb,
      $d$Scaffale in metallo galvanizzato con montaggio ad incastro e 5 ripiani in MDF (spessore 4 mm; struttura 0,63 mm). Portata massima: 175 kg per ripiano uniformemente distribuiti. Dimensioni: 180 × 40 × 90 cm. Prodotto da assemblare. Nota: articolo destinato ad esclusivo uso domestico, non adatto ad uso pubblico.$d$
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
  'Scaffali per magazzino',
  r.description,
  r.variants,
  100
from rows as r
where not exists (select 1 from public.products p where p.sku = r.sku);
