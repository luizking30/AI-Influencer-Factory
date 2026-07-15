import time
import httpx

print("Testando Ollama dolphin3-abliterated:8b...")
start = time.time()

response = httpx.post(
    "http://localhost:11434/api/chat",
    json={
        "model": "huihui_ai/dolphin3-abliterated:8b",
        "messages": [{"role": "user", "content": "Say hello in one word"}],
        "stream": False,
        "options": {"num_predict": 10},
    },
    timeout=120.0,
)

elapsed = time.time() - start
data = response.json()
print(f"Tempo: {elapsed:.1f}s")
print(f"Resposta: {data['message']['content']}")
