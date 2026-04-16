from pydantic import BaseModel


class Order(BaseModel):
    order_id: str
    customer_id: str
    product_id: str
    quantity: int
    price: float
    created_at: str
