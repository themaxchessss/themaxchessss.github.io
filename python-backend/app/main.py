"""Small, stateless Python chess API for MaxChess.

This service validates chess positions and moves. It does not write to the
MaxChess database or replace the existing authenticated Supabase game flow.
"""
from __future__ import annotations

import os
from typing import Literal

import chess
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field

DEFAULT_ORIGIN = "https://themaxchessss.github.io"
allowed_origins = [
    origin.strip()
    for origin in os.getenv("MAXCHESS_ALLOWED_ORIGIN", DEFAULT_ORIGIN).split(",")
    if origin.strip()
]

app = FastAPI(
    title="MaxChess Python API",
    description="Stateless chess position and legal-move validation for MaxChess.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


class FenRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    fen: str = Field(min_length=1, max_length=128)


class MoveRequest(FenRequest):
    from_square: str = Field(pattern=r"^[a-h][1-8]$")
    to_square: str = Field(pattern=r"^[a-h][1-8]$")
    promotion: Literal["q", "r", "b", "n"] | None = None


def load_board(fen: str) -> chess.Board:
    try:
        board = chess.Board(fen)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="The FEN position is invalid.") from exc
    if not board.is_valid():
        raise HTTPException(status_code=422, detail="The FEN position is not a valid chess position.")
    return board


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "maxchess-python-api", "version": app.version}


@app.post("/api/v1/chess/legal-moves")
def legal_moves(request: FenRequest) -> dict[str, object]:
    """Return legal moves in UCI and SAN notation for a valid FEN."""
    board = load_board(request.fen)
    moves = [
        {"uci": move.uci(), "san": board.san(move)}
        for move in board.legal_moves
    ]
    return {"fen": board.fen(), "turn": "white" if board.turn else "black", "moves": moves}


@app.post("/api/v1/chess/validate-move")
def validate_move(request: MoveRequest) -> dict[str, object]:
    """Check one move and, if legal, return the resulting position."""
    board = load_board(request.fen)
    move = chess.Move.from_uci(
        request.from_square + request.to_square + (request.promotion or "")
    )
    if move not in board.legal_moves:
        return {
            "legal": False,
            "reason": "That move is not legal in this position.",
            "fen": board.fen(),
        }

    san = board.san(move)
    board.push(move)
    outcome = board.outcome(claim_draw=True)
    return {
        "legal": True,
        "san": san,
        "fen": board.fen(),
        "turn": "white" if board.turn else "black",
        "check": board.is_check(),
        "game_over": outcome is not None,
        "result": outcome.result() if outcome else None,
        "termination": outcome.termination.name.lower() if outcome else None,
    }


@app.get("/api/v1/chess/position")
def position(fen: str = Query(min_length=1, max_length=128)) -> dict[str, object]:
    """Return basic status information for a valid FEN."""
    board = load_board(fen)
    outcome = board.outcome(claim_draw=True)
    return {
        "fen": board.fen(),
        "turn": "white" if board.turn else "black",
        "check": board.is_check(),
        "checkmate": board.is_checkmate(),
        "stalemate": board.is_stalemate(),
        "game_over": outcome is not None,
        "result": outcome.result() if outcome else None,
        "termination": outcome.termination.name.lower() if outcome else None,
    }
