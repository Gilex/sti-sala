from fastapi import FastAPI
from .database import Base, engine
from .routers import sala

Base.metadata.create_all(bind=engine)

app = FastAPI(title="STI Salas API")

app.include_router(sala.router)