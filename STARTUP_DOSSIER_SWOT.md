# ParityGate Systems — Startup Registration Thesis, IP Mapping & SWOT Analysis

**Date:** 2026-12-29  
**Originating Lab:** Tewary Research & Development Lab (TRDL) — Existing MSME Reg: `UDYAM-JH-0010572` (NIC `72100`)  
**Commercialization Arm:** TRDL Intellectual Asset Corporation (TRDL-IAC)  
**Lead Inventor / CEO:** Anurag Tewary  
**Founding Chief Officers (B.Tech CSE, AI/ML):**
- **Anurag Tewary — CEO & Chief Architect:** Compiler-aware ML systems, discrete geometry, Stability Geometry (`PAT-001` filed, Cluster IV, `AT-HW-A01`)
- **Saim Patel — CTO:** Graph ML, knowledge graph engineering & low-power bistable hardware control (`SP-HW-A01`)
- **Arshia Sethi — CPO:** Privacy-preserving ML, watermarking, data-centric auditing & crypto-bus productization (`AS-HW-A01`, ATECC608B token)
- **Sumit Kaushal — CISO:** Security monitoring, drift detection, model hardening & industrial fault-relay defense (`SK-HW-A01`)
- **Laksh Sharma — COO:** Inline hardware firewall operations, verification & evaluation harnesses (`LS-HW-A01`, USB-C BadUSB firewall)
- **Sarah Rastogi — CSO:** Multimodal document understanding, OCR, low-resource NLP & optical encoder strategy (`SR-HW-A01`)
- **Hemant Thakur — CRO:** Edge perception, computer vision & dual-stage analog wakeup gates (`HT-HW-A01`)  

**Domain:** Deterministic Post-Quantum Cryptography (PQC) & Hardware Root-of-Trust Security  

---

## 1. Entity Registration Strategy (MSME vs. New Startup)

From `TRDL_OFFICIAL_WEBSITE/index.html`, TRDL is **already registered under MSME Udyam (`UDYAM-JH-0010572`, NIC `72100`)**.

- **If the application form accepts an existing MSME / proprietorship:** You can apply immediately using `UDYAM-JH-0010572` (or register a dedicated product-line Udyam sole proprietorship if separating commercial operations, though one PAN maps to one Udyam registration in India — verify PAN linkage before attempting a second Udyam filing).
- **If the application / grant requires an incorporated Startup (DPIIT Startup India):** Sole proprietorships are **ineligible** for DPIIT Startup India recognition. To unlock DPIIT recognition (80% patent fee rebate, fast-track patent examination, Section 80-IAC 3-year tax holiday, Startup India Seed Fund, and institutional equity/grant eligibility), incorporate **ParityGate Systems Private Limited** (or LLP) via MCA, obtain DPIIT Startup India recognition, register the new entity's own Udyam MSME certificate (stackable with DPIIT), and execute a field-of-use **Cluster IV IP License** from TRDL / TRDL-IAC.

---

## 2. The Startup Concept: ParityGate Systems

### One-Line Thesis
**Deterministic, carry-safe cryptographic hardware IP and firmware-verification tooling for Post-Quantum Cryptography (PQC) migration and critical embedded root-of-trust.**

### Why This Wedge (Instead of Generic "Quantum Security" Claims)
Most early-stage quantum security pitches either claim unbuilt optical QKD hardware or wrap open-source `liboqs` in a dashboard. ParityGate leads with **buildable, mathematically verifiable software/RTL primitives** rooted directly in TRDL's empirically benchmarked mechanisms (`pat001`, `pat002`, `pat003`) and Tier-A / Cluster IV specifications:

1. **Product Wedge 1 — `ParityVerify` (Immediate Software / CI / Boot SDK, 60-day build):**
   - **Canonical State-Hash Firmware Verifier (`T-042` / `PAT-096`):** Layout-independent serialization and verification of firmware images at boot without requiring a discrete secure element.
   - **Subtraction-Safe Boundary Guard (`pat003` $\mathcal{B}_{\text{safe}}$):** Pre-execution carry-guarded bounds predicate eliminating unsigned integer wraparound bypasses (`T_R <= C_H - H_E` failure mode) in C/Rust/RTL crypto buffers.
   - **Canonical Equivalence Checker (`T-101`):** Proves optimized PQC/cipher kernel rewrites match reference implementations across odd dimensions and boundary cases.
2. **Product Wedge 2 — `ParityCore` (FPGA / RISC-V IP Core, 3–9 months):**
   - **Buffer-Free Cipher & NTT State Transposition (`T-014`):** Galois-field-linear index automorphism eliding temporary transposition buffers and data-dependent swap timing in cipher rounds.
   - **Constant-Power Parity ALU & Lattice Accelerator (`PAT-090`, `PAT-093`):** Integer-only discrete $D_4$ parity transforms (`pat002`) and sparse $\mathcal{O}(P)$ active-set scheduling (`pat001`) paired with parallel $\mathcal{B}_{\text{safe}}$ write-enable suppression.
   - **Asynchronous Isolation Interlock (`PAT-107`):** Hardware comparator-triggered clock-gating and key-register zeroization on boundary excursions.
3. **Product Wedge 3 — `SolitonLink` (R&D Horizon — Hybrid QKD/PQC Optical Gateway):**
   - **Topological Optical Interconnect & Key Exchange (`PAT-098`, `PAT-105`):** Explicitly positioned as **Phase 2 R&D** pending optical bench prototyping (never misrepresented as shipping hardware).

---

## 3. IP & Empirical Provenance (Zero-Mock Ledger)

### Verified Host Benchmarks (`Intel64 Family 6 Model 183 Stepping 1`, Windows 10, Python 3.9.7)
- **`pat001_empirical_host_benchmarks.json` ($\mathcal{O}(P)$ Sparse Extraction):** At `N=1024` (`1,048,576` cells, `P=25` active), dense scan = `69.144 ms`, sparse op = `0.00781 ms` (**`8,855.5×` speedup**).
- **`pat002_empirical_host_benchmarks.json` ($D_4$ Integer Parity):** `0` collisions and `0.00%` coordinate drift across `8×8` through `128×128` 2D tiles and `64×64×32` (`131,072` voxels) 3D volume (`3.04×–5.47×` faster than FP64 trig, which suffered `1,280` truncation collisions on the 3D volume).
- **`pat003_empirical_host_benchmarks.json` ($\mathcal{B}_{\text{safe}}$ Carry-Guarded Interlock):** Across `10,000` stress cases (`5,000` valid, `2,000` negative pointer, `1,500` upper overflow, `1,500` oversized wraparound attacks), naive unsigned subtraction bypassed `1,500/1,500` wraparound attacks (`70.0%` detection), whereas $\mathcal{B}_{\text{safe}}$ bypassed **`0` (`100.0%` detection)** in `2.669 ms` total host eval.

### Honest Patent Status
- **Filed:** `PAT-001` (`Ref: SU/IPRC/2026/TRDL/001` via CACIP, Shoolini University).
- **Drafted Rev 2 Specifications (Pending Prior-Art Search, Domain Benchmarks & Filing):** `PAT-090`, `PAT-093`, `PAT-096`, `PAT-098`, `PAT-105`, `PAT-107` (12-claim § 112 trees).
- **Tier-A Low-Prior-Art Candidates (`patent_catalogue_v2/03_TIER_A.md`):** `T-014` (Moderate PA risk), `T-042` (Moderate PA risk, shortlisted for provisional), `T-079` (Moderate PA risk), `T-101` (Low-to-Moderate PA risk, shortlisted for provisional).

---

## 4. Honest SWOT Analysis

| Strengths (Internal) | Weaknesses (Internal) |
| :--- | :--- |
| 1. **Empirically benchmarked core primitives** (`pat001/002/003`) already executed on real hardware with reproducible JSON logs (`0/10,000` $\mathcal{B}_{\text{safe}}$ bypasses, `0.00%` $D_4$ drift).<br>2. **Substantial patent preparation:** `PAT-001` already filed (`SU/IPRC/2026/TRDL/001`) + 12-claim Rev 2 specs (`PAT-090/093/096/107`) + clean prior-art triage (`patent_catalogue_v2` Tier A).<br>3. **Existing MSME registration (`UDYAM-JH-0010572`)** enables immediate participation in MSME/tender/ecosystem tracks.<br>4. **Low-capex software/RTL wedge** (`T-042` firmware verifier + $\mathcal{B}_{\text{safe}}$ static/RTL analyzer) requires zero fab spend to ship MVP. | 1. **Domain-specific PQC/silicon benchmarks pending:** `PAT-090`, `PAT-093`, `PAT-096`, `PAT-107` explicitly note dedicated domain/HIL simulations are not yet executed.<br>2. **Cluster IV patents unfiled:** Only `PAT-001` is formally filed; Cluster IV and Tier-A claims still require formal prior-art search + provisional/PCT filing.<br>3. **Zero commercial revenue / pilot customers** and early-stage founding team balancing undergraduate academics with commercial execution.<br>4. **Sole proprietorship limitation:** `UDYAM-JH-0010572` cannot obtain DPIIT Startup India recognition or institutional equity without incorporating a Pvt Ltd / LLP. |

| Opportunities (External) | Threats (External) |
| :--- | :--- |
| 1. **Mandatory PQC Transition (2025–2030):** NIST FIPS 203/204/205 and US CNSA 2.0 + Indian critical-infrastructure/banking modernization force hardware & firmware upgrades.<br>2. **Firmware & Memory-Safety Regulation:** EU Cyber Resilience Act (CRA), FDA SaMD, and defense secure-boot mandates create direct demand for `T-042` + $\mathcal{B}_{\text{safe}}$ proof artifacts.<br>3. **RISC-V & Sovereign Silicon Push (India):** India Semiconductor Mission / C-DAC / DRDO iDEX programs actively fund indigenous RTL IP cores and root-of-trust blocks.<br>4. **Defensive Publication Leverage:** Publishing `T-106` (zero-drift protocol) builds standards credibility while filing `T-014`/`T-042`/`T-101`. | 1. **Crowded PQC & HSM Incumbents:** PQShield, SandboxAQ, Rambus, Thales, and Infineon have certified FIPS 140-3 / Common Criteria silicon and distribution.<br>2. **Prior-Art Overlap Risk (§ 103):** Constant-time/bitsliced AES (`T-014`), dm-verity/measured boot (`T-042`), and lattice accelerators (`PAT-093`) face dense academic/patent art unless claims stay narrowly anchored to the specific mathematical deltas.<br>3. **Long Enterprise/Defense Sales Cycles:** Hardware IP qualification takes 12–24 months if not paired with an immediate software/verification SDK.<br>4. **Credibility Risk from Over-Claiming:** Pitching unbuilt optical QKD (`PAT-098`/`PAT-105`) or inflated TAMs to technical evaluators causes immediate rejection. |
