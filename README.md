# Cloudflare Chat Demo

Cloudflare Workers와 Durable Objects를 활용한 실시간 WebSocket 채팅 애플리케이션

## 기술 스택

- **Cloudflare Workers**: 서버리스 런타임
- **Durable Objects**: 상태 관리 및 WebSocket 연결 관리
- **Hono**: 경량 웹 프레임워크
- **PartyServer**: Durable Objects 기반 WebSocket 서버 라이브러리
- **hono-party**: Hono와 PartyServer 통합 미들웨어

## 프로젝트 구조

```
├── src/
│   ├── index.ts      # 메인 엔트리포인트, Hono 앱 및 미들웨어 설정
│   ├── ChatRoom.ts   # Durable Object 클래스, WebSocket 로직
│   └── Env.ts        # 타입 정의
├── public/
│   └── test.html     # 테스트용 채팅 클라이언트
└── wrangler.jsonc    # Cloudflare Workers 설정
```

## 주요 구현 내용

### 1. ChatRoom Durable Object (`src/ChatRoom.ts`)

WebSocket 연결을 관리하는 Durable Object 클래스:

- **Hibernate 모드**: 비활성 시 리소스 절약
- **메시지 히스토리**: 최근 100개 메시지 보관
- **실시간 브로드캐스트**: 모든 연결된 클라이언트에게 메시지 전송
- **접속/퇴장 알림**: 사용자 입장/퇴장 시 시스템 메시지 발송
- **온라인 사용자 수 표시**

### 2. Hono 앱 및 미들웨어 (`src/index.ts`)

- Hono 프레임워크 기반 HTTP 서버
- `partyserverMiddleware`를 통한 WebSocket 요청 자동 라우팅

### 3. 클라이언트 (`public/test.html`)

- PartySocket을 통한 WebSocket 연결
- 자동 재연결 기능 (최대 3회 재시도)
- 사용자명 설정 기능
- 메시지 히스토리 표시
- 반응형 UI

## 메시지 타입

```typescript
// 채팅 메시지
{ type: 'chat', username: string, message: string, timestamp: number }

// 시스템 메시지 (입장/퇴장)
{ type: 'system', message: string }

// 히스토리 (접속 시 수신)
{ type: 'history', messages: ChatMessage[] }
```

## 실행 방법

### 설치

```bash
pnpm install
```

### 개발 서버 실행

```bash
pnpm dev
```

### 배포

```bash
pnpm deploy
```

### 타입 생성

```bash
pnpm cf-typegen
```

## 테스트

개발 서버 실행 후 브라우저에서 `/test.html` 접속
