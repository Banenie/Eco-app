from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import init_pool, close_pool, init_db
from .routers import locations, submissions, progress, articles, quizzes


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_pool()
    await init_db()
    yield
    await close_pool()


app = FastAPI(title="Eco API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(locations.router, prefix="/api")
app.include_router(submissions.router, prefix="/api")
app.include_router(progress.router, prefix="/api")
app.include_router(articles.router, prefix="/api")
app.include_router(quizzes.router, prefix="/api")