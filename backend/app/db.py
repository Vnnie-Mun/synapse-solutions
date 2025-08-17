from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from .settings import settings

engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

async def init_db(seed: bool = False):
	with engine.begin() as conn:
		# Simple bootstrap tables (mock minimal schema)
		conn.execute(text("""
		CREATE TABLE IF NOT EXISTS users (
			id SERIAL PRIMARY KEY,
			username VARCHAR(64) UNIQUE,
			name VARCHAR(128),
			email VARCHAR(256) UNIQUE,
			role VARCHAR(16) NOT NULL DEFAULT 'Worker',
			password_hash VARCHAR(256) NOT NULL
		);
		"""))
		conn.execute(text("""
		CREATE TABLE IF NOT EXISTS jobs (
			id SERIAL PRIMARY KEY,
			title VARCHAR(128),
			company VARCHAR(128),
			location VARCHAR(128),
			description TEXT,
			status VARCHAR(16) NOT NULL DEFAULT 'Open'
		);
		"""))

	if seed:
		with engine.begin() as conn:
			conn.execute(text("""
			INSERT INTO users (username, name, email, role, password_hash)
			SELECT 'demo_worker','Demo Worker','worker@example.com','Worker','dev' 
			WHERE NOT EXISTS (SELECT 1 FROM users WHERE email='worker@example.com');
			"""))
			conn.execute(text("""
			INSERT INTO users (username, name, email, role, password_hash)
			SELECT 'demo_employer','Demo Employer','employer@example.com','Employer','dev' 
			WHERE NOT EXISTS (SELECT 1 FROM users WHERE email='employer@example.com');
			"""))
			conn.execute(text("""
			INSERT INTO jobs (title, company, location, description, status)
			SELECT 'Full-Stack Engineer','Innovators Studio','Remote','Build delightful platforms.','Open'
			WHERE NOT EXISTS (SELECT 1 FROM jobs WHERE title='Full-Stack Engineer');
			"""))