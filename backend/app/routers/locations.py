from fastapi import APIRouter
from ..schemas import LocationOut
from .. import db

router = APIRouter()


@router.get("/locations", response_model=list[LocationOut])
async def list_locations():
    async with db.pool.acquire() as conn:
        rows = await conn.fetch("SELECT id, name, address, lat, lng FROM locations")
    return [dict(r) for r in rows]