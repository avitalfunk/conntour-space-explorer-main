import json
import os
from typing import Dict, List, Any
from pathlib import Path
import re 

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
MOCK_PATH = DATA_DIR / "mock-data.json"
HISTORY_PATH = DATA_DIR / "history.json"

def _load_json(path: Path, default):
    """Load JSON data from a file."""
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            return default
    return default

def _save_json(path: Path, data):
    """Save an object as JSON for frontend consumption."""
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2, default=str), encoding="utf-8")

class SpaceDB:
    def __init__(self):
        # Load and parse the JSON data
        data_path = os.path.join(os.path.dirname(__file__), "mock_data.json")
        with open(data_path, "r") as f:
            json_data = json.load(f)
        # Flatten and map the data to the expected format
        self._sources = []
        items = json_data.get("collection", {}).get("items", [])
        for idx, item in enumerate(items, start=1):
            data = item.get("data", [{}])[0]
            links = item.get("links", [])
            image_url = None
            for link in links:
                if link.get("render") == "image":
                    image_url = link.get("href")
                    break
            self._sources.append(
                {
                    "id": idx,
                    "name": data.get("title", f"NASA Item {idx}"),
                    "type": data.get("media_type", "unknown"),
                    "launch_date": data.get("date_created", ""),
                    "description": data.get("description", ""),
                    "image_url": image_url,
                    "status": "Active",
                }
            )
        self._next_id = len(self._sources) + 1
        self._history_path = os.path.join(os.path.dirname(__file__), "history.json")
        if not os.path.exists(self._history_path):
            with open(self._history_path, "w") as f:
                f.write("[]")
        with open(self._history_path, "r") as f:
            try:
                self._history: List[Dict[str, Any]] = json.load(f)
            except Exception:
                self._history = []

    def get_all_sources(self) -> List[Dict]:
        """Get all space sources."""
        return self._sources

    def _score(self, query: str, item: Dict[str, Any]) -> float:
        """Simple scoring function based on token matches."""
        q_tokens_word = re.findall(r"\w+", (query or "").lower())
        if not q_tokens_word:
            return 0.0

        hay = f"{item.get('name','')} {item.get('description','')} {item.get('type','')}".lower()
        hay_tokens = set(re.findall(r"\w+", hay))

        hits = sum(1 for t in q_tokens_word if t in hay_tokens)
        return round(100.0 * hits / len(q_tokens_word), 1) if hits else 0.0

    def search_sources(self, query: str) -> List[Dict[str, Any]]:
        """Search for sources matching the query."""
        q_tokens_sub = [t for t in (query or "").lower().split() if t.strip()]
        q_tokens_word = re.findall(r"\w+", (query or "").lower())

        scored: list[dict] = []
        for it in self._sources:
            hay = f"{it.get('name','')} {it.get('description','')} {it.get('type','')}".lower()
            hay_tokens = set(re.findall(r"\w+", hay))

            sub_ok  = any(t in hay for t in q_tokens_sub) if q_tokens_sub else False
            word_ok = any(t in hay_tokens for t in q_tokens_word) if q_tokens_word else False

            if sub_ok or word_ok:
                s = self._score(query, it)
                scored.append({**it, "score": s})

        scored.sort(key=lambda x: x["score"], reverse=True)
        return scored

    # ---- History ----
    def next_history_id(self) -> str:
        """Generate a new history record ID."""
        return str(len(self._history) + 1)

    def add_history_record(self, record: Dict[str, Any]) -> None:
        """Add a history record (newest first) and save to file."""
        self._history.insert(0, record)
        _save_json(HISTORY_PATH, self._history)

    def get_history(self, page: int, page_size: int) -> Dict[str, Any]:
        """Return a page of history with total."""
        start = (page - 1) * page_size
        end = start + page_size
        total = len(self._history)
        items = self._history[start:end]
        return {"items": items, "page": page, "pageSize": page_size, "total": total}

    def delete_history_record(self, rid: str) -> bool:
        """Delete a history record by ID; returns True/False"""
        for i, rec in enumerate(self._history):
            if rec.get("id") == rid:
                self._history.pop(i)
                _save_json(HISTORY_PATH, self._history)
                return True
        return False
    
    def get_all_history(self) -> List[Dict[str, Any]]:
        """Get all history records."""
        return self._history

