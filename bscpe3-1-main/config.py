import os
from pathlib import Path

try:
	from dotenv import load_dotenv
	load_dotenv()
except ImportError:
	pass


BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = Path(os.getenv("DATABASE_PATH", BASE_DIR / "instance" / "deadlines.db"))
DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
SUPABASE_URL = os.getenv("SUPABASE_URL", "").strip().rstrip("/")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY", "").strip()
SUPABASE_STORAGE_BUCKET = os.getenv("SUPABASE_STORAGE_BUCKET", "uploads").strip()
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "").strip().rstrip("/")
UPLOAD_FOLDER = Path(os.getenv("UPLOAD_FOLDER", BASE_DIR / "app" / "static" / "uploads"))
EARLLM_URL = os.getenv("EARLLM_URL", "http://127.0.0.1:8787").strip().rstrip("/")
EARLLM_TIMEOUT = float(os.getenv("EARLLM_TIMEOUT", "10"))
MAX_UPLOAD_SIZE = 16 * 1024 * 1024
ALLOWED_COURSES = ("PAMSO", "FEC", "RVA", "Engr Econ", "TRW", "HDL", "LCD", "DDC", "CEDD", "FOSS", "Elec", "Other")
ALLOWED_DIFFICULTIES = ("Low", "Medium", "High")
