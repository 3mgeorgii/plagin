import {
  MapPin,
  Menu,
  Camera,
  User,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Heart,
  Share2,
  AlertCircle,
  Play,
  Copy,
  Truck,
  Store,
  Star,
  MessageCircle,
  ThumbsUp,
  RotateCcw,
  Shirt,
  Tag,
  LayoutGrid,
  MessageSquare,
} from "lucide-react"
import { VirtualTryOnPlugin } from "@/components/virtual-tryon-plugin"

export default function WildberriesProductPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      {/* ========= TOP GRADIENT HEADER ========= */}
      <div className="bg-gradient-to-r from-[#e91e8c] via-[#b83dc7] to-[#7f2fd6] text-white">
        {/* top nav row */}
        <div className="mx-auto flex max-w-[1480px] items-center gap-5 px-6 pt-3 text-[13px]">
          <div className="flex items-center gap-1.5 font-medium">
            <MapPin className="h-4 w-4" strokeWidth={2} />
            <span>Москва</span>
          </div>
          <nav className="ml-auto flex items-center gap-5 font-medium">
            <a className="hover:opacity-80">Wibes</a>
            <a className="hover:opacity-80">Отели</a>
            <a className="hover:opacity-80">Авиабилеты</a>
            <a className="flex items-center gap-1 hover:opacity-80">
              Туры с
              <span className="inline-flex items-center rounded-sm bg-yellow-300 px-1 text-[10px] font-bold leading-tight text-neutral-900">
                FUN<br />SUN
              </span>
            </a>
            <a className="hover:opacity-80">Ресейл</a>
            <a className="hover:opacity-80">WB Клуб</a>
            <a className="hover:opacity-80">Бренды</a>
            <a className="hover:opacity-80">Новостройки</a>
            <a className="flex items-center gap-1 hover:opacity-80">
              Для бизнеса <ChevronDown className="h-3.5 w-3.5" />
            </a>
            <a className="hover:opacity-80">Работа в WB</a>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold">
              КЕШБЭК
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[9px] font-bold text-fuchsia-600">
                ?
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold">
              <span className="inline-block h-3 w-4 overflow-hidden rounded-sm">
                <span className="block h-1/3 bg-white" />
                <span className="block h-1/3 bg-[#0039a6]" />
                <span className="block h-1/3 bg-[#d52b1e]" />
              </span>
              RUB
            </span>
          </nav>
        </div>

        {/* logo + search + account row */}
        <div className="mx-auto flex max-w-[1480px] items-center gap-4 px-6 pb-5 pt-3">
          <div className="text-[28px] font-extrabold italic tracking-tight">
            wildberries
          </div>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-neutral-900">
            <Menu className="h-5 w-5" strokeWidth={2.5} />
          </button>
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Найти на Wildberries"
              className="h-11 w-full rounded-lg bg-white px-4 pr-12 text-[15px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
            />
            <button className="absolute right-1 top-1 inline-flex h-9 w-9 items-center justify-center rounded-md bg-fuchsia-50 text-fuchsia-600">
              <Camera className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
          <div className="ml-2 flex items-center gap-6 text-[12px] font-medium">
            <div className="flex flex-col items-center leading-tight">
              <MapPin className="mb-0.5 h-5 w-5" strokeWidth={2} />
              <span>Адреса</span>
            </div>
            <div className="flex flex-col items-center leading-tight">
              <User className="mb-0.5 h-5 w-5" strokeWidth={2} />
              <span>Войти</span>
            </div>
            <div className="flex flex-col items-center leading-tight">
              <ShoppingCart className="mb-0.5 h-5 w-5" strokeWidth={2} />
              <span>Корзина</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========= MAIN CONTENT ========= */}
      <div className="mx-auto max-w-[1480px] px-6 py-4">
        {/* breadcrumbs + actions */}
        <div className="mb-4 flex items-center justify-between text-[13px] text-neutral-500">
          <div className="flex items-center gap-2">
            <button className="inline-flex h-6 w-6 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <a className="hover:text-neutral-900">Главная</a>
            <span>/</span>
            <a className="hover:text-neutral-900">Женщинам</a>
            <span>/</span>
            <a className="hover:text-neutral-900">Платья и сарафаны</a>
            <span>/</span>
            <a className="hover:text-neutral-900">ROYSTORM</a>
          </div>
          <div className="flex items-center gap-3 text-neutral-400">
            <Heart className="h-5 w-5" strokeWidth={1.8} />
            <Share2 className="h-5 w-5" strokeWidth={1.8} />
            <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
          </div>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-[86px_minmax(380px,520px)_minmax(320px,1fr)_320px] gap-5">
          {/* ======= LEFT: THUMBNAILS ======= */}
          <div className="flex flex-col gap-2">
            {/* video thumb */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg ring-2 ring-fuchsia-500 ring-offset-1">
              <img
                src="/product-thumb-2.jpg"
                alt="Превью 1"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-1 top-1 rounded bg-fuchsia-600 px-1 py-px text-[8px] font-bold text-white">
                38-52
              </span>
              <span className="absolute left-1/2 top-1/2 inline-flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90">
                <Play className="h-3.5 w-3.5 fill-neutral-900 text-neutral-900" />
              </span>
            </div>
            {[
              "/product-thumb-2.jpg",
              "/product-main.jpg",
              "/product-thumb-back.jpg",
              "/product-thumb-2.jpg",
              "/product-main.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100"
              >
                <img src={src || "/placeholder.svg"} alt={`Превью ${i + 2}`} className="h-full w-full object-cover" />
                {i === 0 && (
                  <span className="absolute left-1 top-1 rounded bg-fuchsia-600 px-1 py-px text-[8px] font-bold text-white">
                    38-52
                  </span>
                )}
                {i === 4 && (
                  <span className="absolute left-1 top-1 rounded bg-fuchsia-600 px-1 py-px text-[8px] font-bold text-white">
                    38
                  </span>
                )}
              </div>
            ))}
            <button className="mx-auto mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200">
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* ======= CENTER: BIG PHOTO ======= */}
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100">
              <img
                src="/product-main.jpg"
                alt="Вечернее платье праздничное короткое черное"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-fuchsia-200 px-3 py-1 text-[11px] font-bold text-fuchsia-900">
                РАСПРОДАЖА
              </span>
            </div>
          </div>

          {/* ======= INFO COLUMN ======= */}
          <div className="text-[13.5px]">
            {/* brand row */}
            <div className="mb-1 flex items-center gap-2">
              <a className="rounded-md bg-neutral-100 px-2 py-1 text-[12px] font-semibold uppercase tracking-wide text-neutral-900">
                ROYSTORM
              </a>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-neutral-600">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-sky-500 text-white">
                  <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor">
                    <path d="M9 16.2l-3.5-3.5a1 1 0 011.4-1.4L9 13.4l7.1-7.1a1 1 0 011.4 1.4L9 16.2z" />
                  </svg>
                </span>
                Оригинал
              </span>
            </div>

            <h1 className="mb-2 text-[22px] font-semibold leading-tight text-neutral-900">
              Вечернее платье праздничное короткое
            </h1>

            <div className="mb-4 flex items-center gap-4 text-[13px]">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold">4,8</span>
                <span className="text-neutral-500">· 4 359 оценок</span>
              </div>
              <div className="flex items-center gap-1 text-neutral-500">
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                <span>87 вопросов</span>
              </div>
            </div>

            <div className="mb-2 text-[13px] text-neutral-600">
              Цвет: <span className="text-neutral-900">черный</span>
            </div>
            <div className="mb-5 flex gap-2">
              <div className="h-16 w-16 overflow-hidden rounded-md ring-2 ring-fuchsia-500">
                <img
                  src="/product-thumb-2.jpg"
                  alt="черный"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <button className="mb-3 inline-flex items-center gap-1 text-[13.5px] font-medium text-neutral-900">
              Таблица размеров <ChevronRight className="h-4 w-4" />
            </button>

            <div className="mb-6 flex flex-wrap gap-2">
              {[38, 40, 42, 44, 46, 48, 50, 52].map((n) => (
                <button
                  key={n}
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-lg border border-neutral-200 text-[13px] font-semibold hover:border-neutral-400"
                >
                  <span className="leading-none">{n}</span>
                  <span className="mt-0.5 text-[10px] font-normal text-neutral-400">{n}</span>
                </button>
              ))}
            </div>

            {/* spec table */}
            <div className="space-y-2.5 text-[13px]">
              <SpecRow label="Артикул" value={
                <span className="inline-flex items-center gap-1 text-neutral-900">
                  257882343 <Copy className="h-3.5 w-3.5 text-neutral-400" />
                </span>
              } />
              <SpecRow label="Состав" value="вискоза 65%; полиэстер 30%; Эластан 5%" />
              <SpecRow label="Пол" value="Женский" />
              <SpecRow label="Размер на модели" value="40" />
              <SpecRow label="Рост модели на фото" value="166 см" />
            </div>

            <button className="mt-5 rounded-full bg-neutral-100 px-4 py-2 text-[13px] font-medium text-neutral-800 hover:bg-neutral-200">
              Характеристики и описание
            </button>

            <div className="mt-6 space-y-2.5 text-[13px] text-neutral-700">
              <div className="flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-neutral-500" strokeWidth={1.8} />
                <span>14 дней на возврат</span>
              </div>
              <div className="flex items-center gap-2">
                <Shirt className="h-4 w-4 text-neutral-500" strokeWidth={1.8} />
                <span>Есть примерка</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <CategoryChip
                icon={<Tag className="h-5 w-5" strokeWidth={1.8} />}
                title="Платья ROYSTORM"
                subtitle="В каталог бренда"
              />
              <CategoryChip
                icon={<LayoutGrid className="h-5 w-5" strokeWidth={1.8} />}
                title="Платья"
                subtitle="Все товары категории"
              />
            </div>
          </div>

          {/* ======= RIGHT COLUMN: PRICE + PLUGIN ======= */}
          <div>
            {/* price card */}
            <div className="rounded-2xl bg-white p-4 ring-1 ring-black/5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-fuchsia-600">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M21 12l-2 5H6l-2-9h15l-1 4z" />
                  </svg>
                </span>
                <span className="text-[26px] font-bold leading-none">1 809 ₽</span>
                <span className="text-[15px] font-semibold text-neutral-500">
                  1 846 ₽
                </span>
                <span className="text-[13px] text-neutral-400 line-through">
                  7 300 ₽
                </span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11.5px] font-semibold text-emerald-700">
                <ThumbsUp className="h-3 w-3" strokeWidth={2.5} />
                Хорошая цена
              </div>

              <button className="mt-4 block w-full rounded-xl bg-[#cb11ab] py-3 text-[14px] font-semibold text-white hover:bg-[#b00f96]">
                Добавить в корзину
              </button>
              <button className="mt-2 block w-full rounded-xl bg-fuchsia-50 py-3 text-[14px] font-semibold text-[#cb11ab] hover:bg-fuchsia-100">
                Купить сейчас
              </button>

              <div className="mt-4 space-y-2 text-[12.5px] text-neutral-700">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-neutral-500" strokeWidth={1.8} />
                  <span>
                    <span className="font-semibold">Завтра</span>, склад WB
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Store className="h-4 w-4 text-neutral-500" strokeWidth={1.8} />
                  <span>
                    <span className="font-semibold">ROYSTORM</span>{" "}
                    <Star className="inline h-3 w-3 fill-amber-400 text-amber-400" />{" "}
                    4,8
                  </span>
                </div>
              </div>
            </div>

            {/* ======= VIRTUAL TRY-ON PLUGIN ======= */}
            <VirtualTryOnPlugin />
          </div>
        </div>
      </div>

      {/* floating chat bubble */}
      <div className="fixed bottom-6 right-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-50 text-[#cb11ab] shadow-lg">
        <MessageSquare className="h-5 w-5" strokeWidth={2} />
      </div>
    </main>
  )
}

/* ---------- Small helpers ---------- */

function SpecRow({
  label,
  value,
}: {
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-baseline gap-2 text-[13px]">
      <span className="shrink-0 text-neutral-500">{label}</span>
      <span className="min-w-0 flex-1 translate-y-[3px] border-b border-dotted border-neutral-300" />
      <span className="shrink-0 max-w-[60%] text-right text-neutral-900">{value}</span>
    </div>
  )
}

function CategoryChip({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-neutral-50 p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-500 ring-1 ring-neutral-200">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="truncate text-[12.5px] font-semibold text-neutral-900">
          {title}
        </div>
        <div className="truncate text-[11.5px] text-neutral-500">{subtitle}</div>
      </div>
    </div>
  )
}
