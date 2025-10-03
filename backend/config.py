import os

class Config:
    SQLALCHEMY_DATABASE_URI = "sqlite:///jobs.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = "dev"


# # import os

# # DB_USER = os.getenv("DB_USER", "postgres")
# # DB_PASS = os.getenv("DB_PASS", "postgres")
# # DB_HOST = os.getenv("DB_HOST", "localhost")
# # DB_NAME = os.getenv("DB_NAME", "bitbash_jobs")

# # # SQLALCHEMY_DATABASE_URI = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}/{DB_NAME}"
# # SQLALCHEMY_DATABASE_URI = "postgresql+psycopg2://username:password@localhost:5432/jobdb"
# # SQLALCHEMY_TRACK_MODIFICATIONS = False
# import os

# class Config:
#     # Choose DB depending on what you installed
#     # For SQLite (easiest for local testing)
#     SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "sqlite:///jobs.db")
    
#     # If using PostgreSQL
#     # SQLALCHEMY_DATABASE_URI = "postgresql+psycopg2://user:password@localhost/jobdb"

#     # If using MySQL with PyMySQL
#     # SQLALCHEMY_DATABASE_URI = "mysql+pymysql://user:password@localhost/jobdb"

#     SQLALCHEMY_TRACK_MODIFICATIONS = False
#     SECRET_KEY = os.getenv("SECRET_KEY", "dev_secret")
