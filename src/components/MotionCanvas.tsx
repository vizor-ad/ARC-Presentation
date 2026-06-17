/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { 
  Sparkle, ShieldCheck, Users, Diamond, Cpu, Coins, Key, 
  Prohibit, ShoppingCart, ArrowsSplit, Calendar, Database, 
  CurrencyDollar, Calculator, Globe, Palette, Heart, ShareNetwork, 
  Clock, VideoCamera, ArrowLeft, ArrowRight, Gear, Flame,
  Play, Pause, SpeakerHigh, SpeakerSlash, ChatTeardropText,
  CaretDown, MagnifyingGlass, GridFour, List
} from '@phosphor-icons/react';
import { Scene } from '../types';
import { DEFAULTSCENES } from '../data';
import { animationManager } from '../lib/SlideAnimationManager';
import { 
  Slide1Gear, Slide2Network, Slide3Shield, Slide4Diamond, Slide5Blockchain,
  Slide6Bitcoin, Slide7SmartContract, Slide8Decentralized, Slide9Ethereum, Slide10Miners,
  Slide11PoW, Slide12PoS, Slide13ProofOfShopping, Slide14ARCToken, Slide15Ownership,
  Slide16NoHardware, Slide17EverydayShopping, Slide18ValueSource, Slide19NoMiddlemen, Slide20WeeklyMinting,
  Slide21TransparentVault, Slide22DigitalDisplay, Slide23ARCUnit, Slide24GlobalReach, Slide25ArtNFTs,
  Slide26Health, Slide27Fashion, Slide28Referrals, Slide29TimeTravel, Slide30CTAChat,
  SlideFallback
} from './GSAPSlides';
import { 
  Slide6Ownership, Slide8RealGuaranteed, Slide11BitcoinSurface,
  Slide14SatoshiGenesis, Slide17SmartContractExecution,
  Slide20AssetTransfer, Slide22NewStartups,
  Slide40ValueAccumulation, Slide41BitcoinParallel
} from './NewCustomSlides';
import {
  Slide42RoutineShopping,
  Slide43MineWithoutCost,
  Slide44ARCValueOrigin,
  Slide45BypassIntermediaries,
  Slide46TransparentVaultLocked,
  Slide47WeeklyMinting,
  Slide48FairDistribution,
  Slide49PublicWealth,
  Slide50NumericalExample,
  Slide51PurchaseToMining
} from './Slides42To51HUD';
import {
  Slide66InviteFriends,
  Slide67ConnectDots,
  Slide68SharedMining,
  Slide69ExponentialMint,
  Slide70FutureValue,
  Slide71HoldAndGrow,
  Slide72MarketCap,
  Slide73EcosystemExpansion,
  Slide74GlobalAdoption
} from './Slides66To74';
import {
  Slide52MiningYield,
  Slide53Value200USD,
  Slide54NotDiscount,
  Slide55BuyMoreShareMore,
  Slide56Early2021,
  Slide57BackThen200,
  Slide58TreasuryBigger,
  Slide59LikeBitcoin,
  Slide60GrowthTo100k,
  Slide61Next5Years
} from './Slides52To61HUD';
import {
  Slide62ProductCategories,
  Slide63CategoryFashion,
  Slide64CategoryArt,
  Slide65CategoryHealth,
  Slide66CategoryCosmetics,
  Slide67CategoryOrganic,
  Slide68CategoryServices,
  Slide69CategoryNFTs,
  Slide70InternationalReach,
  Slide71NetworkExpansion
} from './Slides62To71HUD';
import {
  Slide72NewsMineMore,
  Slide73NotLogicalPurchase,
  Slide74ShareWithOthers,
  Slide75MineFromNetwork,
  Slide76LikeBitcoinEarlyDays,
  Slide77SatoshiWordOfMouth,
  Slide78NoInvestmentNeeded,
  Slide79BecomeOwner,
  Slide80NewsPriceNotToday,
  Slide81PriceFor2031
} from './Slides72To81HUD';
import {
  Slide76VisionOfFuture,
  Slide77DataSovereignty,
  Slide78DeFiIntegration,
  Slide79SmartContractsAdvanced,
  Slide80Web3Economy,
  Slide81DigitalIdentity,
  Slide82MetaverseReady,
  Slide83Interoperability,
  Slide84SustainableFuture,
  Slide85CommunityGovernance,
  Slide87JoinMovement,
  Slide88SecurityFirst,
  Slide89FinalCall
} from './Slides76To89';
import {
  Slide53EarlyAdopters,
  Slide54Bitcoin2009,
  Slide55ARCToday,
  Slide56NoCapital,
  Slide57JustRoutine,
  Slide58BuildCommunity,
  Slide59NetworkEffect,
  Slide63StartWithoutLimits,
  Slide64LimitlessGrowth,
  Slide65MultiLevel
} from './Slides53To65';
import {
  Slide1GlobalMoneyFlow,
  Slide2CentralizedExploitation,
  Slide3LaborSurplus,
  Slide4CorporateMonopoly,
  Slide5TheBigShift
} from './Slides1To5HUD';
import {
  Slide6PlatformOwnership,
  Slide7AmazonShare,
  Slide8ShieldCheck,
  Slide9BlockchainNodes,
  Slide10BitcoinIceberg
} from './Slides6To10HUD';
import {
  Slide11BlockchainSimplified,
  Slide12DecentralizedServers,
  Slide13ImmutableSecurity,
  Slide14GenesisKey,
  Slide15BitcoinAsset
} from './Slides11To15HUD';
import {
  Slide16EthereumGeneration,
  Slide17SmartContractAutomated,
  Slide18MiddlemanReplacement,
  Slide19CodeExecution,
  Slide20DeFiArchitecture
} from './Slides16To20HUD';
import {
  Slide21SelfCustodyWallet,
  Slide22DecentralizedExchange,
  Slide23LiquidityPools,
  Slide24AbsoluteTransparency,
  Slide25DecentralizedEcosystem
} from './Slides21To25HUD';
import {
  Slide26BlockchainStartups,
  Slide27CryptoMethods,
  Slide28ExchangePurchase,
  Slide29MiningRig,
  Slide30ProofOfWork
} from './Slides26To30HUD';
import {
  Slide31ProofOfStake,
  Slide32OutdatedMethods,
  Slide33MethodSince2021,
  Slide34ProofOfPurchase,
  Slide35NoMiningDevice
} from './Slides31To35HUD';
import {
  Slide36RegisterPurchase,
  Slide37MineARCToken,
  Slide38ARCAssetRight,
  Slide39ARCOwnershipShare,
  Slide40ARCUnitValue,
  Slide41PlatformHowItWorks
} from './Slides36To41HUD';
import {
  Slide31ARCToken,
  Slide32DecentralizedOwnership,
  Slide33ARCValueGrowth,
  Slide34EverydayShoppingToHash,
  Slide35TransparentVault,
  Slide36SecureStash,
  Slide37WeeklyMinting,
  Slide38Simulation,
  Slide39SimulationValue,
  Slide42Ecosystem,
  Slide43WordOfMouth,
  Slide44JourneyTunnel,
  Slide45ContactSender
} from './ImprovedCustomSlides';

import {
  Slide82FirstMonthsOpportunity,
  Slide83MineLargeAmountNow,
  Slide84MissedOpportunities,
  Slide85MindPrefersRegret,
  Slide86TimeTravelPosition,
  Slide87FiveYearsWillArrive,
  Slide88PriceSkyrocketLikeCrypto,
  Slide89ChanceByShopping,
  Slide90ContactIntroducer
} from './Slides82To90HUD';

interface MotionCanvasProps {

  currentScene: Scene;
  currentIndex: number;
  totalScenes: number;
  direction: number; // 1 for next, -1 for prev
  onPrevScene: () => void;
  onNextScene: () => void;
  onJumpToScene: (index: number) => void;
  isFirst: boolean;
  isLast: boolean;
}

export default function MotionCanvas({
  currentScene,
  currentIndex,
  totalScenes,
  direction,
  onPrevScene,
  onNextScene,
  onJumpToScene,
  isFirst,
  isLast
}: MotionCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const bgGainNodeRef = useRef<GainNode | null>(null);
  const preloadedUrlsRef = useRef<Record<string, string>>({});

  // Swipe gesture detection state
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Double buffering states to enable smooth cross-fade animation without layout flickers
  const [renderedIndex, setRenderedIndex] = useState(currentIndex);
  const renderedScene = DEFAULTSCENES[renderedIndex] || currentScene;
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [animDirection, setAnimDirection] = useState(direction);

  // Audio Sync Engine states
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isAutoAdvance, setIsAutoAdvance] = useState<boolean>(true);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioError, setAudioError] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const [initialUnlockDone, setInitialUnlockDone] = useState<boolean>(false);
  const [preloading, setPreloading] = useState<boolean>(true);
  const [preloadProgress, setPreloadProgress] = useState<number>(0);
  const [loadedFilesCount, setLoadedFilesCount] = useState<number>(0);
  const [currentLoadingFile, setCurrentLoadingFile] = useState<string>("در حال راه‌اندازی...");

  // Interactive Calculator Slider States
  const [purchaseAmount, setPurchaseAmount] = useState<number>(1000);
  const [displayAmount, setDisplayAmount] = useState<number>(1000);
  const [displayReward, setDisplayReward] = useState<number>(0.002);
  const [displayValue, setDisplayValue] = useState<number>(200);

  // Time-travel year & theme states
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [isBrightTheme, setIsBrightTheme] = useState<boolean>(false);

  // Slide Switcher Dropdown System
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [dropdownSearch, setDropdownSearch] = useState<string>('');
  const [dropdownTab, setDropdownTab] = useState<'grid' | 'list'>('grid');

  // iOS/Safari volume regulation system through Web Audio Gain Node
  const ensureWebAudioActive = () => {
    const bg = bgAudioRef.current;
    if (!bg) return;

    if (!audioContextRef.current) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioContextRef.current = ctx;

          // Connect background audio object to GainNode
          const source = ctx.createMediaElementSource(bg);
          const gainNode = ctx.createGain();
          
          // Set volume to exactly 15% so voice narration and music blend perfectly
          const targetGain = isMuted ? 0 : 0.15;
          gainNode.gain.setValueAtTime(targetGain, ctx.currentTime);
          
          source.connect(gainNode);
          gainNode.connect(ctx.destination);
          bgGainNodeRef.current = gainNode;
        }
      } catch (e) {
        console.warn("Web Audio API initialization statement bypassed:", e);
      }
    } else {
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(e => console.warn("Failed to resume AudioContext", e));
      }
    }
  };

  // Wire automatic context activation on first touch/interaction anywhere on window
  useEffect(() => {
    const handleGlobalInteraction = () => {
      ensureWebAudioActive();
    };
    window.addEventListener('click', handleGlobalInteraction, { passive: true });
    window.addEventListener('touchstart', handleGlobalInteraction, { passive: true });
    return () => {
      window.removeEventListener('click', handleGlobalInteraction);
      window.removeEventListener('touchstart', handleGlobalInteraction);
    };
  }, [isMuted]);

  // Concurrent preloader using local memory/Blob ObjectURL pool to avoid range-requests & caching bugs
  useEffect(() => {
    let active = true;
    const urls = [
      '/audio/background.mp3',
      ...Array.from({ length: 90 }, (_, i) => `/audio/slide-${String(i + 1).padStart(2, '0')}.mp3`)
    ];
    
    const total = urls.length;
    let loadedCount = 0;
    const concurrency = 6; // Load 6 files in parallel
    let currentIndexToLoad = 0;

    const loadNext = async () => {
      if (!active) return;
      if (currentIndexToLoad >= total) return;
      
      const currentUrl = urls[currentIndexToLoad++];
      
      if (active) {
        if (currentUrl === '/audio/background.mp3') {
          setCurrentLoadingFile("موسیقی پس‌زمینه");
        } else {
          const match = currentUrl.match(/slide-(\d+)\.mp3/);
          if (match) {
            setCurrentLoadingFile(`صدای گوینده اسلاید ${parseInt(match[1], 10)}`);
          }
        }
      }

      try {
        const res = await fetch(currentUrl);
        if (res.ok) {
          const blob = await res.blob();
          const objectUrl = URL.createObjectURL(blob);
          preloadedUrlsRef.current[currentUrl] = objectUrl;
          
          // Live hook background audio to the preloaded blob as soon as it's downloaded
          if (currentUrl === '/audio/background.mp3') {
            const bg = bgAudioRef.current;
            if (bg) {
              bg.src = objectUrl;
              bg.load();
              console.log("موزیک پس‌زمینه با موفقیت دانلود و متصل شد.");
            }
          }
        } else {
          console.warn("Could not download file:", currentUrl, res.statusText);
        }
      } catch (e) {
        console.warn("Failed to preload:", currentUrl, e);
      } finally {
        if (active) {
          loadedCount++;
          setLoadedFilesCount(loadedCount);
          setPreloadProgress(Math.round((loadedCount / total) * 100));
          
          // Trigger next in queue
          loadNext();
        }
      }
    };

    // Spin up concurrent fetchers
    for (let i = 0; i < concurrency; i++) {
      loadNext();
    }

    return () => {
      active = false;
    };
  }, []);

  // Background Music Lifecycle Sync
  useEffect(() => {
    const bgAudio = new Audio();
    bgAudio.loop = true;
    bgAudio.preload = 'auto';
    bgAudio.crossOrigin = 'anonymous';
    
    // Set background volume to exactly 15% as fallback
    bgAudio.volume = 0.15;
    
    bgAudio.src = preloadedUrlsRef.current['/audio/background.mp3'] || '/audio/background.mp3';
    bgAudio.muted = isMuted;

    // Log if local background.mp3 isn't available or fails
    bgAudio.onerror = () => {
      console.log("برنامه نتوانست فایل موزیک پس‌زمینه (background.mp3) را بارگذاری کند.");
    };

    bgAudioRef.current = bgAudio;

    return () => {
      bgAudio.pause();
      bgAudioRef.current = null;
    };
  }, []);

  // Multi-cast lookahead preloading algorithm for zero-latency audio playback on mobile
  useEffect(() => {
    const preloadAudioFile = (slideId: number) => {
      const idStr = String(slideId).padStart(2, '0');
      const url = `/audio/slide-${idStr}.mp3`;
      const tempAudio = new Audio();
      tempAudio.src = url;
      tempAudio.preload = 'auto';
    };

    // Preload next scene audio
    if (currentIndex + 1 < totalScenes) {
      const nextScene = DEFAULTSCENES[currentIndex + 1];
      if (nextScene) {
        preloadAudioFile(nextScene.id);
      }
    }

    // Preload previous scene audio
    if (currentIndex - 1 >= 0) {
      const prevScene = DEFAULTSCENES[currentIndex - 1];
      if (prevScene) {
        preloadAudioFile(prevScene.id);
      }
    }
  }, [currentIndex, totalScenes]);

  // Sync background audio states
  useEffect(() => {
    if (preloading) return; // Prevent background play while preloading is active
    
    const bg = bgAudioRef.current;
    if (!bg) return;
    
    bg.muted = isMuted;

    if (bgGainNodeRef.current && audioContextRef.current) {
      const targetGain = isMuted ? 0 : 0.15;
      bgGainNodeRef.current.gain.setValueAtTime(targetGain, audioContextRef.current.currentTime);
    }
    
    if (isPlaying) {
      bg.play().catch(err => {
        console.log("Autoplay background music pending gesture unlock:", err);
        // If autoplay is blocked and we haven't unlocked yet, show overlay
        if (!initialUnlockDone) {
          setAutoplayBlocked(true);
          setIsPlaying(false);
        }
      });
    } else {
      bg.pause();
    }
  }, [isPlaying, isMuted, initialUnlockDone, preloading]);

  const handleStartPresentation = () => {
    setPreloading(false);
    setInitialUnlockDone(true);
    setAutoplayBlocked(false);
    setIsPlaying(true);
    ensureWebAudioActive();
    
    // Play background music
    const bg = bgAudioRef.current;
    if (bg) {
      bg.play().catch(err => console.log("Background play failed:", err));
    }
    
    // Play narration
    const activeAudio = audioRef.current;
    if (activeAudio) {
      const idStr = String(renderedScene.id).padStart(2, '0');
      const url = `/audio/slide-${idStr}.mp3`;
      activeAudio.src = preloadedUrlsRef.current[url] || url;
      activeAudio.muted = isMuted;
      activeAudio.load();
      activeAudio.play().catch(err => console.log("Narration play failed:", err));
    }
  };

  // Keyboard and swipe swipe controls standardizing
  const handlePrev = () => {
    ensureWebAudioActive();
    if (isTransitioning) return;
    onPrevScene();
  };

  const handleNext = () => {
    ensureWebAudioActive();
    if (isTransitioning) return;
    onNextScene();
  };

  const handleJump = (idx: number) => {
    ensureWebAudioActive();
    if (isTransitioning || idx === currentIndex) return;
    onJumpToScene(idx);
  };

  // Touch Swipe Handlers for Mobile Phones
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const diffX = touchStartX - touchEndX;
    // 50px threshold to trigger sliding
    if (diffX > 50) {
      // Swipe left: in RTL slide decks, means go forward (next slide)
      handleNext();
    } else if (diffX < -50) {
      // Swipe right: in RTL slide decks, means go backward (prev slide)
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // Detect parent index change and trigger slow cinematic slide & fade OUT first
  useEffect(() => {
    if (currentIndex === renderedIndex) return;

    setIsTransitioning(true);
    setAnimDirection(direction);

    const slideContent = containerRef.current?.querySelector('.gsap-slide-content');
    if (slideContent && slideContent instanceof HTMLElement) {
      const slideAnimId = DEFAULTSCENES[renderedIndex]?.id || 1;
      
      // Stop and clear any ongoing animations on the container
      gsap.killTweensOf(slideContent);
      
      // Clean up idle animations of the exiting slide
      animationManager.killIdle(slideAnimId);

      // Perform one unified fluid, stable slide and fade transition
      gsap.to(slideContent, {
        opacity: 0,
        y: direction * -40,
        scale: 0.97,
        duration: 0.35,
        ease: 'power2.inOut',
        onComplete: () => {
          setRenderedIndex(currentIndex);
        }
      });
    } else {
      setRenderedIndex(currentIndex);
    }
  }, [currentIndex]);

  // Once index changes locally, run slow cinematic slide & fade IN
  useEffect(() => {
    const slideContent = containerRef.current?.querySelector('.gsap-slide-content');
    if (!slideContent) return;

    const reveals = slideContent.querySelectorAll('.gsap-reveal');
    const bgs = slideContent.querySelectorAll('.gsap-bg');
    
    // Clear any active tweens to prevent overlapping visual bugs
    gsap.killTweensOf([slideContent, ...Array.from(reveals), ...Array.from(bgs)]);

    // Prepare slide state for entry
    gsap.set(slideContent, {
      opacity: 0,
      y: animDirection * 40,
      scale: 0.97
    });

    if (bgs.length > 0) {
      gsap.set(bgs, { opacity: 0, scale: 0.9 });
    }

    if (reveals.length > 0) {
      gsap.set(reveals, { opacity: 0, y: 15 });
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        setIsTransitioning(false);
        if (slideContent instanceof HTMLElement) {
          const slideAnimId = DEFAULTSCENES[renderedIndex]?.id || 1;
          animationManager.playEnter(slideAnimId, slideContent);
          animationManager.playIdle(slideAnimId, slideContent);
        }
      }
    });

    // Highly fluid entry transition
    timeline.to(slideContent, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: 'power2.out'
    });

    if (reveals.length > 0) {
      timeline.to(reveals, {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.4,
        ease: 'power2.out'
      }, '-=0.3');
    }

    if (bgs.length > 0) {
      timeline.to(bgs, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'power2.out'
      }, '-=0.4');
    }

  }, [renderedIndex]);

  // Audio playing & toggle controls
  const handleTogglePlay = () => {
    ensureWebAudioActive();
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    
    const bg = bgAudioRef.current;
    if (bg) {
      if (nextPlaying) {
        bg.play().catch(err => {
          console.warn("Background audio play error:", err);
        });
      } else {
        bg.pause();
      }
    }

    const activeAudio = audioRef.current;
    if (activeAudio) {
      if (nextPlaying) {
        activeAudio.play().catch(err => {
          console.warn("Narration audio play error:", err);
        });
      } else {
        activeAudio.pause();
      }
    }
  };

  const handleToggleMute = () => {
    ensureWebAudioActive();
    const nextMuted = !isMuted;
    
    const activeAudio = audioRef.current;
    if (activeAudio) {
      activeAudio.muted = nextMuted;
    }
    
    const bg = bgAudioRef.current;
    if (bg) {
      bg.muted = nextMuted;
    }

    if (bgGainNodeRef.current && audioContextRef.current) {
      const targetGain = nextMuted ? 0 : 0.15;
      bgGainNodeRef.current.gain.setValueAtTime(targetGain, audioContextRef.current.currentTime);
    }

    setIsMuted(nextMuted);
  };

  // Audio finished - auto advancement behavior when voice narration finishes
  const handleAudioEnded = () => {
    if (!isAutoAdvance || isLast || isTransitioning) {
      setIsPlaying(false);
      return;
    }
    handleNext();
  };

  // Sync active audio file based on index shifts
  useEffect(() => {
    if (preloading) return; // Prevent setting src and loading while preloading is active
    setAudioError(false);
    const activeAudio = audioRef.current;
    if (activeAudio) {
      activeAudio.pause();
      
      const idStr = String(renderedScene.id).padStart(2, '0');
      const url = `/audio/slide-${idStr}.mp3`;
      
      activeAudio.src = preloadedUrlsRef.current[url] || url;
      activeAudio.muted = isMuted;
      activeAudio.load();
      
      if (isPlaying) {
        activeAudio.play().catch(err => {
          console.warn(`Could not play narration audio for slide ${idStr}:`, err);
          // Flag error so fallback auto-advance timer handles the transition
          setAudioError(true);
        });
      }
    }
  }, [renderedIndex, renderedScene.id, preloading, isMuted, isPlaying]);

  // General synchronization loop to ensure play/pause trigger syncs narration
  useEffect(() => {
    if (preloading) return; // Prevent play/pause actions while preloading is active
    const activeAudio = audioRef.current;
    if (!activeAudio) return;
    
    if (isPlaying) {
      activeAudio.play().catch(err => {
        console.warn("Narration play sync failed:", err);
      });
    } else {
      activeAudio.pause();
    }
  }, [isPlaying, preloading]);

  // Auto-advance fallback interval timer (acts as fallback if narration audio is missing/fails or contains no audio)
  useEffect(() => {
    if (preloading) return; // Prevent auto-advance during preload
    if (!isAutoAdvance || isLast || !isPlaying || isTransitioning) return;
    
    // If we have a playback or loading error, we fall back to a 12 second slide duration.
    // However, if the audio is successfully playing, we use a very generous 70 seconds safety limit 
    // to prevent cutting off long narration recordings (like Slide 77 & 86) before they finish playing naturally.
    const fallbackTimeoutMs = audioError ? 12000 : 70000;

    const interval = setTimeout(() => {
      handleNext();
    }, fallbackTimeoutMs);

    return () => clearTimeout(interval);
  }, [renderedIndex, isAutoAdvance, isPlaying, isTransitioning, isLast, audioError, preloading]);

  // Count-up calculations for Interactive Slider with GSAP
  useEffect(() => {
    const obj = { amount: displayAmount, reward: displayReward, value: displayValue };
    gsap.killTweensOf(obj);
    gsap.to(obj, {
      amount: purchaseAmount,
      reward: purchaseAmount * 0.000002,
      value: purchaseAmount * 0.2, // 20% cashback ratio
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayAmount(Math.round(obj.amount));
        setDisplayReward(obj.reward);
        setDisplayValue(Math.round(obj.value));
      }
    });
  }, [purchaseAmount]);

  // Simple elegant year warp simulation on Slide 86 (id: 86)
  useEffect(() => {
    if (renderedScene && renderedScene.id === 86) {
      setCurrentYear(2026);
      setIsBrightTheme(false);

      const tl = gsap.timeline({ repeat: -1 });
      tl.to({}, { duration: 0.8 })
        .call(() => {
          setIsBrightTheme(true);
        })
        // Smooth count-up from 2026 to 2031
        .to({ y: 2026 }, {
          y: 2031,
          duration: 1.0,
          ease: "power2.out",
          onUpdate: function() {
            setCurrentYear(Math.round(this.targets()[0].y));
          }
        })
        .to({}, { duration: 1.8 }) // stay at 2031 for a bit
        .call(() => {
          setIsBrightTheme(false);
          setCurrentYear(2026);
        })
        .to({}, { duration: 1.25 }); // buffer at 2026

      return () => {
        tl.kill();
      };
    } else {
      setIsBrightTheme(false);
    }
  }, [renderedIndex, renderedScene]);

  const renderVisualStage = (id: number) => {
    switch (id) {
      case 1:
        return <Slide1GlobalMoneyFlow id={id} />;
      case 2:
        return <Slide2CentralizedExploitation id={id} />;
      case 3:
        return <Slide3LaborSurplus />;
      case 4:
        return <Slide4CorporateMonopoly />;
      case 5:
        return <Slide5TheBigShift />;
      case 6:
        return <Slide6PlatformOwnership id={id} />;
      case 7:
        return <Slide7AmazonShare id={id} />;
      case 8:
        return <Slide8ShieldCheck id={id} />;
      case 9:
        return <Slide9BlockchainNodes id={id} />;
      case 10:
        return <Slide10BitcoinIceberg id={id} />;
      case 11:
        return <Slide11BlockchainSimplified id={id} />;
      case 12:
        return <Slide12DecentralizedServers id={id} />;
      case 13:
        return <Slide13ImmutableSecurity id={id} />;
      case 14:
        return <Slide14GenesisKey id={id} />;
      case 15:
        return <Slide15BitcoinAsset id={id} />;
      case 16:
        return <Slide16EthereumGeneration id={id} />;
      case 17:
        return <Slide17SmartContractAutomated id={id} />;
      case 18:
        return <Slide18MiddlemanReplacement id={id} />;
      case 19:
        return <Slide19CodeExecution id={id} />;
      case 20:
        return <Slide20DeFiArchitecture id={id} />;
      case 21:
        return <Slide21SelfCustodyWallet id={id} />;
      case 22:
        return <Slide22DecentralizedExchange id={id} />;
      case 23:
        return <Slide23LiquidityPools id={id} />;
      case 24:
        return <Slide24AbsoluteTransparency id={id} />;
      case 25:
        return <Slide25DecentralizedEcosystem id={id} />;
      case 26:
        return <Slide26BlockchainStartups id={id} />;
      case 27:
        return <Slide27CryptoMethods id={id} />;
      case 28:
        return <Slide28ExchangePurchase id={id} />;
      case 29:
        return <Slide29MiningRig id={id} />;
      case 30:
        return <Slide30ProofOfWork id={id} />;
      case 31:
        return <Slide31ProofOfStake id={id} />;
      case 32:
        return <Slide32OutdatedMethods id={id} />;
      case 33:
        return <Slide33MethodSince2021 id={id} />;
      case 34:
        return <Slide34ProofOfPurchase id={id} />;
      case 35:
        return <Slide35NoMiningDevice id={id} />;
      case 36:
        return <Slide36RegisterPurchase id={id} />;
      case 37:
        return <Slide37MineARCToken id={id} />;
      case 38:
        return <Slide38ARCAssetRight id={id} />;
      case 39:
        return <Slide39ARCOwnershipShare id={id} />;
      case 40:
        return <Slide40ARCUnitValue id={id} />;
      case 41:
        return <Slide41PlatformHowItWorks id={id} />;
      case 42:
        return <Slide42RoutineShopping id={id} />;
      case 43:
        return <Slide43MineWithoutCost id={id} />;
      case 44:
        return <Slide44ARCValueOrigin id={id} />;
      case 45:
        return <Slide45BypassIntermediaries id={id} />;
      case 46:
        return <Slide46TransparentVaultLocked id={id} />;
      case 47:
        return <Slide47WeeklyMinting id={id} />;
      case 48:
        return <Slide48FairDistribution id={id} />;
      case 49:
        return <Slide49PublicWealth id={id} />;
      case 50:
        return <Slide50NumericalExample id={id} />;
      case 51:
        return <Slide51PurchaseToMining id={id} />;

      case 52:
        return <Slide52MiningYield id={id} />;
      case 53:
        return <Slide53Value200USD id={id} />;
      case 54:
        return <Slide54NotDiscount id={id} />;
      case 55:
        return <Slide55BuyMoreShareMore id={id} />;
      case 56:
        return <Slide56Early2021 id={id} />;
      case 57:
        return <Slide57BackThen200 id={id} />;
      case 58:
        return <Slide58TreasuryBigger id={id} />;
      case 59:
        return <Slide59LikeBitcoin id={id} />;
      case 60:
        return <Slide60GrowthTo100k id={id} />;
      case 61:
        return <Slide61Next5Years id={id} />;
      case 62:
        return <Slide62ProductCategories id={id} />;
      case 63:
        return <Slide63CategoryFashion id={id} />;
      case 64:
        return <Slide64CategoryArt id={id} />;
      case 65:
        return <Slide65CategoryHealth id={id} />;
      case 66:
        return <Slide66CategoryCosmetics id={id} />;
      case 67:
        return <Slide67CategoryOrganic id={id} />;
      case 68:
        return <Slide68CategoryServices id={id} />;
      case 69:
        return <Slide69CategoryNFTs id={id} />;
      case 70:
        return <Slide70InternationalReach id={id} />;
      case 71:
        return <Slide71NetworkExpansion id={id} />;
      case 72:
        return <Slide72NewsMineMore id={id} />;
      case 73:
        return <Slide73NotLogicalPurchase id={id} />;
      case 74:
        return <Slide74ShareWithOthers id={id} />;
      case 75:
        return <Slide75MineFromNetwork id={id} />;
      case 76:
        return <Slide76LikeBitcoinEarlyDays id={id} />;
      case 77:
        return <Slide77SatoshiWordOfMouth id={id} />;
      case 78:
        return <Slide78NoInvestmentNeeded id={id} />;
      case 79:
        return <Slide79BecomeOwner id={id} />;
      case 80:
        return <Slide80NewsPriceNotToday id={id} />;
      case 81:
        return <Slide81PriceFor2031 id={id} />;
      case 82:
        return <Slide82FirstMonthsOpportunity id={id} />;
      case 83:
        return <Slide83MineLargeAmountNow id={id} />;
      case 84:
        return <Slide84MissedOpportunities id={id} />;
      case 85:
        return <Slide85MindPrefersRegret id={id} />;
      case 86:
        return <Slide86TimeTravelPosition id={id} />;
      case 87:
        return <Slide87FiveYearsWillArrive id={id} />;
      case 88:
        return <Slide88PriceSkyrocketLikeCrypto id={id} />;
      case 89:
        return <Slide89ChanceByShopping id={id} />;
      case 90:
        return <Slide90ContactIntroducer id={id} />;

      default:
        const pulseClass = (() => {
          const hashes = [
            'anim-pulse-emerald', 'anim-pulse-cyan', 'anim-pulse-indigo', 
            'anim-pulse-purple', 'anim-pulse-pink', 'anim-pulse-red', 
            'anim-pulse-teal', 'anim-pulse-amber'
          ];
          const colorIndex = (id * 3) % hashes.length;
          if (id === 40 || id === 53) return 'anim-pulse-amber';
          return hashes[colorIndex];
        })();

        return (
          <div className={`relative w-full h-full flex flex-col items-center justify-center bg-[#02050c]/40 p-1 ${pulseClass}`}>
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <SlideFallback id={id} />
            </div>
            
            {(id === 40 || id === 53) && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20">
                <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/35 text-[10px] sm:text-xs text-amber-400 font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.25)] animate-pulse tracking-wide font-sans">
                  🔥 ارزش فعلی: ۱۰۰,۰۰۰ دلار!
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  // Filter scenes for the custom slide dropdown/combobox search
  const filteredScenes = DEFAULTSCENES.filter((scene, index) => {
    if (!dropdownSearch.trim()) return true;
    const query = dropdownSearch.toLowerCase().trim();
    const matchesNum = (index + 1).toString().includes(query) || scene.id.toString().includes(query);
    const matchesTitle = scene.title?.toLowerCase().includes(query) || false;
    const matchesSubtitle = scene.subTitle?.toLowerCase().includes(query) || false;
    return matchesNum || matchesTitle || matchesSubtitle;
  });

  return (
    <div className="w-full">
      
      {/* Global CSS keyframes injected once to guarantee top performance */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 10px var(--glow-start, rgba(99,102,241,0.15))); border-color: var(--border-normal, rgba(99,102,241,0.2)); }
          50% { transform: scale(1.03); filter: drop-shadow(0 0 25px var(--glow-end, rgba(99,102,241,0.4))); border-color: var(--border-active, rgba(99,102,241,0.6)); }
        }
        @keyframes laserScan {
          0%, 100% { top: 12%; opacity: 0.3; }
          50% { top: 88%; opacity: 0.9; }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes rotateSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotateReverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }

        .anim-pulse-indigo {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(99,102,241,0.15);
          --glow-end: rgba(99,102,241,0.4);
          --border-normal: rgba(99,102,241,0.2);
          --border-active: rgba(99,102,241,0.6);
        }
        .anim-pulse-emerald {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(16,185,129,0.15);
          --glow-end: rgba(16,185,129,0.4);
          --border-normal: rgba(16,185,129,0.2);
          --border-active: rgba(16,185,129,0.6);
        }
        .anim-pulse-cyan {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(6,182,212,0.15);
          --glow-end: rgba(6,182,212,0.4);
          --border-normal: rgba(6,182,212,0.2);
          --border-active: rgba(6,182,212,0.6);
        }
        .anim-pulse-amber {
          animation: pulseGlow 4s ease-in-[#050611] infinite;
          --glow-start: rgba(245,158,11,0.15);
          --glow-end: rgba(245,158,11,0.4);
          --border-normal: rgba(245,158,11,0.2);
          --border-active: rgba(245,158,11,0.6);
        }
        .anim-pulse-pink {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(236,72,153,0.15);
          --glow-end: rgba(236,72,153,0.4);
          --border-normal: rgba(236,72,153,0.2);
          --border-active: rgba(236,72,153,0.6);
        }
        .anim-pulse-purple {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(168,85,247,0.15);
          --glow-end: rgba(168,85,247,0.4);
          --border-normal: rgba(168,85,247,0.2);
          --border-active: rgba(168,85,247,0.6);
        }
        .anim-pulse-red {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(239,68,68,0.15);
          --glow-end: rgba(239,68,68,0.4);
          --border-normal: rgba(239,68,68,0.2);
          --border-active: rgba(239,68,68,0.6);
        }
        .anim-pulse-teal {
          animation: pulseGlow 4s ease-in-out infinite;
          --glow-start: rgba(20,184,166,0.15);
          --glow-end: rgba(20,184,166,0.4);
          --border-normal: rgba(20,184,166,0.2);
          --border-active: rgba(20,184,166,0.6);
        }
        .anim-laser-scan {
          animation: laserScan 3s ease-in-out infinite;
        }
        .anim-float-y {
          animation: floatY 4s ease-in-out infinite;
        }
        .anim-spin-slow {
          animation: rotateSlow 22s linear infinite;
        }
        .anim-spin-reverse-slow {
          animation: rotateReverse 22s linear infinite;
        }
        .gsap-slide-content svg {
          width: 280px !important;
          height: 280px !important;
          max-width: 95% !important;
          max-height: 95% !important;
          transition: width 0.3s ease, height 0.3s ease;
        }
        @media (min-width: 480px) {
          .gsap-slide-content svg {
            width: 320px !important;
            height: 320px !important;
          }
        }
        @media (min-width: 640px) {
          .gsap-slide-content svg {
            width: 360px !important;
            height: 360px !important;
          }
        }
        @media (min-width: 768px) {
          .gsap-slide-content svg {
            width: 420px !important;
            height: 420px !important;
          }
        }
        @media (min-width: 1024px) {
          .gsap-slide-content svg {
            width: 480px !important;
            height: 480px !important;
          }
        }
      `}</style>

      {/* Main Slide Viewport - Rigidly sized structure to completely prevent vertical jumps, shifts or reflows */}
      <div 
        id="presentation-viewport" 
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="flex flex-col h-screen sm:h-[700px] md:h-[780px] lg:h-[840px] justify-between p-3.5 sm:p-6 md:p-8 bg-[#04060f]/95 text-slate-100 rounded-none sm:rounded-[2.5rem] shadow-[0_30px_70px_rgba(0,0,0,0.85)] relative border-0 sm:border border-indigo-950/45 overflow-hidden select-none"
      >
        
        {/* Sleek Continuous Glowing Progress Bar */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-indigo-950/20 z-20">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.8)] transition-all duration-300 ease-out animate-pulse"
            style={{ width: `${((currentIndex + 1) / totalScenes) * 100}%` }}
          />
        </div>

        {/* Top Action Banner with interactive slide selector */}
        <div className="flex items-center justify-between z-30 border-b border-indigo-950/45 pb-3 mb-2 mt-2 gap-2 relative">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'} animate-pulse flex-shrink-0`} />
            <span className="text-[10px] sm:text-xs text-indigo-400 font-extrabold tracking-wide flex items-center gap-1.5 leading-none font-mono uppercase truncate">
              <Gear size={13} className="animate-spin text-indigo-400 flex-shrink-0" />
              <span className="truncate">ARC Presentation</span>
            </span>
          </div>

          <div className="flex items-center gap-2 z-20 flex-shrink-0">
            {/* Play/Pause state button */}
            <button
              onClick={handleTogglePlay}
              className="p-1.5 xs:p-2 rounded-xl bg-[#0b0f22] border border-indigo-900/50 text-indigo-400 hover:text-indigo-300 hover:border-indigo-500/50 transition-all cursor-pointer flex items-center justify-center shadow-md active:scale-95"
              title={isPlaying ? 'توقف پخش' : 'شروع پخش'}
            >
              {isPlaying ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
            </button>

            {/* Mute toggle button */}
            <button
              onClick={handleToggleMute}
              className="p-1.5 xs:p-2 rounded-xl bg-[#0b0f22] border border-indigo-900/50 text-indigo-400 hover:text-indigo-300 hover:border-indigo-500/50 transition-all cursor-pointer flex items-center justify-center shadow-md active:scale-95"
              title={isMuted ? 'صدا وصل' : 'قطع صدا'}
            >
              {isMuted ? <SpeakerSlash size={14} /> : <SpeakerHigh size={14} />}
            </button>

            {/* Auto advance configuration options */}
            <button
              onClick={() => setIsAutoAdvance(!isAutoAdvance)}
              className={`text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl border transition-all cursor-pointer shadow-sm active:scale-95 ${
                isAutoAdvance 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-slate-950 border-indigo-950/40 text-slate-500'
              }`}
              title="جلو بردن خودکار پس از پایان دکلمه"
            >
              • <span className="hidden xs:inline">{isAutoAdvance ? 'پیش‌روی هوشمند' : 'پیش‌روی دستی'}</span>
              <span className="inline xs:hidden">{isAutoAdvance ? 'هوشمند' : 'دستی'}</span>
            </button>

            {/* Playful and Premium Slide Picker Combobox */}
            <div className="relative z-50">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center bg-[#070918]/90 hover:bg-[#0c0f2b] border border-indigo-500/25 hover:border-indigo-400/60 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl font-mono text-[10px] sm:text-xs font-bold gap-1.5 shadow-md hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all cursor-pointer text-indigo-300 hover:text-indigo-100 active:scale-95"
                title="برو به اسلاید..."
              >
                <span className="text-xs text-indigo-400/80 font-normal">اسلاید</span>
                <span className="text-indigo-300 font-extrabold">{renderedIndex + 1}</span>
                <span className="opacity-30">/</span>
                <span className="text-slate-500 font-normal">{totalScenes}</span>
                <CaretDown size={12} weight="bold" className={`text-indigo-400/70 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <>
                  {/* Scrim backdrop overlay to easily click-out */}
                  <div 
                    className="fixed inset-0 z-30" 
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setDropdownSearch('');
                    }} 
                  />
                  
                  {/* Floating Combobox Panel */}
                  <div 
                    className="absolute left-0 top-full mt-2 w-[280px] sm:w-[320px] bg-[#070a1e]/98 backdrop-blur-md border border-indigo-500/30 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(99,102,241,0.12)] p-3 z-40 flex flex-col gap-2.5 font-sans animate-in fade-in slide-in-from-top-3 duration-200"
                    dir="rtl"
                  >
                    {/* Header Tabs */}
                    <div className="flex bg-slate-950/60 rounded-lg p-0.5 border border-indigo-950/40">
                      <button
                        onClick={() => setDropdownTab('grid')}
                        className={`flex-1 py-1 px-1.5 rounded-md text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                          dropdownTab === 'grid' 
                            ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/30' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <GridFour size={12} />
                        <span>شبکه شماره‌ها</span>
                      </button>
                      
                      <button
                        onClick={() => setDropdownTab('list')}
                        className={`flex-1 py-1 px-1.5 rounded-md text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                          dropdownTab === 'list' 
                            ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/30' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <List size={12} />
                        <span>لیست عناوین</span>
                      </button>
                    </div>

                    {/* Search bar inside the list or general view */}
                    <div className="relative">
                      <input
                        type="text"
                        value={dropdownSearch}
                        onChange={(e) => setDropdownSearch(e.target.value)}
                        placeholder="جستجوی شماره یا عنوان..."
                        className="w-full bg-slate-950/90 border border-indigo-950/60 rounded-xl py-1.5 pl-3 pr-8 text-[11px] sm:text-xs text-indigo-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all font-sans leading-none"
                      />
                      <MagnifyingGlass size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    </div>

                    {/* Body contents */}
                    {dropdownTab === 'grid' ? (
                      <div className="grid grid-cols-6 gap-1.5 max-h-[180px] overflow-y-auto pr-1 select-none scrollbar-thin scrollbar-thumb-indigo-950">
                        {filteredScenes.map((scene) => {
                          const idx = scene.id - 1;
                          const isActive = idx === currentIndex;
                          return (
                            <button
                              key={scene.id}
                              onClick={() => {
                                handleJump(idx);
                                setIsDropdownOpen(false);
                                setDropdownSearch('');
                              }}
                              className={`h-7 rounded-lg text-[10px] sm:text-xs font-mono font-bold transition-all relative group flex items-center justify-center border ${
                                isActive 
                                  ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_8px_rgba(99,102,241,0.5)]' 
                                  : 'bg-slate-950/60 hover:bg-indigo-950/40 border-indigo-950/40 hover:border-indigo-500/20 text-indigo-300/80 hover:text-indigo-200'
                              }`}
                              title={scene.title || `اسلاید ${scene.id}`}
                            >
                              <span>{scene.id}</span>
                              {scene.title && (
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-slate-950 border border-indigo-500/30 text-[9px] text-indigo-200 py-1 px-2 rounded shadow-2xl whitespace-nowrap z-50 pointer-events-none">
                                  {scene.title}
                                </div>
                              )}
                            </button>
                          );
                        })}
                        {filteredScenes.length === 0 && (
                          <div className="col-span-6 py-4 text-center text-[10px] text-slate-500">
                            موردی یافت نشد
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1 max-h-[180px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-indigo-950">
                        {filteredScenes.map((scene) => {
                          const idx = scene.id - 1;
                          const isActive = idx === currentIndex;
                          return (
                            <button
                              key={scene.id}
                              onClick={() => {
                                handleJump(idx);
                                setIsDropdownOpen(false);
                                setDropdownSearch('');
                              }}
                              className={`w-full text-right p-1.5 rounded-lg text-[10px] sm:text-[11px] transition-all flex items-center gap-2 border ${
                                isActive 
                                  ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-200' 
                                  : 'bg-slate-950/30 hover:bg-indigo-950/30 border-transparent hover:border-indigo-950/40 text-slate-400 hover:text-indigo-200'
                              }`}
                            >
                              <span className="font-mono font-bold text-indigo-400 shrink-0 select-none w-5 text-left">{scene.id}.</span>
                              <div className="min-w-0 flex-1">
                                <p className="font-bold truncate leading-none text-slate-200">{scene.title || 'بدون مشخصات'}</p>
                                {scene.subTitle && (
                                  <p className="text-[8px] sm:text-[9px] text-slate-500 truncate mt-0.5 leading-none">{scene.subTitle}</p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                        {filteredScenes.length === 0 && (
                          <div className="py-6 text-center text-[10px] text-slate-500">
                            موردی یافت نشد
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Side Navigation Chevrons: Hovering and Floating absolutely for ultra-smooth slide shifting */}
        <button
          onClick={handlePrev}
          disabled={isFirst || isTransitioning}
          className={`hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/40 border border-indigo-950/55 text-slate-400 hover:text-white hover:bg-slate-800/80 hover:border-indigo-500/40 active:scale-90 transition-all duration-200 z-30 absolute right-4 top-[55%] -translate-y-1/2 shadow-xl ${
            isFirst ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          title="اسلاید قبل"
        >
          <ArrowRight className="w-5 h-5 text-indigo-300" />
        </button>

        <button
          onClick={handleNext}
          disabled={isLast || isTransitioning}
          className={`hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/40 border border-indigo-950/55 text-slate-400 hover:text-white hover:bg-slate-800/80 hover:border-indigo-500/40 active:scale-90 transition-all duration-200 z-30 absolute left-4 top-[55%] -translate-y-1/2 shadow-xl ${
            isLast ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          title="اسلاید بعد"
        >
          <ArrowLeft className="w-5 h-5 text-indigo-300" />
        </button>

        {/* Main Double-Buffered Content Segment */}
        <div 
          key={renderedIndex} 
          className="gsap-slide-content opacity-0 flex-1 flex flex-col items-center justify-center z-10 w-full"
        >
          
          {/* Title and Subtitle Block - PERFECT layout-stable spacing with custom top padding to bring it lower on mobile/desktop */}
          <div className="w-full max-w-4xl min-h-[70px] sm:min-h-[90px] flex flex-col justify-end items-center text-center pt-8 pb-2 sm:pt-14 sm:pb-3 select-text gsap-reveal">
            <h2 className="text-[23px] xs:text-[25px] sm:text-[30px] md:text-3xl lg:text-[2.2rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-indigo-200 leading-tight tracking-tight mt-1 sm:mt-2">
              {renderedScene.title}
            </h2>

            {renderedScene.subTitle ? (
              <p className="text-[10px] sm:text-xs md:text-sm text-indigo-300 font-medium max-w-2xl mx-auto leading-relaxed mt-1.5">
                {renderedScene.subTitle}
              </p>
            ) : null}
          </div>

          {/* Unified graphic presentation stage representing each key point with ZERO invented text - Frameless presentation for modern layout merging */}
          <div className="w-full max-w-5xl flex-1 flex flex-col items-center justify-center my-1 sm:my-2">
            <div className="relative w-full flex flex-col items-center justify-center overflow-hidden px-3 sm:px-6 py-1">
              {/* Outer dynamic border wrapper */}
              <div className={`w-full max-w-[280px] sm:max-w-[320px] md:max-w-[350px] p-2 sm:p-3 rounded-[32px] border transition-all duration-700 backdrop-blur-xs flex items-center justify-center ${
                renderedScene.id === 51 || renderedScene.id === 52 || renderedScene.id === 38 || renderedScene.id === 39
                  ? 'border-transparent bg-transparent shadow-none'
                  : 'border-cyan-500/20 bg-cyan-950/5 shadow-[0_0_25px_rgba(6,182,212,0.06)]'
              }`}>
                {renderVisualStage(renderedScene.id)}
              </div>
            </div>
          </div>

        </div>

        {/* Navigation bottom buttons bar */}
        <div className="flex items-center justify-between w-full z-10 border-t border-indigo-950/45 pt-3.5 mt-2">
          <button
            onClick={handlePrev}
            disabled={isFirst || isTransitioning}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl border text-xs font-bold transition-all select-none ${
              isFirst 
                ? 'opacity-10 cursor-not-allowed border-transparent text-slate-800' 
                : isTransitioning
                  ? 'opacity-40 cursor-wait border-slate-800 bg-slate-900/40 text-slate-500'
                  : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:bg-slate-950 hover:text-white hover:border-slate-700'
            }`}
          >
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
            <span>اسلاید قبل</span>
          </button>

          {/* Touch assistance indicator */}
          <span className="text-[8px] sm:text-[10px] text-slate-500 block sm:hidden leading-none">
            ورق‌زدن با لمس صفحه
          </span>
          <span className="text-[9px] text-slate-500 hidden sm:block leading-none">
            حرکت با کلیدهای جهت‌نما چپ و راست
          </span>

          <button
            onClick={handleNext}
            disabled={isLast || isTransitioning}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl border text-xs font-bold transition-all select-none ${
              isLast 
                ? 'opacity-10 cursor-not-allowed border-transparent text-slate-800' 
                : isTransitioning
                  ? 'opacity-40 cursor-wait border-slate-800 bg-slate-900/40 text-slate-500'
                  : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:bg-slate-950 hover:text-white hover:border-slate-700'
            }`}
          >
            <span>اسلاید بعد</span>
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
          </button>
        </div>

        {/* Hidden Audio Sync playback anchor */}
        <audio
          ref={audioRef}
          onEnded={handleAudioEnded}
          onError={() => setAudioError(true)}
          preload="auto"
          className="hidden"
        />

        {/* State-of-the-Art Persian Preloader & Start Panel */}
        {preloading && (
          <div className="absolute inset-0 z-50 bg-[#02040c]/98 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center transition-all duration-500">
            <div className="max-w-md w-full bg-[#070a1e]/80 border border-indigo-950/50 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center relative overflow-hidden" dir="rtl">
              
              {/* Background ambient decorative glow */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Sophisticated Glowing Loading Ring Icon */}
              <div className="relative mb-4 flex items-center justify-center w-24 h-24">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10" />
                <div 
                  className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-purple-500 border-b-pink-500 animate-spin"
                  style={{ animationDuration: '1.5s' }}
                />
                <div className="absolute text-white font-mono text-lg font-black tracking-tight select-none">
                  {preloadProgress}%
                </div>
              </div>

              {/* Small live loader file indicator under percentage ring */}
              <div className="mb-8 min-h-[20px] flex items-center justify-center">
                {preloadProgress < 100 ? (
                  <span className="text-[11px] font-medium text-indigo-300/80 tracking-wide font-sans animate-pulse">
                    در حال دریافت: {currentLoadingFile} ({loadedFilesCount} از ۹۱ فایل)
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-emerald-400 tracking-wide font-sans flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    تمامی فایل‌های صوتی با موفقیت آماده شدند
                  </span>
                )}
              </div>

              {/* Loading Message Line */}
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-normal mb-8 font-sans min-h-[40px] transition-all duration-300">
                {preloadProgress >= 100 ? "بارگذاری تموم شد" : "در حال بارگذاری..."}
              </h2>

              {/* Primary Start Button */}
              <div className="w-full">
                {preloadProgress >= 100 ? (
                  <button
                    onClick={handleStartPresentation}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white text-lg font-black shadow-[0_0_35px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer select-none"
                  >
                    <Play size={22} weight="fill" />
                    <span>شروع</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-4 rounded-2xl bg-slate-900 border border-indigo-950/50 text-indigo-400/30 text-lg font-black flex items-center justify-center gap-3 cursor-not-allowed select-none opacity-50"
                  >
                    <svg className="animate-spin h-5 w-5 text-indigo-500/50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>لطفاً صبر کنید...</span>
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
