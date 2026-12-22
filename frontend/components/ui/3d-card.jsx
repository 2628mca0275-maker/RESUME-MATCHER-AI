import { createContext, useContext, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

const MouseEnterContext = createContext(undefined);

/**
 * Aceternity UI 3D Card Effect (ui.aceternity.com/components/3d-card-effect)
 * Hardware-accelerated CSS 3D perspective with layered translateZ child items.
 */
export function CardContainer({
  children,
  className,
  containerClassName,
  sensitivity = 26,
}) {
  const containerRef = useRef(null);
  const [isMouseEntered, setIsMouseEntered] = useState(false);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / sensitivity;
    const y = (e.clientY - top - height / 2) / sensitivity;
    containerRef.current.style.transform = `rotateY(${x.toFixed(2)}deg) rotateX(${(-y).toFixed(2)}deg)`;
  };

  const handleMouseEnter = () => {
    setIsMouseEntered(true);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    setIsMouseEntered(false);
    containerRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  return (
    <MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
      <div
        className={cn('flex items-center justify-center', containerClassName)}
        style={{ perspective: '1000px' }}
      >
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            'relative w-full transition-transform duration-200 ease-out',
            className
          )}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
}

export function CardBody({ children, className }) {
  return (
    <div
      className={cn('w-full', className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}

export function CardItem({
  as: Tag = 'div',
  children,
  className,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  ...rest
}) {
  const ctx = useContext(MouseEnterContext);
  const isMouseEntered = ctx ? ctx[0] : false;

  const transform = isMouseEntered
    ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
    : 'translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';

  return (
    <Tag
      className={cn('transition-transform duration-200 ease-out will-change-transform', className)}
      style={{ transform, transformStyle: 'preserve-3d' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
