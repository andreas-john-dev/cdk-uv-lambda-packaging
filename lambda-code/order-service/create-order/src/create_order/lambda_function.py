from order_models.order import Order
from uuid import uuid4
from custom_core import date_util
import random
from aws_lambda_powertools import Logger

logger = Logger()


def lambda_handler(event, _):
    logger.info("Received event: %s", event)
    order = Order(
        order_id=str(uuid4()),
        customer_id="dummy-customer",
        product_id="dummy-product",
        quantity=random.randint(1, 5),  # Simulate a quantity for the product
        price=random.uniform(10.0, 100.0),  # Simulate a price for the product
        created_at=date_util.now_as_iso_str(),
    )
    logger.info("Created order: %s", order)
    return {
        "statusCode": 200,
        "body": order.model_dump_json(indent=2),
    }
