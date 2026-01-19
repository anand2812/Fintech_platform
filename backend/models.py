from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from .database import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    amount = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    merchant = Column(String, index=True)
    status = Column(String, default="pending")  # pending, completed, failed, fraud
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
