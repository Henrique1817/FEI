from dataclasses import dataclass
from typing import Optional

@dataclass
class Playlist:
    name: str
    user_id: int
    id: Optional[int] = None