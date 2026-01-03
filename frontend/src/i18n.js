import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        nfts: 'NFTs',
        roadmap: 'Roadmap',
        tokenomics: 'Tokenomics'
      },
      hero: {
        title: 'Defi-Gods',
        subtitle: 'Perfect Universe',
        description: 'The ultimate DeFi & Web3 MMORPG experience. Trade, stake, play and conquer across Base, Zora & Solana.',
        launchedOn: 'Launched on',
        connectWallet: 'Connect Wallet',
        buyToken: 'Buy $DG'
      },
      about: {
        title: 'About Defi-Gods',
        description: 'Defi-Gods combines the power of decentralized finance with an immersive MMORPG experience. Build your empire, stake your tokens, and conquer the multiverse.'
      },
      features: {
        title: 'Epic Features',
        aiVaults: 'AI-Optimized Vaults',
        aiVaultsDesc: '150-1000% APY with auto-compounding and zero IL protection',
        mmorpg: 'Play-to-Own MMORPG',
        mmorpgDesc: 'True on-chain economy, guild raids, and open-world PvP',
        nftEcosystem: 'NFT Ecosystem',
        nftEcosystemDesc: 'Tradable characters, weapons, and legendary items',
        staking: 'High-Yield Staking',
        stakingDesc: '150-300% APY with exclusive NFT unlocks'
      },
      nfts: {
        title: 'Legendary NFT Collection',
        subtitle: 'Own the Perfect Universe',
        priceLabel: 'Price',
        buyNow: 'Buy Now',
        viewAll: 'View All NFTs'
      },
      roadmap: {
        title: 'Roadmap to Greatness',
        subtitle: 'Vision 2026-2027'
      },
      tokenomics: {
        title: 'Tokenomics',
        symbol: 'Symbol',
        totalSupply: 'Total Supply',
        presaleRate: 'Presale Rate',
        minContribution: 'Min Contribution',
        airdropDate: 'Airdrop Date',
        fairLaunch: 'Fair Launch - No Team Tokens Locked'
      },
      footer: {
        founder: 'Founder',
        coFounder: 'Co-Founder',
        joinCommunity: 'Join Our Community',
        builtOn: 'Built on',
        rights: 'All rights reserved'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        about: 'حول',
        nfts: 'الرموز غير القابلة للاستبدال',
        roadmap: 'خارطة الطريق',
        tokenomics: 'اقتصاديات الرمز'
      },
      hero: {
        title: 'ديفي-جودز',
        subtitle: 'الكون المثالي',
        description: 'تجربة DeFi و Web3 MMORPG المطلقة. تداول وراهن والعب واحتل عبر Base و Zora و Solana.',
        launchedOn: 'تم إطلاقه على',
        connectWallet: 'ربط المحفظة',
        buyToken: 'شراء $DG'
      },
      about: {
        title: 'حول ديفي-جودز',
        description: 'يجمع ديفي-جودز بين قوة التمويل اللامركزي وتجربة MMORPG غامرة. ابنِ إمبراطوريتك، راهن على رموزك، واحتل الكون المتعدد.'
      },
      features: {
        title: 'ميزات ملحمية',
        aiVaults: 'خزائن محسّنة بالذكاء الاصطناعي',
        aiVaultsDesc: 'عائد سنوي 150-1000% مع مركبة تلقائية وحماية صفرية IL',
        mmorpg: 'MMORPG للعب للامتلاك',
        mmorpgDesc: 'اقتصاد حقيقي على السلسلة، غارات النقابات، و PvP عالم مفتوح',
        nftEcosystem: 'نظام NFT البيئي',
        nftEcosystemDesc: 'شخصيات وأسلحة وعناصر أسطورية قابلة للتداول',
        staking: 'الرهان عالي العائد',
        stakingDesc: 'عائد سنوي 150-300% مع فتح NFT حصري'
      },
      nfts: {
        title: 'مجموعة NFT الأسطورية',
        subtitle: 'امتلك الكون المثالي',
        priceLabel: 'السعر',
        buyNow: 'اشتر الآن',
        viewAll: 'عرض جميع NFTs'
      },
      roadmap: {
        title: 'خارطة الطريق إلى العظمة',
        subtitle: 'رؤية 2026-2027'
      },
      tokenomics: {
        title: 'اقتصاديات الرمز',
        symbol: 'الرمز',
        totalSupply: 'الإمداد الإجمالي',
        presaleRate: 'معدل البيع المسبق',
        minContribution: 'الحد الأدنى للمساهمة',
        airdropDate: 'تاريخ الإنزال الجوي',
        fairLaunch: 'إطلاق عادل - بدون رموز فريق مقفلة'
      },
      footer: {
        founder: 'المؤسس',
        coFounder: 'المؤسس المشارك',
        joinCommunity: 'انضم إلى مجتمعنا',
        builtOn: 'مبني على',
        rights: 'جميع الحقوق محفوظة'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;