# Multi-Agent Enterprise Platform Based on LangGraph

基于 LangGraph 的企业级多智能体平台，包含两大业务 Agent + 统一前端基座。

## 项目结构

```
├── frontend/          # React + Vite + Ant Design
├── backend/           # FastAPI + LangGraph
├── docker-compose.yml # 本地开发依赖（PostgreSQL + Redis）
└── README.md
```

## 快速开始

### 前置要求

- Python 3.12+
- Node.js 20+
- [uv](https://docs.astral.sh/uv/) (Python 包管理)
- [pnpm](https://pnpm.io/) (Node 包管理)
- Docker & Docker Compose (本地数据库)

### 1. 启动本地数据库

```bash
docker compose up -d
```

### 2. 启动后端

```bash
cd backend
cp .env.example .env    # 编辑 .env 填入真实配置
uv sync
uv run uvicorn main:app --reload --port 8000
```

### 3. 启动前端

```bash
cd frontend
pnpm install
pnpm dev
```

### 4. 访问

- 前端：http://localhost:5173
- 后端 API：http://localhost:8000
- 后端健康检查：http://localhost:8000/health

## License

MIT
