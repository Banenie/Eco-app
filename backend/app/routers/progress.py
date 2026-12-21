from fastapi import APIRouter
from .. import db
from ..schemas import ProgressOut
from ..domain.badges import get_badges_with_status
from ..domain.comparisons import get_random_comparison

router = APIRouter()

MATERIALS = [
    ("paper", "Бумага", "kg"),
    ("plastic", "Пластик", "kg"),
    ("glass", "Стекло", "kg"),
    ("metal", "Металл", "kg"),
    ("other", "Другое", "kg"),
]


@router.get("/progress", response_model=ProgressOut)
async def get_progress():
    async with db.pool.acquire() as conn:
        subs = await conn.fetch("SELECT material, amount, unit FROM submissions")
        quiz_rows = await conn.fetch("SELECT quiz_id, score, total FROM quiz_results")
        read_rows = await conn.fetch("SELECT article_id FROM articles_read")

    submissions = [
        {"material": r["material"], "amount": float(r["amount"]), "unit": r["unit"]}
        for r in subs
    ]

    total_kg = sum(s["amount"] for s in submissions if s["unit"] == "kg")

    by_material = []
    for mid, label, unit in MATERIALS:
        total = sum(s["amount"] for s in submissions if s["material"] == mid)
        by_material.append({"id": mid, "label": label, "total": total, "unit": unit})

    quiz_results = {r["quiz_id"]: {"score": r["score"], "total": r["total"]} for r in quiz_rows}
    articles_read = [r["article_id"] for r in read_rows]

    badges = get_badges_with_status(submissions, len(quiz_results), len(articles_read))
    comparison = get_random_comparison(total_kg)

    return {
        "total_kg": total_kg,
        "by_material": by_material,
        "badges": badges,
        "quiz_results": quiz_results,
        "articles_read": articles_read,
        "comparison": comparison,
    }