import httpx
import asyncio
from backend.database import API_KEY
from typing import Any, Dict, List, Union

async def fetch_data_from_url_async(url: str, headers: dict, retries: int = 2) -> Union[Dict[str, Any], List[Dict[str, Any]]]:
    for attempt in range(retries):
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.get(url, headers=headers)
                resp.raise_for_status()
                return resp.json()
        except httpx.HTTPStatusError as e:
            # server-side error → retry (if room)
            status = e.response.status_code if e.response else None
            if status and status >= 500 and attempt < retries - 1:
                await asyncio.sleep(2 * (2 ** attempt))
                continue
            return {"error": f"Failed to fetch {url}: {e}"}
        except Exception as e:
            return {"error": f"Failed to fetch {url}: {e}"}

async def fetch_data_from_url_and_id_async(url: str, headers: dict) -> Union[Dict[str, Any], List[Dict[str, Any]]]:
    fetched_data = await fetch_data_from_url_async(url, headers)
    if isinstance(fetched_data, dict) and "error" in fetched_data:
        return fetched_data

    tasks = [fetch_data_from_url_async(f"{url}/{row['id']}", headers) for row in fetched_data]
    details = await asyncio.gather(*tasks)

    result: List[Dict[str, Any]] = []
    for row, detail in zip(fetched_data, details):
        if isinstance(detail, dict) and "error" in detail:
            result.append({"id": row['id'], "error": detail["error"]})
        else:
            result.append(detail)
    return result

async def fetch_api_async():
    headers = {"X-Group-Authorization": API_KEY}
    urls = [
        "https://api.jeb-incubator.com/users",
        "https://api.jeb-incubator.com/investors",
        "https://api.jeb-incubator.com/startups",
        "https://api.jeb-incubator.com/news",
        "https://api.jeb-incubator.com/events",
        "https://api.jeb-incubator.com/partners",
    ]
    return await asyncio.gather(*[fetch_data_from_url_and_id_async(u, headers) for u in urls])
