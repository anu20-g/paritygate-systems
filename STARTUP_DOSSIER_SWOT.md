# ParityGate Systems — Startup Registration Thesis, IP Mapping & SWOT Analysis

**Date:** 2026-12-29  
**Originating Lab:** Tewary Research & Development Lab (TRDL) — Existing MSME Reg: `UDYAM-JH-0010572` (NIC `72100`)  
**Commercialization Arm:** TRDL Intellectual Asset Corporation (TRDL-IAC)  
**Lead Inventor / CEO:** Anurag Tewary  
**Founding Chief Officers (B.Tech CSE, AI/ML):**
- **Anurag Tewary — CEO & Chief Architect:** Compiler-aware ML systems, discrete geometry, Stability Geometry (`PAT-001` filed, Cluster IV, `AT-HW-A01`)
- **Arshia Sethi — COO:** Cross-team technical operations management & working-level supervision (maintains oversight of every officer's scope, deliverables, blockers & dependencies); privacy-preserving ML, watermarking, data-centric auditing & crypto-bus assurance (`AS-HW-A01`, ATECC608B token)
- **Sarah Rastogi — CPO:** Multimodal document understanding, OCR, low-resource NLP & operational delivery (`SR-HW-A01`)
- **Saim Patel — CTO:** Graph ML, knowledge graph engineering & low-power bistable hardware control (`SP-HW-A01`)
- **Sumit Kaushal — CISO:** Security monitoring, drift detection, model hardening & industrial fault-relay defense (`SK-HW-A01`)
- **Hemant — CRO (Chief Revenue Officer):** Enterprise pilot qualification, edge-hardware commercialization & partner deployments (`HT-HW-A01`)
- **Lakshya Sharma — CRO (Chief Research Officer):** Inline hardware firewall research, LLM verification & evaluation harnesses (`LS-HW-A01`, USB-C BadUSB firewall)  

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

## 4. Product SWOT Analysis (`ParityVerify` & `ParityCore`)

| Strengths (Product) | Weaknesses (Product) |
| :--- | :--- |
| 1. **Zero wraparound bypasses & full CWE coverage:** `0/1,500` wraparound bypasses vs `1,500/1,500` in naive unsigned subtraction across `10,000` stress cases; `100.0%` detection across `1,000` NIST Juliet CWE cases (`pat003`).<br>2. **Zero-cycle valid-path overhead:** `<120`-gate parallel comparator tree imposes `0.00%` runtime CPU tax (vs `15%–42%` ASan tax or `3.125%` ARM MTE DRAM reservation).<br>3. **Drift-free geometry & elided cipher transpose:** `0.0000%` coordinate drift (`0` collisions vs `1,280` FP64 trig collisions on 3D `64×64×32` in `pat002`) and buffer-free GF-linear cipher transposition (`T-014`) eliminating swap buffers & timing skew.<br>4. **Sparse speedup & HSM-free boot:** Up to `8,855.5×` sparse $\mathcal{O}(P)$ speedup (`pat001`) plus layout-independent canonical boot verification (`T-042`) without a discrete secure element. | 1. **Bounded to discrete integer lattices & $D_4$ symmetries:** Does not generalize to non-dihedral shear, perspective warps, or adaptive unstructured meshes (`01_TAXONOMY.md`).<br>2. **Density threshold on $\mathcal{O}(P)$ extraction:** Speedup degrades on dense workloads (`P/(W·H) >= 10%`) where active-set discovery approaches sequential scan cost.<br>3. **Fixed-depth arithmetic gate scope:** $\mathcal{B}_{\text{safe}}$ / HSHIU cannot evaluate runtime ML inference policies or high-dimensional (>6–8 DoF) reachability inside a single clock cycle.<br>4. **Hardware determinism & bus integration constraints:** Canonical boot hashing (`T-042`) requires deterministic transitions and initialized SRAM; 64-bit RTL bus clamping enforces `addr[2:0] == 0` alignment and LSU/DMA RTL integration. |

| Opportunities (Product) | Threats (Product) |
| :--- | :--- |
| 1. **Mandatory PQC Transition (2026–2030):** NIST FIPS 203/204/205 and CNSA 2.0 drive demand for lightweight, side-channel-resistant PQC cores and kernel equivalence verification (`T-101`).<br>2. **Deterministic Safety & Firmware Mandates:** EU Cyber Resilience Act (CRA), ISO 26262, DO-254, and defense secure-boot rules require memory safety and OTA state attestation (`T-042`).<br>3. **RISC-V & Custom SoC Ecosystem:** Open/sovereign silicon teams need drop-in, binary-compatible memory-bus interlock RTL (`hshiu_memory_bus_interlock.v`) without proprietary HSM lock-in.<br>4. **Constrained Edge / IoT Nodes:** Devices without discrete TPM/secure elements need sub-microsecond canonical boot checks and bit-slice power-gated ALUs. | 1. **Native Hardware Memory-Safety Alternatives:** CHERI capability architectures, ARM MTE, and hardened RISC-V PMP/ePMP gaining direct silicon adoption.<br>2. **Certified Incumbent IP:** PQShield, Rambus, Thales, and Infineon offer drop-in FIPS 140-3 and Common Criteria certified PQC/HSM IP blocks.<br>3. **Memory-Safe Software Migration:** Broader adoption of Rust and formal verification compilers reduces greenfield urgency for retrofit C/C++ memory-bus interlocks.<br>4. **Physical Fault-Injection Arms Race:** EMFI and laser glitching target comparator clock/voltage rails outside purely logical carry-out bounds. |
