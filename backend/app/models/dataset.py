from sqlalchemy import Column, Integer, String
from app.core.database import Base


class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)

    file_name = Column(String(255))
    total_rows = Column(Integer)