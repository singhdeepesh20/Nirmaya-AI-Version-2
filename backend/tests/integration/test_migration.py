import os
import sqlite3
import subprocess
import sys
from pathlib import Path


def test_initial_alembic_migration_runs_against_isolated_database(tmp_path):
    database_file = tmp_path / "migration-test.sqlite3"
    backend_dir = Path(__file__).parents[2]
    env = os.environ.copy()
    env["DATABASE_URL"] = f"sqlite+aiosqlite:///{database_file}"
    subprocess.run(
        [sys.executable, "-m", "alembic", "upgrade", "head"],
        cwd=backend_dir,
        env=env,
        check=True,
        capture_output=True,
        text=True,
    )
    with sqlite3.connect(database_file) as connection:
        tables = {row[0] for row in connection.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    assert {
        "users",
        "documents",
        "medical_records",
        "conversations",
        "messages",
        "alembic_version",
    } <= tables
