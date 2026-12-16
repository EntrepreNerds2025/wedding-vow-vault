-- Run only on a disposable local Postgres instance with the draft schema.
-- The assertions use fictional data and roll back every write.
begin;
do $test$
declare
  ref uuid := gen_random_uuid();
  legacy uuid := gen_random_uuid();
  visitor jsonb := jsonb_build_object('transport','resend','email','fictional@example.test','kind','corporate');
  token uuid;
  jobs integer;
  i integer;
begin
  if has_function_privilege('anon','public.accept_inquiry(uuid,jsonb,text)','EXECUTE')
     or has_function_privilege('authenticated','public.lease_inquiries(uuid)','EXECUTE')
     or has_table_privilege('anon','public.site_inquiry_receipts','SELECT')
     or has_table_privilege('authenticated','public.site_inquiry_queue','UPDATE')
     or not has_function_privilege('service_role','public.accept_inquiry(uuid,jsonb,text)','EXECUTE')
  then raise exception 'unexpected database privileges'; end if;

  if not public.accept_inquiry(ref,visitor,'test') then raise exception 'initial save rejected'; end if;
  if not public.accept_inquiry(ref,visitor,'test') then raise exception 'duplicate rejected'; end if;
  if public.accept_inquiry(ref,visitor||'{"kind":"other"}','test') then raise exception 'reference collision'; end if;
  if (select array_agg(job order by job) from public.site_inquiry_queue where id=ref)
     is distinct from array['owner','receipt'] then raise exception 'wrong independent jobs'; end if;

  select count(*) into jobs from public.lease_inquiries(ref);
  if jobs<>2 then raise exception 'expected two leases'; end if;
  if exists(select 1 from public.lease_inquiries(ref)) then raise exception 'active lease stolen'; end if;
  perform public.finish_inquiry(ref,'owner',gen_random_uuid(),null);
  if exists(select 1 from public.site_inquiry_queue where id=ref and accepted_at is not null)
    then raise exception 'stale worker accepted'; end if;
  select lease into token from public.site_inquiry_queue where id=ref and job='receipt';
  perform public.finish_inquiry(ref,'receipt',token,null);
  select lease into token from public.site_inquiry_queue where id=ref and job='owner';
  perform public.finish_inquiry(ref,'owner',token,'mail_503');
  if exists(select 1 from public.lease_inquiries(ref)) then raise exception 'retry ignored backoff'; end if;
  update public.site_inquiry_queue set next_try=now() where id=ref and job='owner';
  select lease into strict token from public.lease_inquiries(ref);
  perform public.finish_inquiry(ref,'owner',token,null);
  if (select count(*) from public.site_inquiry_queue where id=ref and accepted_at is not null
      and attempts=case when job='receipt' then 1 else 2 end)<>2 then raise exception 'wrong retry'; end if;

  perform public.accept_inquiry(legacy,visitor-'transport','legacy');
  if (select count(*) from public.site_inquiry_queue where id=legacy)<>3
    then raise exception 'legacy jobs changed'; end if;
  update public.site_inquiry_queue set attempts=12, next_try=now() where id=legacy;
  if exists(select 1 from public.lease_inquiries(legacy)) then raise exception 'exhausted lease repeated'; end if;

  for i in 1..2 loop
    perform public.accept_inquiry(gen_random_uuid(),visitor,'test');
  end loop;
  begin
    perform public.accept_inquiry(gen_random_uuid(),visitor,'different-ip');
    raise exception 'address limit missing';
  exception when sqlstate 'P0429' then null;
  end;
  for i in 1..8 loop
    perform public.accept_inquiry(gen_random_uuid(),jsonb_build_object('email','test'||i||'@example.test'),'shared-ip');
  end loop;
  begin
    perform public.accept_inquiry(gen_random_uuid(),visitor||'{"email":"extra@example.test"}','shared-ip');
    raise exception 'IP limit missing';
  exception when sqlstate 'P0429' then null;
  end;
end $test$;
rollback;
