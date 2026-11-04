type Props = {
  className?: string;
};

export default function KlysticLogo({ className }: Props) {
  return (
    <div className={className}>
      <img
        src={`${import.meta.env.BASE_URL}Klystic-brand-2026.png`}
        alt="Klystic"
        className="w-full h-auto object-contain select-none opacity-85 mix-blend-multiply saturate-[0.9]"
        draggable={false}
      />
    </div>
  );
}
