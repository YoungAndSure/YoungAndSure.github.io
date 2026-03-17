### Kuaishou (Aug 2024 – present) · Main App Recsys Architecture · Backend E10

**Main-feed recommendation strategy engineering (cascade & OneRec)**

- Built **online/offline strategy evaluation** for faster, reproducible effectiveness checks.
- Designed and shipped **multi-strategy parallel iteration**: **150+** algorithms/strategies in parallel with less collision and manual alignment.

---

### Tencent (Jul 2019 – Aug 2024) · Tencent News · Recsys Architecture · Backend T10

**Feature platform tech lead (2021 – Aug 2024)**

- **Iteration**: Operatorized feature extraction, configurable sampling pipeline → **+80%** experiment iteration speed.
- **Consistency**: Converged online sample fetch & feature extraction into one service; offline sample reported online → online/offline diff **<0.1%**.
- **Performance**: Arena, prefetch+cache, memory prealloc → online extraction **-47%**; offline deduped extraction **-50%**.
- **Cost**: Higher CPU utilization, deduped compute, storage replacement → **>4600** cores saved, **>80T/day** storage saved.

**Ranking module owner (2019 – 2020)**

- Drove performance, stability, and feature delivery: from “runs in lab” to “runs in production at scale.”
- Architecture upgrades: index servicization, model servicization.
