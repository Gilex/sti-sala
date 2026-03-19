from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from .. import crud, schemas

router = APIRouter(prefix="/salas", tags=["Salas"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/")
def create_sala(sala: schemas.SalaCreate, db: Session = Depends(get_db)):
    return crud.create_sala(db, sala)

@router.get("/")
def list_salas(db: Session = Depends(get_db)):
    return crud.get_salas(db)