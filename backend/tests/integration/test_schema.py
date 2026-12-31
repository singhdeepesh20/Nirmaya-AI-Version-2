from app.database import models  # noqa: F401
from app.database.base import Base


def test_schema_contains_expected_tables_and_foreign_keys():
    assert set(Base.metadata.tables) == {
        "users",
        "documents",
        "medical_records",
        "conversations",
        "messages",
    }
    document_fks = {fk.target_fullname for fk in Base.metadata.tables["documents"].foreign_keys}
    assert document_fks == {"users.id"}
    records_fks = {fk.target_fullname for fk in Base.metadata.tables["medical_records"].foreign_keys}
    assert records_fks == {"users.id", "documents.user_id", "documents.id"}
