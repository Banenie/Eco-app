from typing import Any

BADGES = [
    {"id": "first-submission", "title": "Первая сдача", "description": "Сдать материал в первый раз"},
    {"id": "ten-kg", "title": "10 кг", "description": "Сдать 10 кг материалов"},
    {"id": "fifty-kg", "title": "50 кг", "description": "Сдать 50 кг материалов"},
    {"id": "hundred-kg", "title": "100 кг", "description": "Сдать 100 кг материалов"},
    {"id": "first-quiz", "title": "Первый квиз", "description": "Пройти первый квиз"},
    {"id": "five-articles", "title": "5 статей", "description": "Прочитать 5 статей"},
]


def _total_kg(submissions: list[dict[str, Any]]) -> float:
    return sum(s["amount"] for s in submissions if s["unit"] == "kg")


def get_badges_with_status(
    submissions: list[dict[str, Any]],
    quizzes_passed: int,
    articles_read: int,
) -> list[dict]:
    total = _total_kg(submissions)
    conditions = {
        "first-submission": len(submissions) >= 1,
        "ten-kg": total >= 10,
        "fifty-kg": total >= 50,
        "hundred-kg": total >= 100,
        "first-quiz": quizzes_passed >= 1,
        "five-articles": articles_read >= 5,
    }
    return [
        {**b, "earned": conditions.get(b["id"], False)}
        for b in BADGES
    ]