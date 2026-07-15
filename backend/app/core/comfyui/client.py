import json
import urllib.request
import urllib.parse
import websocket

from app.core.config import COMFYUI_ADDRESS, COMFYUI_CLIENT_ID


def queue_prompt(prompt: dict) -> dict:
    p = {"prompt": prompt, "client_id": COMFYUI_CLIENT_ID}
    data = json.dumps(p).encode("utf-8")
    req = urllib.request.Request(
        f"http://{COMFYUI_ADDRESS}/prompt",
        data=data,
        headers={"Content-Type": "application/json"},
    )
    return json.loads(urllib.request.urlopen(req).read())


def get_image(filename: str, subfolder: str, folder_type: str) -> bytes:
    data = {"filename": filename, "subfolder": subfolder, "type": folder_type}
    url_values = urllib.parse.urlencode(data)
    with urllib.request.urlopen(f"http://{COMFYUI_ADDRESS}/view?{url_values}") as response:
        return response.read()


def get_history(prompt_id: str) -> dict:
    with urllib.request.urlopen(f"http://{COMFYUI_ADDRESS}/history/{prompt_id}") as response:
        return json.loads(response.read())


def wait_for_completion(prompt_id: str, timeout: int = 600) -> dict:
    import time
    deadline = time.time() + timeout
    ws = websocket.WebSocket()
    ws.settimeout(10)
    ws.connect(f"ws://{COMFYUI_ADDRESS}/ws?clientId={COMFYUI_CLIENT_ID}")
    try:
        while time.time() < deadline:
            try:
                out = ws.recv()
                if isinstance(out, str):
                    message = json.loads(out)
                    if message.get("type") == "executing":
                        data = message.get("data", {})
                        if data.get("prompt_id") == prompt_id and data.get("node") is None:
                            break
            except websocket.WebSocketTimeoutException:
                history = get_history(prompt_id)
                if prompt_id in history:
                    return history
                continue
        else:
            history = get_history(prompt_id)
            if prompt_id in history:
                return history
            raise TimeoutError(f"ComfyUI job {prompt_id} timed out after {timeout}s")
    finally:
        ws.close()
    return get_history(prompt_id)


def get_output_filename(history: dict, prompt_id: str) -> tuple[str, str, str] | None:
    if prompt_id not in history:
        return None
    outputs = history[prompt_id].get("outputs", {})
    for node_id in outputs:
        node_output = outputs[node_id]
        if "images" in node_output:
            image = node_output["images"][0]
            return image["filename"], image["subfolder"], image["type"]
    return None
