-- Carrelli manuali: copertina richiesta e descrizioni riformulate. Nessun nuovo inserimento.

update public.office_catalog_categories
set
  cover_image_url = 'https://odmultimedia.eu/immagini/MD/105525.jpg',
  updated_at = now()
where slug = 'sicurezza-carrelli-manuali';

update public.products set description = $d$Carrello da trasporto leggero X-Robust Robustus, con telaio in acciaio rinforzato e verniciatura gialla. Le manopole hanno paracolpi e le ruote sono rigide, per spostamenti fino a 200 kg. Misure: 110 × 46 × 56 cm. La ruota di ricambio è il codice 91880. Uso previsto: esclusivamente domestico, non idoneo all’uso pubblico.$d$
where sku = '91879' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello universale X-Robust Robustus in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche per uno scorrimento più agevole. Portata massima 300 kg. Misure: 120 × 48 × 61 cm. Ruota di ricambio codice 91882. Destinato solo a uso domestico, non adatto all’uso pubblico.$d$
where sku = '91881' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello X-Robust Robustus per carichi voluminosi, in acciaio rinforzato verniciato giallo. Manopole con paracolpi e ruote pneumatiche. Portata fino a 300 kg. Ingombro: L 56 × P 17 × H 110 cm, con pala da 50 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91883' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello saliscale X-Robust Robustus in acciaio rinforzato verniciato giallo, con supporto rotante a 6 ruote per salire e scendere i gradini. Portata massima 250 kg. Misure: 123 × 68 × 53 cm. Ruota di ricambio codice 92136. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91885' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello leggero X-Robust in acciaio verniciato blu, con ruote rigide. Pensato per piccoli trasporti domestici fino a 80 kg. Misure: 100 × 38 × 48 cm. Ruota di ricambio codice 91870. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91869' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello X-Robust per grandi volumi in acciaio verniciato blu, con pedana ribaltabile, manopole con paracolpi e ruote pneumatiche. Portata massima 250 kg. Misure: 116 × 55 × 68 cm. Ruota di ricambio codice 91874. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91873' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello universale X-Robust in acciaio verniciato blu, con manopole dotate di paracolpi e ruote pneumatiche. Adatto a carichi fino a 200 kg. Misure: 110 × 47 × 48 cm. Ruota di ricambio codice 91872. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91871' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello saliscale X-Robust in acciaio verniciato blu, con sistema rotante a 6 ruote (tris) per superare i gradini. Portata massima 120 kg. Misure: 130 × 50 × 57 cm. Ruota di ricambio codice 91876. Solo uso domestico, non adatto all’uso pubblico.$d$
where sku = '91875' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello portatutto Serena Group HT2101 in alluminio, pieghevole, con manico telescopico e pala richiudibile. Da chiuso è molto compatto; arriva già montato e pronto all’uso. Aperto misura 41 × 39 × H 110 cm; da chiuso 71,5 × 46 × 14,5 cm. Portata massima 90 kg. Certificazione TÜV-GS.$d$
where sku = '71784' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';

update public.products set description = $d$Carrello portatutto Serena Group HT200 per scatole pesanti, casse e bagagli, utile in furgone o garage. Ha 2 ruote pneumatiche da Ø 26 cm. Misure: 47 × 47 × H 120 cm. Portata massima 200 kg. Certificazione TÜV-GS.$d$
where sku = '71782' and category = 'Sicurezza' and subcategory = 'Carrelli manuali';
