from dataclasses import dataclass
from typing import Optional

@dataclass
class Video:
    title: str
    txt_reference_line: int
    id: Optional[int] = None