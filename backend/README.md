# foodroadmap backend

FastAPI 서버. Vercel 프로젝트 `foodroadmap-api`(Root Directory `backend`, 리전 sin1)에 연결되어 있어 `master` 에 push 하면 자동으로 배포됩니다.

- 주소: https://foodroadmap-api.vercel.app
- DB: Neon Postgres (`DATABASE_URL`)
- 환경 변수: `DATABASE_URL`, `KAKAO_REST_API_KEY`, `DEEPSEEK_API_KEY`, `ADMIN_TOKEN`, `FRONTEND_ORIGINS` (Vercel 프로젝트 설정에서 관리)
