"""Data-access placeholders. Replace each function body with real DB queries.

No records are stored here; every read returns an empty result until the database is attached.
"""
from fastapi import HTTPException


def get_or_404(record, label: str):
    if record is None:
        raise HTTPException(404, f"{label} not found")
    return record


def not_connected(service: str):
    raise HTTPException(501, f"{service} is not connected yet")
