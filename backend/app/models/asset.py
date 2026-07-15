from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field


class Asset(SQLModel, table=True):
    __tablename__ = "assets"

    id: Optional[int] = Field(default=None, primary_key=True)
    character_id: int = Field(foreign_key="characters.id", index=True)
    type: str = Field(index=True)  # image, video, audio
    prompt: Optional[str] = None
    file_path: str
    scenario: Optional[str] = None
    metadata_json: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
