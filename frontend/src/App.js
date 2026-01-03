import React, { useEffect, useState } from 'react';
import './App.css';
import './i18n';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import WalletProviders from './components/WalletProviders';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useWallet as useSolanaWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { 
  Globe, Twitter, Send, MessageCircle, Instagram,
  Rocket, Shield, Gamepad2, Coins, ChevronRight, 
  Sparkles, Swords, Crown, Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function AppContent() {
  const { t, i18n } = useTranslation();
  const [nfts, setNfts] = useState([]);
  const [projectInfo, setProjectInfo] = useState(null);
  const [roadmap, setRoadmap] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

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

  const rarityColors = {
    Legendary: 'from-yellow-400 to-orange-500',
    Epic: 'from-purple-400 to-pink-500',
    Rare: 'from-blue-400 to-cyan-500',
    Uncommon: 'from-green-400 to-emerald-500',
    Common: 'from-gray-400 to-slate-500'
  };

  return (
    <div className="app-container" data-testid="defi-gods-app">
      {/* Navigation */}
      <nav className={`nav-bar ${scrolled ? 'scrolled' : ''}`} data-testid="main-navigation">
        <div className="nav-content">
          <div className="nav-logo" data-testid="app-logo">
            <Crown className="logo-icon" />
            <span>Defi-Gods</span>
          </div>
          
          <div className="nav-links">
            <a href="#home" data-testid="nav-home">{t('nav.home')}</a>
            <a href="#about" data-testid="nav-about">{t('nav.about')}</a>
            <a href="#nfts" data-testid="nav-nfts">{t('nav.nfts')}</a>
            <a href="#roadmap" data-testid="nav-roadmap">{t('nav.roadmap')}</a>
          </div>

          <div className="nav-actions">
            <button 
              onClick={toggleLanguage} 
              className="lang-toggle"
              data-testid="language-toggle"
            >
              <Globe size={20} />
              <span>{i18n.language.toUpperCase()}</span>
            </button>
            <div data-testid="evm-wallet-connect">
              <ConnectButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section" data-testid="hero-section">
        <div className="cosmic-bg"></div>
        <div className="particles"></div>
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1 className="hero-title" data-testid="hero-title">
              <span className="gradient-text">{t('hero.title')}</span>
            </h1>
            <p className="hero-subtitle" data-testid="hero-subtitle">
              {t('hero.subtitle')}
            </p>
            <p className="hero-description">
              {t('hero.description')}
            </p>
            
            {projectInfo && (
              <div className="hero-chains" data-testid="supported-chains">
                <span>{t('hero.launchedOn')}</span>
                <div className="chain-badges">
                  {projectInfo.chains.map(chain => (
                    <span key={chain} className="chain-badge">{chain}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="hero-actions">
              <div data-testid="solana-wallet-connect">
                <WalletMultiButton className="btn-primary" />
              </div>
              <a 
                href={projectInfo?.dex_links?.dexscreener} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary"
                data-testid="buy-token-button"
              >
                <Zap size={20} />
                {t('hero.buyToken')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About & Features Section */}
      <section id="about" className="about-section" data-testid="about-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title" data-testid="about-title">{t('about.title')}</h2>
            <p className="section-description">{t('about.description')}</p>
          </motion.div>

          <div className="features-grid">
            <FeatureCard
              icon={<Shield />}
              title={t('features.aiVaults')}
              description={t('features.aiVaultsDesc')}
              dataTestId="feature-ai-vaults"
            />
            <FeatureCard
              icon={<Gamepad2 />}
              title={t('features.mmorpg')}
              description={t('features.mmorpgDesc')}
              dataTestId="feature-mmorpg"
            />
            <FeatureCard
              icon={<Sparkles />}
              title={t('features.nftEcosystem')}
              description={t('features.nftEcosystemDesc')}
              dataTestId="feature-nft-ecosystem"
            />
            <FeatureCard
              icon={<Coins />}
              title={t('features.staking')}
              description={t('features.stakingDesc')}
              dataTestId="feature-staking"
            />
          </div>
        </div>
      </section>

      {/* NFT Collection Section */}
      <section id="nfts" className="nfts-section" data-testid="nfts-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2 className="section-title" data-testid="nfts-title">
              <Swords className="inline-icon" />
              {t('nfts.title')}
            </h2>
            <p className="section-subtitle">{t('nfts.subtitle')}</p>
          </motion.div>

          <div className="nfts-grid">
            {nfts.map((nft, index) => (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="nft-card"
                data-testid={`nft-card-${nft.id}`}
              >
                <div className="nft-image-container">
                  <img 
                    src={nft.image_url} 
                    alt={nft.name}
                    className="nft-image"
                    data-testid={`nft-image-${nft.id}`}
                  />
                  <div className={`nft-rarity ${nft.rarity.toLowerCase()}`}>
                    {nft.rarity}
                  </div>
                </div>
                
                <div className="nft-content">
                  <h3 className="nft-name" data-testid={`nft-name-${nft.id}`}>{nft.name}</h3>
                  <p className="nft-class">{nft.class_type}</p>
                  <p className="nft-description">{nft.description}</p>
                  
                  <div className="nft-stats">
                    <div className="stat">
                      <span>STR</span>
                      <div className="stat-bar">
                        <div className="stat-fill" style={{width: `${nft.attributes.strength}%`}}></div>
                      </div>
                    </div>
                    <div className="stat">
                      <span>DEF</span>
                      <div className="stat-bar">
                        <div className="stat-fill" style={{width: `${nft.attributes.defense}%`}}></div>
                      </div>
                    </div>
                    <div className="stat">
                      <span>SPD</span>
                      <div className="stat-bar">
                        <div className="stat-fill" style={{width: `${nft.attributes.speed}%`}}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="nft-footer">
                    <div className="nft-price" data-testid={`nft-price-${nft.id}`}>
                      <span className="price-label">{t('nfts.priceLabel')}</span>
                      <span className="price-value">${nft.price_usdc} USDC</span>
                    </div>
                    <button className="nft-buy-btn" data-testid={`nft-buy-${nft.id}`}>
                      {t('nfts.buyNow')}
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="roadmap-section" data-testid="roadmap-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title" data-testid="roadmap-title">
              <Rocket className="inline-icon" />
              {t('roadmap.title')}
            </h2>
            <p className="section-subtitle">{t('roadmap.subtitle')}</p>
          </motion.div>

          <div className="roadmap-timeline">
            {roadmap.map((phase, index) => (
              <motion.div
                key={`${phase.quarter}-${phase.year}`}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="roadmap-item"
                data-testid={`roadmap-${phase.quarter}-${phase.year}`}
              >
                <div className="roadmap-marker"></div>
                <div className="roadmap-content">
                  <h3 className="roadmap-period">{phase.quarter} {phase.year}</h3>
                  <ul className="roadmap-list">
                    {phase.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="tokenomics-section" data-testid="tokenomics-section">
        <div className="container">
          <h2 className="section-title" data-testid="tokenomics-title">{t('tokenomics.title')}</h2>
          
          <div className="tokenomics-grid">
            <div className="tokenomics-card">
              <div className="tokenomics-label">{t('tokenomics.symbol')}</div>
              <div className="tokenomics-value" data-testid="token-symbol">DG</div>
            </div>
            <div className="tokenomics-card">
              <div className="tokenomics-label">{t('tokenomics.presaleRate')}</div>
              <div className="tokenomics-value" data-testid="presale-rate">1 USDC = 3M DG</div>
            </div>
            <div className="tokenomics-card">
              <div className="tokenomics-label">{t('tokenomics.minContribution')}</div>
              <div className="tokenomics-value" data-testid="min-contribution">$10 USDC</div>
            </div>
            <div className="tokenomics-card">
              <div className="tokenomics-label">{t('tokenomics.airdropDate')}</div>
              <div className="tokenomics-value" data-testid="airdrop-date">Jan 13, 2026</div>
            </div>
          </div>
          
          <div className="fair-launch" data-testid="fair-launch-banner">
            {t('tokenomics.fairLaunch')}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <Crown size={32} />
                <span>Defi-Gods</span>
              </div>
              <p>Perfect Universe</p>
              <p className="footer-built">
                {t('footer.builtOn')} <strong>Base • Zora • Solana</strong>
              </p>
            </div>

            <div className="footer-team">
              <h4>{t('footer.founder')}</h4>
              <p className="team-name" data-testid="founder-name">Akib Shaikh</p>
              <h4 className="mt-4">{t('footer.coFounder')}</h4>
              <p className="team-name" data-testid="cofounder-name">Afzal Shaikh</p>
            </div>

            {projectInfo && (
              <div className="footer-social">
                <h4>{t('footer.joinCommunity')}</h4>
                <div className="social-links">
                  <a 
                    href={projectInfo.social_links.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="social-twitter"
                  >
                    <Twitter size={20} />
                  </a>
                  <a 
                    href={projectInfo.social_links.telegram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="social-telegram"
                  >
                    <Send size={20} />
                  </a>
                  <a 
                    href={projectInfo.social_links.discord} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="social-discord"
                  >
                    <MessageCircle size={20} />
                  </a>
                  <a 
                    href={projectInfo.social_links.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    data-testid="social-instagram"
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="footer-bottom">
            <p>© 2026 Defi-Gods. {t('footer.rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, dataTestId }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="feature-card"
      data-testid={dataTestId}
    >
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </motion.div>
  );
}

export default function App() {
  return (
    <WalletProviders>
      <AppContent />
    </WalletProviders>
  );
}
