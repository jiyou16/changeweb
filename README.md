# 변화 노트 (changeweb)

바꾸고 싶은 것을 적어 두는 React SPA입니다. 목록·상세·등록·수정·삭제 데이터는 모두 Supabase에 저장됩니다.

## 기술 스택

React 19 · React Router 8 · Vite 8 · Supabase(Postgres) · Vercel

## 로컬 실행

Node.js 22 이상이 필요합니다.

1. [Supabase](https://supabase.com)에서 프로젝트를 만들고, **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql)을 한 번 실행합니다.
2. `.env.example`을 `.env.local`로 복사하고, Supabase **Connect** 화면의 URL과 publishable key를 채웁니다.
   `secret`·`service_role` 키는 넣으면 안 됩니다.

   ```bash
   cp .env.example .env.local
   ```

3. 설치하고 실행합니다.

   ```bash
   npm install
   npm run dev
   ```

그 밖의 명령: `npm run build`(빌드), `npm test`(검증 함수 테스트), `npm run lint`

## 배포 (Vercel)

Vercel에서 이 저장소를 Import하고, Environment Variables에 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_PUBLISHABLE_KEY`를 넣어 배포합니다.
`vercel.json`이 모든 주소를 `index.html`로 보내므로 `/items/1`을 새로고침해도 404가 나지 않습니다.

## 라우트

| 주소 | 페이지 | 하는 일 |
| --- | --- | --- |
| `/` | HomePage | 소개와 최근 기록 3개 |
| `/items` | ItemListPage | 목록, 분류 필터 |
| `/items/new` | ItemCreatePage | 등록 |
| `/items/:id` | ItemDetailPage | 상세, 삭제 |
| `/items/:id/edit` | ItemEditPage | 수정 |
| `*` | NotFoundPage | 없는 주소 |

## 구조 설명

```
src/
├─ pages/       주소 하나에 화면 하나. 데이터를 가져와 컴포넌트에 나눠 준다
├─ components/  props만 받아 그리는 재사용 부품
├─ hooks/       데이터 조회 + 로딩/에러 상태 (useItems, useItemDetail)
└─ lib/         React를 모르는 일반 함수 (Supabase 요청, 검증, 에러 문장)
```

### 컴포넌트를 나눈 기준

- 주소와 연결되면 `pages`, 두 곳 이상에서 쓰거나 혼자 설명되는 UI 부품이면 `components`.
- 예: `ItemForm`은 등록·수정이, `ItemCard`는 목록·미리보기가, `OptionGroup`은 필터·분류 선택이 함께 쓴다.
- 로딩·에러·빈 상태는 `Loading`, `ErrorState`, `EmptyState` 하나씩만 두고 모든 페이지가 쓴다.

### props와 state, 그리고 state를 둔 위치

props는 부모가 주는 값이라 받은 쪽이 바꾸지 않고, state는 컴포넌트가 기억하다가 바뀌면 다시 그리는 값이다.
state는 **그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모**에 둔다.

| state | 위치 | 이유 |
| --- | --- | --- |
| 입력값, 입력 에러, 제출 중 | `ItemForm` | 폼 안에서만 쓴다 |
| 필터 | `ItemListPage` | 필터 버튼과 목록이 함께 쓴다 |
| 목록/상세 데이터, 로딩, 에러 | 커스텀 훅 | 여러 페이지가 같은 방식으로 쓴다 |
| 알림 문구 | `Layout` | 페이지가 바뀌어도 남아 있어야 한다 |

걸러진 목록은 `items`와 `filter`로 계산할 수 있으므로 state로 두지 않는다.

### useEffect

- **언제**: 화면이 그려진 다음 실행된다. 의존성 배열의 값이 바뀌면 다시 실행된다.
- **데이터 요청**: `useItemDetail`은 `[id, reloadCount]`가 의존성이라 주소의 id가 바뀌거나 "다시 시도"를 누르면 다시 불러온다.
- **정리 함수**: 화면을 떠나거나 id가 바뀌면 `ignore = true`로 만들어, 늦게 온 응답이 새 화면을 덮지 않게 한다. `Toast`는 타이머를 지운다.
- 개발 모드에서 요청이 두 번 보이는 것은 `StrictMode`가 정리 함수를 점검하려고 한 번 더 실행하기 때문이다. 배포본에서는 한 번이다.

### 로딩 / 성공 / 실패 / 빈 상태

`loading`이면 `Loading` → `error`가 있으면 `ErrorState`(다시 시도 버튼) → 데이터가 없으면 `EmptyState` → 아니면 내용.

### 이벤트 → 상태 → 렌더링

1. 필터 클릭 → `filter` 변경 → 목록이 걸러진다.
2. 글자 입력 → `values` 변경 → 아래 미리보기가 바로 바뀐다.
3. 저장 성공 → `toast` 변경 → 알림이 떴다가 3초 뒤 사라진다.

### 한 번에 이어 보기: 기록을 수정할 때

`/items/3/edit` 접속 → **라우팅**이 `ItemEditPage`를 고름 → **컴포넌트**가 `useItemDetail('3')` 호출 → **상태** `loading`이 끝나고 `item`이 채워짐 → `ItemForm`에 props로 전달 → **이벤트** 저장 클릭 → Supabase 수정 요청 → 상세로 이동하고 `toast` 변경 → **렌더링** 바뀐 내용과 알림 표시

## 알아 둘 점

로그인이 없어서 주소를 아는 사람은 누구나 글을 등록·수정·삭제할 수 있습니다. 개인정보는 적지 마세요.
