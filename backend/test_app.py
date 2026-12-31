from app import create_app

def test_movies():
    response = create_app().test_client().get("/api/movies")
    assert response.status_code == 200
    assert len(response.get_json()) >= 1
    assert "title" in response.get_json()[0]

def test_health():
    assert create_app().test_client().get("/health").get_json() == {"status": "ok"}
