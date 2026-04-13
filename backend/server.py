from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class PayCalculationRequest(BaseModel):
    rank: str
    years_of_service: int

class PayCalculationResponse(BaseModel):
    rank: str
    years_of_service: int
    monthly_base_pay: float
    annual_base_pay: float
    rank_title: str

# 2024 Military Pay Chart (Monthly Base Pay)
# Source: Defense Finance and Accounting Service
PAY_CHART = {
    # Enlisted (E-1 to E-9)
    "E-1": {0: 1917.60, 2: 1917.60, 3: 1917.60, 4: 1917.60, 6: 1917.60, 8: 1917.60, 10: 1917.60, 12: 1917.60, 14: 1917.60, 16: 1917.60, 18: 1917.60, 20: 1917.60, 22: 1917.60, 24: 1917.60, 26: 1917.60},
    "E-2": {0: 2149.20, 2: 2149.20, 3: 2149.20, 4: 2149.20, 6: 2149.20, 8: 2149.20, 10: 2149.20, 12: 2149.20, 14: 2149.20, 16: 2149.20, 18: 2149.20, 20: 2149.20, 22: 2149.20, 24: 2149.20, 26: 2149.20},
    "E-3": {0: 2259.90, 2: 2402.10, 3: 2545.80, 4: 2545.80, 6: 2545.80, 8: 2545.80, 10: 2545.80, 12: 2545.80, 14: 2545.80, 16: 2545.80, 18: 2545.80, 20: 2545.80, 22: 2545.80, 24: 2545.80, 26: 2545.80},
    "E-4": {0: 2503.50, 2: 2633.10, 3: 2773.20, 4: 2908.50, 6: 3030.60, 8: 3030.60, 10: 3030.60, 12: 3030.60, 14: 3030.60, 16: 3030.60, 18: 3030.60, 20: 3030.60, 22: 3030.60, 24: 3030.60, 26: 3030.60},
    "E-5": {0: 2730.30, 2: 2913.30, 3: 3053.70, 4: 3186.90, 6: 3410.70, 8: 3620.70, 10: 3735.60, 12: 3832.80, 14: 3832.80, 16: 3832.80, 18: 3832.80, 20: 3832.80, 22: 3832.80, 24: 3832.80, 26: 3832.80},
    "E-6": {0: 2980.50, 2: 3280.50, 3: 3421.80, 4: 3560.10, 6: 3697.50, 8: 4025.70, 10: 4145.70, 12: 4271.70, 14: 4387.50, 16: 4468.80, 18: 4541.10, 20: 4541.10, 22: 4541.10, 24: 4541.10, 26: 4541.10},
    "E-7": {0: 3445.80, 2: 3760.80, 3: 3905.70, 4: 4097.40, 6: 4248.30, 8: 4503.00, 10: 4638.00, 12: 4888.20, 14: 5067.30, 16: 5202.60, 18: 5337.30, 20: 5448.90, 22: 5566.80, 24: 5666.70, 26: 5666.70},
    "E-8": {0: 4957.20, 2: 4957.20, 3: 4957.20, 4: 5113.50, 6: 5260.80, 8: 5495.10, 10: 5640.00, 12: 5918.10, 14: 6099.30, 16: 6270.90, 18: 6440.70, 20: 6598.20, 22: 6773.70, 24: 6913.80, 26: 7046.70},
    "E-9": {0: 6055.50, 2: 6055.50, 3: 6055.50, 4: 6055.50, 6: 6229.50, 8: 6532.80, 10: 6729.60, 12: 7004.10, 14: 7231.50, 16: 7458.30, 18: 7718.40, 20: 7929.30, 22: 8158.20, 24: 8472.90, 26: 8907.00},
    # Officers (O-1 to O-10)
    "O-1": {0: 3637.20, 2: 3785.70, 3: 4577.40, 4: 4577.40, 6: 4577.40, 8: 4577.40, 10: 4577.40, 12: 4577.40, 14: 4577.40, 16: 4577.40, 18: 4577.40, 20: 4577.40, 22: 4577.40, 24: 4577.40, 26: 4577.40},
    "O-2": {0: 4193.10, 2: 4774.80, 3: 5497.80, 4: 5681.70, 6: 5798.70, 8: 5798.70, 10: 5798.70, 12: 5798.70, 14: 5798.70, 16: 5798.70, 18: 5798.70, 20: 5798.70, 22: 5798.70, 24: 5798.70, 26: 5798.70},
    "O-3": {0: 4849.80, 2: 5497.20, 3: 5936.40, 4: 6472.80, 6: 6784.50, 8: 7122.30, 10: 7348.80, 12: 7715.70, 14: 7903.80, 16: 7903.80, 18: 7903.80, 20: 7903.80, 22: 7903.80, 24: 7903.80, 26: 7903.80},
    "O-4": {0: 5516.10, 2: 6387.00, 3: 6814.20, 4: 6903.60, 6: 7300.80, 8: 7710.60, 10: 8143.20, 12: 8545.80, 14: 8830.20, 16: 9067.80, 18: 9197.70, 20: 9197.70, 22: 9197.70, 24: 9197.70, 26: 9197.70},
    "O-5": {0: 6393.30, 2: 7201.80, 3: 7703.40, 4: 7795.20, 6: 8108.40, 8: 8508.00, 10: 8949.60, 12: 9228.00, 14: 9613.50, 16: 9943.20, 18: 10241.70, 20: 10466.10, 22: 10741.80, 24: 10741.80, 26: 10741.80},
    "O-6": {0: 7668.00, 2: 8423.40, 3: 8973.90, 4: 8973.90, 6: 9011.40, 8: 9403.80, 10: 9453.60, 12: 9453.60, 14: 10007.70, 16: 10501.80, 18: 11022.00, 20: 11454.60, 22: 11888.40, 24: 12311.10, 26: 12933.90},
    "O-7": {0: 10123.50, 2: 10593.30, 3: 10813.50, 4: 10983.60, 6: 11299.80, 8: 11611.50, 10: 11967.90, 12: 12326.40, 14: 12686.40, 16: 13373.10, 18: 14286.30, 20: 14286.30, 22: 14286.30, 24: 14286.30, 26: 14286.30},
    "O-8": {0: 12225.90, 2: 12614.10, 3: 12882.30, 4: 12961.80, 6: 13294.80, 8: 13825.50, 10: 13944.60, 12: 14465.40, 14: 14729.40, 16: 15295.50, 18: 15786.30, 20: 16240.50, 22: 16604.70, 24: 16604.70, 26: 16604.70},
    "O-9": {0: 14787.00, 2: 14787.00, 3: 15124.20, 4: 15254.70, 6: 15566.10, 8: 16181.40, 10: 16496.40, 12: 17057.40, 14: 17429.10, 16: 18137.10, 18: 18873.30, 20: 19634.40, 22: 20124.30, 24: 20124.30, 26: 20124.30},
    "O-10": {0: 17692.50, 2: 17692.50, 3: 17692.50, 4: 17692.50, 6: 17692.50, 8: 18368.40, 10: 18368.40, 12: 19393.50, 14: 19393.50, 16: 20428.50, 18: 21420.60, 20: 22421.40, 22: 23336.70, 24: 23336.70, 26: 23336.70},
}

RANK_TITLES = {
    "E-1": "Airman Basic (AB)",
    "E-2": "Airman (Amn)",
    "E-3": "Airman First Class (A1C)",
    "E-4": "Senior Airman (SrA)",
    "E-5": "Staff Sergeant (SSgt)",
    "E-6": "Technical Sergeant (TSgt)",
    "E-7": "Master Sergeant (MSgt)",
    "E-8": "Senior Master Sergeant (SMSgt)",
    "E-9": "Chief Master Sergeant (CMSgt)",
    "O-1": "Second Lieutenant (2d Lt)",
    "O-2": "First Lieutenant (1st Lt)",
    "O-3": "Captain (Capt)",
    "O-4": "Major (Maj)",
    "O-5": "Lieutenant Colonel (Lt Col)",
    "O-6": "Colonel (Col)",
    "O-7": "Brigadier General (Brig Gen)",
    "O-8": "Major General (Maj Gen)",
    "O-9": "Lieutenant General (Lt Gen)",
    "O-10": "General (Gen)",
}

def get_pay_for_rank_and_years(rank: str, years: int) -> float:
    """Get monthly base pay for a given rank and years of service."""
    if rank not in PAY_CHART:
        return 0.0
    
    pay_scale = PAY_CHART[rank]
    # Find the appropriate years bracket
    applicable_years = 0
    for y in sorted(pay_scale.keys()):
        if years >= y:
            applicable_years = y
        else:
            break
    
    return pay_scale.get(applicable_years, 0.0)


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Air Force Benefits Hub API"}

@api_router.post("/calculate-pay", response_model=PayCalculationResponse)
async def calculate_pay(request: PayCalculationRequest):
    """Calculate base pay based on rank and years of service."""
    monthly_pay = get_pay_for_rank_and_years(request.rank, request.years_of_service)
    annual_pay = monthly_pay * 12
    rank_title = RANK_TITLES.get(request.rank, request.rank)
    
    return PayCalculationResponse(
        rank=request.rank,
        years_of_service=request.years_of_service,
        monthly_base_pay=monthly_pay,
        annual_base_pay=annual_pay,
        rank_title=rank_title
    )

@api_router.get("/ranks")
async def get_ranks():
    """Get all available ranks with their titles."""
    enlisted = [{"rank": k, "title": v} for k, v in RANK_TITLES.items() if k.startswith("E-")]
    officers = [{"rank": k, "title": v} for k, v in RANK_TITLES.items() if k.startswith("O-")]
    return {"enlisted": enlisted, "officers": officers}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
