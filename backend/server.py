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
            "name": "Divine Samurai Warrior",
            "description": "Legendary warrior from the Perfect Universe with unmatched combat skills",
            "image_url": "https://images.unsplash.com/photo-1719338204063-303d7dac53ea?w=800",
            "price_usdc": 75.0,
            "rarity": "Legendary",
            "class_type": "Warrior",
            "attributes": {"strength": 95, "defense": 90, "speed": 75}
        },
        {
            "id": "nft-2",
            "name": "Shadow Samurai Lord",
            "description": "Master of stealth and precision strikes from ancient times",
            "image_url": "https://images.unsplash.com/photo-1688327044868-e358b414039c?w=800",
            "price_usdc": 68.0,
            "rarity": "Epic",
            "class_type": "Assassin",
            "attributes": {"strength": 85, "defense": 70, "speed": 95}
        },
        {
            "id": "nft-3",
            "name": "Crimson Blade Master",
            "description": "Elite fighter wielding the legendary crimson blade",
            "image_url": "https://images.unsplash.com/photo-1668261200632-1d781ab9e0c4?w=800",
            "price_usdc": 72.0,
            "rarity": "Legendary",
            "class_type": "Warrior",
            "attributes": {"strength": 92, "defense": 88, "speed": 80}
        },
        {
            "id": "nft-4",
            "name": "Obsidian Knight",
            "description": "Indestructible knight forged in volcanic fires",
            "image_url": "https://images.unsplash.com/photo-1734122373993-36745ac6b688?w=800",
            "price_usdc": 65.0,
            "rarity": "Epic",
            "class_type": "Tank",
            "attributes": {"strength": 80, "defense": 98, "speed": 55}
        },
        {
            "id": "nft-5",
            "name": "Eternal Guardian",
            "description": "Protector of the sacred realms with divine armor",
            "image_url": "https://images.unsplash.com/photo-1672673321304-07d3c58247a0?w=800",
            "price_usdc": 70.0,
            "rarity": "Legendary",
            "class_type": "Guardian",
            "attributes": {"strength": 88, "defense": 95, "speed": 65}
        },
        {
            "id": "nft-6",
            "name": "Mythic Berserker",
            "description": "Fierce warrior consumed by legendary battle rage",
            "image_url": "https://images.pexels.com/photos/26178754/pexels-photo-26178754.jpeg?w=800",
            "price_usdc": 58.0,
            "rarity": "Rare",
            "class_type": "Berserker",
            "attributes": {"strength": 98, "defense": 60, "speed": 85}
        },
        {
            "id": "nft-7",
            "name": "Tempest Warlord",
            "description": "Commander of storms and lightning strikes",
            "image_url": "https://images.unsplash.com/photo-1625922870609-72f57c8bf411?w=800",
            "price_usdc": 62.0,
            "rarity": "Epic",
            "class_type": "Mage",
            "attributes": {"strength": 70, "defense": 65, "speed": 90}
        },
        {
            "id": "nft-8",
            "name": "Frozen Sentinel",
            "description": "Ice warrior from the northern wastes",
            "image_url": "https://images.pexels.com/photos/6848160/pexels-photo-6848160.jpeg?w=800",
            "price_usdc": 48.0,
            "rarity": "Rare",
            "class_type": "Mage",
            "attributes": {"strength": 65, "defense": 75, "speed": 70}
        },
        {
            "id": "nft-9",
            "name": "Platinum Paladin",
            "description": "Holy warrior blessed with divine protection",
            "image_url": "https://images.unsplash.com/photo-1764107363365-14006d2e0596?w=800",
            "price_usdc": 80.0,
            "rarity": "Legendary",
            "class_type": "Paladin",
            "attributes": {"strength": 90, "defense": 92, "speed": 70}
        },
        {
            "id": "nft-10",
            "name": "Void Assassin",
            "description": "Master of shadows and deadly silent strikes",
            "image_url": "https://images.unsplash.com/photo-1658270600988-7e6a66ed253e?w=800",
            "price_usdc": 55.0,
            "rarity": "Epic",
            "class_type": "Assassin",
            "attributes": {"strength": 78, "defense": 60, "speed": 98}
        },
        {
            "id": "nft-11",
            "name": "Crimson Warlord",
            "description": "Battle-tested commander of a thousand wars",
            "image_url": "https://images.pexels.com/photos/28173991/pexels-photo-28173991.jpeg?w=800",
            "price_usdc": 52.0,
            "rarity": "Rare",
            "class_type": "Warrior",
            "attributes": {"strength": 88, "defense": 82, "speed": 75}
        },
        {
            "id": "nft-12",
            "name": "Celestial Champion",
            "description": "Chosen hero wielding celestial powers",
            "image_url": "https://images.unsplash.com/photo-1724836093500-d4a443bd4e84?w=800",
            "price_usdc": 78.0,
            "rarity": "Legendary",
            "class_type": "Champion",
            "attributes": {"strength": 93, "defense": 87, "speed": 82}
        },
        {
            "id": "nft-13",
            "name": "Dragon Slayer Elite",
            "description": "Legendary hunter of ancient dragons",
            "image_url": "https://images.unsplash.com/photo-1668007470566-bd1e18d05fe6?w=800",
            "price_usdc": 45.0,
            "rarity": "Rare",
            "class_type": "Hunter",
            "attributes": {"strength": 85, "defense": 70, "speed": 88}
        },
        {
            "id": "nft-14",
            "name": "Ember Mage",
            "description": "Fire sorcerer controlling volcanic flames",
            "image_url": "https://images.unsplash.com/photo-1662826313639-3af23c600795?w=800",
            "price_usdc": 40.0,
            "rarity": "Rare",
            "class_type": "Mage",
            "attributes": {"strength": 60, "defense": 55, "speed": 75}
        },
        {
            "id": "nft-15",
            "name": "Mystic Sage",
            "description": "Ancient wizard with forbidden knowledge",
            "image_url": "https://images.unsplash.com/photo-1667419675004-28144c7198b2?w=800",
            "price_usdc": 35.0,
            "rarity": "Uncommon",
            "class_type": "Mage",
            "attributes": {"strength": 55, "defense": 50, "speed": 70}
        },
        {
            "id": "nft-16",
            "name": "Phantom Reaper",
            "description": "Soul collector from the underworld",
            "image_url": "https://images.unsplash.com/photo-1667419675013-e5f883eb3bc0?w=800",
            "price_usdc": 30.0,
            "rarity": "Uncommon",
            "class_type": "Necromancer",
            "attributes": {"strength": 65, "defense": 58, "speed": 80}
        },
        {
            "id": "nft-17",
            "name": "Steel Centurion",
            "description": "Unbreakable soldier of the empire",
            "image_url": "https://images.unsplash.com/photo-1632668882809-1e10a17b0d08?w=800",
            "price_usdc": 28.0,
            "rarity": "Uncommon",
            "class_type": "Soldier",
            "attributes": {"strength": 75, "defense": 85, "speed": 60}
        },
        {
            "id": "nft-18",
            "name": "Jade Warrior",
            "description": "Master of ancient martial arts",
            "image_url": "https://images.pexels.com/photos/34563892/pexels-photo-34563892.jpeg?w=800",
            "price_usdc": 25.0,
            "rarity": "Uncommon",
            "class_type": "Monk",
            "attributes": {"strength": 80, "defense": 70, "speed": 92}
        },
        {
            "id": "nft-19",
            "name": "Thunder Knight",
            "description": "Warrior blessed with lightning speed",
            "image_url": "https://images.pexels.com/photos/35464779/pexels-photo-35464779.jpeg?w=800",
            "price_usdc": 22.0,
            "rarity": "Common",
            "class_type": "Knight",
            "attributes": {"strength": 72, "defense": 75, "speed": 85}
        },
        {
            "id": "nft-20",
            "name": "Novice Guardian",
            "description": "Young protector starting their journey",
            "image_url": "https://images.pexels.com/photos/30486247/pexels-photo-30486247.jpeg?w=800",
            "price_usdc": 20.0,
            "rarity": "Common",
            "class_type": "Guardian",
            "attributes": {"strength": 68, "defense": 78, "speed": 65}
        }
    ]
    return {"nfts": nfts_data}

@api_router.get("/project-info", response_model=ProjectInfo)
async def get_project_info():
    return {
        "name": "Defi-Gods",
        "tagline": "Perfect Universe",
        "token_symbol": "DG",
        "chains": ["Base", "Zora", "Solana"],
        "social_links": {
            "twitter": "https://x.com/DeFiGodz",
            "telegram": "https://t.me/DeFiGodz",
            "discord": "https://discord.gg/DeFiGodz",
            "instagram": "https://instagram.com/DeFiGodz"
        },
        "dex_links": {
            "dexscreener": "https://dexscreener.com/base/0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4",
            "geckoterminal": "https://www.geckoterminal.com/base/pools/0xc67b8557d04738cc9306b72221d8fab3d8083303cf20868911bc8c5e61278578",
            "zora": "https://zora.co/coin/base:0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4"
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