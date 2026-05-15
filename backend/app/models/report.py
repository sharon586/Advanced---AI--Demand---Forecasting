from sqlalchemy import Column, Integer, String
from app.core.database import Base


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)

    report_path = Column(String(255))