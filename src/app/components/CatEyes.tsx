import { useEffect, useRef, useState } from "react";

const styles = `
  .cute-cat-face {
    position: relative;
    z-index: 1;
    width: min(92vw, 590px);
    margin-top: clamp(2rem, 5vh, 4rem);
    padding-top: clamp(1.5rem, 4vw, 2.5rem);
  }

  .cute-cat-eyes {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: center;
    gap: clamp(0.8rem, 3vw, 2.2rem);
  }

  .cute-cat-eye-wrap {
    position: relative;
    width: min(40vw, 245px);
  }

  .cute-cat-eye {
    position: relative;
    aspect-ratio: 1.55 / 1;
    overflow: hidden;
    border: clamp(5px, 0.65vw, 8px) solid #222126;
    border-radius: 50%;
    background: #fffdfb;
    box-shadow:
      0 9px 0 rgb(34 33 38 / 4%),
      inset 0 -8px 16px rgb(232 205 186 / 12%);
    transition:
      transform 140ms ease,
      opacity 90ms ease;
    transform-origin: center;
  }

  .cute-cat-iris {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 67%;
    aspect-ratio: 1;
    border: clamp(3px, 0.35vw, 5px) solid #2a292d;
    border-radius: 50%;
    background: #b9ca68;
    transform: translate(-50%, -50%);
    transition: transform 80ms linear;
    will-change: transform;
  }

  .cute-cat-eye-wrap:nth-child(2) .cute-cat-iris {
    background: #e1aa58;
  }

  .cute-cat-pupil {
    position: absolute;
    left: 50%;
    top: 51%;
    width: 54%;
    height: 64%;
    border-radius: 50%;
    background: #17161a;
    transform: translate(-50%, -50%);
  }

  .cute-cat-shine {
    position: absolute;
    z-index: 1;
    display: block;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 1px rgb(0 0 0 / 8%);
  }

  .cute-cat-shine--big {
    left: 22%;
    top: 17%;
    width: 22%;
    aspect-ratio: 1;
  }

  .cute-cat-shine--small {
    right: 20%;
    top: 39%;
    width: 10%;
    aspect-ratio: 1;
  }

  .cute-cat-squint {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 80ms ease 40ms;
  }

  .cute-cat-squint::before,
  .cute-cat-squint::after {
    content: "";
    position: absolute;
    top: 48%;
    width: 42%;
    height: clamp(5px, 0.65vw, 8px);
    border-radius: 999px;
    background: #222126;
  }

  .cute-cat-squint::before {
    left: 10%;
    transform: rotate(-17deg);
    transform-origin: right center;
  }

  .cute-cat-squint::after {
    right: 10%;
    transform: rotate(17deg);
    transform-origin: left center;
  }

  .cute-cat-face--blinking .cute-cat-eye {
    opacity: 0;
    transform: scaleY(0.12);
  }

  .cute-cat-face--blinking .cute-cat-squint {
    opacity: 1;
  }

  .cute-cat-ear {
    position: absolute;
    z-index: 1;
    top: 0;
    width: clamp(3.7rem, 11vw, 6.7rem);
    aspect-ratio: 1;
    border: clamp(5px, 0.65vw, 8px) solid #222126;
    border-radius: 72% 28% 62% 38%;
    background: #fffdfb;
  }

  .cute-cat-ear::after {
    content: "";
    position: absolute;
    inset: 23%;
    border-radius: 70% 30% 62% 38%;
    background: #f6b7be;
  }

  .cute-cat-ear--left {
    left: 8%;
    transform: rotate(34deg);
  }

  .cute-cat-ear--right {
    right: 8%;
    transform: scaleX(-1) rotate(34deg);
  }

  .cute-cat-blush {
    position: absolute;
    left: 50%;
    bottom: -1.15rem;
    width: 38%;
    height: clamp(0.6rem, 1.5vw, 0.9rem);
    border-radius: 50%;
    background: rgb(246 151 165 / 45%);
    filter: blur(0.5px);
    transform: translateX(-50%);
  }

  .cute-cat-nose {
    width: 0;
    height: 0;
    margin: clamp(1.65rem, 4vw, 2.35rem) auto 0;
    border-left: clamp(0.45rem, 1.2vw, 0.7rem) solid transparent;
    border-right: clamp(0.45rem, 1.2vw, 0.7rem) solid transparent;
    border-top: clamp(0.65rem, 1.7vw, 1rem) solid #ed8e9d;
    filter: drop-shadow(0 2px 0 rgb(34 33 38 / 12%));
  }

  .cute-cat-mouth {
    display: block;
    margin-top: -0.2rem;
    color: #222126;
    font-family: Arial, sans-serif;
    font-size: clamp(1.45rem, 4vw, 2.2rem);
    font-weight: 700;
    line-height: 1;
    transform: scaleX(1.15);
  }

  @media (max-width: 520px) {
    .cute-cat-face {
      padding-top: 1.2rem;
    }

    .cute-cat-eye {
      border-width: 5px;
    }

    .cute-cat-ear {
      border-width: 5px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cute-cat-face--blinking .cute-cat-eye {
      opacity: 1;
      transform: none;
    }

    .cute-cat-face--blinking .cute-cat-squint {
      opacity: 0;
    }
  }
`;

function Eye({ eyeRef }: { eyeRef: (element: HTMLDivElement | null) => void }) {
  return (
    <div className="cute-cat-eye-wrap">
      <div className="cute-cat-eye">
        <div ref={eyeRef} className="cute-cat-iris">
          <span className="cute-cat-pupil" />
          <span className="cute-cat-shine cute-cat-shine--big" />
          <span className="cute-cat-shine cute-cat-shine--small" />
        </div>
      </div>
      <span className="cute-cat-squint" />
      <span className="cute-cat-blush" />
    </div>
  );
}

export default function CatEyes() {
  const irises = useRef<(HTMLDivElement | null)[]>([]);
  const frame = useRef<number | null>(null);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function followPointer(event: PointerEvent) {
      if (reducedMotion.matches) return;

      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        irises.current.forEach((iris) => {
          if (!iris) return;

          const eye = iris.parentElement?.getBoundingClientRect();
          if (!eye) return;

          const deltaX = event.clientX - (eye.left + eye.width / 2);
          const deltaY = event.clientY - (eye.top + eye.height / 2);
          const distance = Math.hypot(deltaX, deltaY) || 1;
          const strength = Math.min(distance / 240, 1);
          const x = (deltaX / distance) * 24 * strength;
          const y = (deltaY / distance) * 11 * strength;

          iris.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        });
      });
    }

    window.addEventListener("pointermove", followPointer, { passive: true });
    return () => {
      window.removeEventListener("pointermove", followPointer);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    let blinkTimer: ReturnType<typeof setTimeout>;
    let openTimer: ReturnType<typeof setTimeout>;

    function scheduleBlink() {
      blinkTimer = setTimeout(
        () => {
          setBlinking(true);
          openTimer = setTimeout(() => {
            setBlinking(false);
            scheduleBlink();
          }, 180);
        },
        2800 + Math.random() * 2600,
      );
    }

    scheduleBlink();
    return () => {
      clearTimeout(blinkTimer);
      clearTimeout(openTimer);
    };
  }, []);

  return (
    <div
      className={`cute-cat-face ${blinking ? "cute-cat-face--blinking" : ""}`}
      aria-hidden="true"
    >
      <style>{styles}</style>
      <span className="cute-cat-ear cute-cat-ear--left" />
      <span className="cute-cat-ear cute-cat-ear--right" />
      <div className="cute-cat-eyes">
        <Eye eyeRef={(element) => (irises.current[0] = element)} />
        <Eye eyeRef={(element) => (irises.current[1] = element)} />
      </div>
      <div className="cute-cat-nose" />
      <span className="cute-cat-mouth">w</span>
    </div>
  );
}
