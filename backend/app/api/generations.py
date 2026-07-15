from fastapi import APIRouter

from app.services import job_tracker

router = APIRouter(prefix="/generations", tags=["generations"])


@router.get("/active")
def list_active():
    return job_tracker.get_active()


@router.get("/recent")
def list_recent():
    return job_tracker.get_completed()
