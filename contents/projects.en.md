### Selected projects

#### 1) Ranking feature extraction operatorization

**Context**: ~10k-line framework, low readability, one feature = one week; hardcoded logic, error-prone; not reusable; 0% test coverage → frequent production incidents.

**Work**: Operatorized **371 features** (~9538 lines after refactor); data-driven tests → **80.79%** coverage; jemalloc, removing smart pointers, etc. to match pre-refactor latency.

**Outcome**: Reusable, configurable, testable; extraction logic reused across recsys and laid groundwork for online/offline unification.

---

#### 2) PredictServer: unified recommendation service

**Context**: Each module fetched profile/index and did feature extraction separately → inter-module and online/offline diff up to 2%+; feature migration by copy-paste, slow and error-prone.

**Work**: Designed and built unified service; **5 recommendation scenarios** fully onboarded; configurable field fetch, feature extraction, scoring; profile/index cache and prefetch for consistency and performance.

**Outcome**: Feature diff **<0.1%** across scenarios; one feature implementation, all scenarios; **+80%** iteration speed.

---

#### 3) Real-time plaintext sample flow & FeatureMaker

**Context**: Ciphertext sample flow hard to debug; new features required ~1 month of data; online bore baseline + experiment extraction → high latency and stability risk.

**Work**: Designed and onboarded **4 scenarios, 6 algorithm teams**; online reports plaintext profile/index to kv, offline Flink joins behavior and assembles plaintext samples; FeatureMaker for configurable tasks/formats/merge logic; offline replay reuses online extraction lib for consistency.

**Outcome**: Features iterable without waiting for data (**+70%**); 6 months offline plaintext samples for analysis and debugging.
