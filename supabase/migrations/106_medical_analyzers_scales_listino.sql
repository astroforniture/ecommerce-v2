-- Analizzatori e bilance: prezzi imponibili, foto locali, rimozione di due analizzatori.

update public.products
set price = 1650,
    image_url = '/images/gima/big-25015.jpg'
where sku in ('25015', 'gima-25015');

update public.products
set price = 900,
    image_url = '/images/gima/big-24600.jpg'
where sku in ('24600', 'gima-24600')
   or lower(trim(name)) = 'analizzatore immunologico di fluorescenza';

update public.products
set price = 950,
    image_url = '/images/gima/big-27245.jpg'
where sku in ('27245', 'gima-27245');

update public.products
set price = 65,
    image_url = '/images/gima/big-27240.jpg'
where sku in ('27240', 'gima-27240');

update public.products
set price = 30,
    image_url = '/images/gima/big-27094.jpg'
where sku in ('27094', 'gima-27094');

do $$
declare
  targets text[] := array[
    'gima-27640', '27640', 'gima-33200', '33200',
    'af-diag-colesterolo-analizzatore', 'af-diag-immuno-analizzatore'
  ];
  pid uuid;
  s text;
begin
  for pid in
    select id from public.products
    where lower(trim(name)) in (
      'analizzatore colesterolo professionale',
      'analizzatore immunologico'
    )
  loop
    if exists (
      select 1 from information_schema.tables
      where table_schema = 'public' and table_name = 'product_quantity_prices'
    ) then
      delete from public.product_quantity_prices where product_id = pid;
    end if;
    delete from public.products where id = pid;
  end loop;

  foreach s in array targets loop
    select id into pid from public.products where sku = s limit 1;
    if pid is not null then
      if exists (
        select 1 from information_schema.tables
        where table_schema = 'public' and table_name = 'product_quantity_prices'
      ) then
        delete from public.product_quantity_prices where product_id = pid;
      end if;
      delete from public.products where id = pid;
    end if;
  end loop;
end $$;
