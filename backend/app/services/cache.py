"""Redis caching layer (dev mirror of Upstash Redis, Technical Spec §3).

Used for: graph node lookups, active route weights, API session states.
Latency target: cached route queries <= 300ms (§6.2).
"""

import redis

from ..config import get_settings

_client: redis.Redis | None = None


def get_client() -> redis.Redis:
    global _client
    if _client is None:
        settings = get_settings()
        _client = redis.Redis.from_url(settings.redis_url, decode_responses=True)
    return _client


def cache_get(key: str) -> str | None:
    try:
        return get_client().get(key)
    except redis.RedisError:
        return None


def cache_set(key: str, value: str, ttl: int | None = None) -> None:
    settings = get_settings()
    try:
        get_client().set(key, value, ex=ttl or settings.cache_ttl_seconds)
    except redis.RedisError:
        pass
