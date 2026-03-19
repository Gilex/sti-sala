from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from .. import crud, schemas, models  # 👈 IMPORTANTE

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

@router.get("/{id}")
def get_sala(id: int, db: Session = Depends(get_db)):
    return db.query(models.Sala).filter(models.Sala.id == id).first()

@router.put("/{id}")
def update_sala(id: int, sala: schemas.SalaCreate, db: Session = Depends(get_db)):
    db_sala = db.query(models.Sala).get(id)
    for key, value in sala.dict().items():
        setattr(db_sala, key, value)
    db.commit()
    return db_sala

@router.delete("/{id}")
def delete_sala(id: int, db: Session = Depends(get_db)):
    db_sala = db.query(models.Sala).get(id)
    db.delete(db_sala)
    db.commit()
    return {"ok": True}