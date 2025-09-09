from typing import List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy.dialects.postgresql import insert
from backend import models


def _filter_to_model_columns(model, row: dict) -> dict:
    """Keep only keys that are actual model columns and clean values."""
    valid_keys = {c.name for c in model.__table__.columns}
    cleaned = {}
    for k, v in row.items():
        if k in valid_keys:
            if isinstance(v, (dict, list)):
                cleaned[k] = str(v)
            else:
                cleaned[k] = v
    return cleaned

def bulk_insert_if_not_exists(model, db: Session, data: List[Dict[str, Any]]):

    if not data:
        return

    cleaned = [_filter_to_model_columns(model, row) for row in data]
    stmt = insert(model).values(cleaned)
    stmt = stmt.on_conflict_do_nothing(index_elements=['id'])
    db.execute(stmt)
    db.commit()

def insert_startups_and_founders(db: Session, startups: List[Dict[str, Any]]):
    """Insert startups and their nested founders."""
    if not startups:
        return

    startup_rows = [_filter_to_model_columns(models.Startup, s) for s in startups]
    bulk_insert_if_not_exists(models.Startup, db, startup_rows)

    # collect founders
    all_founders = []
    for s in startups:
        for f in s.get("founders", []):
            row = _filter_to_model_columns(models.Founder, f)
            row["startup_id"] = s["id"]  # FK link
            all_founders.append(row)
    bulk_insert_if_not_exists(models.Founder, db, all_founders)


def insert_users(db: Session, users: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.User, u) for u in users]
    bulk_insert_if_not_exists(models.User, db, cleaned)

def insert_founders(db: Session, founders: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.Founder, f) for f in founders]
    bulk_insert_if_not_exists(models.Founder, db, cleaned)

def insert_investors(db: Session, investors: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.Investor, i) for i in investors]
    bulk_insert_if_not_exists(models.Investor, db, cleaned)

def insert_news(db: Session, news: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.News, n) for n in news]
    bulk_insert_if_not_exists(models.News, db, cleaned)

def insert_partners(db: Session, partners: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.Partner, p) for p in partners]
    bulk_insert_if_not_exists(models.Partner, db, cleaned)

def insert_events(db: Session, events: List[Dict[str, Any]]):
    cleaned = [_filter_to_model_columns(models.Event, e) for e in events]
    bulk_insert_if_not_exists(models.Event, db, cleaned)
