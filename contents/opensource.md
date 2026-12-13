<div class="card featured">

<h3>Huawei Ascend CANN · Operator Contribution</h3>
<div class="meta">2026 &nbsp;·&nbsp; Ascend 950PR / arch35 &nbsp;·&nbsp; CANN 9.1.0 archive acceptance baseline</div>

<p>Contributed <code>aclblasCscal</code> through <a href="https://gitcode.com/cann/ops-blas/pull/520">cann/ops-blas PR #520</a>, a complex64 in-place vector-scaling interface filling a missing device implementation on upstream master. The host side handles validation and tiling; the device side implements dual-path SIMT and register-vector kernels (including four-product Inf/NaN recovery), allocates no extra GM workspace and does not synchronize the stream. CSV-driven GTest, a CBLAS reference and an ACL Device Event timing protocol are included. The design document is in <a href="https://gitcode.com/cann/cann-ops-competitions/pull/1432">cann-ops-competitions PR #1432</a>.</p>

<div class="metrics"><div class="metric"><b>1000 / 1000</b> official accuracy and special-value cases</div><div class="metric"><b>181 / 181</b> added edge cases</div><div class="metric"><b>200 / 200</b> official performance cases</div></div>

<div class="note">PR #520 was <strong>merged into master on 2026-10-15</strong> by CANN-robot; design PR #1432 is also merged. These figures are from the Ascend 950PR / CANN 9.1.0 archive acceptance baseline and do not imply a re-test on the newer master.</div>

</div>

<div class="section-inline-title">Public repositories <span class="en">Repositories</span></div>

<div class="repo-grid">
<a class="repo" href="https://github.com/zee-920/ECG-VITA"><b>ECG-VITA</b><span>CardioMind · ECG multimodal diagnosis system and technical report</span></a>
<a class="repo" href="https://github.com/zee-920/adaptive-road-friction-preview"><b>adaptive-road-friction-preview</b><span>Cross-camera road recognition and dynamic friction preview</span></a>
<a class="repo" href="https://github.com/zee-920/hospital-ocr-report"><b>hospital-ocr-report</b><span>Qt + PaddleOCR structured report recognition prototype</span></a>
</div>

<div class="note">Forked third-party repositories are excluded so that others' work is not presented as mine. All repositories: <a href="https://github.com/zee-920?tab=repositories">GitHub Repositories →</a></div>
