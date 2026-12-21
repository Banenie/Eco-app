from fastapi import APIRouter, HTTPException
from .. import db
from ..schemas import ArticleListItem, ArticleOut

router = APIRouter()


@router.get("/articles", response_model=list[ArticleListItem])
async def list_articles():
    async with db.pool.acquire() as conn:
        rows = await conn.fetch("SELECT id, title, tag, read_time FROM articles ORDER BY id")
    return [dict(r) for r in rows]


@router.get("/articles/{article_id}", response_model=ArticleOut)
async def get_article(article_id: str):
    async with db.pool.acquire() as conn:
        row = await conn.fetchrow(
            "SELECT id, title, tag, read_time, content FROM articles WHERE id = $1",
            article_id,
        )
    if not row:
        raise HTTPException(status_code=404, detail="Article not found")
    return dict(row)


@router.post("/articles/{article_id}/read")
async def mark_read(article_id: str):
    async with db.pool.acquire() as conn:
        exists = await conn.fetchval("SELECT 1 FROM articles WHERE id = $1", article_id)
        if not exists:
            raise HTTPException(status_code=404, detail="Article not found")
        await conn.execute(
            "INSERT INTO articles_read (article_id) VALUES ($1) ON CONFLICT (article_id) DO NOTHING",
            article_id,
        )
    return {"ok": True}