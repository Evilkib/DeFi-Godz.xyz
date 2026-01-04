from fastapi import FastAPI, APIRouter, HTTPException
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

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

class NFT(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    image_url: str
    price_usdc: float
    rarity: str
    class_type: str
    race: str
    specialty: str
    attributes: dict

class NFTResponse(BaseModel):
    nfts: List[NFT]

class ProjectInfo(BaseModel):
    name: str
    tagline: str
    token_symbol: str
    chains: List[str]
    social_links: dict
    dex_links: dict

class RoadmapItem(BaseModel):
    quarter: str
    year: str
    items: List[str]

@api_router.get("/")
async def root():
    return {"message": "Defi-Gods API"}

@api_router.get("/nfts", response_model=NFTResponse)
async def get_nfts():
    nfts_data = [
        {
            "id": "nft-1",
            "name": "Blastsmith",
            "description": "Excels in machinery and firearms, seamlessly integrating crossbows and ammunition. Master of mechanical traps to disrupt enemies.",
            "image_url": "https://www.playperfectworld.com/images/cover231213/role-Blas-female.jpg",
            "price_usdc": 80.0,
            "rarity": "Legendary",
            "class_type": "Blastsmith",
            "race": "Human",
            "specialty": "RANGED DAMAGE",
            "attributes": {"damage": 95, "range": 98, "mobility": 75}
        },
        {
            "id": "nft-2",
            "name": "Stormbringer (Male)",
            "description": "Commands Ice and Lightning Spheres. All skills can be cast while moving. Longest skill range among all classes.",
            "image_url": "https://www.playperfectworld.com/images/221130/role-stor-male.jpg",
            "price_usdc": 75.0,
            "rarity": "Legendary",
            "class_type": "Stormbringer",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 92, "range": 95, "mobility": 88}
        },
        {
            "id": "nft-3",
            "name": "Stormbringer (Female)",
            "description": "Commands Ice and Lightning Spheres with devastating power. Master of elemental forces.",
            "image_url": "https://www.playperfectworld.com/images/221130/role-stor-female.jpg",
            "price_usdc": 75.0,
            "rarity": "Legendary",
            "class_type": "Stormbringer",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 92, "range": 95, "mobility": 88}
        },
        {
            "id": "nft-4",
            "name": "Blade Soul (Male)",
            "description": "Battle-hardened Warrior Soul with unyielding purpose. Never relents in combat, always last to fall.",
            "image_url": "https://www.playperfectworld.com/images/role-bs-male.jpg",
            "price_usdc": 70.0,
            "rarity": "Epic",
            "class_type": "Blade Soul",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 90, "defense": 85, "mobility": 82}
        },
        {
            "id": "nft-5",
            "name": "Blade Soul (Female)",
            "description": "Warrior Soul with spirit as strong as body. Unstoppable on the battlefield.",
            "image_url": "https://www.playperfectworld.com/images/role-bs-female.jpg",
            "price_usdc": 70.0,
            "rarity": "Epic",
            "class_type": "Blade Soul",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 90, "defense": 85, "mobility": 82}
        },
        {
            "id": "nft-6",
            "name": "Occultist (Male)",
            "description": "Ancient Winged Elf with temporal and spatial warping powers. Destiny to save everyone from oblivion.",
            "image_url": "https://www.playperfectworld.com/images/role-occ-male.jpg",
            "price_usdc": 68.0,
            "rarity": "Epic",
            "class_type": "Occultist",
            "race": "Winged Elf",
            "specialty": "DAMAGE SUPPORT",
            "attributes": {"damage": 88, "support": 92, "mobility": 85}
        },
        {
            "id": "nft-7",
            "name": "Occultist (Female)",
            "description": "Powerful temporal warper crossing the chasm of space-time with devastating magic.",
            "image_url": "https://www.playperfectworld.com/images/role-occ-female.jpg",
            "price_usdc": 68.0,
            "rarity": "Epic",
            "class_type": "Occultist",
            "race": "Winged Elf",
            "specialty": "DAMAGE SUPPORT",
            "attributes": {"damage": 88, "support": 92, "mobility": 85}
        },
        {
            "id": "nft-8",
            "name": "Soul Hunter (Male)",
            "description": "Embraces forbidden power of souls. Delivers tremendous bursts of damage. Hunts and obliterates all foes.",
            "image_url": "https://www.playperfectworld.com/images/role-hunt-male.jpg",
            "price_usdc": 65.0,
            "rarity": "Epic",
            "class_type": "Soul Hunter",
            "race": "Human",
            "specialty": "DAMAGE STRENGTH",
            "attributes": {"damage": 95, "strength": 93, "mobility": 78}
        },
        {
            "id": "nft-9",
            "name": "Soul Hunter (Female)",
            "description": "Master of soul power with crippling DPS. Walks between souls and faith.",
            "image_url": "https://www.playperfectworld.com/images/role-hunt-female.jpg",
            "price_usdc": 65.0,
            "rarity": "Epic",
            "class_type": "Soul Hunter",
            "race": "Human",
            "specialty": "DAMAGE STRENGTH",
            "attributes": {"damage": 95, "strength": 93, "mobility": 78}
        },
        {
            "id": "nft-10",
            "name": "Assassin (Male)",
            "description": "Adroit and stealthy character. Sneaks up on opponents before delivering horrific bursts with twin daggers.",
            "image_url": "https://www.playperfectworld.com/images/200609skin/assassin_male.jpg",
            "price_usdc": 62.0,
            "rarity": "Rare",
            "class_type": "Assassin",
            "race": "Untamed",
            "specialty": "DPS Assassinations",
            "attributes": {"damage": 92, "stealth": 98, "mobility": 95}
        },
        {
            "id": "nft-11",
            "name": "Assassin (Female)",
            "description": "Shadow master with twin daggers. Controls and skewers foes with precision strikes.",
            "image_url": "https://www.playperfectworld.com/images/200609skin/assassin_female.jpg",
            "price_usdc": 62.0,
            "rarity": "Rare",
            "class_type": "Assassin",
            "race": "Untamed",
            "specialty": "DPS Assassinations",
            "attributes": {"damage": 92, "stealth": 98, "mobility": 95}
        },
        {
            "id": "nft-12",
            "name": "Wizard",
            "description": "Eliminates hordes of monsters with devastating area attacks that burst massive damage.",
            "image_url": "https://www.playperfectworld.com/images/role-Wizard.jpg",
            "price_usdc": 58.0,
            "rarity": "Rare",
            "class_type": "Wizard",
            "race": "Human",
            "specialty": "Damage Burst",
            "attributes": {"damage": 98, "aoe": 95, "mobility": 70}
        },
        {
            "id": "nft-13",
            "name": "Blademaster",
            "description": "Switches freely between axe/hammer and spear. Axe/hammer controls while spear deals damage.",
            "image_url": "https://www.playperfectworld.com/images/role-Blademaster.jpg",
            "price_usdc": 55.0,
            "rarity": "Rare",
            "class_type": "Blademaster",
            "race": "Human",
            "specialty": "Damage Control",
            "attributes": {"damage": 88, "control": 92, "mobility": 85}
        },
        {
            "id": "nft-14",
            "name": "Cleric",
            "description": "Master of healing and assists. Keeps team safe while boosting firepower and unleashing powerful magic.",
            "image_url": "https://www.playperfectworld.com/images/role-Cleric.jpg",
            "price_usdc": 50.0,
            "rarity": "Rare",
            "class_type": "Cleric",
            "race": "Winged Elf",
            "specialty": "Healing Assist",
            "attributes": {"healing": 98, "support": 95, "damage": 75}
        },
        {
            "id": "nft-15",
            "name": "Archer",
            "description": "Fights from distance with very-long range attacks. Excellent solo ability and superb flexibility.",
            "image_url": "https://www.playperfectworld.com/images/role-Archer.jpg",
            "price_usdc": 48.0,
            "rarity": "Uncommon",
            "class_type": "Archer",
            "race": "Winged Elf",
            "specialty": "Damage Agility",
            "attributes": {"damage": 88, "range": 98, "mobility": 92}
        },
        {
            "id": "nft-16",
            "name": "Barbarian",
            "description": "Tiger form blocks enemy damage. Human form trembles the earth with physical strength.",
            "image_url": "https://www.playperfectworld.com/images/role-Barbarian.jpg",
            "price_usdc": 45.0,
            "rarity": "Uncommon",
            "class_type": "Barbarian",
            "race": "Untamed",
            "specialty": "Tank Pursuit",
            "attributes": {"defense": 98, "strength": 92, "mobility": 68}
        },
        {
            "id": "nft-17",
            "name": "Vulpine",
            "description": "Shifts between human and bestial forms. Tames powerful exotic pets for battle.",
            "image_url": "https://www.playperfectworld.com/images/role-Vulpine.jpg",
            "price_usdc": 42.0,
            "rarity": "Uncommon",
            "class_type": "Vulpine",
            "race": "Untamed",
            "specialty": "Damage Debuff",
            "attributes": {"damage": 85, "debuff": 90, "mobility": 88}
        },
        {
            "id": "nft-18",
            "name": "Blastsmith Elite",
            "description": "Enhanced Blastsmith with superior weapon mastery and trap deployment systems.",
            "image_url": "https://www.playperfectworld.com/images/cover231213/role-Blas-female.jpg",
            "price_usdc": 35.0,
            "rarity": "Common",
            "class_type": "Blastsmith",
            "race": "Human",
            "specialty": "RANGED DAMAGE",
            "attributes": {"damage": 88, "range": 90, "mobility": 72}
        },
        {
            "id": "nft-19",
            "name": "Stormbringer Adept",
            "description": "Talented elemental wielder mastering Ice and Lightning techniques.",
            "image_url": "https://www.playperfectworld.com/images/221130/role-stor-male.jpg",
            "price_usdc": 28.0,
            "rarity": "Common",
            "class_type": "Stormbringer",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 82, "range": 85, "mobility": 80}
        },
        {
            "id": "nft-20",
            "name": "Blade Soul Novice",
            "description": "Young Warrior Soul beginning their journey to battlefield mastery.",
            "image_url": "https://www.playperfectworld.com/images/role-bs-female.jpg",
            "price_usdc": 20.0,
            "rarity": "Common",
            "class_type": "Blade Soul",
            "race": "Earthguard",
            "specialty": "Melee Damage",
            "attributes": {"damage": 78, "defense": 75, "mobility": 75}
        }
    ]
    return {"nfts": nfts_data}

@api_router.get("/project-info", response_model=ProjectInfo)
async def get_project_info():
    return {
        "name": "Defi-Gods",
        "tagline": "Perfect Universe",
        "token_symbol": "DG",
        "chains": ["Base", "Zora"],
        "social_links": {
            "twitter": "https://x.com/DeFiGodz",
            "telegram": "https://t.me/DeFiGodz",
            "discord": "https://discord.gg/DeFiGodz",
            "instagram": "https://instagram.com/DeFiGodz"
        },
        "dex_links": {
            "dexscreener": "https://dexscreener.com/base/0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4",
            "geckoterminal": "https://www.geckoterminal.com/base/pools/0xc67b8557d04738cc9306b72221d8fab3d8083303cf20868911bc8c5e61278578",
            "zora": "https://zora.co/coin/base:0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4",
            "base": "https://base.app/coin/base-mainnet/0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4/2026-01-04-01"
        }
    }

@api_router.get("/roadmap", response_model=List[RoadmapItem])
async def get_roadmap():
    return [
        {
            "quarter": "Q4",
            "year": "2026",
            "items": [
                "DG Coin Launch",
                "Presale End",
                "Liquidity Lock",
                "Certik Audit",
                "Community Airdrop",
                "MMORPG Testnet Preview"
            ]
        },
        {
            "quarter": "Q1",
            "year": "2027",
            "items": [
                "MMORPG Alpha + NFT Drop",
                "Beginner Pack Launch",
                "AR/VR Test",
                "Staking Pools Live (150-300% APY)"
            ]
        },
        {
            "quarter": "Q2",
            "year": "2027",
            "items": [
                "Global LVL Gameplay",
                "Guild Systems",
                "Cross-World PvP",
                "Legendary NFT Series Launch"
            ]
        },
        {
            "quarter": "Q3",
            "year": "2027",
            "items": [
                "Full Mainnet",
                "CEX Listings",
                "1M+ Users Target",
                "DAO Treasury Activation",
                "Multi-Universe Rollout"
            ]
        }
    ]

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
