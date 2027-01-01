-- Sicurezza / sottocategoria Giacche: secondo lotto (5 capispalla). Prezzi imponibili già maggiorati.

with rows(sku, name, brand, price, image_url, color_name, variants, description) as (
  values
    (
      '94220',
      'Giacca ibrida Spock - idrorepellente - nero/giallo - U-Power',
      'U-Power',
      90.06::numeric,
      'https://odmultimedia.eu/immagini/MD/94220.jpg',
      'nero/giallo',
      null::jsonb,
      $d$Giacca ibrida idrorepellente, traspirante e antivento, pensata per chi lavora in modo dinamico in ambienti freddi o temperati senza rinunciare alla libertà di movimento. Dotata di chiusura centrale con zip impermeabile, cappuccio fisso regolabile, polsini elasticizzati e piumino trapuntato con tecnologia seamless. Fodera interna in nylon e micropile con stampa serigrafica. Completa di due ampie tasche frontali con zip fluo, tasca sul petto con zip impermeabile, due ampie tasche interne, fondo sagomato, piping fluo sulla schiena e logo U-Power tono su tono. Composizione: busto e maniche in 96% poliestere / 4% spandex con membrana TPU (320 g/mq); petto, spalle e cappuccio in 100% nylon 20D. Taglie: S–4XL. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '104529',
      'Giacca da lavoro Kyra - nero - U-Power',
      'U-Power',
      34.00::numeric,
      'https://odmultimedia.eu/immagini/MD/104529.jpg',
      'nero',
      null::jsonb,
      $d$Giacca da lavoro in softshell mechanical stretch, traspirante, antivento e idrorepellente. Dispone di due pratiche tasche frontali con zip, cappuccio staccabile con cerniera per adattarsi al meteo, maniche preformate con inserti reflex sul gomito per migliorare la visibilità in condizioni di scarsa luce, coulisse e polsini regolabili. Certificazione: CE EN ISO 13688. Su ordinazione, taglie da S a 5XL.$d$
    ),
    (
      '98079',
      'Giacca Wink - idrorepellente - nero/giallo - U-Power',
      'U-Power',
      112.53::numeric,
      'https://odmultimedia.eu/immagini/MD/98079.jpg',
      'nero/giallo',
      null::jsonb,
      $d$Giacca invernale tecnica e idrorepellente con imbottitura in grafene, leggera e resistente, progettata per distribuire il calore in modo uniforme. Dotata di cappuccio fisso regolabile con coulisse, zip centrale, collo interno in morbido microfleece, fondo regolabile e polsini con velcro e polsino antivento interno con foro passa-pollice. Multitasche: due scaldamani con fori di drenaggio, due tasche verticali frontali, una tasca verticale sul petto (tutte con zip) e due ampie tasche interne (una con cerniera). Bande e loghi reflective (U-Power sul petto e U-Supremacy sulla schiena). Apertura interna posteriore per agevolare personalizzazioni con stampe o ricami. Ideale per logistica, edilizia, industria, artigiani, elettricisti, idraulici e agricoltura. Prodotto su ordinazione non annullabile.$d$
    ),
    (
      '101482',
      'Piumino 2 in 1 Randers2 - blu - Deltaplus',
      'Deltaplus',
      83.51::numeric,
      'https://odmultimedia.eu/immagini/MD/101482.jpg',
      'blu',
      null::jsonb,
      $d$Piumino da lavoro 2 in 1 antivento e idrorepellente contro la pioggia leggera, con rivestimento in PU traspirante e maniche removibili per adattarsi facilmente alle variazioni di temperatura. Prodotto su ordinazione non annullabile, taglie da S a 3XL.$d$
    ),
    (
      '88813',
      'Parka Helsinki2 per freddo estremo - poliestere - blu - Deltaplus',
      'Deltaplus',
      54.91::numeric,
      'https://odmultimedia.eu/immagini/MD/88813.jpg',
      'blu',
      '{"gallery":["https://odmultimedia.eu/immagini/MD/88813_1.jpg"]}'::jsonb,
      $d$Parka in poliestere rivestito in PVC studiato per freddo estremo (fino a -20°C), con cuciture impermeabili, chiusura zip anti-freddo sotto patta con bottoni a pressione e vita regolabile con elastico. Dotato di 4 tasche, fodera in taffetà di poliestere, cappuccio imbottito staccabile, polsini interni antivento a costine, strisce retroriflettenti decorative davanti e dietro e porta badge mobile incluso. Categoria DPI: 2. Certificazioni: CE, EN 342:2017 (0,273 m²·K/W (B) Icler, classe permeabilità aria 2, classe penetrazione acqua X) e EN ISO 13688:2013. Prodotto su ordinazione non annullabile.$d$
    )
)
insert into public.products (sku, name, price, image_url, brand, category, subcategory, description, color_name, variants, stock)
select
  r.sku,
  r.name,
  r.price,
  r.image_url,
  r.brand,
  'Sicurezza',
  'Giacche',
  r.description,
  r.color_name,
  r.variants,
  100
from rows as r
where not exists (select 1 from public.products p where p.sku = r.sku);
