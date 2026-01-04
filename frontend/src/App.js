import React, { useEffect, useState } from 'react';
import './App.css';
import './i18n';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { 
  Globe, Twitter, Send, MessageCircle, Instagram,
  Volume2, VolumeX, Copy, Check
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Presale wallet address
const PRESALE_WALLET = '0x358c27f72febf8db552e43e9ccd000fae703151b';
// NFT payment wallet address
const NFT_WALLET = '0x2f24eBc3EF44c54B20d0b587C8EBcE2411359358';
const AIRDROP_DATE = new Date('2026-01-13T00:00:00Z');

// Trading Links
const ZORA_LINK = 'https://zora.co/coin/base:0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4';
const BASE_LINK = 'https://base.app/coin/base-mainnet/0xfb1ea6fb1df94fe22f85fa991bc555e6a509f1a4/2026-01-04-01';

function AppContent() {
  const { t, i18n } = useTranslation();
  const [nfts, setNfts] = useState([]);
  const [projectInfo, setProjectInfo] = useState(null);
  const [roadmap, setRoadmap] = useState([]);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({});
  const [copied, setCopied] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const audioRef = React.useRef(null);

  useEffect(() => {
    fetchData();
    const timer = setInterval(() => {
      calculateTimeLeft();
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const calculateTimeLeft = () => {
    const difference = AIRDROP_DATE - new Date();
    if (difference > 0) {
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    }
  };

  const fetchData = async () => {
    try {
      const [nftsRes, projectRes, roadmapRes] = await Promise.all([
        axios.get(`${API}/nfts`),
        axios.get(`${API}/project-info`),
        axios.get(`${API}/roadmap`)
      ]);
      setNfts(nftsRes.data.nfts);
      setProjectInfo(projectRes.data);
      setRoadmap(roadmapRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PRESALE_WALLET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyNFTWallet = () => {
    navigator.clipboard.writeText(NFT_WALLET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNFTBuy = (nft) => {
    setSelectedNFT(nft);
    setShowPaymentModal(true);
  };

  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedNFT(null);
  };

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        alert('Wallet connected successfully!');
      } catch (error) {
        alert('Please install MetaMask wallet');
      }
    } else {
      alert('Please install MetaMask wallet extension');
      window.open('https://metamask.io/download/', '_blank');
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  return (
    <div className="forsaken-world" data-testid="defi-gods-app">
      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="https://www.bensound.com/bensound-music/bensound-epic.mp3" type="audio/mpeg" />
      </audio>

      <div className="stars"></div>
      <div className="twinkling"></div>
      
      {/* Navigation */}
      <nav className="game-nav" data-testid="main-navigation">
        <div className="nav-container">
          <div className="game-logo" data-testid="app-logo">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23ffd700' d='M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z'/%3E%3C/svg%3E" alt="DG" />
            <span>DEFI-GODZ</span>
          </div>
          
          <div className="nav-links">
            <a href="#home">HOME</a>
            <a href="#presale">PRESALE</a>
            <a href="#nfts">NFT PACK</a>
            <a href="#features">FEATURES</a>
            <a href="#roadmap">ROADMAP</a>
          </div>

          <div className="nav-actions">
            <button onClick={toggleLanguage} className="icon-btn" data-testid="language-toggle">
              <Globe size={20} />
              <span>{i18n.language.toUpperCase()}</span>
            </button>
            <button onClick={toggleMusic} className="icon-btn" data-testid="music-toggle">
              {musicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
            <button onClick={connectWallet} className="btn-game-primary" style={{padding: '0.7rem 1.5rem', fontSize: '0.95rem'}} data-testid="connect-wallet">
              CONNECT WALLET
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-game" data-testid="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div className="hero-content-game">
            <div className="game-title-wrapper">
              <h1 className="game-title" data-testid="hero-title">
                <span className="title-glow">DEFI-GODZ</span>
              </h1>
              <div className="subtitle-line"></div>
              <p className="game-subtitle" data-testid="hero-subtitle">PERFECT UNIVERSE</p>
            </div>
            
            <p className="hero-tagline">
              The Ultimate DeFi & Web3 MMORPG • Play-to-Own • Staking up to 1000% APY
            </p>

            <div className="chain-display" data-testid="supported-chains">
              <div className="chain-item">BASE</div>
              <div className="chain-divider">•</div>
              <div className="chain-item">ZORA</div>
            </div>

            <div className="hero-cta">
              <a href="#presale" className="btn-game-primary">JOIN PRESALE</a>
              <a href={ZORA_LINK} target="_blank" rel="noopener noreferrer" className="btn-game-primary">BUY ON ZORA</a>
              <a href={BASE_LINK} target="_blank" rel="noopener noreferrer" className="btn-game-primary">BUY ON BASE</a>
            </div>
          </div>
        </div>
      </section>

      {/* Presale Section */}
      <section id="presale" className="presale-section" data-testid="presale-section">
        <div className="section-bg"></div>
        <div className="container-game">
          <h2 className="section-title-game">
            <span className="title-decoration">⚔</span>
            PRESALE IS LIVE
            <span className="title-decoration">⚔</span>
          </h2>
          
          <div className="presale-grid">
            <div className="presale-card">
              <div className="countdown-timer" data-testid="countdown-timer">
                <div className="countdown-label">AIRDROP IN</div>
                <div className="countdown-display">
                  <div className="time-unit">
                    <span className="time-value">{timeLeft.days || 0}</span>
                    <span className="time-label">DAYS</span>
                  </div>
                  <div className="time-separator">:</div>
                  <div className="time-unit">
                    <span className="time-value">{timeLeft.hours || 0}</span>
                    <span className="time-label">HRS</span>
                  </div>
                  <div className="time-separator">:</div>
                  <div className="time-unit">
                    <span className="time-value">{timeLeft.minutes || 0}</span>
                    <span className="time-label">MIN</span>
                  </div>
                  <div className="time-separator">:</div>
                  <div className="time-unit">
                    <span className="time-value">{timeLeft.seconds || 0}</span>
                    <span className="time-label">SEC</span>
                  </div>
                </div>
                <div className="airdrop-date">January 13, 2026</div>
              </div>
            </div>

            <div className="presale-info-card">
              <h3>PRESALE DETAILS</h3>
              <div className="presale-details">
                <div className="detail-row">
                  <span className="detail-label">Rate:</span>
                  <span className="detail-value">1 USDC = 3,000,000 $DG</span>
                </div>
                <div className="detail-row highlight">
                  <span className="detail-label">Bonus:</span>
                  <span className="detail-value bonus-glow">40x BONUS!</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Min:</span>
                  <span className="detail-value">$10 USDC</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Max:</span>
                  <span className="detail-value">UNLIMITED</span>
                </div>
              </div>
              
              <div className="wallet-address-box">
                <div className="wallet-label">PRESALE WALLET (USDC):</div>
                <div className="wallet-address" data-testid="presale-wallet">
                  <code>{PRESALE_WALLET}</code>
                  <button onClick={copyToClipboard} className="copy-btn">
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-game" data-testid="features-section">
        <div className="container-game">
          <h2 className="section-title-game">EPIC FEATURES</h2>
          
          <div className="features-game-grid">
            <div className="feature-game-card">
              <div className="feature-icon-game">🛡️</div>
              <h3>AI-Optimized Vaults</h3>
              <p>150-1000% APY with auto-compounding, zero IL protection, real-time rebalancing across 50+ protocols</p>
            </div>
            
            <div className="feature-game-card">
              <div className="feature-icon-game">⚔️</div>
              <h3>Play-to-Own MMORPG</h3>
              <p>True on-chain economy, guild raids, open-world PvP, global level progression, tradable NFT items</p>
            </div>
            
            <div className="feature-game-card">
              <div className="feature-icon-game">🎮</div>
              <h3>AR/VR & Multi-Universe</h3>
              <p>Cross-reality immersion, interconnected worlds, epic scale gameplay, collect and earn across universes</p>
            </div>
            
            <div className="feature-game-card">
              <div className="feature-icon-game">💎</div>
              <h3>NFT Ecosystem</h3>
              <p>Beginner Pack drop (characters, weapons, skins, pets, armor), tradable and usable in-game</p>
            </div>
            
            <div className="feature-game-card">
              <div className="feature-icon-game">💰</div>
              <h3>Staking & Yields</h3>
              <p>150% single DG staking, 300% liquidity mining, 500-1000% guild boosts, unlock exclusive NFTs</p>
            </div>
            
            <div className="feature-game-card">
              <div className="feature-icon-game">🔒</div>
              <h3>Security & Trust</h3>
              <p>Certik & PeckShield audited, $50M+ coverage, zk-SNARK privacy, Gnosis multisig, ownership renounced</p>
            </div>
          </div>
        </div>
      </section>

      {/* NFT Collection */}
      <section id="nfts" className="nfts-game" data-testid="nfts-section">
        <div className="container-game">
          <h2 className="section-title-game">
            <span className="title-decoration">⚡</span>
            LEGENDARY NFT PACK
            <span className="title-decoration">⚡</span>
          </h2>
          <p className="section-subtitle-game">20 Perfect World Heroes • $20-$80 USDC</p>
          
          <div className="nfts-game-grid">
            {nfts.slice(0, 8).map((nft) => (
              <div key={nft.id} className="nft-game-card" data-testid={`nft-card-${nft.id}`}>
                <div className="nft-image-wrapper">
                  <img src={nft.image_url} alt={nft.name} className="nft-game-image" />
                  <div className={`rarity-badge ${nft.rarity.toLowerCase()}`}>{nft.rarity}</div>
                </div>
                <div className="nft-game-info">
                  <h3 className="nft-game-name">{nft.name}</h3>
                  <p className="nft-game-class">{nft.race} • {nft.class_type}</p>
                  <p className="nft-game-specialty">{nft.specialty}</p>
                  <div className="nft-stats-mini">
                    {Object.entries(nft.attributes).map(([key, value]) => (
                      <span key={key}>{key.substring(0, 3).toUpperCase()}: {value}</span>
                    ))}
                  </div>
                  <div className="nft-game-footer">
                    <div className="nft-game-price">${nft.price_usdc} USDC</div>
                    <button 
                      className="btn-nft-buy" 
                      onClick={() => handleNFTBuy(nft)}
                      data-testid={`nft-buy-${nft.id}`}
                    >
                      BUY
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="view-all-container">
            <button className="btn-view-all">VIEW ALL 20 NFTS →</button>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="roadmap-game" data-testid="roadmap-section">
        <div className="container-game">
          <h2 className="section-title-game">ROADMAP • VISION 2026-2027</h2>
          
          <div className="roadmap-game-grid">
            {roadmap.map((phase) => (
              <div key={`${phase.quarter}-${phase.year}`} className="roadmap-game-card">
                <div className="roadmap-period">{phase.quarter} {phase.year}</div>
                <ul className="roadmap-items">
                  {phase.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-game" data-testid="footer">
        <div className="container-game">
          <div className="footer-content">
            <div className="footer-brand-game">
              <h3>DEFI-GODZ</h3>
              <p>Perfect Universe</p>
            </div>
            
            <div className="footer-team">
              <h4>TEAM</h4>
              <p><strong>Founder:</strong> Akib Shaikh</p>
              <p><strong>Co-Founder:</strong> Afzal Shaikh</p>
            </div>
            
            {projectInfo && (
              <div className="footer-social-game">
                <h4>COMMUNITY</h4>
                <div className="social-game-links">
                  <a href={projectInfo.social_links.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter size={20} />
                  </a>
                  <a href={projectInfo.social_links.telegram} target="_blank" rel="noopener noreferrer">
                    <Send size={20} />
                  </a>
                  <a href={projectInfo.social_links.discord} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={20} />
                  </a>
                  <a href={projectInfo.social_links.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            )}
          </div>
          
          <div className="footer-bottom-game">
            <p>© 2026 Defi-Godz • All Rights Reserved • Built on Base, Zora & Solana</p>
          </div>
        </div>
      </footer>

      {/* Payment Modal */}
      {showPaymentModal && selectedNFT && (
        <div className="payment-modal-overlay" onClick={closePaymentModal} data-testid="payment-modal">
          <div className="payment-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closePaymentModal}>×</button>
            
            <div className="modal-nft-header">
              <img src={selectedNFT.image_url} alt={selectedNFT.name} className="modal-nft-image" />
              <div className="modal-nft-info">
                <h3>{selectedNFT.name}</h3>
                <p className="modal-nft-class">{selectedNFT.race} • {selectedNFT.class_type}</p>
                <p className="modal-nft-specialty">{selectedNFT.specialty}</p>
              </div>
            </div>

            <div className="modal-price-section">
              <div className="modal-price-label">PRICE</div>
              <div className="modal-price-value">${selectedNFT.price_usdc} USDC</div>
            </div>

            <div className="modal-payment-instructions">
              <h4>PAYMENT INSTRUCTIONS</h4>
              <ol>
                <li>Send <strong>${selectedNFT.price_usdc} USDC</strong> to the wallet address below</li>
                <li>Wallet address has been copied to clipboard</li>
                <li>Use Base, Zora, or Solana network</li>
                <li>NFT will be airdropped on <strong>January 13, 2026</strong></li>
              </ol>
            </div>

            <div className="modal-wallet-box">
              <div className="modal-wallet-label">NFT PAYMENT WALLET ADDRESS</div>
              <div className="modal-wallet-address">
                <code>{NFT_WALLET}</code>
                <button onClick={copyNFTWallet} className="modal-copy-btn">
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
              {copied && <div className="copied-notification">✓ Address Copied!</div>}
            </div>

            <div className="modal-warning">
              ⚠️ Make sure you're sending USDC on the correct network. NFTs will be delivered after presale ends.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
