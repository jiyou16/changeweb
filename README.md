# 변화 노트 (changeweb)

바꾸고 싶은 것을 적어 두는 React SPA입니다. 목록·상세·등록·수정·삭제 데이터는 모두 Supabase에 저장됩니다.

- **배포 URL**: https://changeweb.vercel.app
- **GitHub 저장소**: https://github.com/jiyou16/changeweb
- **배포 사이트 CRUD 동작 증빙**: [아래 테스트 시나리오와 스크린샷](#배포-사이트-crud-테스트)

## 배포 사이트 CRUD 테스트

2026-12-11에 https://changeweb.vercel.app 에서 실제 Supabase 데이터로 실행한 결과입니다. 로그인 없이 같은 순서로 따라 해 볼 수 있습니다.

| # | 동작 | 따라 하기 | 기대 결과 | Supabase 응답 | 결과 |
| --- | --- | --- | --- | --- | --- |
| 1 | 목록 조회 (Read) | [`/items`](https://changeweb.vercel.app/items) 접속 | 저장된 글 목록이 나온다 | `GET 200` | ✅ |
| 2 | 등록 (Create) | `/items/new`에서 제목·내용 입력 → **저장** | 상세로 이동하고 "기록을 저장했어요." 알림 | `POST 201` | ✅ |
| 3 | 상세 조회 (Read) | 등록된 글 주소(이번 테스트는 `/items/6`)를 직접 열기 | 404 없이 같은 글이 나온다 | `GET 200` | ✅ |
| 4 | 수정 (Update) | **수정** → 제목 변경 → **수정 저장** | 바뀐 제목과 "기록을 수정했어요." 알림 | `PATCH 200` | ✅ |
| 5 | 삭제 (Delete) | **삭제** → 확인 | 목록으로 이동, 글이 사라지고 "기록을 삭제했어요." 알림 | `DELETE 200` | ✅ |
| 6 | 삭제 확인 | 지운 글 주소(이번 테스트는 `/items/6`)를 다시 열기 | Not Found 화면이 나온다 | `GET 200` (0건) | ✅ |

| 1. 목록 조회 | 2. 등록 |
| --- | --- |
| ![목록에 글 3개가 보이는 화면](docs/crud/1-list.png) | ![새 글의 상세 화면과 저장 알림](docs/crud/2-create.png) |

| 3. 상세 조회 (주소로 직접 접속) | 4. 수정 |
| --- | --- |
| ![주소를 직접 열어 본 상세 화면](docs/crud/3-detail.png) | ![제목이 바뀐 상세 화면과 수정 알림](docs/crud/4-update.png) |

| 5. 삭제 | 6. 삭제된 글 주소 |
| --- | --- |
| ![글이 사라진 목록 화면과 삭제 알림](docs/crud/5-delete.png) | ![페이지를 찾을 수 없다는 화면](docs/crud/6-not-found.png) |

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

`loading`이면 `Loading` → `error`가 있으면 `ErrorState`(다시 시도 버튼) → 목록이 비었으면 `EmptyState`(상세·수정은 `NotFoundPage`) → 아니면 내용.

### 상태가 바뀌는 주요 지점 3곳

React는 state가 바뀌면 **그 state를 가진 컴포넌트와 자식들**을 다시 렌더링한다.

| | 이벤트 | 바뀌는 state와 위치 | 다시 그려지는 것 | 이유 |
| --- | --- | --- | --- | --- |
| ① | 분류 필터 클릭 | `filter` — [`src/pages/ItemListPage.jsx` 22행](src/pages/ItemListPage.jsx#L22) | `ItemListPage` → `ItemList` | 렌더링 때 `visibleItems`를 새 `filter`로 다시 계산해 props로 넘긴다. `useEffect`의 의존성은 그대로라 서버 요청은 없다. |
| ② | 폼에 글자 입력 | `values`, `errors` — [`src/components/ItemForm.jsx` 27행](src/components/ItemForm.jsx#L27) | `ItemForm` → `Input`, 미리보기 `ItemCard` | 입력칸과 미리보기가 같은 `values`를 읽는다. 그 칸의 에러 문구도 사라진다. |
| ③ | 저장·수정·삭제 성공 | `toast` — [`src/components/Layout.jsx` 14행](src/components/Layout.jsx#L14) | `Layout` → `Toast` | `Toast`가 새 `message`를 받아 알림을 그린다. 3초 뒤 `toast`가 빈 값이 되면 한 번 더 렌더링되어 사라진다. |

코드에서는 `[상태 변화 ①]`처럼 검색하면 같은 설명이 주석으로 있다.

### 라우팅에서 화면까지: `/items/3`을 열었을 때

```mermaid
flowchart TD
  A["주소 /items/3"] --> B["BrowserRouter: 현재 주소를 알려 줌"]
  B --> C{"Routes: 맞는 Route 찾기"}
  C -- "맞는 주소 없음" --> N["NotFoundPage"]
  C -- "items/:id" --> D["Layout의 Outlet 자리에 ItemDetailPage"]
  D --> E["useParams: id = '3'"]
  E --> F["useItemDetail('3')"]
  F --> G["첫 렌더링: loading = true, Loading 표시"]
  G --> H["useEffect 실행: getItem('3')으로 Supabase 요청"]
  H --> I{"응답: state 변경 후 다시 렌더링"}
  I -- "실패: error" --> J["ErrorState + 다시 시도"]
  I -- "없는 글: item = null" --> N
  I -- "성공: item" --> K["상세 내용"]
  J -- "다시 시도 클릭: reloadCount 변경" --> H
```

1. **라우팅** — [`src/App.jsx` 22행](src/App.jsx#L22): 주소가 `items/:id`와 맞아 `ItemDetailPage`가 선택된다.
2. **컴포넌트** — [`src/pages/ItemDetailPage.jsx` 13행](src/pages/ItemDetailPage.jsx#L13): `useParams()`로 `id`를 꺼내 `useItemDetail(id)`에 넘긴다.
3. **useEffect** — [`src/hooks/useItemDetail.js` 13행](src/hooks/useItemDetail.js#L13): 첫 렌더링 뒤 실행되어 데이터를 요청하고, 응답이 오면 state를 바꾼다. 주소의 `id`가 바뀌면 의존성 `[id, reloadCount]` 때문에 다시 실행된다.
4. **렌더링** — [`src/pages/ItemDetailPage.jsx` 37행](src/pages/ItemDetailPage.jsx#L37): `loading` → `error` → `item` 순서로 확인해 보여 줄 화면을 고른다.

코드에서는 `[흐름 1]`처럼 검색하면 된다.

## 백엔드: Supabase를 고른 이유

| 기준 | Supabase | Firebase(Firestore) | 이 프로젝트의 판단 |
| --- | --- | --- | --- |
| 데이터 형태 | 표(Postgres) | 문서(NoSQL) | 모든 기록의 항목이 제목·분류·내용으로 같아 표가 잘 맞는다 |
| 값 검사 | 테이블에 글자 수·허용 분류를 `check`로 지정 | 보안 규칙에 조건을 작성 | SQL 한 파일([`schema.sql`](supabase/schema.sql))에 구조·검사·권한을 모두 적을 수 있다 |
| 요청 실패 | 결과로 `error`가 온다 | 오프라인에서는 쓰기가 연결될 때까지 대기한다 | 실패를 바로 화면에 보여 줘야 하는 과제라 Supabase가 단순하다 |
| 비용 | 무료 요금제 | 무료 요금제 | 둘 다 충분하다. 단, Supabase는 한동안 안 쓰면 프로젝트가 멈출 수 있다 |

### 연동하면서 어려웠던 점과 해결

| 문제 | 원인 | 해결 |
| --- | --- | --- |
| 요청이 실패해도 `try/catch`에 안 걸린다 | supabase-js는 예외를 던지지 않고 `{ error }`를 돌려준다 | [`src/lib/items.js`](src/lib/items.js)의 `run()`에서 `error`가 있으면 던지게 했다 |
| 권한이 없거나 이미 지운 글인데 삭제가 성공처럼 보일 수 있다 | 지워진 행이 0개여도 에러가 아니다 | `.select().single()`을 붙여 0개면 에러가 되게 했다 |
| Connect 화면의 환경변수 이름이 이 앱과 달랐다 | 기본 예시가 Next.js용 `NEXT_PUBLIC_`이었다 | Vite는 `VITE_`로 시작하는 값만 읽으므로 이름을 바꿨다. 빠뜨리면 [`vite.config.js`](vite.config.js)에서 빌드가 멈춘다 |
| 연결이 끊기면 에러가 약 7초 뒤에 나온다 | supabase-js가 조회를 자동으로 여러 번 다시 시도한다 | 그동안 `Loading`을 보여 주고, 끝내 실패하면 `ErrorState`와 다시 시도 버튼을 보여 준다 |

## 알아 둘 점

로그인이 없어서 주소를 아는 사람은 누구나 글을 등록·수정·삭제할 수 있습니다. 개인정보는 적지 마세요.
