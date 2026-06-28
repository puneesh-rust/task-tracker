/**
 * FilterBar — reusable filter pills + sort dropdown.
 * Props: filter, setFilter, sort, setSort
 */

const FILTERS = ["all", "active", "done"];
const SORTS = [
  { value: "newest",     label: "Newest first" },
  { value: "oldest",     label: "Oldest first" },
  { value: "alpha",      label: "A → Z" },
  { value: "alpha-desc", label: "Z → A" },
];

const FilterBar = ({ filter, setFilter, sort, setSort }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>

    {/* Filter pills */}
    <div style={{ display: "flex", gap: 4 }}>
      {FILTERS.map((f) => {
        const active = filter === f;
        return (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontFamily: "inherit",
              fontSize: 12,
              fontWeight: 500,
              padding: "5px 14px",
              borderRadius: 99,
              cursor: "pointer",
              transition: "all 0.15s",
              background: active ? "rgba(124,110,255,0.15)" : "transparent",
              border: active ? "1px solid rgba(124,110,255,0.5)" : "1px solid rgba(255,255,255,0.08)",
              color: active ? "#B8AEFF" : "#6A6A6A",
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        );
      })}
    </div>

    {/* Sort dropdown */}
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      style={{
        fontFamily: "inherit",
        fontSize: 12,
        fontWeight: 500,
        padding: "5px 10px",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.04)",
        color: "#6A6A6A",
        cursor: "pointer",
        outline: "none",
        appearance: "none",
        WebkitAppearance: "none",
        paddingRight: 28,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236A6A6A' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 9px center",
      }}
    >
      {SORTS.map((s) => (
        <option key={s.value} value={s.value} style={{ background: "#1A1A2E", color: "#F5F5F3" }}>
          {s.label}
        </option>
      ))}
    </select>

  </div>
);

export default FilterBar;