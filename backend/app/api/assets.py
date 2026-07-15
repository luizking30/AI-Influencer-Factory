from typing import List
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlmodel import Session, select

from app.db import get_session
from app.models.asset import Asset

router = APIRouter(prefix="/assets", tags=["assets"])


@router.get("/", response_model=List[Asset])
def list_assets(character_id: int | None = None, session: Session = Depends(get_session)):
    query = select(Asset)
    if character_id:
        query = query.where(Asset.character_id == character_id)
    return session.exec(query).all()


@router.get("/{asset_id}")
def get_asset(asset_id: int, session: Session = Depends(get_session)):
    asset = session.get(Asset, asset_id)
    if not asset:
        raise HTTPException(status_code=404, detail="Asset nao encontrado")
    return FileResponse(asset.file_path)


@router.delete("/{asset_id}")
def delete_asset(asset_id: int, session: Session = Depends(get_session)):
    asset = session.get(Asset, asset_id)
    if not asset:
        raise HTTPException(status_code=404, detail="Asset nao encontrado")
    session.delete(asset)
    session.commit()
    return {"ok": True}
