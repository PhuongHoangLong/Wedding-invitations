-- Chạy file này một lần trong Supabase Dashboard > SQL Editor.
alter table public.wishes alter column name type text;
alter table public.wishes alter column message type text;
alter table public.wishes alter column guest_side type text;

alter table public.wishes drop constraint if exists wishes_name_check;
alter table public.wishes drop constraint if exists wishes_message_check;
alter table public.wishes add constraint wishes_name_check
  check (char_length(trim(name)) between 1 and 80);
alter table public.wishes add constraint wishes_message_check
  check (char_length(trim(message)) between 1 and 500);

drop policy if exists "Public can submit wishes" on public.wishes;
create policy "Public can submit wishes"
  on public.wishes
  for insert
  to anon
  with check (
    is_approved = true
    and char_length(trim(name)) between 1 and 80
    and char_length(trim(message)) between 1 and 500
    and (guest_side is null or guest_side in ('groom', 'bride'))
  );
