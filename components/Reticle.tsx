interface ReticleProps {
  className?: string;
  label?: string;
  position: "tl" | "tr" | "bl" | "br";
}

export default function Reticle({ className = "", label, position }: ReticleProps) {
  const positionClasses = {
    tl: "cb-tl top-0 left-0",
    tr: "cb-tr top-0 right-0",
    bl: "cb-bl bottom-0 left-0",
    br: "cb-br bottom-0 right-0",
  };

  return (
    <div className={`absolute ${positionClasses[position]} ${className}`}>
      {label && (
        <div className={`absolute ${position === 'tl' || position === 'tr' ? '-top-4' : '-bottom-4'} ${position === 'tl' || position === 'bl' ? 'left-0' : 'right-0'} font-headline text-outline text-[10px] tracking-[0.3em] uppercase whitespace-nowrap`}>
          {label}
        </div>
      )}
    </div>
  );
}
