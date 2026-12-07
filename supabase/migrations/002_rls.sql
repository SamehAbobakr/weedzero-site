-- Public read-only access. Visitors (anon key) can SELECT visible rows; INSERT/UPDATE/DELETE are denied.
-- Content is edited from the Supabase Dashboard, which uses a privileged role and bypasses RLS.
do $$
declare t text;
begin
  foreach t in array array['project_settings','project_overview','team_members','supervisors','components','workflow_steps','timeline_events','gallery_items','documents','challenges','faqs','featured_media']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public read" on public.%I', t);
    if t = 'project_settings' then
      execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    else
      execute format('create policy "public read" on public.%I for select to anon, authenticated using (is_visible)', t);
    end if;
    -- Defense in depth: also remove table privileges, then grant SELECT only.
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
  end loop;
end $$;
-- No INSERT/UPDATE/DELETE policies exist, so those operations are rejected for visitors.
