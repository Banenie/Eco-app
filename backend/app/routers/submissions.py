from datetime import datetime
from fastapi import APIRouter, HTTPException
from .. import db
from ..schemas import SubmissionCreate, SubmissionOut

router = APIRouter()


@router.get("/submissions", response_model=list[SubmissionOut])
async def list_submissions():
    async with db.pool.acquire() as conn:
        rows = await conn.fetch(
            "SELECT id, material, amount, unit, date, location_id FROM submissions ORDER BY date DESC"
        )
    return [
        {
            "id": str(r["id"]),
            "material": r["material"],
            "amount": float(r["amount"]),
            "unit": r["unit"],
            "date": r["date"].isoformat(),
            "location_id": r["location_id"],
        }
        for r in rows
    ]


@router.post("/submissions", response_model=SubmissionOut)
async def create_submission(payload: SubmissionCreate):
    try:
        parsed_date = datetime.fromisoformat(payload.date.replace("Z", "+00:00"))
    except ValueError:
        raise HTTPException(status_code=422, detail="Invalid date format")

    async with db.pool.acquire() as conn:
        row = await conn.fetchrow(
            """
            INSERT INTO submissions (material, amount, unit, date, location_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, material, amount, unit, date, location_id
            """,
            payload.material,
            payload.amount,
            payload.unit,
            parsed_date,
            payload.location_id,
        )
    return {
        "id": str(row["id"]),
        "material": row["material"],
        "amount": float(row["amount"]),
        "unit": row["unit"],
        "date": row["date"].isoformat(),
        "location_id": row["location_id"],
    }


@router.delete("/submissions/{submission_id}")
async def delete_submission(submission_id: str):
    async with db.pool.acquire() as conn:
        result = await conn.execute("DELETE FROM submissions WHERE id = $1::uuid", submission_id)
    if result == "DELETE 0":
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}