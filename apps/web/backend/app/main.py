from fastapi import FastAPI

app = FastAPI(
    title="Kalki AI API",
    version="1.0.0"
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Kalki AI Backend"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }