from pydantic import BaseModel

class SalaCreate(BaseModel):
    edificio: str
    piso: str
    nome: str
    numero: str

    projetor: bool
    vga: bool
    hdmi: bool
    projetor_funciona: bool

    som: bool
    som_funciona: bool

    internet_cabo: bool
    internet_funciona: bool


class SalaResponse(SalaCreate):
    id: int

    class Config:
        orm_mode = True