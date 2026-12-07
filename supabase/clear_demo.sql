-- Removes ALL demo rows so you can enter real data. Keeps the settings row and turns the demo banner off.
-- Run this in SQL Editor BEFORE adding your own content (it deletes everything in these tables).
delete from public.project_overview;
delete from public.team_members;
delete from public.supervisors;
delete from public.components;
delete from public.workflow_steps;
delete from public.timeline_events;
delete from public.gallery_items;
delete from public.documents;
delete from public.challenges;
delete from public.faqs;
delete from public.featured_media;
update public.project_settings set is_demo_data = false,
  university_ar = null, university_en = null, college_ar = null, college_en = null, department_ar = null, department_en = null
  where id = 1;
