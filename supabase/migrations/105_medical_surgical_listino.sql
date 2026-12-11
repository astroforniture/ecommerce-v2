-- Listino strumenti, cateteri e suture: prezzi imponibili, foto locali, rimozione di due ETHILON.

update public.products
set price = 2.5,
    image_url = '/images/gima/big-26703.jpg'
where sku in ('AMS-0009', '26698', 'gima-26698')
   or name ilike 'BISTURI RETTO - 13 cm%';

update public.products
set price = 240,
    image_url = '/images/gima/big-30586.jpg'
where sku in ('AMS-0074', '30586', 'gima-30586')
   or name ilike 'DISPOSITIVO CRIOCHIRURGICO CRYOMEGA%';

update public.products set price = 170, image_url = '/images/gima/big-23663.jpg' where sku in ('23663', 'gima-23663');
update public.products set price = 170, image_url = '/images/gima/big-23664.jpg' where sku in ('23664', 'gima-23664');
update public.products set price = 80, image_url = '/images/gima/big-23733.jpg' where sku in ('23733', 'gima-23733');
update public.products set price = 80, image_url = '/images/gima/big-23734.jpg' where sku in ('23734', 'gima-23734');
update public.products set price = 60, image_url = '/images/gima/big-39122.jpg' where sku in ('39122', 'gima-39122');
update public.products set price = 70, image_url = '/images/gima/big-39123.jpg' where sku in ('39123', 'gima-39123');
update public.products set price = 385, image_url = '/images/gima/big-22294.jpg' where sku in ('22294', 'gima-22294');
update public.products set price = 290, image_url = '/images/gima/big-22296.jpg' where sku in ('22296', 'gima-22296');
update public.products set price = 140, image_url = '/images/gima/big-22302.jpg' where sku in ('22302', 'gima-22302');
update public.products set price = 140, image_url = '/images/gima/big-22303.jpg' where sku in ('22303', 'gima-22303');
update public.products set price = 255, image_url = '/images/gima/big-22360.jpg' where sku in ('22360', 'gima-22360');
update public.products set price = 240, image_url = '/images/gima/big-22362.jpg' where sku in ('22362', 'gima-22362');
update public.products set price = 240, image_url = '/images/gima/big-22363.jpg' where sku in ('22363', 'gima-22363');
update public.products set image_url = '/images/gima/big-22361.jpg' where sku in ('22361', 'gima-22361');
update public.products set price = 170, image_url = '/images/gima/big-22300.jpg' where sku in ('22300', 'gima-22300');
update public.products set price = 150, image_url = '/images/gima/big-22301.jpg' where sku in ('22301', 'gima-22301');
update public.products set price = 270, image_url = '/images/gima/big-22307.jpg' where sku in ('22307', 'gima-22307');
update public.products set price = 190, image_url = '/images/gima/big-22320.jpg' where sku in ('22320', 'gima-22320');

do $$
declare
  skus text[] := array['gima-22297', '22297', 'gima-22299', '22299', 'gima-22304', '22304', 'gima-22305', '22305'];
  pid uuid;
  s text;
begin
  foreach s in array skus loop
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
