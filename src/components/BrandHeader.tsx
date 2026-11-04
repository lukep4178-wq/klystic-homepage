import KlysticLogo from "./KlysticLogo";

export default function BrandHeader() {
  return (
    <header className="relative w-full pt-4 sm:pt-5 md:pt-6">
      <div className="w-full px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 2xl:px-24">
        <KlysticLogo className="w-full max-w-[210px] sm:max-w-[235px] md:max-w-[250px] lg:max-w-[265px]" />
      </div>
    </header>
  );
}
