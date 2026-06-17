import { gsap } from 'gsap';

export type AnimationFn = (container: HTMLElement) => gsap.core.Timeline | gsap.core.Tween | any;

export interface SlideCallbacks {
  enterFn?: AnimationFn;
  idleFn?: AnimationFn;
  exitFn?: AnimationFn;
}

export class SlideAnimationManager {
  private registry = new Map<number, SlideCallbacks>();
  private activeIdles = new Map<number, any>(); // Tracks running loops
  private activeContexts = new Map<number, gsap.Context>(); // Tracks active timelines for each slide

  /**
   * Register callbacks for a specific slide ID.
   */
  register(id: number, enterFn?: AnimationFn, idleFn?: AnimationFn, exitFn?: AnimationFn) {
    this.registry.set(id, { enterFn, idleFn, exitFn });
  }

  /**
   * Play the enter animation for a slide inside its container.
   */
  playEnter(id: number, container: HTMLElement) {
    // Revert and clean up prior setups for stability
    this.killAll(id);

    const callbacks = this.registry.get(id);
    if (!callbacks || !callbacks.enterFn) {
      console.warn(`[SlideAnimationManager] No enter animation registered for slide id: ${id}`);
      return;
    }

    const ctx = gsap.context(() => {
      if (callbacks.enterFn) {
        callbacks.enterFn(container);
      }
    }, container);

    this.activeContexts.set(id, ctx);
  }

  /**
   * Play continuous idle animations for a slide.
   */
  playIdle(id: number, container: HTMLElement) {
    this.killIdle(id);

    const callbacks = this.registry.get(id);
    if (!callbacks || !callbacks.idleFn) return;

    // Separate context for IDLE to safely kill/release independently
    const select = gsap.utils.selector(container);
    const idleCtx = gsap.context(() => {
      if (callbacks.idleFn) {
        const result = callbacks.idleFn(container);
        if (result) {
          this.activeIdles.set(id, result);
        }
      }
    }, container);

    this.activeContexts.set(id + 1000, idleCtx); // uniquely register the idle context
  }

  /**
   * Stop and revert the idle loop for a slide.
   */
  killIdle(id: number) {
    const idleAnim = this.activeIdles.get(id);
    if (idleAnim) {
      if (typeof idleAnim.kill === 'function') {
        idleAnim.kill();
      }
      this.activeIdles.delete(id);
    }

    const idleCtx = this.activeContexts.get(id + 1000);
    if (idleCtx) {
      idleCtx.revert();
      this.activeContexts.delete(id + 1000);
    }
  }

  /**
   * Play the exit animation of a slide, returning a promise when completed.
   */
  playExit(id: number, container: HTMLElement): Promise<void> {
    this.killIdle(id);

    const callbacks = this.registry.get(id);
    
    return new Promise((resolve) => {
      if (!callbacks || !callbacks.exitFn) {
        // Fallback default smooth fade-out if none registered
        gsap.to(container, {
          opacity: 0,
          duration: 0.25,
          overwrite: 'auto',
          onComplete: () => {
            this.killAll(id);
            resolve();
          }
        });
        return;
      }

      const exitCtx = gsap.context(() => {
        if (callbacks.exitFn) {
          const result = callbacks.exitFn(container);

          if (result && typeof result.then === 'function') {
            result.then(() => {
              this.killAll(id);
              resolve();
            });
          } else if (result && (result instanceof gsap.core.Timeline || result instanceof gsap.core.Tween)) {
            result.eventCallback('onComplete', () => {
              this.killAll(id);
              resolve();
            });
          } else {
            // Resolve quickly if func doesn't return animation handle
            gsap.delayedCall(0.25, () => {
              this.killAll(id);
              resolve();
            });
          }
        } else {
          resolve();
        }
      }, container);

      this.activeContexts.set(id + 2000, exitCtx); // uniquely store exit context
    });
  }

  /**
   * Fully cleans up resources, handles, and reverts contexts for safe memory.
   */
  private killAll(id: number) {
    this.killIdle(id);

    const enterCtx = this.activeContexts.get(id);
    if (enterCtx) {
      enterCtx.revert();
      this.activeContexts.delete(id);
    }

    const exitCtx = this.activeContexts.get(id + 2000);
    if (exitCtx) {
      exitCtx.revert();
      this.activeContexts.delete(id + 2000);
    }
  }
}

// Instantiate the singleton manager
export const animationManager = new SlideAnimationManager();

// ==========================================
// REGISTRATION OF ANIMATIONS (SLIDES 1 TO 10)
// ==========================================

// SLIDE 01 | type: pulse_circles
animationManager.register(
  1,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const circles = select('circle.pulse-1, circle.pulse-2, circle.pulse-3, circle.pulse-4, circle.center');
    gsap.set(circles, { scale: 0, opacity: 1, transformOrigin: 'center center' });
    return gsap.from(circles, {
      scale: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'back.out(1.7)',
      transformOrigin: 'center center'
    });
  },
  // IDLE (looping outer circles pulses)
  (container) => {
    const select = gsap.utils.selector(container);
    const outerCircles = select('circle.pulse-1, circle.pulse-2, circle.pulse-3, circle.pulse-4');
    gsap.set(outerCircles, { scale: 1, opacity: 0.7, transformOrigin: 'center center' });
    return gsap.to(outerCircles, {
      scale: 1.4,
      opacity: 0,
      duration: 1.8,
      repeat: -1,
      stagger: 0.45,
      ease: 'power1.out',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 02 | type: slide_contrast
animationManager.register(
  2,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('rect.buy-box, text.buy-label'), {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    .from(select('rect.profit-box, text.profit-label'), {
      x: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '<')
    .from(select('line.connector'), {
      scaleX: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      transformOrigin: 'center center'
    }, '-=0.4');
    return tl;
  },
  // IDLE (blinking connection line)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('line.connector'), {
      opacity: 0.2,
      yoyo: true,
      repeat: -1,
      duration: 0.6,
      ease: 'power1.inOut'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 03 | type: rotate_glow
animationManager.register(
  3,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('circle.gear-outer, rect.gear-tooth'), {
      scale: 0,
      rotation: -180,
      duration: 1.0,
      ease: 'back.out(1.7)',
      transformOrigin: 'center center'
    })
    .from(select('circle.coin'), {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.5)',
      transformOrigin: 'center center'
    }, '-=0.4');
    return tl;
  },
  // IDLE (slow rotate gear)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('circle.gear-outer, rect.gear-tooth'), {
      rotation: '+=360',
      duration: 8,
      repeat: -1,
      ease: 'none',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 04 | type: slide_contrast
animationManager.register(
  4,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('rect.build-box, text.build-label'), {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    .from(select('text.crown, circle.owner-ring'), {
      x: 60,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '<');
    return tl;
  },
  // IDLE (glow pulse / scale on crown)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('text.crown'), {
      scale: 1.15,
      filter: 'drop-shadow(0 0 10px #f87171)',
      repeat: -1,
      yoyo: true,
      duration: 1.0,
      ease: 'sine.inOut',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 05 | type: zoom_burst
animationManager.register(
  5,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('.question-bg'), {
      scale: 0,
      duration: 0.6,
      ease: 'power2.out',
      transformOrigin: 'center center'
    })
    .from(select('.question-mark'), {
      scale: 1.8,
      opacity: 0,
      duration: 1.0,
      ease: 'elastic.out(1, 0.5)',
      transformOrigin: 'center center'
    }, '-=0.3')
    .from(select('.burst-ray'), {
      scale: 0,
      opacity: 0,
      stagger: 0.05,
      duration: 0.6,
      ease: 'back.out(1.5)',
      transformOrigin: 'center center'
    }, '-=0.7');
    return tl;
  },
  // IDLE (slow rotation of background rays)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('.burst-ray'), {
      rotation: '+=360',
      repeat: -1,
      duration: 25,
      ease: 'none',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 06 | type: stagger_icons
animationManager.register(
  6,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('rect.platform-base'), {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    .from(select('polygon.crown'), {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      transformOrigin: 'center center'
    }, '-=0.4')
    .from(select('circle.user-dot, line.crown-line'), {
      scale: 0,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out',
      transformOrigin: 'center center'
    }, '-=0.2');
    return tl;
  },
  // IDLE (crown pulse)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('polygon.crown'), {
      scale: 1.12,
      repeat: -1,
      yoyo: true,
      duration: 1.0,
      ease: 'sine.inOut',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 07 | type: stagger_blocks
animationManager.register(
  7,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('rect.amazon-box, text.amazon-label'), {
      scale: 0.2,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.5)',
      transformOrigin: 'center center'
    })
    .from(select('line.arrow-down'), {
      scaleY: 0,
      opacity: 0,
      duration: 0.5,
      transformOrigin: 'top center'
    }, '-=0.2')
    .from(select('rect.share-box, text.share-label'), {
      scale: 0.2,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.5)',
      transformOrigin: 'center center'
    }, '-=0.1');
    return tl;
  },
  // IDLE (share-box glow animation)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('rect.share-box'), {
      filter: 'drop-shadow(0 0 10px #fb923c)',
      scale: 1.03,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'sine.inOut',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 08 | type: shield_draw
animationManager.register(
  8,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    const shieldOuter = select('polygon.shield-outer');
    const checkmark = select('polyline.checkmark');
    
    // Simulating line drawing without requiring DrawSVGPlugin (zero dependencies)
    gsap.set(shieldOuter, { strokeDasharray: 1000, strokeDashoffset: 1000 });
    gsap.set(checkmark, { strokeDasharray: 200, strokeDashoffset: 200 });

    tl.to(shieldOuter, {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: 'power2.inOut'
    })
    .from(select('polygon.shield-inner'), {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      transformOrigin: 'center center'
    }, '-=0.6')
    .to(checkmark, {
      strokeDashoffset: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.2');
    return tl;
  },
  // IDLE (glowing pulse inside)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.fromTo(select('polygon.shield-inner'), {
      opacity: 0.08,
      scale: 1
    }, {
      opacity: 0.2,
      scale: 1.04,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'sine.inOut',
      transformOrigin: 'center center'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 09 | type: stagger_blocks
animationManager.register(
  9,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    const connectors = select('line.connector');

    // Simulating line drawing for connector lines
    gsap.set(connectors, { strokeDasharray: 100, strokeDashoffset: 100 });

    tl.from(select('rect.block'), {
      scale: 0,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: 'back.out(1.7)',
      transformOrigin: 'center center'
    })
    .from(select('text.block-label'), {
      opacity: 0,
      stagger: 0.15,
      duration: 0.4
    }, '-=0.5')
    .to(connectors, {
      strokeDashoffset: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.inOut'
    }, '-=0.6');
    return tl;
  },
  // IDLE (subtle flickering of blockchain blocks)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.fromTo(select('rect.block'), {
      opacity: 0.7
    }, {
      opacity: 1,
      repeat: -1,
      yoyo: true,
      duration: 0.3,
      stagger: {
        each: 0.1,
        from: 'random'
      }
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);

// SLIDE 10 | type: zoom_burst
animationManager.register(
  10,
  // ENTER
  (container) => {
    const select = gsap.utils.selector(container);
    const tl = gsap.timeline();
    tl.from(select('line.water-line'), {
      x: -120,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    })
    .from(select('polygon.btc-top'), {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.5)'
    }, '-=0.4')
    .from(select('polygon.btc-bottom, polygon.iceberg-body'), {
      y: 80,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.2)'
    }, '-=0.6');
    return tl;
  },
  // IDLE (continuous soft liquid/water wave sway wave)
  (container) => {
    const select = gsap.utils.selector(container);
    return gsap.to(select('line.water-line'), {
      y: '+=3.5',
      yoyo: true,
      repeat: -1,
      duration: 2.0,
      ease: 'sine.inOut'
    });
  },
  // EXIT
  (container) => {
    return gsap.to(container, {
      opacity: 0,
      duration: 0.25,
      overwrite: 'auto'
    });
  }
);
