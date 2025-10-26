from typing import Optional, List
from datetime import datetime

from pydantic import BaseModel


class Source(BaseModel):
    id: int
    name: str
    type: str
    launch_date: str
    description: str
    image_url: Optional[str]
    status: str

class SearchItem(Source):
    score: float  

class SearchRecord(BaseModel):
    id: str
    query: str
    results: List[SearchItem]
    createdAt: datetime