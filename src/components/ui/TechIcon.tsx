/** Icon from the generated sprite, or the technology's initials when no icon exists. */
const BASE = __SINGLE_FILE__ ? '' : '/icons/tech.svg';

export function TechIcon({ icon, name, size = 16 }: { icon?: string; name: string; size?: number }) {
  if (icon) {
    return (
      <svg width={size} height={size} fill="currentColor" aria-hidden="true" className="flex-none">
        <use href={`${BASE}#${icon}`} />
      </svg>
    );
  }
  return (
    <span aria-hidden="true" className="grid flex-none place-items-center rounded-[2px] border border-current font-code leading-none" style={{ width: size, height: size, fontSize: size * 0.5 }}>
      {name[0]}
    </span>
  );
}
