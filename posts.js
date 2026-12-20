// ================================================================
//  HOW TO ADD A NEW BLOG POST (takes 30 seconds!)
//  1. Copy one { ... } block below and paste it at the TOP.
//  2. Change date, tag, title, summary, and content.
//  3. Save & commit on GitHub — your site updates automatically!
// ================================================================

window.BLOG_POSTS = [
  {
    id: "v4-vs-alphamissense",
    date: "Dec 19, 2026",
    readTime: "4 min read",
    tag: "Benchmarks",
    title: "Testing My 6.0 KB Open-Source Model Against Google DeepMind AlphaMissense",
    summary:
      "I benchmarked Meta ESM-2 650M, my 17-parameter v4 head, and Google's AlphaMissense on 614 strictly conflict-free unseen mutations — and found something surprising.",
    content: `
      <p>After weeks of building and debugging on my MacBook, I wanted one brutally honest test: <strong>how close is a tiny 6.0 KB open-source model to Google DeepMind's closed AlphaMissense?</strong></p>
      <blockquote><strong>Setup:</strong> 11 strictly held-out human genes (<code>VHL, G6PD, OTC, F9, RET, LMNA, MYH7, BTD, TTR, MEN1, KCNQ1</code>), 614 balanced 2★+ ClinVar missense variants (333 Pathogenic / 281 Benign), <code>0</code> train-gene overlap, <code>0</code> duplicates, exact tie-averaged ROC-AUC.</blockquote>
      <ul>
        <li><strong>Raw Meta ESM-2 650M (-LLR):</strong> <code>0.6904</code> AUC</li>
        <li><strong>Our Open-Source v4 (6.0 KB, 17 params):</strong> <code>0.7228</code> AUC (<strong>+0.0324</strong>, 100.0% bootstrap win rate vs. Meta, p &lt; 0.001)</li>
        <li><strong>Google AlphaMissense (closed 71M DB):</strong> <code>0.7498</code> AUC (+0.0270 vs. v4, 95% CI [-0.0069, +0.0618])</li>
        <li><strong>50/50 Hybrid (v4 + AlphaMissense):</strong> <code>0.7572</code> AUC (<strong>94.2% bootstrap win rate</strong> over AlphaMissense alone!)</li>
      </ul>
      <p>Two moments genuinely shocked me: v4 beat AlphaMissense on <code>KCNQ1</code> (<code>0.7379</code> vs. <code>0.6874</code>) and <code>OTC</code> (<code>0.9048</code> vs. <code>0.8690</code>), and on two benign variants (<code>KCNQ1 F364L</code> and <code>Q544H</code>), AlphaMissense scored <code>0.9996 / 0.9994</code> while v4 calmly called <code>0.434 / 0.433</code>.</p>
      <p><strong>Honest takeaway:</strong> DeepMind still leads overall — especially on giant multi-domain proteins like <code>RET</code> and <code>MYH7</code>. But an open, fine-tunable 6.0 KB head closed <strong>55% of the gap</strong> and adds real, non-redundant signal.</p>
    `
  },
  {
    id: "honest-failures-v5-v6",
    date: "Dec 19, 2026",
    readTime: "3 min read",
    tag: "Lab Notes",
    title: "Why I Publish My Failed Experiments Too (v5, v5.1, and 1,022 ClinVar Conflicts)",
    summary:
      "Adding gnomAD controls, tripling my training genes to 36, and running SaProt on Colab all taught me hard lessons about silent bugs and data quality.",
    content: `
      <p>Most AI portfolios only show the final winning chart. This blog is my honest lab notebook — including every wrong turn.</p>
      <ul>
        <li><strong>v5 (adding 310 gnomAD healthy controls):</strong> Scored <code>0.6983</code> vs. v4's <code>0.7011</code>. Half the controls came from 3 giant disordered genes (<code>ATM, BRCA1, APC</code>), subtly biasing the model toward "floppy loop = benign."</li>
        <li><strong>v5.1 (scaling to 36 pure ClinVar genes):</strong> Scored <code>0.6842</code> vs. v4's <code>0.6944</code>. Structural outliers like <code>COL1A1</code> (repeating Gly-X-Y collagen) caused the <code>AF pLDDT</code> weight to collapse from <code>+0.025</code> to <code>-0.001</code>.</li>
        <li><strong>v6 (SaProt 650M + Foldseek 3Di on Colab):</strong> My first run collapsed Meta ESM-2 itself to <code>0.5907</code>! Debugging revealed two silent bugs: <strong>0/23 AlphaFold PDBs downloaded</strong> and <strong>1,022 conflicting (0 and 1) ClinVar duplicates</strong> inside the pool.</li>
      </ul>
      <p>Once I fixed the AlphaFold REST API (<code>23/23</code> PDBs, <code>69.5%</code> real 3Di tokens) and deduplicated globally across Pathogenic + Benign, Meta jumped to <code>0.7167</code> — and a clean <strong>70% Meta + 30% SaProt</strong> blend hit <strong><code>0.7265</code></strong>, even with <code>BTD</code> missing its 3Di sequence!</p>
      <blockquote><strong>Lesson:</strong> Always check your raw baseline first. Bad numbers are often a silent data bug, not a bad idea.</blockquote>
    `
  },
  {
    id: "explain-like-a-kid",
    date: "Dec 18, 2026",
    readTime: "2 min read",
    tag: "Learning",
    title: "What My Bio-AI Model Actually Does (Explained Like You're 10)",
    summary:
      "Proteins are like tiny Lego castles. Here's how a free, tiny magnifying glass helps scientists spot wobbly bricks faster — across humans, animals, and custom enzymes.",
    content: `
      <p>Imagine your body is built out of <strong>billions of tiny Lego castles</strong> — those are your <strong>proteins</strong>.</p>
      <p>Sometimes, <strong>one single Lego brick</strong> gets swapped by mistake. Most of the time, the castle stays standing (harmless). Sometimes, swapping that one brick makes the whole castle fall down (disease).</p>
      <ul>
        <li>When scientists find <strong>100 mysterious swapped bricks</strong>, testing all 100 in a wet lab takes months and huge budgets.</li>
        <li>My model acts like a <strong>fast, free magnifying glass</strong> — reading evolution (Meta ESM-2) + 3D shape (AlphaFold) to flag which <strong>10%</strong> look most wobbly first (<strong>93.4%</strong> truly pathogenic in our Top 10%!).</li>
        <li>Because it is <strong>100% open-source</strong>, researchers can run it on <strong>dogs, mice, viruses, or brand-new custom enzymes</strong> — not just humans.</li>
      </ul>
      <p><em>Note: This is a research and educational prototype — never a medical diagnostic tool.</em></p>
    `
  }
];
