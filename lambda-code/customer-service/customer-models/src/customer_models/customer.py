from pydantic import BaseModel


class Customer(BaseModel):
    customer_id: str
    name: str
    created_at: str
