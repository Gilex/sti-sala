from sqlalchemy.orm import Session
from . import models, schemas

def create_sala(db: Session, sala: schemas.SalaCreate):
    db_sala = models.Sala(**sala.dict())
    db.add(db_sala)
    db.commit()
    db.refresh(db_sala)
    return db_sala

def get_salas(db: Session):
    return db.query(models.Sala).all()