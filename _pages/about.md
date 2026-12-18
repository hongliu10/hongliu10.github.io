---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<style>
.ri-grid{
  display:grid;
  grid-template-columns:1fr;
  gap:1.3em;
  margin:0;
}
.ri-grid .ri-item::before{
  content:"";
  display:block;
  width:28px;
  height:3px;
  background:#4a6fa5;
  border-radius:2px;
  margin-bottom:0.7em;
}
.ri-grid .ri-title{
  margin:0 0 0.45em;
  font-weight:700;
  line-height:1.3;
  color:#1f2937;
}
.ri-grid .ri-desc{
  margin:0;
  color:#64748b;
  font-size:0.95em;
  line-height:1.6;
}
.ri-grid .ri-desc > strong{ color:#334155; }

/* one link colour for the whole article; the > above keeps nested
   <strong> from overriding it on bold links */
.page__content a{ color:rgba(15,23,42,.8); }

.page__content .hero-eyebrow{
  margin:0 0 0.6em;
  font-family:Menlo,Consolas,monospace;
  font-size:0.85em;
  letter-spacing:0.06em;
  color:#8a8a8a;
}
.hero-rule{
  margin:0 0 1.1em;
  border:0;
  border-top:1px solid #e2e8f0;
  height:0;
  background:none;
}
.page__content .hero-hook{
  margin:0 0 0.9em;
  font-size:1.05em;
  font-weight:700;
  line-height:1.45;
  color:rgba(15,23,42,.88);
}
.hero-bio p{
  margin:0 0 0.8em;
  color:#64748b;
  line-height:1.65;
}
.hero-bio p:last-child{ margin-bottom:0; }
.hero-bio p > strong{ color:#334155; }
.page__content{ padding-bottom:4rem; }
.page__content h1{ margin-top:2.8em; }
@media (max-width:37.5em){
  .page__content h1{ margin-top:2.2em; }
}
.page__content h1[id="research-interests"]{
  font-size:1.15em;
  margin:2.2em 0 0.9em;
  padding-bottom:0;
  border-bottom:0;
}
.page__content .ri-grid + p{ margin-top:1.6em; }
.page__content .ri-grid + p,
.page__content .ri-grid + p + p{ color:#64748b; }
.page__content .news-scroll{
  max-height:16.5em;
  overflow-y:auto;
  padding-bottom:2.5em;
  -webkit-mask-image:linear-gradient(to bottom, #000 calc(100% - 2.5em), transparent);
          mask-image:linear-gradient(to bottom, #000 calc(100% - 2.5em), transparent);
  scrollbar-width:thin;
  scrollbar-color:#cbd5e1 transparent;
}
.page__content .news-scroll ul{ margin-bottom:0; }
.page__content .news-scroll li{
  margin-bottom:0.65em;
  color:rgba(15,23,42,.8);
  line-height:1.65;
}
.page__content .news-scroll li > strong{ color:rgba(15,23,42,.8); }
.news-date{
  font-family:Menlo,Consolas,monospace;
  font-size:0.85em;
  letter-spacing:0.02em;
  color:rgba(100,116,139,.6);
  margin-right:0.15em;
}
.page__content .news-scroll .venue,
.page__content .text-accent{ color:#c01818; font-weight:700; }
.page__content .news-scroll .venue{ white-space:nowrap; }
.page__content .text-accent a{ color:inherit; }

.page__content .ri-grid + p > strong,
.page__content .ri-grid + p + p > strong{ color:#334155; }

.page__content .paper-box-text p,
.page__content .paper-box-text li{ color:#64748b; }
.page__content .paper-box-text a{ color:#0f172a; }
.page__content .paper-box-text p:first-child a{ font-weight:600; }
.page__content .paper-box-text p > strong,
.page__content .paper-box-text li > strong{ color:#0f172a; font-weight:600; }
.page__content .paper-box .paper-box-image img{
  aspect-ratio:16 / 9;
  object-fit:contain;
  background:#fff;
  padding:6px;
  box-sizing:border-box;
}
.page__content .paper-box-image > div{
  position:relative;
  width:100%;
  max-width:400px;
}
.page__content .paper-box-image .image-popup{
  display:block;
  border-radius:10px;
  cursor:zoom-in;
}
.page__content .paper-box-image .image-popup img{
  display:block;
  padding:0;
  border:1px solid #e5e5e5;
  border-radius:inherit;
  box-shadow:none;
}
.page__content .paper-box-image .image-popup:hover img{ border-color:#a3a3a3; }
.page__content .paper-box-image .image-popup:focus-visible{
  outline:2px solid #555;
  outline-offset:3px;
}
.page__content .pub-note{ margin:0; color:#64748b; }
.page__content .paper-box{ padding:1.5em 0; scroll-margin-top:4rem; }
.page__content .paper-box .badge{
  position:absolute;
  top:0;
  left:0.65rem;
  transform:translateY(-25%);
  z-index:1;
  pointer-events:none;
  margin:0;
  padding:0.1em 0.6em;
  border-radius:4px;
  font-size:0.72rem;
  line-height:1.5;
  white-space:nowrap;
}
@media (min-width:48em){
  .page__content .paper-box .paper-box-image{ max-width:30%; }
  .page__content .paper-box .paper-box-text{ max-width:70%; }
}

.page__content .experience-grid{ display:grid; gap:0.95rem; }
.page__content .experience-card{
  display:flex;
  gap:1rem;
  padding:1rem;
  border:1px solid #e5eaf0;
  border-left:4px solid #d9e5f4;
  border-radius:16px;
  background:#fff;
  box-shadow:0 10px 26px rgba(24,42,70,.06);
}
.page__content .experience-card.edu-card{ align-items:center; padding:0.8rem 1rem; }
.page__content .edu-card .company-logo{ width:64px; height:64px; padding:0.45rem; border-radius:12px; }
.page__content .edu-card .company-logo img{ max-width:52px; max-height:52px; }
.page__content .experience-card.highlight{
  border-left-color:#4a6fa5;
  background:linear-gradient(90deg,#f7fbff 0%,#fff 38%);
}
.page__content .company-logo{
  display:flex;
  flex:0 0 auto;
  align-items:center;
  justify-content:center;
  width:92px;
  height:92px;
  padding:0.7rem;
  box-sizing:border-box;
  border:1px solid #edf1f6;
  border-radius:14px;
  background:#fff;
}
.page__content .company-logo img{ max-width:76px; max-height:64px; object-fit:contain; }
.page__content .experience-content{ flex:1 1 auto; min-width:0; }
.page__content .experience-header{
  display:flex;
  gap:0.75rem;
  justify-content:space-between;
  align-items:flex-start;
}
.page__content .experience-company{ color:#0f172a; font-weight:800; }
.page__content .experience-role{ color:#64748b; font-size:0.9rem; }
.page__content .experience-date{ color:#94a3b8; font-size:0.82rem; font-weight:700; white-space:nowrap; }
.page__content .experience-content ul{ margin:0.62rem 0 0; padding-left:1.1rem; }
.page__content .experience-content li{ margin-bottom:0.28rem; color:#64748b; font-size:0.92rem; line-height:1.45; }
@media (max-width:37.5em){
  .page__content .experience-card,
  .page__content .experience-header{ display:block; }
  .page__content .company-logo{ margin-bottom:0.75rem; }
}

.page__content .skills-wrap{ container:skills / inline-size; }
.page__content .skills-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:0.95rem;
}
@container skills (min-width:52rem){
  .page__content .skills-grid{ grid-template-columns:repeat(4,minmax(0,1fr)); }
}
@container skills (max-width:28rem){
  .page__content .skills-grid{ grid-template-columns:1fr; }
}
.page__content .skill-card{
  padding:1rem 1.1rem 1.1rem;
  border:1px solid #e5eaf0;
  border-radius:16px;
  background:#fff;
  box-shadow:0 10px 26px rgba(24,42,70,.06);
}
.page__content .skill-label{
  margin-bottom:0.6rem;
  font-family:Menlo,Consolas,monospace;
  font-size:0.74rem;
  letter-spacing:0.02em;
  color:#8a8a8a;
}
.page__content .skill-text{ color:#334155; font-size:0.88rem; line-height:1.6; }

.page__content .contact-wrap{ container:contact / inline-size; }
.page__content .contact-grid{ display:grid; gap:1.2rem 2rem; }
@container contact (min-width:40rem){
  .page__content .contact-grid{ grid-template-columns:minmax(0,1fr) minmax(0,1fr); align-items:start; }
}
.page__content .contact-intro{ margin:0 0 0.9rem; color:#64748b; line-height:1.65; }
.page__content .contact-links{ margin:0; padding:0; list-style:none; }
.page__content .contact-links li{ margin:0 0 0.45rem; }
.page__content .contact-links i{ margin-right:0.45rem; color:#64748b; }
.page__content .contact-card{
  padding:1rem 1.2rem;
  border:1px solid #e5eaf0;
  border-radius:16px;
  background:#f8fafc;
}
.page__content .contact-card-title{ margin:0 0 0.45rem; font-weight:700; color:#1f2937; }
.page__content .contact-card p{ margin:0 0 0.6rem; color:#64748b; font-size:0.92rem; line-height:1.6; }
.page__content .contact-card ul{ margin:0; padding-left:1.1rem; }
.page__content .contact-card li{ margin-bottom:0.25rem; color:#334155; font-size:0.92rem; }
</style>

<span class='anchor' id='about-me'></span>

<p class="hero-eyebrow">LLM Inference Optimization Expert · Tencent Hy</p>

<p class="hero-hook">I optimize large models for faster inference at production scale.</p>

<hr class="hero-rule">

<div class="hero-bio" markdown="1">

Hi, I am **Hong Liu**. I am an **LLM Inference Optimization Expert** in the **Hy AI Infra** Department at [**Tencent**](https://www.tencent.com/en-us/), working on model compression and inference acceleration. Previously, I worked on LLM/AIGC acceleration across cloud and on-device platforms at **ByteDance**. I received my bachelor's degree from UESTC and my master's from Tsinghua University.

My work focuses on efficient deployment of large models, especially through **low-bit quantization, speculative decoding, and sparse attention**. I am a core contributor to [AngelSlim](https://github.com/Tencent/AngelSlim), an open-source model compression toolkit, and [AngelSpec](https://github.com/Tencent/AngelSpec), a production-grade, large-scale training framework for speculative decoding.
</div>
# Research Interests

<div class="ri-grid">
  <div class="ri-item">
    <p class="ri-title">Model Compression</p>
    <p class="ri-desc"><strong>Low-bit PTQ, QAT, and distillation</strong> for LLMs and VLMs, covering weights, activations, KV cache, and attention. Token sparsity and pruning for MLLMs. Quantization, cache optimization, and sparse attention for AIGC models.</p>
  </div>
  <div class="ri-item">
    <p class="ri-title">Speculative Decoding</p>
    <p class="ri-desc">Drafter <strong>architecture design and optimization</strong>, from multi-token prediction (MTP) to Block Parallel Speculative Decoding, targeting long-context serving and high-concurrency workloads. Drafter <strong>training</strong>, with production-grade frameworks that scale to large models and long contexts.</p>
  </div>
  <div class="ri-item">
    <p class="ri-title">Efficient Architectures</p>
    <p class="ri-desc"><strong>Sparse attention and kernel co-design</strong> for long-context inference. Lightweight model design, training, and optimization for both cloud serving and on-device deployment.</p>
  </div>
</div>

At Tencent, I work on model compression, speculative decoding, and software-hardware co-optimization for the **Hy** model family — **Hy3**, **Hy4**, and **Hy4 flash** — cutting serving cost and latency in production. I designed [**DFly2**](https://arxiv.org/abs/2611.34776), the built-in drafter in the Hy4 series, and built [**AngelSpec**](https://github.com/Tencent/AngelSpec), the large-scale training framework behind it.

My academic work spans AAAI, ICLR, DAC, and IEEE TCSVT, with a focus on practical efficiency methods that transfer from papers to production systems.

# 🔥 News

<div class="news-scroll" markdown="1">

- <span class="news-date">[26/12]</span> [**GroupIndex**](https://openreview.net/forum?id=xXjBJrb3pJ), a learned surrogate indexer for million-token DSA prefill, is accepted by <span class="venue">ICLR 2027</span>.
- <span class="news-date">[26/12]</span> [**D-cut**](https://arxiv.org/abs/2607.14647), adaptive verification depth pruning for batched speculative decoding, is accepted by <span class="venue">ICLR 2027</span>.
- <span class="news-date">[26/11]</span> [**PIVOT**](https://arxiv.org/abs/2607.24593), training-free Query-Group Indexing for DSA, is accepted by <span class="venue">AAAI 2027</span>.
- <span class="news-date">[26/11]</span> We designed and open-sourced [**DFly2**](https://arxiv.org/abs/2611.34776), <span class="text-accent"><a href="https://huggingface.co/tencent/Hy4">Hy4</a>’s built-in drafter</span> — up to **4.2×** faster in agentic, long-context serving.
- <span class="news-date">[26/08]</span> [**FOCUS**](https://arxiv.org/abs/2608.01847), a lightweight scale-learning method for MXFP4 and NVFP4 quantization, is released.
- <span class="news-date">[26/07]</span> We open-sourced [**AngelSpec**](https://github.com/Tencent/AngelSpec) ([paper](https://arxiv.org/abs/2607.25852)), a production-grade drafter training framework, and released **Hy3**'s [**MTP**](https://huggingface.co/tencent/Hy3) and [**DFly**](https://huggingface.co/AngelSlim/Hy3-DFly-Block8) drafters.
- <span class="news-date">[26/07]</span> [**CoSA**](https://arxiv.org/abs/2607.25291), proxy-kernel co-designed sparse attention, is released — up to **2.53×** faster prefill at 128K.
- <span class="news-date">[26/07]</span> We supported DFlash for [**HunyuanOCR-1.5**](https://arxiv.org/abs/2607.04884) — up to **2.14×** faster OCR decoding in vLLM.
- <span class="news-date">[26/06]</span> [**IDPruner**](https://arxiv.org/abs/2602.13315) and [**SA-MAP**](https://doi.org/10.20944/preprints202606.0741.v1), token compression for vision and speech LLMs, are released.
- <span class="news-date">[26/05]</span> We supported 2-bit QAT with distillation for the [**Hy-MT2**](https://arxiv.org/abs/2605.22064) translation models.
- <span class="news-date">[25/08]</span> [**ERTACache**](https://arxiv.org/abs/2508.21091), a cache-reuse method for diffusion inference, is accepted by <span class="venue">ICLR 2026</span>.

</div>

# 📝 Selected Publications

The full list is available on my [Google Scholar]({{ site.author.googlescholar }}).
{: .pub-note}

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/dfly2.svg" title="DFly2: KV and index sharing">
    <img src="images/teasers/dfly2.svg" alt="View full DFly2 figure: the drafter shares the target’s KV cache and indices" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[DFly2: Turbocharging Long-Context Speculative Decoding by Sharing the Target's Sparsity](https://arxiv.org/abs/2611.34776)

**Hong Liu**, Rui Cen, Junhan Shi, Lin Niu, Runzhi Fan, Zhaojing Zhou, Haodi Lei, Jiebin Zhang, Saiyong Yang, Junqiang Zheng, Zhenghai Xue, Guanghua Yu, Jianchen Zhu

[**Code**](https://github.com/Tencent/AngelSpec)

- **TL;DR**: On Hy4 flash, DFly2 beats DFlash and DSpark across 19 benchmarks, averaging 12% and 30% faster than DSpark on long-context and agentic tasks, with up to 4.2× speedup.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">ICLR 2027</div>
  <a class="image-popup" href="images/groupindex.png" title="GroupIndex: Learned cross-query indexing">
    <img src="images/teasers/groupindex.svg" alt="View full GroupIndex figure: a learned indexer shortlists candidate keys" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[GroupIndex: Accelerating Sparse Attention via Learned Cross-Query Indexing](https://openreview.net/forum?id=xXjBJrb3pJ)

**Hong Liu**, Junhan Shi, Lin Niu, Yi Su, Yuan Cheng, Guanghua Yu, Jianchen Zhu

- **TL;DR**: A learned surrogate indexer lets each query group share one DSA prefix scan, matching the dense indexer's accuracy up to 512K, and at 1M tokens it speeds up the indexer up to 15.7× and end-to-end prefill up to 1.92×.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">AAAI 2027</div>
  <a class="image-popup" href="images/pivot.png" title="PIVOT: One shared prefix scan">
    <img src="images/teasers/pivot.svg" alt="View full PIVOT figure: nearby queries share one prefix scan" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[PIVOT: Efficient Query-Group Indexing for Token-Level Sparse Attention](https://arxiv.org/abs/2607.24593)

**Hong Liu**, Yuan Cheng, Lin Niu, Yi Su, Yufei Xue, Anmin Liu, Guanghua Yu, Jianchen Zhu

- **TL;DR**: A training-free, drop-in DSA indexer that shares one prefix scan across nearby queries, speeding up indexing by up to 4× and end-to-end inference by up to 1.6×.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/dquant.png" title="D-Quant: Driftable entropy coding for KV cache quantization">
    <img src="images/teasers/dquant.svg" alt="View full D-Quant figure: drift adjusts symbol assignments to fit a fixed bit budget per token" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[D-Quant: Driftable Entropy Coding for KV Cache Quantization](https://arxiv.org/abs/2609.19880)

Yi Su, **Hong Liu**, Guanghua Yu, Jianchen Zhu

- **TL;DR**: Entropy-codes the KV cache, with a drift mechanism that packs each token into a fixed-size bitstream for parallel dequantization, keeping near-BF16 accuracy at 2.26 bits per element with up to 7× less KV memory and 3.5× higher throughput.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/focus.png" title="FOCUS: Coupled-relaxation and dual-granularity scaling">
    <img src="images/teasers/focus.svg" alt="View full FOCUS figure: four learned sub-block scales for quantization, one stored scale per MXFP4 block" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[FOCUS: FP4 Optimization via Coupled-Relaxation and Dual-Granularity Scaling](https://arxiv.org/abs/2608.01847)

Xianglong Yan, **Hong Liu**<sup>*</sup>, Chengzhu Bao, Tianao Zhang, Guanghua Yu, Jianchen Zhu, Yulun Zhang

[**Code**](https://github.com/Tencent/AngelSlim) · **Role**: co-first author · <sup>*</sup> equal contribution

- **TL;DR**: Frees the never-stored quantization scale from the hardware format and learns it end-to-end at sub-block granularity, recovering 98.2% of FP16 accuracy on Qwen3-4B under NVFP4 with no inference overhead.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/angelspec.png" title="AngelSpec: DFly drafter architecture">
    <img src="images/teasers/angelspec.svg" alt="AngelSpec trains autoregressive MTP and block-parallel DFly drafters. View the full DFly architecture." width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[AngelSpec: Towards Real-World High Performance Inference with Speculative Decoding](https://arxiv.org/abs/2607.25852)

**Hong Liu**, Rui Cen, Junhan Shi, Guangshuo Qin, Jiebin Zhang, Tianyu Liu, Runzhi Fan, Guoliang Zhao, Ruobing Xie, Kai Zhang, Song Liu, Guanghua Yu, Jianchen Zhu

[**Code**](https://github.com/Tencent/AngelSpec) · [**Docs**](https://angelspec.readthedocs.io)

- **TL;DR**: A production-grade, large-scale training framework unifying MTP and block-parallel speculative decoding; its DFly drafter lifts accepted length by about 30% on Hy3-A21B, for a 1.98–2.40× speedup at concurrency 4–64.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">Preprint 2026</div>
  <a class="image-popup" href="images/samap.png" title="SA-MAP: Attention-guided speech token merging and pruning">
    <img src="images/teasers/samap.svg" alt="View full SA-MAP figure: merge similar neighboring speech tokens, then prune redundant tokens to preserve diversity" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[SA-MAP: Similarity-Attention Boosted Token Compression via Merging-and-Pruning for Efficient Speech LLMs](https://doi.org/10.20944/preprints202606.0741.v1)

**Hong Liu**, Rui Cen, Guanghua Yu, Jianchen Zhu

[**Code**](https://github.com/Tencent/AngelSlim/tree/SA-MAP)

- **TL;DR**: A plug-and-play token compressor for speech LLMs that merges similar adjacent tokens, then prunes for diversity, reaching 50% lossless token reduction on audio understanding and 40% on ASR with marginal WER loss.
</div>
</div>

<div class='paper-box'>
<div class='paper-box-image'><div>
  <div class="badge">ICLR 2026</div>
  <a class="image-popup" href="images/ertacache.png" title="ERTACache: Residual correction and timestep adjustment">
    <img src="images/teasers/ertacache.svg" alt="View full ERTACache figure: residual correction and timestep adjustment reduce drift during diffusion sampling" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[ERTACache: Error Rectification and Timesteps Adjustment for Efficient Diffusion](https://arxiv.org/abs/2508.21091)

Xurui Peng, Chenqian Yan, **Hong Liu**<sup>*</sup>, Rui Ma, Fangmin Chen, Xing Wang, Zhihua Wu, Songwei Liu, Mingbao Lin

**Role**: co-first author · <sup>*</sup> equal contribution

- **TL;DR**: Decomposes diffusion caching error into feature-shift and step-amplification components and rectifies both, reaching up to 2× speedup with preserved or improved visual quality, including on Wan2.1 video generation.
</div>
</div>

<div class='paper-box' id='abq-llm'>
<div class='paper-box-image'><div>
  <div class="badge">AAAI 2025</div>
  <a class="image-popup" href="images/teasers/abq-llm.svg" title="ABQ-LLM: Bit-plane multiplication for W2A8">
    <img src="images/teasers/abq-llm.svg" alt="ABQ-LLM combines 16 binary matrix products for 2-bit weights and 8-bit activations" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[ABQ-LLM: Arbitrary-Bit Quantized Inference Acceleration for Large Language Models](https://doi.org/10.1609/aaai.v39i21.34385)

Chao Zeng, Songwei Liu, Yusheng Xie, **Hong Liu**, Xiaojian Wang, Miao Wei, Shu Yang, Fangmin Chen, Xing Mei

[**Code**](https://github.com/bytedance/ABQ-LLM)

- **TL;DR**: ABQ-LLM decomposes arbitrary-bit matrix multiplications into binary products on GPU Tensor Cores, achieving a 1.6× end-to-end inference speedup over INT8 SmoothQuant on an NVIDIA A800.
</div>
</div>

<div class='paper-box' id='l-mpc'>
<div class='paper-box-image'><div>
  <div class="badge">DAC 2019</div>
  <a class="image-popup" href="images/teasers/l-mpc.svg" title="L-MPC: Multi-level prediction and correction">
    <img src="images/teasers/l-mpc.svg" alt="L-MPC selectively refines convolution outputs at higher precision" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[L-MPC: A LUT based Multi-Level Prediction-Correction Architecture for Accelerating Binary-Weight Hourglass Network](https://doi.org/10.1145/3316781.3317854)

**Hong Liu**, Leibo Liu, Wenping Zhu, Qiang Li, Huiyu Mo, Shaojun Wei

- **TL;DR**: L-MPC combines table lookups with adaptive-precision convolution to eliminate 77.4% of operations in a binary-weight hourglass network, speeding up landmark detection by 2.3×.
</div>
</div>

# 💼 Work Experiences

<div class="experience-grid">
  <div class="experience-card highlight">
    <div class="company-logo"><img src="images/logos/hunyuan.svg" alt="Tencent Hy logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Tencent · Hy AI Infra</div>
          <div class="experience-role">LLM Inference Optimization Expert</div>
        </div>
        <div class="experience-date">2025.10 - Present</div>
      </div>
      <ul>
        <li><em>Speculative decoding.</em> Designed <a href="https://arxiv.org/abs/2611.34776"><strong>DFly2</strong></a>, <span class="text-accent">Hy4’s built-in drafter</span>, and <a href="https://github.com/Tencent/AngelSpec"><strong>AngelSpec</strong></a>, a production-grade, large-scale training framework.</li>
        <li><em>Quantization.</em> Built PTQ and a lightweight QAT framework for weights, activations, and KV cache, and proposed <a href="https://arxiv.org/abs/2608.01847"><strong>FOCUS</strong></a> for FP4.</li>
        <li><em>Sparse attention.</em> Accelerated DSA-style sparse LLMs for long-context inference, including <a href="https://arxiv.org/abs/2607.24593"><strong>PIVOT</strong></a> and <a href="https://openreview.net/forum?id=xXjBJrb3pJ"><strong>GroupIndex</strong></a>.</li>
        <li><em>Delivery.</em> Shipped compression and acceleration for text, vision-language, and speech models, open-sourced in <a href="https://github.com/Tencent/AngelSlim"><strong>AngelSlim</strong></a>.</li>
      </ul>
    </div>
  </div>

  <div class="experience-card">
    <div class="company-logo"><img src="images/logos/bytedance.svg" alt="ByteDance logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">ByteDance · Data</div>
          <div class="experience-role">AI Platform · High-Performance Computing</div>
        </div>
        <div class="experience-date">2024.01 - 2025.10</div>
      </div>
      <ul>
        <li><em>AIGC.</em> Accelerated image and video generation models with quantization, sparsity, and cache optimization.</li>
        <li><em>LLM.</em> Accelerated server-side inference with model compression and speculative decoding, and on-device inference with quantization, sparsity, and lightweight architecture design and training.</li>
      </ul>
    </div>
  </div>

  <div class="experience-card">
    <div class="company-logo"><img src="images/logos/huawei.svg" alt="Huawei logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Huawei · HiSilicon</div>
          <div class="experience-role">AI Perception and CPU Energy Efficiency</div>
        </div>
        <div class="experience-date">2020.07 - 2024.01</div>
      </div>
      <ul>
        <li><em>Perception.</em> Researched AI perception and sensor algorithms.</li>
        <li><em>Power.</em> Optimized CPU energy efficiency.</li>
      </ul>
    </div>
  </div>
</div>

# 🧰 Skills

<div class="skills-wrap">
<div class="skills-grid">
  <div class="skill-card">
    <div class="skill-label">Model Acceleration</div>
    <div class="skill-text">Speculative decoding (MTP, EAGLE-3, DFlash, DFly), sparse attention, cache reuse, and token pruning for LLM, VLM, speech, and AIGC inference.</div>
  </div>
  <div class="skill-card">
    <div class="skill-label">Model Compression</div>
    <div class="skill-text">PTQ, QAT, and distillation in FP8, INT8, and MXFP4/NVFP4; weight, activation, KV cache, and attention quantization; sparsity and lightweight architecture design.</div>
  </div>
  <div class="skill-card">
    <div class="skill-label">SW/HW Co-Design</div>
    <div class="skill-text">Kernel co-designed sparse attention, hardware-aware low-bit quantization, CPU energy-efficiency optimization, and custom accelerator design.</div>
  </div>
  <div class="skill-card">
    <div class="skill-label">Tools &amp; Frameworks</div>
    <div class="skill-text">Python, PyTorch, vLLM, DeepSpeed ZeRO-3, FSDP, and Mooncake; distributed training and serving stacks for large models.</div>
  </div>
</div>
</div>

# 📖 Education

<div class="experience-grid">
  <div class="experience-card edu-card">
    <div class="company-logo"><img src="images/logos/tsinghua.png" alt="Tsinghua University logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Tsinghua University</div>
          <div class="experience-role">M.S. in Electronic Science and Technology</div>
        </div>
        <div class="experience-date">2017.09 - 2020.06</div>
      </div>
    </div>
  </div>

  <div class="experience-card edu-card">
    <div class="company-logo"><img src="images/logos/uestc.png" alt="UESTC logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">University of Electronic Science and Technology of China (UESTC)</div>
          <div class="experience-role">B.S. in Electronic Information Science and Technology</div>
        </div>
        <div class="experience-date">2013.09 - 2017.06</div>
      </div>
    </div>
  </div>
</div>

# 📬 Contact

<div class="contact-wrap">
<div class="contact-grid">
  <div>
    <p class="contact-intro">If you are interested in academic collaboration or technical discussion on efficient LLM inference, the best way to reach me is by email.</p>
    <ul class="contact-links">
      <li><i class="fas fa-fw fa-envelope" aria-hidden="true"></i><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></li>
      <li><i class="fas fa-fw fa-graduation-cap" aria-hidden="true"></i><a href="{{ site.author.googlescholar }}">Google Scholar</a></li>
    </ul>
  </div>
  <div class="contact-card">
    <div class="contact-card-title">Collaboration Interests</div>
    <p>Open to research collaborations on efficient large-model inference, especially:</p>
    <ul>
      <li>Low-bit quantization and model compression</li>
      <li>Speculative decoding for long-context and agentic serving</li>
      <li>Sparse attention and software–hardware co-design</li>
    </ul>
  </div>
</div>
</div>