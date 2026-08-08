from fastapi import FastAPI

app = FastAPI()

@app.get("/test")
async def hello_world():
    return {"message": "Hello, World!"}

@app.get("/api/v1/health", status_code=200)
async def health_check():
    return {"status": "healthy", "message": "PathPilot-AI API is running smoothly!"}