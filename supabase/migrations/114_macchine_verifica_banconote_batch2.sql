-- Macchine per Ufficio / Verifica banconote: 3 nuovi articoli e aggiornamento di 3 SKU già presenti.
-- Prezzi imponibili già maggiorati. Nessun duplicato sugli SKU esistenti.

with rows(sku, name, brand, price, image_url, color_name, format, description) as (
  values
    (
      '105536',
      'Conta monete CM022 - 35,5 x 33 x 26,6 cm - nero - HolenBurg',
      'HolenBurg',
      176.67::numeric,
      'https://odmultimedia.eu/immagini/MD/105536.jpg',
      'nero',
      '35,5 × 33 × 26,6 cm',
      $d$Conta e dividi monete Euro a 8 cassetti con display LCD. I cassetti raccoglimonete sono sostituibili con 8 vaschette a tubo o convogliatore di monete. Funzioni integrate: Batch (imposta una quantità predefinita di monete e arresta il conteggio al raggiungimento), Report (visualizza a display i risultati suddivisi per taglio) e Print (stampa del report tramite stampante termica dedicata cod. 87185, optional). Dimensioni: 35,5 × 33 × 26,6 cm.$d$
    ),
    (
      '87067',
      'Conta monete CM012 - 35,5 x 33 x 26,6 cm - nero - HolenBecky',
      'HolenBecky',
      148.33::numeric,
      'https://odmultimedia.eu/immagini/MD/87067.jpg',
      'nero',
      '35,5 × 33 × 26,6 cm',
      $d$Conta e dividi monete Euro a 8 cassetti, silenziosa, veloce e intuitiva. Funzioni principali: Batch (arresto automatico al raggiungimento della quantità impostata; in modalità conteggio libero si arresta tramite tasto START/STOP), Report (riepilogo a display dei conteggi per taglio) e Print (stampa del report su stampante termica dedicata cod. 87185). Dimensioni: 35,5 × 33 × 26,6 cm.$d$
    ),
    (
      '90290',
      'Conta/verifica/valorizza banconote miste HT3000 - Holenburg Iternet',
      'Iternet',
      688.34::numeric,
      'https://odmultimedia.eu/immagini/MD/90290.jpg',
      null,
      '263 × 268 × 255 mm',
      $d$Conta e verifica banconote miste professionale a caricamento anteriore (avancarica), con sensori di immagine CIS (rosso e verde) e IR ad alta risoluzione e testina magnetica ad elevate prestazioni per il controllo del filo di sicurezza (prima e seconda generazione). La modalità MIX VALUTA gestisce banconote miste per taglio e valuta. Coperchio superiore ad apertura facilitata. Funzioni principali: Batch, Add (somma di conteggi consecutivi), Rep (dettaglio per taglio e valore) e Prt (stampa report e valorizzazione tramite stampante termica cod. 87185 / cod. 04860). Software aggiornabile. Alimentazione a rete elettrica (cavo incluso). Dimensioni: 263 × 268 × 255 mm.$d$
    )
)
insert into public.products (
  sku, name, price, image_url, brand, category, subcategory,
  description, color_name, format, stock
)
select
  r.sku,
  r.name,
  r.price,
  r.image_url,
  r.brand,
  'Macchine per Ufficio',
  'Verifica banconote',
  r.description,
  r.color_name,
  r.format,
  50
from rows as r
where not exists (select 1 from public.products p where p.sku = r.sku);

update public.products
set
  price = 86.13,
  description = $d$Conta e verifica banconote Euro compatto dotato di 16 sensori a infrarossi e 2 testine magnetiche. Esegue controlli su inchiostro magnetico, infrarossi, immagine, filo di sicurezza, dimensioni (lunghezza e larghezza) e colore. Consente l’inserimento delle banconote in qualsiasi verso e orientamento, con allarme visivo e sonoro in caso di banconota sospetta. Report a display con quantità e taglio delle banconote verificate. Alimentazione a rete elettrica con predisposizione per batteria ricaricabile dedicata. Già aggiornato per le banconote in circolazione (per futuri aggiornamenti è disponibile il cavetto cod. 73179). Dimensioni: 11,7 × 13,6 × 7,1 cm.$d$,
  image_url = 'https://odmultimedia.eu/immagini/MD/85875.jpg',
  category = 'Macchine per Ufficio',
  subcategory = 'Verifica banconote'
where sku = '85875';

update public.products
set
  price = 103.34,
  description = $d$Conta-rileva banconote di ultima generazione dal design compatto ed essenziale, con apertura laterale del coperchio superiore e display retroilluminato blu ad alta leggibilità anche in scarsa luce. Le schede elettroniche di nuova generazione ottimizzano le prestazioni riducendo usura, consumi e manutenzione per una maggiore affidabilità nel tempo. Dotato di slot esterno per micro SD card che semplifica aggiornamenti e raccolta dati, oltre ad aggiornamento via cavo ad alta velocità. Disponibile nei colori bianco o nero.$d$,
  image_url = 'https://odmultimedia.eu/immagini/MD/88305.jpg',
  category = 'Macchine per Ufficio',
  subcategory = 'Verifica banconote'
where sku = '88305';

update public.products
set
  price = 325.00,
  description = $d$Conta e rileva banconote a singola denominazione (Euro o USD selezionabili a display) con caricamento posteriore e pannello touch screen. Controlli su fibre riflettenti, inchiostro magnetico, infrarossi, spessore, larghezza e filo metallico. Supporta modalità SORT MODE (verifica e conteggio pezzi per singolo taglio) e ONLY COUNT MODE (conteggio semplice di banconote, buoni pasto, ticket e biglietti), segnalando automaticamente banconote sovrapposte, tagliate, incomplete o passaggi multipli. Funzioni: Batch (con ripartenza automatica alla rimozione del mazzo), Add e Cur (selezione valuta). Dotata di porte RS232 e USB, schede di memoria potenziate e slot micro SD per aggiornamenti. Già aggiornata per le banconote in circolazione (per aggiornamenti futuri: micro SD cod. 80961 o cavetto cod. 73178). Dimensioni: 31,1 × 26,1 × 19,5 cm.$d$,
  image_url = 'https://odmultimedia.eu/immagini/MD/77725.jpg',
  category = 'Macchine per Ufficio',
  subcategory = 'Verifica banconote'
where sku = '77725';
