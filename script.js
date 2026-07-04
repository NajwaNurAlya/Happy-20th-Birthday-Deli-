document.addEventListener("DOMContentLoaded", () => {

  // --- 1. Background Elements Generators ---
  
  const generateSparkles = (containerId, count) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      const size = Math.random() * 4 + 2;
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      sparkle.style.left = `${Math.random() * 100}vw`;
      sparkle.style.top = `${Math.random() * 100}vh`;
      sparkle.style.animationDuration = `${Math.random() * 3 + 2}s`;
      sparkle.style.animationDelay = `${Math.random() * 2}s`;
      container.appendChild(sparkle);
    }
  };

  generateSparkles("sparkle-layer-intro", 80);
  generateSparkles("sparkle-layer-main", 150);

  const generateSwayingFlowers = (containerId, count) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const flower = document.createElement("div");
      flower.className = "swaying-flower";
      const size = Math.random() * 15 + 20;
      flower.style.width = `${size}px`;
      flower.style.height = `${size}px`;
      flower.style.left = `${Math.random() * 100}vw`;
      flower.style.animationDuration = `${Math.random() * 4 + 4}s`;
      flower.style.animationDelay = `${Math.random() * 2}s`;
      // Soft random colors for bg flowers (added more pinks/corals for vibrancy)
      const r = Math.random();
      let hue = '#FFF8F2';
      if (r < 0.3) hue = '#F8E7EB';
      else if (r < 0.6) hue = '#FADADD'; // Soft pink
      else if (r < 0.8) hue = '#FFB6C1'; // Light pink
      
      flower.style.background = `radial-gradient(circle, #fff, ${hue})`;
      container.appendChild(flower);
    }
  };

  generateSwayingFlowers("swaying-flowers-main", 60);

  const spawnButterfly = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const butterfly = document.createElement("div");
    butterfly.className = "butterfly";
    
    const startY = Math.random() * 80 + 10; 
    butterfly.style.top = `${startY}vh`;
    
    const duration = Math.random() * 15 + 10;
    butterfly.style.animationDuration = `0.2s, ${duration}s`;
    
    container.appendChild(butterfly);
    
    setTimeout(() => {
      butterfly.remove();
    }, duration * 1000);
  };

  // Spawn butterflies occasionally
  setInterval(() => spawnButterfly("butterfly-layer-main"), 8000);


  // --- 2. Scroll Animations (Intersection Observer) ---
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        
        // Stagger photo cards if it's the photo grid
        if (entry.target.classList.contains('stagger-fade')) {
          const cards = entry.target.querySelectorAll('.photo-card');
          cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.2}s`;
          });
        }
        
        // Trigger Ending Bloom Sequence
        if (entry.target.id === 'ending-section') {
          triggerEndingBloom();
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const hiddenElements = document.querySelectorAll('.hidden-scroll');
  hiddenElements.forEach(el => scrollObserver.observe(el));


  // --- 3. Cinematic Opening Sequence (Gate) ---
  
  const gate = document.getElementById("gate");
  const intro = document.getElementById("intro");
  const mainContent = document.getElementById("mainContent");
  const bgMusic = document.getElementById("bgMusic");

  const burstOpeningPetals = () => {
    const container = document.getElementById("opening-petals-container");
    if (!container) return;
    
    for(let i=0; i<100; i++) {
      setTimeout(() => {
        const petal = document.createElement("div");
        petal.className = "flower-particle particle-white-rose";
        
        // Add random pink petals too
        if (Math.random() > 0.6) petal.classList.add("particle-peony");
        
        // Randomize size
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        
        // Randomize start position (around center gate)
        const startX = 40 + Math.random() * 20; 
        petal.style.left = `${startX}vw`;
        
        // Randomize fall duration
        const duration = Math.random() * 3 + 2;
        petal.style.animationDuration = `${duration}s`;
        
        container.appendChild(petal);
        
        setTimeout(() => {
          petal.remove();
        }, duration * 1000);
      }, i * 30); 
    }
  };

  if (gate) {
    gate.addEventListener("click", () => {
      // 1. Play music
      if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(err => console.log("Audio blocked:", err));
      }

      // 2. Open gate & trigger golden bloom
      document.body.classList.add("gate-opened");

      // 3. Petals burst from gate
      setTimeout(() => {
        burstOpeningPetals();
      }, 600);

      // 4. Fade to main content
      setTimeout(() => {
        intro.classList.add("fade-out");
        
        mainContent.classList.remove("hidden");
        mainContent.classList.add("show");
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Trigger hero animation after a short delay
        setTimeout(() => {
          const hero = document.querySelector('.hero-section');
          if (hero) hero.classList.add('visible');
        }, 500);

      }, 3000);
    });
  }


  // --- 4. Cinematic Letter Sequence ---
  
  const envelope = document.getElementById("envelope");
  let letterSequenceStarted = false;

  if (envelope) {
    envelope.addEventListener("click", () => {
      if (letterSequenceStarted) return;
      letterSequenceStarted = true;

      // Stage 1: Untie Satin Ribbon
      envelope.classList.add("stage-1");

      // Stage 2: Flap Opens
      setTimeout(() => {
        envelope.classList.add("stage-2");
      }, 1000);

      // Stage 3: Bouquet Appears
      setTimeout(() => {
        envelope.classList.add("stage-3");
      }, 2500);

      // Wait ~2 seconds, Stage 4: Letter Rises
      setTimeout(() => {
        envelope.classList.add("stage-4");
        startContinuousFlowerShower();
      }, 4500); 

      // Stage 5: Text fades in
      setTimeout(() => {
        envelope.classList.add("stage-5");
      }, 6000);
    });
  }


  // --- 5. Rich Continuous Flower Shower ---
  
  let flowerCount = 0;
  const maxFlowers = 90; // Increased for a more festive feel
  
  const startContinuousFlowerShower = () => {
    const container = document.getElementById("petals-container");
    if (!container) return;
    
    let intervalTime = 150;
    
    const spawnParticle = () => {
      if (flowerCount > maxFlowers) {
        // Retry later
        setTimeout(spawnParticle, 1000);
        return;
      }
      
      const particle = document.createElement("div");
      particle.className = "flower-particle";
      
      const rand = Math.random();
      if (rand < 0.3) {
        particle.classList.add("particle-white-rose");
      } else if (rand < 0.6) {
        particle.classList.add("particle-peony");
      } else if (rand < 0.75) {
        particle.classList.add("particle-hydrangea");
      } else if (rand < 0.9) {
        particle.classList.add("particle-leaf");
      } else {
        particle.classList.add("particle-sparkle");
      }
      
      const sizeScale = Math.random() * 0.5 + 0.8;
      particle.style.transform = `scale(${sizeScale})`;
      particle.style.left = `${Math.random() * 100}vw`;
      
      const duration = Math.random() * 8 + 6; // 6s to 14s
      particle.style.animationDuration = `${duration}s`;
      
      container.appendChild(particle);
      flowerCount++;
      
      setTimeout(() => {
        particle.remove();
        flowerCount--;
      }, duration * 1000);
      
      // Control flow
      if (intervalTime < 800) intervalTime += 10;
      
      setTimeout(spawnParticle, intervalTime);
    };
    
    spawnParticle();
  };


  // --- 6. Ending Section Bloom Sequence ---
  
  let endingTriggered = false;
  
  const triggerEndingBloom = () => {
    if (endingTriggered) return;
    endingTriggered = true;
    
    const container = document.getElementById("ending-flowers-container");
    if (!container) return;
    
    // Bloom more flowers across the bottom for ending
    for(let i = 0; i < 35; i++) {
      setTimeout(() => {
        const flower = document.createElement("div");
        flower.className = "blooming-flower";
        flower.style.left = `${Math.random() * 95}vw`;
        
        // Randomize shape a bit
        const size = Math.random() * 30 + 30;
        flower.style.width = `${size}px`;
        flower.style.height = `${size}px`;
        
        // Add a bit of random warm color
        if (Math.random() > 0.5) flower.style.filter = "hue-rotate(-15deg) saturate(1.5)";
        
        container.appendChild(flower);
      }, i * 150); // 1 flower every 0.15s
    }

    // Spawn more butterflies
    for(let i=0; i<6; i++) {
      setTimeout(() => {
        spawnButterfly("butterfly-layer-main");
      }, i * 1500);
    }
  };

});
