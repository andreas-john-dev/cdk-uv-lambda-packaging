from aws_lambda_powertools import Logger
from customer_models.customer import Customer
from uuid import uuid4
from custom_core import date_util

logger = Logger()


def lambda_handler(event, _):
    logger.info("Received event: %s", event)
    # Here you would add your logic to get a customer, e.g., query a database, etc.
    customer = Customer(
        customer_id=str(uuid4()),
        name="Dummy Name",
        created_at=date_util.now_as_iso_str(),
    )
    return {"statusCode": 200, "body": customer.model_dump_json(indent=2)}
