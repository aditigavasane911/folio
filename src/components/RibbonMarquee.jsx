import React, { useEffect, useRef } from 'react';

export default function RibbonMarquee({
  images = [],
  ribbonColor = '#FF6036',
  cardColor = '#151515',
  ribbonWidth = 80,
  amplitude = 70,
  wavelength = 1100,
  cardWidth = 90,
  cardHeight = 116,
  gap = 80,
  speed = 60,
  twistSpeed = 0.6,
  radius = 6
}) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const cardsRef = useRef([]);

  const step = cardWidth + gap;
  // Repeat cards so there are always enough across the screen
  const repeatCount = Math.max(6, Math.ceil(3600 / (images.length * step || 1)));
  const allImages = Array.from({ length: images.length * repeatCount }, (_, i) => images[i % images.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let scrollPos = 0;
    let timeAcc = 0;

    const render = () => {
      const clientW = Math.max(container.clientWidth, 2400) || 1;
      const clientH = (container.clientHeight || 260) / 2;
      const freq = (Math.PI * 2) / wavelength;

      // Wave calculation functions
      const waveY = (x) => clientH + amplitude * Math.sin(freq * x + timeAcc * 0.35);
      const waveTwist = (x) => Math.cos(freq * 0.75 * x - timeAcc * twistSpeed * 2);

      // SVG Ribbon Path Points
      const topPts = [];
      const btmPts = [];
      for (let x = -20; x <= clientW + 20; x += 8) {
        const yCenter = waveY(x);
        const halfWidth = (ribbonWidth / 2) * Math.max(0.08, Math.abs(waveTwist(x)));
        topPts.push(`${x},${(yCenter - halfWidth).toFixed(1)}`);
        btmPts.unshift(`${x},${(yCenter + halfWidth).toFixed(1)}`);
      }

      if (pathRef.current) {
        pathRef.current.setAttribute('d', `M${topPts.join(' L')} L${btmPts.join(' L')} Z`);
      }

      // Card positioning along curve
      const totalWidth = allImages.length * step;
      const activeCount = Math.ceil((clientW + step * 2) / totalWidth) * allImages.length;

      for (let i = 0; i < cardsRef.current.length; i++) {
        const cardEl = cardsRef.current[i];
        if (!cardEl) continue;

        if (i >= activeCount) {
          cardEl.style.display = 'none';
          continue;
        }
        cardEl.style.display = 'block';

        let posX = (i * step - scrollPos) % (activeCount * step);
        if (posX < -step) posX += activeCount * step;

        const centerPos = posX + cardWidth / 2;
        const curY = waveY(centerPos);
        const slope = (waveY(centerPos + 1) - waveY(centerPos - 1)) / 2;
        const rotDeg = Math.atan(slope) * (180 / Math.PI);
        const twistVal = waveTwist(centerPos);
        const scaleY = 0.35 + 0.65 * Math.abs(twistVal);

        cardEl.style.transform = `translate(${posX.toFixed(1)}px, ${(curY - cardHeight / 2).toFixed(1)}px) rotate(${rotDeg.toFixed(2)}deg) scaleY(${scaleY.toFixed(3)})`;
        cardEl.style.filter = `brightness(${(0.75 + 0.25 * Math.abs(twistVal)).toFixed(2)})`;
      }
    };

    const loop = (now) => {
      animId = 0;
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      scrollPos = (scrollPos + speed * dt) % (allImages.length * step || 1);
      timeAcc += dt;

      render();

      if (isVisible) {
        animId = requestAnimationFrame(loop);
      }
    };

    render();
    animId = requestAnimationFrame(loop);

    const onResize = () => render();
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(loop);
      }
    });
    observer.observe(container);

    return () => {
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [allImages.length, ribbonWidth, amplitude, wavelength, cardWidth, cardHeight, gap, speed, twistSpeed, step]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[280px] sm:h-[320px] overflow-hidden pointer-events-none select-none"
    >
      {/* SVG Ribbon Path */}
      <svg className="absolute inset-0 w-full h-full overflow-visible">
        <path ref={pathRef} fill={ribbonColor} />
      </svg>

      {/* Floating Project Cards along Ribbon */}
      {allImages.map((item, i) => {
        const src = typeof item === 'string' ? item : item?.image;
        const bg = (typeof item === 'object' && item?.bg) ? item.bg : cardColor;
        const fit = (typeof item === 'object' && item?.fit) ? item.fit : 'cover';
        const hasEdgeCrop = typeof item === 'object' && Number(item?.edgeCrop) > 0;
        const isCover = fit === 'cover';

        return (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: `${cardWidth}px`,
              height: `${cardHeight}px`,
              borderRadius: `${radius}px`,
              overflow: 'hidden',
              backgroundColor: bg,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
              willChange: 'transform'
            }}
          >
            <img
              src={src}
              alt=""
              draggable={false}
              style={{
                transform: hasEdgeCrop ? 'scale(1.08)' : undefined,
                borderRadius: !isCover && hasEdgeCrop ? `${radius}px` : undefined
              }}
              className={`w-full h-full ${isCover ? 'object-cover' : 'object-contain'} block`}
            />
          </div>
        );
      })}
    </div>
  );
}
