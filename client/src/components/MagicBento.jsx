import { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import '/src/styles/MagicBento.css';
import CalendarView from './CalendarView'; '../components/CalendarView';

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '37, 99, 235';
const MOBILE_BREAKPOINT = 768;

const cardData = [
  {
    title: 'Academic Calendar',
<<<<<<< HEAD
=======
    description: 'February 2026',
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
    label: 'Schedule',
    className: 'lg:col-span-2 lg:row-span-2',
  },
  {
    title: 'Upcoming Exams',
<<<<<<< HEAD
=======
    description: '3 exams this week',
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
    label: 'Urgent',
    className: 'lg:col-span-2 lg:row-span-1',
  },
  {
    title: 'Assignments',
    description: '5 pending tasks',
    label: 'To-Do',
    className: 'lg:col-span-1 lg:row-span-1',
  },
  {
<<<<<<< HEAD
    title: 'Your Progress',
=======
    title: 'Semester Progress',
    description: '65% completed',
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
    label: 'Overview',
    // Horizontal span: 2 cols, 1 row
    className: 'lg:col-span-2 lg:row-span-2',
  },
  {
    title: 'Quick Notes',
<<<<<<< HEAD
=======
    description: 'Calculus, Physics II',
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
    label: 'Resources',
    className: 'lg:col-span-2 lg:row-span-2',
  },
  {
    title: 'Reminders',
<<<<<<< HEAD
=======
    description: 'Submit Lab Report by 11:59 PM',
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
    label: 'Alerts',
    className: 'lg:col-span-1 lg:row-span-1',
  }
];

const createParticleElement = (x, y, color = DEFAULT_GLOW_COLOR) => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = radius => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

const ParticleCard = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false
}) => {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;
    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();
    particlesRef.current.forEach(particle => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        }
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;
    if (!particlesInitialized.current) {
      initializeParticles();
    }
    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;
        const clone = particle.cloneNode(true);
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);
        gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });
        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: 'none',
          repeat: -1,
          yoyo: true
        });
        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true
        });
      }, index * 100);
      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;
    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 5,
          rotateY: 5,
          duration: 0.3,
          ease: 'power2.out',
          transformPerspective: 1000
        });
      }
    };
    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
      if (enableMagnetism) {
        gsap.to(element, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      }
    };
    const handleMouseMove = e => {
      if (!enableTilt && !enableMagnetism) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: 'power2.out',
          transformPerspective: 1000
        });
      }
      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.05;
        const magnetY = (y - centerY) * 0.05;
        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };
    const handleClick = e => {
      if (!clickEffect) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.4) 0%, rgba(${glowColor}, 0.2) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;
      element.appendChild(ripple);
      gsap.fromTo(ripple, { scale: 0, opacity: 1 }, {
        scale: 1,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      });
    };
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('click', handleClick);
    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('click', handleClick);
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, clickEffect, glowColor]);

  return (
    <div ref={cardRef} className={`${className} particle-container`} style={{ ...style, position: 'relative', overflow: 'hidden' }}>
      {children}
    </div>
  );
};

const GlobalSpotlight = ({ gridRef, disableAnimations = false, enabled = true, spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS, glowColor = DEFAULT_GLOW_COLOR }) => {
  const spotlightRef = useRef(null);
  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;
    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.08) 15%, rgba(${glowColor}, 0.04) 25%, rgba(${glowColor}, 0.02) 40%, rgba(${glowColor}, 0.01) 65%, transparent 70%);
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;
    const handleMouseMove = e => {
      if (!spotlightRef.current || !gridRef.current) return;
      const section = gridRef.current.closest('.bento-section');
      const rect = section?.getBoundingClientRect();
      const mouseInside = rect && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      const cards = gridRef.current.querySelectorAll('.magic-bento-card');
      if (!mouseInside) {
        gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
        cards.forEach(card => card.style.setProperty('--glow-intensity', '0'));
        return;
      }
      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;
      cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY) - Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);
        minDistance = Math.min(minDistance, effectiveDistance);
        let glowIntensity = effectiveDistance <= proximity ? 1 : (effectiveDistance <= fadeDistance ? (fadeDistance - effectiveDistance) / (fadeDistance - proximity) : 0);
        updateCardGlowProperties(card, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });
      gsap.to(spotlightRef.current, { left: e.clientX, top: e.clientY, duration: 0.1 });
      const targetOpacity = minDistance <= proximity ? 0.8 : (minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0);
      gsap.to(spotlightRef.current, { opacity: targetOpacity, duration: targetOpacity > 0 ? 0.2 : 0.5 });
    };
    const handleMouseLeave = () => {
      gridRef.current?.querySelectorAll('.magic-bento-card').forEach(card => card.style.setProperty('--glow-intensity', '0'));
      if (spotlightRef.current) gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 });
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);
  return null;
};

const MagicBento = ({
  textAutoHide = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true
}) => {
<<<<<<< HEAD

  //state and loading here
  
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/items');
        const data = await response.json();
        setItems(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);


=======
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
  const gridRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const shouldDisableAnimations = disableAnimations || isMobile;

  return (
    <>
      {enableSpotlight && (
        <GlobalSpotlight gridRef={gridRef} disableAnimations={shouldDisableAnimations} enabled={enableSpotlight} spotlightRadius={spotlightRadius} glowColor={glowColor} />
      )}
      {/* TAILWIND CHANGES HERE: 
          - lg:grid-cols-4 for desktop
          - md:grid-cols-2 for tablet
          - grid-flow-dense to fill holes
      */}
      <div 
        ref={gridRef}
        className="bento-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-4 p-4 mx-auto"
      >
        {cardData.map((card, index) => {
          const isCalendar = card.title === 'Academic Calendar';
          const isExams = card.title === 'Upcoming Exams';
          const finalClassName = `magic-bento-card ${textAutoHide ? 'magic-bento-card--text-autohide' : ''} ${enableBorderGlow ? 'magic-bento-card--border-glow' : ''} ${card.className || ''}`.trim();
<<<<<<< HEAD
          const exams = items.filter(i => i.type === 'Exam');
          const assignments = items.filter(i => i.type === 'Assignment');
          const notes = items.filter(i => i.type === 'Note');
          
          const totalTasks = items.filter(i => i.type !== 'Note').length;
          const completedTasks = items.filter(i => i.type !== 'Note' && i.status === 'Completed').length;
          const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
          
          const closestAssignment = assignments
            .filter(a => a.status !== 'Completed' && a.dueDate)
            .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];
          const latestNotes = notes
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 2);
=======

>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
          return (
            <ParticleCard
              key={index}
              className={finalClassName}
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', '--glow-color': glowColor }}
              disableAnimations={shouldDisableAnimations}
              particleCount={particleCount}
              glowColor={glowColor}
              enableTilt={enableTilt}
              clickEffect={clickEffect}
              enableMagnetism={enableMagnetism}
            >
              <div className="flex flex-col h-full p-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-blue-400 font-bold opacity-70 mb-1">
                    {card.label}
                  </div>
                  <h2 className="text-2xl font-bold text-white leading-tight pb-4">
                    {card.title}
                  </h2>
                </div>

                <div className="flex-grow flex flex-col">
                  {isCalendar ? (
                    <div className='flex flex-col gap-4'>
<<<<<<< HEAD
                      <CalendarView items={items}/>
=======
                      <CalendarView/>
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
                    </div>
                  ) 
                  : isExams ? (
                    <ul className="text-sm space-y-2 mt-4 text-slate-400">
<<<<<<< HEAD
                      {exams.length > 0 ? (
                        exams.slice(0, 3).map(exam => (
                          <li key={exam._id}>
                            • {exam.title} - {new Date(exam.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </li>
                        ))
                      ) : (
                        <li>No upcoming exams</li>
                      )}
                    </ul>
                  ) : card.title === 'Assignments' ? (
                    <p className="text-slate-400 text-sm mt-4">
                      {assignments.length} pending tasks
                    </p>
                  ) : card.title === 'Your Progress' ? (
                    <div className="flex flex-col gap-2 mt-4">
                      <div className="flex justify-between text-sm text-slate-400">
                        <span>{progressPercentage}% Completed</span>
                        <span>{completedTasks}/{totalTasks} Tasks</span>
                      </div>
                      <div className="w-full bg-gray-700/50 rounded-full h-3">
                        <div 
                          className="bg-blue-500 h-3 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: `${progressPercentage}%`, boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)' }}
                        ></div>
                      </div>
                    </div>
                  ) : card.title === 'Quick Notes' ? (
                    <ul className="text-sm space-y-3 mt-4 text-slate-400">
                      {latestNotes.length > 0 ? (
                        latestNotes.map(note => (
                          <li key={note._id} className="flex flex-col">
                            <span className="text-white font-medium">{note.title}</span>
                            <span className="text-xs opacity-60">{note.subject || 'General'}</span>
                          </li>
                        ))
                      ) : (
                        <li>No notes found</li>
                      )}
                    </ul>
                  ) : card.title === 'Reminders' ? (
                    <div className="mt-4">
                      {closestAssignment ? (
                        <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                          <p className="text-white text-sm font-semibold">{closestAssignment.title}</p>
                          <p className="text-slate-400 text-xs mt-1">
                            Due: {new Date(closestAssignment.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      ) : (
                        <p className="text-slate-500 text-sm italic">No pending deadlines!</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-slate-400 text-sm mt-4">
                      No data available
=======
                      <li>• Math Midterm - Feb 20</li>
                      <li>• CS Final - Feb 22</li>
                    </ul>
                  ) 
                  : (
                    <p className="text-slate-400 text-sm mt-4">
                      {card.description}
>>>>>>> 6baebf0b310b2ca9aa9fb97088a6de5546ba90ca
                    </p>
                  )}
                </div>
              </div>
            </ParticleCard>
          );
        })}
      </div>
    </>
  );
};

export default MagicBento;