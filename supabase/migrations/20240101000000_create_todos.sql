-- todos 테이블 생성
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  is_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at 자동 갱신 트리거
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger todos_updated_at
  before update on public.todos
  for each row execute procedure public.handle_updated_at();

-- RLS 활성화 (선택: 인증 없이 누구나 사용)
alter table public.todos enable row level security;

-- 인증 없이 전체 공개 접근 허용 (데모용)
-- 실서비스에서는 auth.uid() 기반 정책으로 교체하세요
create policy "Allow public access" on public.todos
  for all using (true) with check (true);
