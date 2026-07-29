import logging

import requests

PUSHOVER_URL = "https://api.pushover.net/1/messages.json"


def notify(user_key: str, api_token: str, title: str, message: str) -> None:
    try:
        response = requests.post(PUSHOVER_URL, data={
            "token": api_token,
            "user": user_key,
            "title": title,
            "message": message,
        })
        if response.status_code != 200:
            logging.error(f"Pushover notification failed: {response.status_code} {response.text}")
    except Exception as e:
        logging.error(f"Error sending Pushover notification: {e}")
