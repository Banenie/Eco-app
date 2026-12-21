import os
import asyncpg

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://eco:eco@db:5432/eco")

pool: asyncpg.Pool | None = None


async def init_pool():
    global pool
    pool = await asyncpg.create_pool(dsn=DATABASE_URL, min_size=1, max_size=10)


async def close_pool():
    if pool:
        await pool.close()


async def init_db():
    async with pool.acquire() as conn:
        await conn.execute("""
            CREATE TABLE IF NOT EXISTS locations (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                address TEXT NOT NULL,
                lat DOUBLE PRECISION NOT NULL,
                lng DOUBLE PRECISION NOT NULL
            );

            CREATE TABLE IF NOT EXISTS submissions (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                material TEXT NOT NULL,
                amount NUMERIC NOT NULL,
                unit TEXT NOT NULL,
                date TIMESTAMPTZ NOT NULL,
                location_id TEXT,
                note TEXT,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            );

            CREATE TABLE IF NOT EXISTS articles (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                tag TEXT NOT NULL,
                read_time INTEGER NOT NULL,
                content TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS quizzes (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                description TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS quiz_questions (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                quiz_id TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
                position INTEGER NOT NULL,
                text TEXT NOT NULL,
                options JSONB NOT NULL,
                correct_index INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS quiz_results (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                quiz_id TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
                score INTEGER NOT NULL,
                total INTEGER NOT NULL,
                created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            );

            CREATE TABLE IF NOT EXISTS articles_read (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
                read_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                UNIQUE (article_id)
            );
        """)