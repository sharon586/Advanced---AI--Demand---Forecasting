from sqlalchemy import Column, Integer, Float
from app.core.database import Base


class Forecast(Base):
    __tablename__ = "forecasts"

    id = Column(Integer, primary_key=True, index=True)

    accuracy = Column(Float)