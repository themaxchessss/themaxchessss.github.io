from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)
START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["service"] == "maxchess-python-api"


def test_legal_move_returns_updated_position():
    response = client.post(
        "/api/v1/chess/validate-move",
        json={"fen": START_FEN, "from_square": "e2", "to_square": "e4"},
    )
    data = response.json()
    assert response.status_code == 200
    assert data["legal"] is True
    assert data["san"] == "e4"
    assert data["turn"] == "black"
    assert "4P3" in data["fen"]


def test_illegal_move_is_rejected_without_changing_position():
    response = client.post(
        "/api/v1/chess/validate-move",
        json={"fen": START_FEN, "from_square": "e2", "to_square": "e5"},
    )
    data = response.json()
    assert response.status_code == 200
    assert data["legal"] is False
    assert data["fen"] == START_FEN


def test_legal_moves_include_uci_and_san():
    response = client.post("/api/v1/chess/legal-moves", json={"fen": START_FEN})
    data = response.json()
    assert response.status_code == 200
    assert len(data["moves"]) == 20
    assert {"uci": "e2e4", "san": "e4"} in data["moves"]


def test_invalid_fen_is_rejected():
    response = client.post(
        "/api/v1/chess/legal-moves",
        json={"fen": "this is not a FEN"},
    )
    assert response.status_code == 422


def test_unknown_request_fields_are_rejected():
    response = client.post(
        "/api/v1/chess/validate-move",
        json={
            "fen": START_FEN,
            "from_square": "e2",
            "to_square": "e4",
            "admin": True,
        },
    )
    assert response.status_code == 422
