from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, database
from prometheus_client import Counter, Histogram
import time

router = APIRouter(
    prefix="/transactions",
    tags=["transactions"],
)

# Prometheus Metrics
TRANSACTION_COUNT = Counter('transaction_total', 'Total number of transactions', ['status'])
TRANSACTION_AMOUNT = Histogram('transaction_amount_usd', 'Transaction amount distribution')

@router.post("/", response_model=schemas.Transaction)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(database.get_db)):
    db_transaction = models.Transaction(**transaction.model_dump())
    
    # Simple Fraud Logic Simulation
    if transaction.amount > 10000:
        db_transaction.status = "fraud"
    
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    
    # Update Metrics
    TRANSACTION_COUNT.labels(status=db_transaction.status).inc()
    TRANSACTION_AMOUNT.observe(db_transaction.amount)
    
    return db_transaction

@router.get("/", response_model=List[schemas.Transaction])
def read_transactions(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    transactions = db.query(models.Transaction).offset(skip).limit(limit).all()
    return transactions
