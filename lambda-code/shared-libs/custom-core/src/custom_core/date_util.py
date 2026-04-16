import datetime as dt


def now_as_iso_str() -> str:
    return dt.datetime.now(dt.UTC).replace(tzinfo=None).isoformat()
