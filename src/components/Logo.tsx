interface LogoProps {
  /** LEANDRE font-size in px */
  size?: number;
  /** gradient underline width in px */
  underlineWidth?: number;
  /** gradient underline height in px */
  underlineHeight?: number;
  /** DEPUTADA FEDERAL font-size in px */
  subSize?: number;
}

/**
 * LEANDRE / DEPUTADA FEDERAL brand logo with the green→pink gradient underline,
 * exactly as drawn in the Figma SVGs (navbar + footer, desktop + mobile).
 */
export default function Logo({
  size = 32,
  underlineWidth = 173,
  underlineHeight = 3,
  subSize = 10,
}: LogoProps) {
  return (
    <a href="/" className="block select-none" style={{ width: underlineWidth }}>
      <span
        className="block font-extrabold text-white leading-[0.7] whitespace-nowrap"
        style={{ fontSize: size, letterSpacing: '0.165em' }}
      >
        LEANDRE
      </span>
      <span
        className="block rounded-none"
        style={{
          marginTop: size * 0.157,
          width: underlineWidth,
          height: underlineHeight,
          background: 'linear-gradient(90deg, #50FFA8 0%, #FF67FF 100%)',
        }}
      />
      <span
        className="block text-center font-semibold text-white leading-[0.7] whitespace-nowrap"
        style={{ fontSize: subSize, letterSpacing: '0.31em', marginTop: size * 0.147 }}
      >
        DEPUTADA FEDERAL
      </span>
    </a>
  );
}
