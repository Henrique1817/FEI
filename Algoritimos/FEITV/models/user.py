from dataclasses import dataclass
from typing import Optional

@dataclass
class User:
    """ Modelo de usuário """
    username: str
    password_hash: str
    role: str 
    id: Optional[int] = None