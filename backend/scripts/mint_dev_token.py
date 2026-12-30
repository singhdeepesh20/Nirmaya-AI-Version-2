"""Create a short-lived local development token; never use this script in production."""

import argparse
import os
from datetime import UTC, datetime, timedelta

import jwt


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--subject", required=True, help="Synthetic local identity subject")
    parser.add_argument("--email", required=True, help="Synthetic local email")
    parser.add_argument("--name", default="Local Developer")
    args = parser.parse_args()
    secret = os.environ.get("DEV_TOKEN_SECRET")
    if not secret or len(secret) < 32:
        raise SystemExit("Set DEV_TOKEN_SECRET to a random local-only value of at least 32 characters.")
    now = datetime.now(UTC)
    token = jwt.encode(
        {
            "sub": args.subject,
            "email": args.email,
            "name": args.name,
            "aud": "niramaya-local",
            "iat": now,
            "exp": now + timedelta(minutes=30),
        },
        secret,
        algorithm="HS256",
    )
    print(token)


if __name__ == "__main__":
    main()
