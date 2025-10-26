from typing import List, Optional
from datetime import datetime
from pathlib import Path

from data.db import SpaceDB
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Source, SearchItem, SearchRecord
import json

app = FastAPI(title="Space Explorer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


db = SpaceDB()


@app.get("/api/sources", response_model=List[Source])
def get_sources():
    sources = db.get_all_sources()
    return sources

@app.get("/api/search")
def search(q: Optional[str] = None):
    """
    Search for space sources matching the query.
    Returns a list of matching sources with their scores.
    """
    if not q:
        return {"query": "", "results": []}

    results_raw = db.search_sources(q)
    results = [SearchItem(**r) for r in results_raw]
    rec = SearchRecord(
        id=db.next_history_id(),
        query=q,
        results=results,
        createdAt=datetime.utcnow()
    )
    db.add_history_record(rec.model_dump())
    return {"query": q, "results": results}

@app.get("/api/history")
def get_history(page: int = 1, pageSize: int = 10):
    """
    GET /api/history?page=&pageSize=
    Returns a page of history with total.
    """
    return db.get_history(page=page, page_size=pageSize)

@app.delete("/api/history/{record_id}")
def delete_history(record_id: str):
    """
    DELETE /api/history/{record_id}
    Deletes a history record by ID.
    """
    ok = db.delete_history_record(record_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Record not found")
    return {"ok": True}
