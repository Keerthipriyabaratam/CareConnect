from firebase_admin import messaging


def send_push_notification(token, title, body):
    """
    Send a push notification to a single device.
    """

    message = messaging.Message(
        notification=messaging.Notification(
            title=title,
            body=body,
        ),
        token=token,
    )

    response = messaging.send(message)

    return response