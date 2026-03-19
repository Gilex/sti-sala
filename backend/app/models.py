from sqlalchemy import Column, Integer, String, Boolean
from .database import Base

class Sala(Base):
    __tablename__ = "salas"

    id = Column(Integer, primary_key=True, index=True)
    edificio = Column(String)
    piso = Column(String)
    nome = Column(String)
    numero = Column(String)

    projetor = Column(Boolean)
    vga = Column(Boolean)
    hdmi = Column(Boolean)
    projetor_funciona = Column(Boolean)

    som = Column(Boolean)
    som_funciona = Column(Boolean)

    internet_cabo = Column(Boolean)
    internet_funciona = Column(Boolean)