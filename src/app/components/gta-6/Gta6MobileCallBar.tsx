import TrackedPhoneLink from "@/app/components/tracking/TrackedPhoneLink";

export default function Gta6MobileCallBar() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-90 border-t border-fuchsia-300/20 bg-[#0b0712]/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <TrackedPhoneLink className="flex min-h-12 w-full items-center justify-center rounded-full bg-linear-to-l from-fuchsia-500 via-pink-500 to-orange-400 text-sm font-extrabold text-white">
          استعلام قیمت و تخفیف
        </TrackedPhoneLink>
      </div>
      <div
        className="h-[calc(4.5rem+env(safe-area-inset-bottom))] lg:hidden"
        aria-hidden
      />
    </>
  );
}
