---
permalink: /
title: ""
excerpt: ""
author_profile: true
last_updated: "2026-12-24"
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

<span class='anchor' id='about-me'></span>

<p class="hero-eyebrow">LLM Inference Optimization Expert<span class="hero-affiliation"> · Tencent Hy AI Infra</span></p>

<p class="hero-hook">I design algorithms and systems for efficient AI, from on-device deployment to large-scale LLM serving.</p>

<hr class="hero-rule">

<div class="hero-bio" markdown="1">

Hi, I’m **Hong Liu**. At [**Tencent**](https://www.tencent.com/en-us/), I work on model compression, speculative decoding, and hardware–software co-optimization to reduce inference latency and serving costs across the **Hy3 and Hy4** series.

I designed [**DFly2**](https://arxiv.org/abs/2611.34776), Hy4’s built-in drafter. We trained it with [**AngelSpec**](https://github.com/Tencent/AngelSpec), a production-grade drafter training framework I built and open-sourced. I’m also a core contributor to [**AngelSlim**](https://github.com/Tencent/AngelSlim), an open-source model compression toolkit.

Previously, I optimized LLM and AIGC inference across mobile and cloud platforms at **ByteDance**. At **Huawei**, I focused on CPU energy efficiency and on-device AI. I earned my master’s degree at **Tsinghua University**, where I designed low-power AI accelerators.
</div>

# Research Directions

<div class="ri-grid">
  <div class="ri-item">
    <h2 class="ri-title">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
      Model Compression
    </h2>
    <p class="ri-desc"><strong>Low-bit PTQ and QAT</strong> for LLMs, VLMs, and AIGC models, covering weights, activations, KV cache, and attention. Distillation, sparsity, token compression, and diffusion cache optimization for efficient inference across edge and cloud platforms.</p>
  </div>
  <div class="ri-item">
    <h2 class="ri-title">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h5c5 0 3-7 8-7h5m-3-3 3 3-3 3M8 12c5 0 3 7 8 7h5m-3-3 3 3-3 3M14 12h7"/></svg>
      Speculative Decoding
    </h2>
    <p class="ri-desc"><strong>Drafter architecture design and optimization</strong> for long-context and high-concurrency serving, spanning multi-token prediction (MTP) and block-parallel speculative decoding. <strong>Scalable drafter training</strong> with production-grade frameworks for large models and long sequences.</p>
  </div>
  <div class="ri-item">
    <h2 class="ri-title">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3"/></svg>
      Efficient Architectures
    </h2>
    <p class="ri-desc"><strong>Sparse attention and kernel co-design</strong> for long-context inference. <strong>Lightweight model design and training</strong> for deployment across heterogeneous edge and cloud platforms.</p>
  </div>
</div>

# News

<div class="news-scroll" role="region" aria-labelledby="news">
<div id="news-list" markdown="1">

- <time class="news-date" datetime="2026-12">Dec 2026:</time> We supported **DFly2.1** for the newly released [**Hy4.1 flash**](https://huggingface.co/tencent/Hy4.1-flash).
- <time class="news-date" datetime="2026-12">Dec 2026:</time> [**PIVOT**](https://arxiv.org/abs/2607.24593), training-free Query-Group Indexing for DSA, is accepted at <span class="venue">AAAI 2027 Oral</span>.
- <time class="news-date" datetime="2026-12">Dec 2026:</time> [**GroupIndex**](https://arxiv.org/abs/2612.37542), a learned surrogate indexer for million-token DSA prefill, is accepted at <span class="venue">ICLR 2027</span>.
- <time class="news-date" datetime="2026-12">Dec 2026:</time> [**D-cut**](https://arxiv.org/abs/2607.14647), adaptive verification depth pruning for batched speculative decoding, is accepted at <span class="venue">ICLR 2027</span>.
- <time class="news-date" datetime="2026-11">Nov 2026:</time> We designed and open-sourced [**DFly2**](https://arxiv.org/abs/2611.34776), <span class="text-accent"><a href="https://huggingface.co/tencent/Hy4">Hy4</a>’s built-in drafter</span> — up to **4.2×** faster in agentic, long-context serving.
- <time class="news-date" datetime="2026-08">Aug 2026:</time> [**FOCUS**](https://arxiv.org/abs/2608.01847), a lightweight scale-learning method for MXFP4 and NVFP4 quantization, is released.
- <time class="news-date" datetime="2026-07">Jul 2026:</time> We open-sourced [**AngelSpec**](https://github.com/Tencent/AngelSpec) ([paper](https://arxiv.org/abs/2607.25852)), a production-grade drafter training framework, and released **Hy3**’s [**MTP**](https://huggingface.co/tencent/Hy3) and [**DFly**](https://huggingface.co/AngelSlim/Hy3-DFly-Block8) drafters.
- <time class="news-date" datetime="2026-07">Jul 2026:</time> [**CoSA**](https://arxiv.org/abs/2607.25291), proxy-kernel co-designed sparse attention, is released — up to **2.53×** faster prefill at 128K.
- <time class="news-date" datetime="2026-07">Jul 2026:</time> We supported DFlash for [**HunyuanOCR-1.5**](https://arxiv.org/abs/2607.04884) — up to **2.14×** faster OCR decoding in vLLM.
- <time class="news-date" datetime="2026-06">Jun 2026:</time> [**IDPruner**](https://arxiv.org/abs/2602.13315) and [**SA-MAP**](https://doi.org/10.20944/preprints202606.0741.v1), token compression methods for vision and speech LLMs, were released.
- <time class="news-date" datetime="2026-05">May 2026:</time> We supported 2-bit QAT with distillation for the [**Hy-MT2**](https://arxiv.org/abs/2605.22064) translation models.
- <time class="news-date" datetime="2026-01">Jan 2026:</time> [**ERTACache**](https://arxiv.org/abs/2508.21091), a cache-reuse method for diffusion inference, is accepted at <span class="venue">ICLR 2026</span>.

</div>
{% include list-toggle.html name="news" %}
</div>

# Selected Publications

The full list is available on my [Google Scholar]({{ site.author.googlescholar }}).
{: .pub-note}

<div id="publications-list" role="region" aria-labelledby="selected-publications">
<div class='paper-box' id='dfly2' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/dfly2.svg" title="DFly2: KV and index sharing">
    <img src="images/teasers/dfly2.svg" alt="View full DFly2 figure: the drafter shares the target’s KV cache and indices" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[DFly2: Turbocharging <span class="paper-title-phrase">Long-Context Speculative Decoding</span> by Sharing the Target's Sparsity](https://arxiv.org/abs/2611.34776)

**Hong Liu**, Rui Cen, Junhan Shi, Lin Niu, Runzhi Fan, Zhaojing Zhou, Haodi Lei, Jiebin Zhang, Saiyong Yang, Junqiang Zheng, Zhenghai Xue, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

[Code](https://github.com/Tencent/AngelSpec) [Model Weights](https://huggingface.co/tencent/Hy4)
{: .paper-links}

- **TL;DR**: On Hy4 flash, DFly2 beats DFlash and DSpark across 19 benchmarks, averaging 12% and 30% faster than DSpark on long-context and agentic tasks, with up to 4.2× speedup.
</div>
</div>

<div class='paper-box' id='groupindex' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">ICLR 2027</div>
  <a class="image-popup" href="images/groupindex.png" title="GroupIndex: Learned cross-query indexing">
    <img src="images/teasers/groupindex.svg" alt="View full GroupIndex figure: a learned indexer shortlists candidate keys" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[GroupIndex: Accelerating Sparse Attention via Learned Cross-Query Indexing](https://arxiv.org/abs/2612.37542)

**Hong Liu**, Junhan Shi, Lin Niu, Yi Su, Yuan Cheng, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

- **TL;DR**: A learned surrogate indexer lets each query group share one DSA prefix scan, matching the dense indexer's accuracy up to 512K, and at 1M tokens it speeds up the indexer up to 15.7× and end-to-end prefill up to 1.92×.
</div>
</div>

<div class='paper-box' id='pivot' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">AAAI 2027 (Oral)</div>
  <a class="image-popup" href="images/pivot.png" title="PIVOT: One shared prefix scan">
    <img src="images/teasers/pivot.svg" alt="View full PIVOT figure: nearby queries share one prefix scan" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[PIVOT: Efficient Query-Group Indexing for Token-Level Sparse Attention](https://arxiv.org/abs/2607.24593)

**Hong Liu**, Yuan Cheng, Lin Niu, Yi Su, Yufei Xue, Anmin Liu, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

Accepted for Oral Presentation
{: .text-accent}

- **TL;DR**: A training-free, drop-in DSA indexer that shares one prefix scan across nearby queries, speeding up indexing by up to 4× and end-to-end inference by up to 1.6×.
</div>
</div>

<div class='paper-box' id='d-cut'>
<div class='paper-box-image'><div>
  <div class="badge">ICLR 2027</div>
  <a class="image-popup" href="images/teasers/d-cut.svg" title="D-cut: Adaptive verification depth across requests">
    <img src="images/teasers/d-cut.svg" alt="D-cut keeps different draft prefix lengths for three requests sharing one verification budget" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[D-cut: Adaptive Verification Depth Pruning for Batched Speculative Decoding](https://arxiv.org/abs/2607.14647)

Tianyu Liu, Yuhao Shen, Rui Cen, Junhan Shi, Jiebin Zhang, Guangshuo Qin, **Hong Liu**, Song Liu, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

[vLLM PR](https://github.com/vllm-project/vllm/pull/47131) [Docs](https://angelslim.readthedocs.io/zh-cn/latest/dcut.html)
{: .paper-links}

- **TL;DR**: D-cut uses draft confidence and measured verification costs to decide how many tokens to verify per request. With 16-token blocks at high concurrency, average speedup over autoregressive decoding rises from 1.26× (DFlash) to 1.65×.
</div>
</div>

<div class='paper-box' id='d-quant'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/dquant.png" title="D-Quant: Driftable entropy coding for KV cache quantization">
    <img src="images/teasers/dquant.svg" alt="View full D-Quant figure: drift adjusts symbol assignments to fit a fixed bit budget per token" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[D-Quant: Driftable Entropy Coding for KV Cache Quantization](https://arxiv.org/abs/2609.19880)

Yi Su, **Hong Liu**, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

- **TL;DR**: Entropy-codes the KV cache, with a drift mechanism that packs each token into a fixed-size bitstream for parallel dequantization, keeping near-BF16 accuracy at 2.26 bits per element with up to 7× less KV memory and 3.5× higher throughput.
</div>
</div>

<div class='paper-box' id='focus' data-author-role='co-first'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/focus.png" title="FOCUS: Coupled-relaxation and dual-granularity scaling">
    <img src="images/teasers/focus.svg" alt="View full FOCUS figure: four learned sub-block scales for quantization, one stored scale per MXFP4 block" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[FOCUS: FP4 Optimization via Coupled-Relaxation and Dual-Granularity Scaling](https://arxiv.org/abs/2608.01847)

Xianglong Yan, <strong>Hong Liu<sup class="co-first" title="Co-first author">*</sup></strong>, Chengzhu Bao, Tianao Zhang, Guanghua Yu, Jianchen Zhu, Yulun Zhang
{: .paper-authors}

[Code](https://github.com/Tencent/AngelSlim) <span class="paper-role"><strong class="co-first">* Co-first author</strong> (equal contribution)</span>
{: .paper-links}

- **TL;DR**: Frees the never-stored quantization scale from the hardware format and learns it end-to-end at sub-block granularity, recovering 98.2% of FP16 accuracy on Qwen3-4B under NVFP4 with no inference overhead.
</div>
</div>

<div class='paper-box' id='angelspec' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">arXiv 2026</div>
  <a class="image-popup" href="images/angelspec.png" title="AngelSpec: DFly drafter architecture">
    <img src="images/teasers/angelspec.svg" alt="AngelSpec trains autoregressive MTP and block-parallel DFly drafters. View the full DFly architecture." width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[AngelSpec: Towards Real-World High Performance Inference with Speculative Decoding](https://arxiv.org/abs/2607.25852)

**Hong Liu**, Rui Cen, Junhan Shi, Guangshuo Qin, Jiebin Zhang, Tianyu Liu, Runzhi Fan, Guoliang Zhao, Ruobing Xie, Kai Zhang, Song Liu, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

[Code](https://github.com/Tencent/AngelSpec) [Model Weights](https://huggingface.co/collections/AngelSlim/angelspec) [Docs](https://angelspec.readthedocs.io)
{: .paper-links}

- **TL;DR**: A production-grade, large-scale training framework unifying MTP and block-parallel speculative decoding; its DFly drafter lifts accepted length by about 30% on Hy3-A21B, for a 1.98–2.40× speedup at concurrency 4–64.
</div>
</div>

<div class='paper-box' id='sa-map' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">Preprint 2026</div>
  <a class="image-popup" href="images/samap.png" title="SA-MAP: Attention-guided speech token merging and pruning">
    <img src="images/teasers/samap.svg" alt="View full SA-MAP figure: merge similar neighboring speech tokens, then prune redundant tokens to preserve diversity" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[SA-MAP: Similarity-Attention Boosted Token Compression via Merging-and-Pruning for Efficient Speech LLMs](https://doi.org/10.20944/preprints202606.0741.v1)

**Hong Liu**, Rui Cen, Guanghua Yu, Jianchen Zhu
{: .paper-authors}

[Code](https://github.com/Tencent/AngelSlim/tree/SA-MAP)
{: .paper-links}

- **TL;DR**: A plug-and-play token compressor for speech LLMs that merges similar adjacent tokens, then prunes for diversity, reaching 50% lossless token reduction on audio understanding and 40% on ASR with marginal WER loss.
</div>
</div>

<div class='paper-box' id='ertacache' data-author-role='co-first'>
<div class='paper-box-image'><div>
  <div class="badge">ICLR 2026</div>
  <a class="image-popup" href="images/ertacache.png" title="ERTACache: Residual correction and timestep adjustment">
    <img src="images/teasers/ertacache.svg" alt="View full ERTACache figure: residual correction and timestep adjustment reduce drift during diffusion sampling" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[ERTACache: Error Rectification and Timesteps Adjustment for Efficient Diffusion](https://arxiv.org/abs/2508.21091)

Xurui Peng, Chenqian Yan, <strong>Hong Liu<sup class="co-first" title="Co-first author">*</sup></strong>, Rui Ma, Fangmin Chen, Xing Wang, Zhihua Wu, Songwei Liu, Mingbao Lin
{: .paper-authors}

<strong class="co-first">* Co-first author</strong> (equal contribution)
{: .paper-role}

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
{: .paper-authors}

[Code](https://github.com/bytedance/ABQ-LLM)
{: .paper-links}

- **TL;DR**: ABQ-LLM decomposes arbitrary-bit matrix multiplications into binary products on GPU Tensor Cores, achieving a 1.6× end-to-end inference speedup over INT8 SmoothQuant on an NVIDIA A800.
</div>
</div>

<div class='paper-box' id='l-mpc' data-author-role='first'>
<div class='paper-box-image'><div>
  <div class="badge">DAC 2019</div>
  <a class="image-popup" href="images/teasers/l-mpc.svg" title="L-MPC: Multi-level prediction and correction">
    <img src="images/teasers/l-mpc.svg" alt="L-MPC selectively refines convolution outputs at higher precision" width="100%">
  </a>
</div></div>
<div class='paper-box-text' markdown="1">

[L-MPC: A LUT based Multi-Level Prediction-Correction Architecture for Accelerating Binary-Weight Hourglass Network](https://doi.org/10.1145/3316781.3317854)

**Hong Liu**, Leibo Liu, Wenping Zhu, Qiang Li, Huiyu Mo, Shaojun Wei
{: .paper-authors}

- **TL;DR**: L-MPC combines table lookups with adaptive-precision convolution to eliminate 77.4% of operations in a binary-weight hourglass network, speeding up landmark detection by 2.3×.
</div>
</div>
</div>
{% include list-toggle.html name="publications" %}

# Work Experience

<div class="experience-grid">
  <div class="experience-card">
    <div class="company-logo"><img src="images/logos/hunyuan.svg" alt="Tencent Hy logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Tencent · Hy AI Infra</div>
          <div class="experience-role">LLM Inference Optimization Expert</div>
        </div>
        <div class="experience-date"><time datetime="2025-10">Oct 2025</time> – <strong>Present</strong></div>
      </div>
      <ul>
        <li><em>Speculative decoding.</em> Designed <a href="https://arxiv.org/abs/2611.34776">DFly2</a>, <strong>Hy4’s built-in drafter</strong>. Built <a href="https://github.com/Tencent/AngelSpec">AngelSpec</a>, a production-grade framework for training MTP and block-parallel drafters across the Hy3 and Hy4 series and mainstream open-source LLMs.</li>
        <li><em>Model compression.</em> Built PTQ and lightweight QAT frameworks for weights, activations, and the KV cache. Led the development of <a href="https://arxiv.org/abs/2608.01847">FOCUS</a> for FP4 quantization and <a href="https://doi.org/10.20944/preprints202606.0741.v1">SA-MAP</a> for speech token compression.</li>
        <li><em>Sparse attention.</em> Accelerated DSA-style sparse LLMs for long-context inference by developing two cross-query indexing methods: <a href="https://arxiv.org/abs/2607.24593">PIVOT</a> and <a href="https://arxiv.org/abs/2612.37542">GroupIndex</a>. In benchmarks at 1M tokens, GroupIndex achieved up to a <strong>1.92× end-to-end prefill speedup</strong>.</li>
        <li><em>Production &amp; open source.</em> Optimized production inference for the <strong>Hy3 and Hy4</strong> series. Contributed compression and acceleration techniques for text, vision-language, and speech models to <a href="https://github.com/Tencent/AngelSlim">AngelSlim</a>.</li>
      </ul>
    </div>
  </div>

  <div class="experience-card" id="bytedance">
    <div class="company-logo"><img src="images/logos/bytedance.svg" alt="ByteDance logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">ByteDance · AI Platform</div>
          <div class="experience-role">Algorithm Engineer, LLM &amp; AIGC Optimization</div>
        </div>
        <div class="experience-date"><time datetime="2024-01">Jan 2024</time> – <time datetime="2025-10">Oct 2025</time></div>
      </div>
      <ul>
        <li><em>LLM compression.</em> Developed <strong>adaptive mixed-bit PTQ</strong> and <strong>lightweight QAT</strong>. Built a unified deployment toolchain for open-source and in-house LLMs.</li>
        <li><em>On-device LLMs.</em> Supported TikTok, Douyin, and Toutiao, enabling <strong>ByteDance’s first on-device LLM deployment</strong> with 5× compression and no accuracy loss.</li>
        <li><em>Mobile VLMs.</em> Developed lightweight VLMs with low-bit pretraining, visual token compression, and trainable sparse attention.</li>
        <li><em>Server-side AIGC.</em> Optimized DiT inference across GPUs, NPUs, and MLUs through quantization, sparse attention, and feature caching. Achieved a <strong>30%+ end-to-end speedup</strong> for a production video model.</li>
      </ul>
    </div>
  </div>

  <div class="experience-card" id="huawei">
    <div class="company-logo"><img src="images/logos/huawei.svg" alt="Huawei logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Huawei</div>
          <div class="experience-role">Senior Algorithm Engineer</div>
        </div>
        <div class="experience-date"><time datetime="2020-07">Jul 2020</time> – <time datetime="2024-01">Jan 2024</time></div>
      </div>
      <ul>
        <li><em>On-device AI.</em> Developed perception models and sensor processing algorithms for Huawei-designed chips, from requirements analysis and system design to prototyping and on-device deployment.</li>
        <li><em>CPU energy efficiency.</em> Helped build a framework to evaluate CPU microarchitectures on real workloads. Improved performance and energy efficiency through hardware–software co-design.</li>
      </ul>
    </div>
  </div>
</div>

# Skills

<div class="skills-wrap">
<div class="skills-grid">
  <div class="skill-card">
    <h2 class="skill-label">Model Training</h2>
    <p class="skill-text">Large-scale distributed training, supervised fine-tuning (SFT), LoRA, DPO, quantization-aware training (QAT), and distillation.</p>
  </div>
  <div class="skill-card">
    <h2 class="skill-label">Inference &amp; Serving</h2>
    <p class="skill-text">Low-bit quantization, speculative decoding, sparse attention, and KV cache optimization for long-context inference and high-concurrency serving.</p>
  </div>
  <div class="skill-card">
    <h2 class="skill-label">Hardware &amp; Systems</h2>
    <p class="skill-text">Algorithm–kernel co-design, deployment across GPUs, NPUs, and MLUs, CPU energy efficiency optimization, and low-power AI accelerator design.</p>
  </div>
  <div class="skill-card">
    <h2 class="skill-label">Tools &amp; Frameworks</h2>
    <p class="skill-text">Python and PyTorch for model development, FSDP and DeepSpeed ZeRO-3 for distributed training, and vLLM and Mooncake for serving.</p>
  </div>
</div>
</div>

# Education

<div class="experience-grid">
  <div class="experience-card edu-card">
    <div class="company-logo"><img src="images/logos/tsinghua.png" alt="Tsinghua University logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">Tsinghua University</div>
          <div class="experience-role">M.S. in Electronic Science and Technology <strong title="Rank in major">Rank: 1/56</strong></div>
        </div>
        <div class="experience-date"><time datetime="2017-09">Sep 2017</time> – <time datetime="2020-06">Jun 2020</time></div>
      </div>
    </div>
  </div>

  <div class="experience-card edu-card">
    <div class="company-logo"><img src="images/logos/uestc.png" alt="UESTC logo"></div>
    <div class="experience-content">
      <div class="experience-header">
        <div>
          <div class="experience-company">University of Electronic Science and Technology of China (UESTC)</div>
          <div class="experience-role">B.S. in Electronic Information Science and Technology <strong title="Rank in major">Rank: 1/162</strong></div>
        </div>
        <div class="experience-date"><time datetime="2013-09">Sep 2013</time> – <time datetime="2017-06">Jun 2017</time></div>
      </div>
    </div>
  </div>
</div>

# Contact

<div class="contact-wrap">
<div class="contact-grid">
  <div>
    <p class="contact-intro">If you are interested in academic collaboration or technical discussion on efficient LLM inference, the best way to reach me is by email.</p>
    <ul class="contact-links">
      <li class="contact-email">
        <i class="fas fa-fw fa-envelope" aria-hidden="true"></i>
        <a class="email-address" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
        {% include copy-email.html %}
      </li>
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