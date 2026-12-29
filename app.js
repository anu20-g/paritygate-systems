// ParityGate Systems — Real 32-bit Unsigned Arithmetic vs. B_safe Predicate Simulator
(function () {
  const trInput = document.getElementById("inp-tr");
  const heInput = document.getElementById("inp-he");
  const chInput = document.getElementById("inp-ch");
  const evalBtn = document.getElementById("btn-eval");
  const naiveOut = document.getElementById("naive-out");
  const bsafeOut = document.getElementById("bsafe-out");

  if (!trInput || !heInput || !chInput || !naiveOut || !bsafeOut) return;

  const U32_MOD = 0x100000000; // 2^32

  function toUint32(n) {
    return (Number(n) >>> 0);
  }

  function evaluateGate() {
    const rawTR = Number(trInput.value);
    const rawHE = Number(heInput.value);
    const rawCH = Number(chInput.value);

    const uTR = toUint32(rawTR);
    const uHE = toUint32(rawHE);
    const uCH = toUint32(rawCH);

    // 1. Naive unsigned subtraction check: T_R <= (uint32)(C_H - H_E)
    const diffU32 = (uCH - uHE) >>> 0;
    const underflowed = uHE > uCH;
    const naiveAllows = uTR <= diffU32;

    // Ground truth mathematical containment: 0 <= rawTR and rawTR + rawHE <= rawCH
    const actuallySafe = rawTR >= 0 && rawHE >= 0 && rawCH >= 0 && (rawTR + rawHE <= rawCH);
    const naiveBypassed = naiveAllows && !actuallySafe;

    // 2. ParityGate B_safe carry-guarded addition predicate
    const signOK = rawTR >= 0 && rawHE >= 0 && rawCH >= 0;
    const sumFull = uTR + uHE;
    const carryOvf = sumFull >= U32_MOD;
    const bsafeAllows = signOK && !carryOvf && sumFull <= uCH;

    naiveOut.innerHTML = `
      <span class="result-badge ${naiveBypassed ? "badge-fail" : (naiveAllows === actuallySafe ? "badge-pass" : "badge-warn")}">
        Naive Unsigned Sub: ${naiveAllows ? "ALLOW WRITE" : "BLOCK WRITE"}
      </span>
      <div class="mono" style="font-size:12px; margin-bottom:8px;">
        Check: T_R &lt;= uint32(C_H - H_E)
      </div>
      <div class="mono" style="font-size:12px; color:#55534d; line-height:1.55;">
        uint32(T_R) = ${uTR}<br>
        uint32(C_H - H_E) = ${diffU32} ${underflowed ? '<strong style="color:#b83a24;">(UNDERFLOW WRAPPED)</strong>' : ""}<br>
        Ground Truth Safe = ${actuallySafe ? "YES" : "NO"}<br>
        Outcome = ${naiveBypassed ? '<strong style="color:#b83a24;">SILENT CONTAINMENT BYPASS</strong>' : "Matched mathematical bound"}
      </div>
    `;

    bsafeOut.innerHTML = `
      <span class="result-badge ${bsafeAllows ? "badge-pass" : "badge-fail"}">
        ParityGate B_safe: ${bsafeAllows ? "ALLOW COMMIT" : "ASSERT INTERLOCK (HALT)"}
      </span>
      <div class="mono" style="font-size:12px; margin-bottom:8px;">
        Check: (T_R &gt;= 0) &amp;&amp; (!c_ovf) &amp;&amp; (T_R + H_E &lt;= C_H)
      </div>
      <div class="mono" style="font-size:12px; color:#55534d; line-height:1.55;">
        Sign Valid (T_R &gt;= 0) = ${signOK}<br>
        Carry Overflow (c_ovf) = ${carryOvf ? '<strong style="color:#b83a24;">1 (OVERFLOW)</strong>' : "0"}<br>
        Exact Sum (T_R + H_E) = ${rawTR + rawHE} vs C_H = ${rawCH}<br>
        Outcome = <strong style="color:#1f5e3b;">${bsafeAllows === actuallySafe ? "EXACT MATCH — ZERO BYPASS" : "INTERLOCKED"}</strong>
      </div>
    `;
  }

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      if (p === "valid") {
        trInput.value = 10;
        heInput.value = 64;
        chInput.value = 1024;
      } else if (p === "underflow") {
        trInput.value = 500;
        heInput.value = 2048;
        chInput.value = 1024;
      } else if (p === "overflow") {
        trInput.value = 4294967200;
        heInput.value = 200;
        chInput.value = 1024;
      } else if (p === "negative") {
        trInput.value = -12;
        heInput.value = 32;
        chInput.value = 1024;
      }
      evaluateGate();
    });
  });

  evalBtn.addEventListener("click", evaluateGate);
  [trInput, heInput, chInput].forEach((el) => el.addEventListener("input", evaluateGate));

  evaluateGate();
})();
