import { RotateCw, Sparkles, Check } from "lucide-react"

export function VirtualTryOnPlugin() {
  return (
    <div className="mt-3 rounded-2xl bg-white shadow-[0_8px_30px_rgba(159,78,227,0.15)] ring-1 ring-black/5 overflow-hidden">
      {/* Header with tabs */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#cb11ab]" strokeWidth={2.2} />
          <span className="text-[11px] font-semibold uppercase tracking-wide text-[#cb11ab]">
            Виртуальная примерка
          </span>
        </div>
        <span className="text-[10px] font-medium text-neutral-400">AI</span>
      </div>

      <div className="mt-2 flex items-center gap-5 px-4 border-b border-neutral-100">
        <button className="relative py-2 text-[13px] font-semibold text-neutral-900">
          ФОТО
          <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#cb11ab]" />
        </button>
        <button className="py-2 text-[13px] font-semibold text-neutral-400">
          ВИДЕО
        </button>
      </div>

      {/* Two side-by-side panels */}
      <div className="grid grid-cols-2 gap-2 p-2">
        {/* LEFT: looping 360 GIF */}
        <div className="relative overflow-hidden rounded-xl bg-neutral-100 aspect-[3/4]">
          <img
            src="/plugin-model-rotating.jpg"
            alt="Модель в платье, автоповорот 360°"
            className="h-full w-full object-cover"
          />
          {/* 360 rotation badge */}
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 backdrop-blur-sm">
            <RotateCw className="h-3 w-3 text-white" strokeWidth={2.5} />
            <span className="text-[10px] font-bold text-white leading-none">360°</span>
          </div>
          {/* Auto-play indicator */}
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            <span className="text-[9px] font-bold text-neutral-800 leading-none">LIVE</span>
          </div>
          {/* Caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-1.5 pt-6">
            <p className="text-[10px] font-semibold text-white">Модель на товаре</p>
            <p className="text-[9px] text-white/80">зациклено · автоповорот</p>
          </div>
        </div>

        {/* RIGHT: try-on result */}
        <div className="relative overflow-hidden rounded-xl bg-neutral-100 aspect-[3/4]">
          <img
            src="/plugin-tryon-result.jpg"
            alt="Результат виртуальной примерки"
            className="h-full w-full object-cover"
          />
          {/* Success badge */}
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#cb11ab] px-2 py-0.5">
            <Check className="h-3 w-3 text-white" strokeWidth={3} />
            <span className="text-[10px] font-bold text-white leading-none">ВЫ</span>
          </div>
          {/* Caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-1.5 pt-6">
            <p className="text-[10px] font-semibold text-white">Ваше фото в этой одежде</p>
            <p className="text-[9px] text-white/80">AI-примерка · готово</p>
          </div>
        </div>
      </div>

      {/* Bottom action row */}
      <div className="flex items-center justify-between gap-2 px-3 pb-3 -mt-1">
        <p className="text-[10.5px] text-neutral-500 leading-snug">
          Фото обновлено · можно загрузить другое
        </p>
        <button className="rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold text-neutral-700 hover:bg-neutral-200">
          Заменить
        </button>
      </div>
    </div>
  )
}
