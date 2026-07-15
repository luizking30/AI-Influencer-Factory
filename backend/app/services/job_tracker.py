import time
import threading

_lock = threading.Lock()
_active = {}
_completed = {}
_counter = 0


_cancelled = set()


def create_job(character_id: int, character_name: str, message: str, job_type: str = "chat") -> int:
    global _counter
    with _lock:
        _counter += 1
        job_id = _counter
        _active[job_id] = {
            "id": job_id,
            "character_id": character_id,
            "character_name": character_name,
            "message": message,
            "type": job_type,
            "start_time": time.time(),
            "elapsed": 0,
            "status": "running",
        }
        return job_id


def cancel_job(job_id: int):
    with _lock:
        _cancelled.add(job_id)
        if job_id in _active:
            job = _active.pop(job_id)
            job["status"] = "cancelled"
            job["end_time"] = time.time()
            job["elapsed"] = int(job["end_time"] - job["start_time"])
            _completed[job_id] = job


def is_cancelled(job_id: int) -> bool:
    with _lock:
        return job_id in _cancelled


def complete_job(job_id: int, success: bool, result: dict = None, error: str = None):
    with _lock:
        if job_id not in _active:
            return
        job = _active.pop(job_id)
        job["status"] = "done" if success else "error"
        job["end_time"] = time.time()
        job["elapsed"] = int(job["end_time"] - job["start_time"])
        job["result"] = result
        job["error"] = error
        _completed[job_id] = job


def get_active() -> list:
    with _lock:
        now = time.time()
        result = []
        for job in _active.values():
            job_copy = dict(job)
            job_copy["elapsed"] = int(now - job["start_time"])
            result.append(job_copy)
        return result


def get_completed() -> list:
    with _lock:
        result = list(_completed.values())
        _completed.clear()
        return result
