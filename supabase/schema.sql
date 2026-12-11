-- Supabase 대시보드 > SQL Editor 에 전체를 붙여넣고 한 번 실행하세요.

create table public.items (
  id bigint generated always as identity primary key,
  title text not null check (char_length(btrim(title)) between 1 and 50),
  category text not null check (category in ('생활', '공부', '건강', '기타')),
  content text not null check (char_length(btrim(content)) between 1 and 500),
  created_at timestamptz not null default now()
);

-- 로그인이 없는 과제용 서비스라 방문자(anon) 누구나 읽고 쓸 수 있게 연다.
-- 실제 서비스라면 로그인을 붙이고 "본인 글만 수정/삭제"로 정책을 바꿔야 한다.
alter table public.items enable row level security;

create policy "anyone can use items" on public.items
  for all to anon using (true) with check (true);

grant select, insert, update, delete on public.items to anon;
