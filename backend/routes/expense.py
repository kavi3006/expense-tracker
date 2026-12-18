from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from auth import get_current_user
from database import get_db
from models import Expense, User

router = APIRouter(prefix="/expenses")


class ExpenseCreateRequest(BaseModel):
    amount: float
    category: str
    description: str
    expense_date: date


class ExpenseUpdateRequest(BaseModel):
    amount: float
    category: str
    description: str
    expense_date: date


@router.post("/")
def add_expense(
    request: ExpenseCreateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    expense = Expense(
        user_id=current_user.id,
        amount=request.amount,
        category=request.category,
        description=request.description,
        expense_date=request.expense_date
    )

    db.add(expense)
    db.commit()

    return {"message": "Expense added"}


@router.get("/")
def get_expenses(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Expense).filter(
        Expense.user_id == current_user.id
    ).all()


@router.put("/{expense_id}")
def update_expense(
    expense_id: int,
    request: ExpenseUpdateRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    expense = db.query(Expense).filter(
        Expense.id == expense_id,
        Expense.user_id == current_user.id,
    ).first()

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    expense.description = request.description
    expense.amount = request.amount
    expense.category = request.category
    expense.expense_date = request.expense_date

    db.commit()

    return {"message": "Expense updated"}


@router.delete("/{expense_id}")
def delete_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    expense = db.query(Expense).filter(
        Expense.id == expense_id,
        Expense.user_id == current_user.id,
    ).first()

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    db.delete(expense)
    db.commit()

    return {"message": "Deleted"}
