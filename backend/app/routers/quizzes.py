import json
from fastapi import APIRouter, HTTPException
from .. import db
from ..schemas import QuizListItem, QuizOut, QuizSubmit, QuizResultOut

router = APIRouter()


@router.get("/quizzes", response_model=list[QuizListItem])
async def list_quizzes():
    async with db.pool.acquire() as conn:
        rows = await conn.fetch(
            """
            SELECT q.id, q.title, q.description, COUNT(qq.id) AS question_count
            FROM quizzes q
            LEFT JOIN quiz_questions qq ON qq.quiz_id = q.id
            GROUP BY q.id
            ORDER BY q.id
            """
        )
    return [
        {
            "id": r["id"],
            "title": r["title"],
            "description": r["description"],
            "question_count": int(r["question_count"]),
        }
        for r in rows
    ]


@router.get("/quizzes/{quiz_id}", response_model=QuizOut)
async def get_quiz(quiz_id: str):
    async with db.pool.acquire() as conn:
        quiz = await conn.fetchrow("SELECT id, title, description FROM quizzes WHERE id = $1", quiz_id)
        if not quiz:
            raise HTTPException(status_code=404, detail="Quiz not found")
        questions = await conn.fetch(
            """
            SELECT id, text, options, correct_index
            FROM quiz_questions
            WHERE quiz_id = $1
            ORDER BY position
            """,
            quiz_id,
        )
    return {
        "id": quiz["id"],
        "title": quiz["title"],
        "description": quiz["description"],
        "questions": [
            {
                "id": str(q["id"]),
                "text": q["text"],
                "options": json.loads(q["options"]) if isinstance(q["options"], str) else q["options"],
                "correct_index": q["correct_index"],
            }
            for q in questions
        ],
    }


@router.post("/quizzes/{quiz_id}/submit", response_model=QuizResultOut)
async def submit_quiz(quiz_id: str, payload: QuizSubmit):
    async with db.pool.acquire() as conn:
        questions = await conn.fetch(
            "SELECT id, correct_index FROM quiz_questions WHERE quiz_id = $1",
            quiz_id,
        )
        if not questions:
            raise HTTPException(status_code=404, detail="Quiz not found")

        score = sum(
            1 for q in questions
            if payload.answers.get(str(q["id"])) == q["correct_index"]
        )
        total = len(questions)

        await conn.execute(
            "INSERT INTO quiz_results (quiz_id, score, total) VALUES ($1, $2, $3)",
            quiz_id,
            score,
            total,
        )

    return {"score": score, "total": total}