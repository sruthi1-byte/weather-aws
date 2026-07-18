import json
import os
import urllib3

http = urllib3.PoolManager()

API_KEY = os.environ["OPENWEATHER_API_KEY"]

def lambda_handler(event, context):

    city = event["queryStringParameters"]["city"]

    current_url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?q={city}&appid={API_KEY}&units=metric"
    )

    forecast_url = (
        f"https://api.openweathermap.org/data/2.5/forecast"
        f"?q={city}&appid={API_KEY}&units=metric"
    )

    current = json.loads(
        http.request("GET", current_url).data.decode()
    )

    forecast = json.loads(
        http.request("GET", forecast_url).data.decode()
    )

    return {
        "statusCode": 200,
        "headers": {
            "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json"
        },
        "body": json.dumps({
            "current": current,
            "forecast": forecast
        })
    }