from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
	ENV: str = "development"
	PORT: int = 8000
	CORS_ORIGINS: str = "http://localhost:3000"
	DATABASE_URL: str = "postgresql+psycopg2://postgres:postgres@localhost:5432/innovators"
	OPENAI_API_KEY: str | None = None
	MISTRAL_API_KEY: str | None = None
	JWT_SECRET: str = "dev-secret"
	SEED_ON_START: bool = True
	RATE_LIMIT_PER_MIN: int = 120

	model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

settings = Settings()