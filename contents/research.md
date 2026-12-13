<div class="note"><b>National Undergraduate Innovation Training Program</b> — "Cardiovascular Disease Early-Warning Model Integrating ECG and Multimodal Clinical Data" · Principal Investigator · Advisor: Guanyu Yang · Aug 2025 – present. The ongoing main line is a clinical multimodal long-sequence monitoring model, studying joint representation of long-term ECG waveforms and clinical text for dynamic risk assessment. CardioMind and 12-lead ECG reconstruction below are two completed stage results of this program.</div>

<div class="card featured">

<h3>CardioMind · Interpretable, Zero-Shot, Multi-Disease ECG Diagnosis <span class="badge">Stage Result 1</span></h3>
<div class="meta">Aug 2025 – Jul 2026 &nbsp;·&nbsp; National Undergraduate Innovation Training Program &nbsp;·&nbsp; Principal Investigator &nbsp;·&nbsp; Advisor: Guanyu Yang</div>

<p><b>Problem.</b> Most AI-ECG systems are closed-set black-box classifiers: they output a label but give neither lead-level evidence nor guideline support, and rarely cover opportunistic screening for structural heart disease or non-cardiac conditions. I wanted a prototype in which <em>every conclusion can be traced</em>.</p>

<p><b>Approach.</b> An xResNet1d-101 encodes 12-lead waveforms and Bio_ClinicalBERT encodes disease text; a 7-layer cross-modal query network aligns them in a 768-dim shared semantic space, so adding a disease only requires adding a text description. Attention is mapped back to lead-level heatmaps. A domestic-domain adaptation that freezes the text encoder and transfers only the signal distribution yields a <b>7.9M-parameter</b> VITA encoder (about 1/11 the size of mainstream foundations). On top of it, an echo module (10 structural heart diseases + LVEF regression) and a non-cardiac module (14 diseases) are orchestrated by an <b>81-card guideline knowledge base with page-level citations and an RAG-LLM reliability hub</b>, enforcing per-claim citations, multi-turn follow-up and field-wise reliability gating. The three microservices are decoupled; a single ECG takes about <b>1.2 s</b> end to end.</p>

<div class="metrics">
<div class="metric"><b>0.891</b> PTB-XL superclass linear-evaluation AUROC (ST-MEM 0.882 / ECG-FM 0.878 / KED 0.885)</div>
<div class="metric"><b>0.738 → 0.788</b> ICBEB held-out set after domestic-domain adaptation</div>
<div class="metric"><b>0.946 / 0.930</b> Chapman / CSN zero-shot AUROC</div>
<div class="metric"><b>0.802 / 0.814</b> Jiangsu Province People's Hospital cohort, 1600+1002 cases: SHD / low-LVEF</div>
</div>

<div class="tags"><span class="tag">PyTorch</span><span class="tag">xResNet1d-101</span><span class="tag">Bio_ClinicalBERT</span><span class="tag">Cross-modal Attention</span><span class="tag">Zero-shot / Open-vocabulary</span><span class="tag">Domain Adaptation</span><span class="tag">RAG / LLM</span><span class="tag">FastAPI microservices</span><span class="tag">React + Vite</span></div>

<div class="links"><a href="https://github.com/zee-920/ECG-VITA">Repository &amp; README →</a><a href="https://github.com/zee-920/ECG-VITA/blob/main/%E6%85%A7%E5%BF%83CardioMind_%E9%A1%B9%E7%9B%AE%E6%8A%A5%E5%91%8A.md">Full technical report →</a></div>

<div class="note"><b>Honor:</b> 2026 National Biomedical Engineering Innovation Design Competition, Cardiovascular &amp; Cerebrovascular Group, National Second Prize. <b>Limitations:</b> on CPSC2018 it still trails the dedicated SSL foundation ST-MEM (0.922 vs 0.955); retrieval is lexical BM25 with about 55% top-1 hit rate on colloquial queries; reliability evaluation uses a small self-built set; morphology-type zero-shot is weak. These are stated openly in the README and report. System outputs are assistive hints and are <strong>not clinical diagnoses</strong>.</div>

</div>

<div class="card featured">

<h3>12-Lead ECG Reconstruction from Limited Leads via Lead Spatio-Temporal Conditions and Dual-Scale Beat Representation <span class="badge">Stage Result 2</span></h3>
<div class="meta">Aug – Nov 2026 &nbsp;·&nbsp; National Undergraduate Innovation Training Program &nbsp;·&nbsp; Team lead</div>

<p><b>Problem.</b> Wrist single-lead and six-limb devices lack the spatial view of the chest leads, while clinical diagnosis relies on the full 12-lead ECG. The goal is to reconstruct the six chest leads from visible leads and check whether pathological information survives reconstruction.</p>

<p><b>Approach.</b> Using visible R-peaks as anchors, complete cardiac cycles and local R-peak waveforms are gated and fused. A cross-beat Transformer, target-lead queries and a TCN build spatio-temporal conditions, and multi-scale FiLM guides a Res-U-Net decoder at multiple resolutions. Correlation, voltage, local differences and central RMS jointly constrain morphology, amplitude and fast changes; the reconstructor is frozen and a separate diagnostic model is trained to test pathology preservation.</p>

<div class="metrics">
<div class="metric"><b>0.7697 / 0.8075</b> Six chest leads, CPSC2018 two tasks, PCC</div>
<div class="metric"><b>0.8408</b> Weighted overall PCC, organizers' final 50-submission feedback</div>
<div class="metric"><b>142.686 μV</b> Six-chest-lead RMSE, final submission feedback</div>
<div class="metric"><b>0.8490 / 0.8504</b> Macro AUROC of diagnosis on reconstructed waveforms, 18 subclasses / 28 statements</div>
</div>

<div class="tags"><span class="tag">Cross-beat Transformer</span><span class="tag">TCN</span><span class="tag">Multi-scale FiLM</span><span class="tag">Res-U-Net</span><span class="tag">PTB-XL 17,418</span><span class="tag">CPSC2018 6,859</span><span class="tag">Patient-wise 5-fold</span></div>

<div class="note"><b>Status:</b> qualified for the national finals of the 11th National Biomedical Engineering Innovation Design Competition, Smart Wearables &amp; Sports Health track; final result to be announced. The competition report was submitted anonymously, so only the method, data and results of the work are listed here. Local evaluation and the organizers' final feedback are two different protocols and are not mixed.</div>

</div>

<div class="section-inline-title">Other research &amp; engineering <span class="en">Selected</span></div>

<div class="card plain">

<h3>Interpretable Models for Brain-Disease Diagnosis from fMRI</h3>
<div class="meta">Jiangsu Provincial Undergraduate Innovation Training Program &nbsp;·&nbsp; Core Member</div>

<p><b>Problem.</b> Multi-site resting-state fMRI suffers from site distribution shift and unstable per-subject top-K connectivity selection, which weakens cross-site generalization. <b>Approach.</b> A group-shared connectivity mask replaces per-subject selection, within a pipeline of connectome learning, multi-view graph modeling and prediction fusion, keeping both cross-site stability and connection-level interpretability.</p>

<div class="metrics">
<div class="metric"><b>16 sites × 3 seeds</b> leave-one-site-out evaluation</div>
<div class="metric"><b>+0.029</b> average AUC gain over per-subject top-K, <b>12</b> sites benefited</div>
<div class="metric"><b>1,039</b> HCP subjects, data verification and error calibration</div>
</div>

<div class="note">Participated as a core member; personal ownership and author order are intentionally left unstated. The equal-site-average AUC of 0.699 is the honest result of this multi-site task and is reported without cherry-picking.</div>

</div>

<div class="card plain">

<h3>Adaptive Road Friction Preview · Cross-Camera and Cross-Illumination Road Recognition</h3>
<div class="meta">2026 &nbsp;·&nbsp; <a href="https://github.com/zee-920/adaptive-road-friction-preview">github.com/zee-920/adaptive-road-friction-preview →</a></div>

<p><b>Problem and approach.</b> Cross-camera and day/night illumination shift plus few labeled slippery samples make road-state recognition brittle. A ConvNeXt-Tiny shared encoder does few-shot target-domain adaptation; a confidence-weighted day/night residual head, continuous optical-reference regression and a speed-aware path preview extend single-frame classification into path-level continuous warning.</p>

<div class="metrics"><div class="metric"><b>63.42% → 84.07%</b> accuracy at 50 labels/class, RoadSC + RoadSaW</div><div class="metric"><b>89.07%</b> with DINOv2 fusion</div><div class="metric"><b>73.89%</b> night slippery recall</div><div class="metric"><b>13.28 ms</b> P95, single-encoder video pipeline</div></div>

</div>
