import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData,
  useSearchParams,
} from 'react-router-dom'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Province { id: number; name: string }
interface Regency  { id: number; name: string; province_id: number }
interface District { id: number; name: string; regency_id: number }

interface RegionData {
  provinces: Province[]
  regencies: Regency[]
  districts: District[]
}

// ─── Loader ───────────────────────────────────────────────────────────────────

async function loader(): Promise<RegionData> {
  const res = await fetch('/data/indonesia_regions.json')
  if (!res.ok) throw new Error('Failed to load region data')
  return res.json()
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconGlobe() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
function IconProvince() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}
function IconRegency() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21V12h6v9" />
    </svg>
  )
}
function IconDistrict() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    </svg>
  )
}
function IconChevronDown() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
function IconReset() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />
    </svg>
  )
}
function IconArrowDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
    </svg>
  )
}
function IconEmpty() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    </svg>
  )
}
function IconChevronRight() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

// ─── Combobox ─────────────────────────────────────────────────────────────────

interface ComboboxProps {
  name: string
  label: string
  icon: React.ReactNode
  options: { id: number; name: string }[]
  value: string
  onChange: (v: string) => void
  disabled?: boolean
  placeholder?: string
}

function Combobox({ name, label, icon, options, value, onChange, disabled, placeholder }: ComboboxProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase select-none">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          {icon}
        </span>
        <select
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={[
            'w-full appearance-none rounded-xl border py-2.5 pl-9 pr-8 text-sm font-medium shadow-sm outline-none transition-all duration-150',
            disabled
              ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300'
              : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100',
          ].join(' ')}
        >
          <option value="">{placeholder ?? `Pilih ${label}`}</option>
          {options.map((opt) => (
            <option key={opt.id} value={String(opt.id)}>
              {opt.name}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
          <IconChevronDown />
        </span>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function RegionFilterPage() {
  const data = useLoaderData() as RegionData
  const [searchParams, setSearchParams] = useSearchParams()

  // State lives in URL → persists across refresh
  const provinceId = searchParams.get('province') ?? ''
  const regencyId  = searchParams.get('regency')  ?? ''
  const districtId = searchParams.get('district') ?? ''

  const selectedProvince = data.provinces.find((p) => String(p.id) === provinceId)
  const selectedRegency  = data.regencies.find((r) => String(r.id) === regencyId)
  const selectedDistrict = data.districts.find((d) => String(d.id) === districtId)

  const filteredRegencies = data.regencies.filter((r) => String(r.province_id) === provinceId)
  const filteredDistricts = data.districts.filter((d) => String(d.regency_id)  === regencyId)

  const handleProvinceChange = (v: string) => {
    const next = new URLSearchParams()
    if (v) next.set('province', v)
    setSearchParams(next, { replace: true })
  }

  const handleRegencyChange = (v: string) => {
    const next = new URLSearchParams({ province: provinceId })
    if (v) next.set('regency', v)
    setSearchParams(next, { replace: true })
  }

  const handleDistrictChange = (v: string) => {
    const next = new URLSearchParams({ province: provinceId, regency: regencyId })
    if (v) next.set('district', v)
    setSearchParams(next, { replace: true })
  }

  const handleReset = () => setSearchParams({}, { replace: true })

  const crumbs = [
    { label: 'Indonesia' },
    ...(selectedProvince ? [{ label: selectedProvince.name }] : []),
    ...(selectedRegency  ? [{ label: selectedRegency.name  }] : []),
    ...(selectedDistrict ? [{ label: selectedDistrict.name }] : []),
  ]

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">

      {/* ── Sidebar ── */}
      <aside className="w-72 shrink-0 border-r border-slate-200 bg-white flex flex-col shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
            <IconGlobe />
          </div>
          <span className="text-sm font-semibold text-slate-800 tracking-tight">
            Frontend Assessment
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-5 px-6 py-6 flex-1 overflow-y-auto">
          <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            Filter Wilayah
          </p>

          <Combobox
            name="province"
            label="Provinsi"
            icon={<IconProvince />}
            options={data.provinces}
            value={provinceId}
            onChange={handleProvinceChange}
          />

          <Combobox
            name="regency"
            label="Kota/Kabupaten"
            icon={<IconRegency />}
            options={filteredRegencies}
            value={regencyId}
            onChange={handleRegencyChange}
            disabled={!provinceId}
            placeholder="Pilih Kota/Kabupaten"
          />

          <Combobox
            name="district"
            label="Kecamatan"
            icon={<IconDistrict />}
            options={filteredDistricts}
            value={districtId}
            onChange={handleDistrictChange}
            disabled={!regencyId}
            placeholder="Pilih Kecamatan"
          />
        </div>

        {/* Reset */}
        <div className="px-6 pb-6 shrink-0">
          <button
            onClick={handleReset}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-500 bg-white py-2.5 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-50 active:scale-[0.98]"
          >
            <IconReset />
            RESET
          </button>
        </div>
      </aside>

      {/* ── Right Panel ── */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Breadcrumb */}
        <header className="border-b border-slate-200 bg-white px-8 py-4 shrink-0">
          <nav aria-label="breadcrumb" className="breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm">
              {crumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-1">
                  {i > 0 && <span className="text-slate-300"><IconChevronRight /></span>}
                  <span className={
                    i === crumbs.length - 1 && i > 0
                      ? 'font-semibold text-blue-600'
                      : 'font-medium text-slate-400'
                  }>
                    {crumb.label}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {/* Main content */}
        <main className="flex flex-1 items-center justify-center overflow-y-auto px-12 py-16">
          {!selectedProvince ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-200">
                <IconEmpty />
              </div>
              <p className="text-sm text-slate-400 font-medium">Pilih provinsi untuk memulai</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-8 w-full max-w-md text-center">
              <div>
                <p className="mb-2 text-[10px] font-bold tracking-widest text-blue-400 uppercase">Provinsi</p>
                <h1 className="text-6xl font-black text-slate-900 leading-none tracking-tight">
                  {selectedProvince.name}
                </h1>
              </div>

              {selectedRegency && (
                <>
                  <span className="text-slate-300"><IconArrowDown /></span>
                  <div>
                    <p className="mb-2 text-[10px] font-bold tracking-widest text-blue-400 uppercase">Kota / Kabupaten</p>
                    <h2 className="text-6xl font-black text-slate-900 leading-none tracking-tight">
                      {selectedRegency.name}
                    </h2>
                  </div>
                </>
              )}

              {selectedDistrict && (
                <>
                  <span className="text-slate-300"><IconArrowDown /></span>
                  <div>
                    <p className="mb-2 text-[10px] font-bold tracking-widest text-blue-400 uppercase">Kecamatan</p>
                    <h3 className="text-6xl font-black text-slate-900 leading-none tracking-tight">
                      {selectedDistrict.name}
                    </h3>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

// ─── Router ───────────────────────────────────────────────────────────────────

const router = createBrowserRouter([
  {
    path: '/',
    element: <RegionFilterPage />,
    loader,
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
