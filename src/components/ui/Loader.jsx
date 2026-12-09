export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian">
      <div className="flex flex-col items-center gap-4">
        <span className="font-display text-xl sm:text-2xl tracking-[0.28em] text-champagne text-center px-4">
          GOLDEN PAGODA
        </span>
        <div className="h-px w-24 overflow-hidden bg-ivory/10">
          <div className="h-full w-1/3 animate-[loaderSlide_1.1s_ease-in-out_infinite] bg-champagne" />
        </div>
      </div>
      <style>{`
        @keyframes loaderSlide {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  )
}
