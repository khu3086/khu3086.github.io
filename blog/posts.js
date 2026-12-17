/*
  Every post lives here. To publish a new one, copy an entry to the top of the list
  and fill it in. Newest first.

  slug      the address of the post: blog/post.html?p=<slug>
  category  "Engineering", "Research" or "Notes" (or add your own; the filters update)
  date      YYYY-MM-DD
  cover     generated art (see covers.js), or a photo:
              { art: "silk",  palette: "dawn" }
              { art: "orb",   palette: "olive" }
              { art: "title", palette: "dusk", text: "62 ms" }      use \n for a second line
              { img: "window.jpg" }                                  a photo from assets/
            palettes: dawn, olive, ember, linen, dusk
            add seed: "2" to reroll a picture you don't like
  draft     true shows a "Draft" tag; delete the line when the post is ready
  body      the post itself, in HTML: <p>, <h2>, <ul>, <blockquote>, <figure class="stat">
*/
// "muted" keeps covers in your film palette; "vivid" makes them bright, like OpenAI's.
window.COVER_MOOD = "vivid";

window.POSTS = [
  {
    slug: "190-to-62-ms",
    title: "190 ms to 62 ms: making video inference fast enough to feel live",
    category: "Engineering",
    date: "2026-11-24",
    minutes: 7,
    cover: { art: "title", palette: "dusk", text: "190 → 62 ms" },
    draft: true,
    excerpt: "Most of the latency in a real-time vision pipeline isn't the model. Notes from taking a YOLO pipeline from 190 ms to 62 ms end to end at 1080p and 30 fps.",
    body: `
      <p>At 30 frames a second you have 33 milliseconds per frame. When I started, our pipeline took 190 ms from a frame arriving to a box being drawn on screen. Nothing about it felt live.</p>
      <p>The instinct is to blame the model. The model was part of it, but the bigger lesson was that latency hides in the seams between stages.</p>

      <h2>Start with the model anyway</h2>
      <p>Compiling YOLO to a TensorRT engine at FP16 took detection from 28 ms to 11 ms per frame, while holding mAP at 0.81. That's the easy, well-documented win, and it's worth taking first because it tells you how much of your budget is left for everything else.</p>

      <figure class="stat"><strong>28 ms → 11 ms</strong><figcaption>per-frame detection after TensorRT FP16, at 0.81 mAP</figcaption></figure>

      <h2>Then look at what happens around it</h2>
      <p>With the model fast, rendering became the bottleneck. Drawing on the CPU meant copying every frame back from the GPU and then copying it again. Moving rendering onto the GPU removed those round trips, and end-to-end latency fell to 62 ms.</p>

      <h2>Serving many streams</h2>
      <p>One fast stream isn't the same as many. Re-architecting multi-stream inference on NVIDIA Triton with batching took us from 4 to 16 streams per GPU. Memory per stream dropped from 2.1 GB to 0.6 GB, and GPU utilisation rose from 40% to 85%.</p>
      <ul>
        <li>Batch across streams, not within one.</li>
        <li>Measure memory per stream, not per process. It's the number that decides capacity.</li>
        <li>Low utilisation usually means the GPU is waiting on something else.</li>
      </ul>

      <h2>Do less on quiet frames</h2>
      <p>Most frames look like the one before. Scene-aware inference skips full detection when there's little activity, which cut GPU compute by 35% with under 1% accuracy loss, and kept latency under 80 ms during spikes.</p>

      <blockquote>The fastest frame is the one you didn't need to process.</blockquote>

      <p class="note">Draft. Add a diagram of the pipeline before and after, and a short section on how you measured end-to-end latency.</p>
    `
  },
  {
    slug: "testing-every-rule",
    title: "What testing every ISO 42001 rule through a real agent taught me",
    category: "Engineering",
    date: "2026-10-30",
    minutes: 6,
    cover: { art: "silk", palette: "dawn" },
    draft: true,
    excerpt: "Mocked agents pass tests that real ones fail. Why our governance CI runs every rule through real LangGraph graphs, across four Python versions.",
    body: `
      <p>Governance rules are only as good as the evidence that they fire. At UiPath I built a CI suite that runs all ISO 42001 rules through real LangGraph agent graphs: 100% rule coverage, a block and allow matrix across Python 3.11 to 3.14, and a 95% code coverage gate.</p>
      <h2>Why not mock the agent?</h2>
      <p class="note">Draft. What broke when agents were mocked, and what real graphs caught.</p>
      <h2>The block and allow matrix</h2>
      <p class="note">Draft. How each rule is tested in both directions, and why both matter.</p>
      <h2>What I'd do differently</h2>
      <p class="note">Draft.</p>
    `
  },
  {
    slug: "whisper-for-interviews",
    title: "Fine-tuning Whisper on 900 hours of interviews",
    category: "Research",
    date: "2026-09-18",
    minutes: 8,
    cover: { art: "orb", palette: "olive" },
    draft: true,
    excerpt: "Off-the-shelf speech recognition struggles with interview audio across English and Indian languages. LoRA on 1,500 labelled interviews cut word error rate by 60%.",
    body: `
      <p>At Konverz AI our interviewing platform ran more than 12,000 interviews. Transcripts drive everything downstream, so word error rate mattered more than any other number.</p>
      <figure class="stat"><strong>−60%</strong><figcaption>word error rate after LoRA fine-tuning on about 900 hours of labelled interviews</figcaption></figure>
      <h2>The data</h2>
      <p class="note">Draft. How the 1,500 interviews were labelled and split.</p>
      <h2>Why LoRA</h2>
      <p class="note">Draft.</p>
      <h2>Results by language</h2>
      <p class="note">Draft.</p>
    `
  },
  {
    slug: "listening-first",
    title: "Listening to 200 women before writing a matching model",
    category: "Notes",
    date: "2026-08-07",
    minutes: 5,
    cover: { art: "silk", palette: "linen" },
    draft: true,
    excerpt: "Before building a dating app that matches on how people talk, I ran 200+ Mom Test interviews. What changed in the product because of them.",
    body: `
      <p>At Nova Residency I'm building a dating app that captures neurolinguistic signals from conversations and uses them as matching features. Before any of that, I interviewed more than 200 women using the Mom Test.</p>
      <h2>What I asked, and what I stopped asking</h2>
      <p class="note">Draft.</p>
      <h2>What changed in the matching criteria</h2>
      <p class="note">Draft.</p>
    `
  },
  {
    slug: "rollbacks-that-roll-back",
    title: "Rollbacks that actually roll back",
    category: "Engineering",
    date: "2026-07-02",
    minutes: 4,
    cover: { art: "silk", palette: "ember" },
    draft: true,
    excerpt: "Enabling a compliance pack touches policies, assignments and settings across a tenant. Designing it so any failed step leaves nothing behind.",
    body: `
      <p>The compliance pack service lets admins enable ISO 42001 and ISO 27001 per tenant, creating and assigning policies in Automation Ops. Each step can fail, and a half-applied pack is worse than none.</p>
      <h2>Making every step undoable</h2>
      <p class="note">Draft.</p>
      <h2>Merging several standards into one policy</h2>
      <p class="note">Draft.</p>
    `
  },
  {
    slug: "dimensionality-reduction",
    title: "Which dimensionality reduction methods keep their meaning?",
    category: "Research",
    date: "2026-05-21",
    minutes: 6,
    cover: { art: "orb", palette: "dusk" },
    draft: true,
    excerpt: "From my IAS Summer Research Fellowship: benchmarking PCA, t-SNE, UMAP and others on vision datasets, and the ones that cut compute by 40% while staying interpretable.",
    body: `
      <p>As a Summer Research Fellow at the Indian Academy of Sciences, I benchmarked five dimensionality reduction methods on vision datasets.</p>
      <h2>The setup</h2>
      <p class="note">Draft.</p>
      <h2>What held up</h2>
      <p class="note">Draft.</p>
    `
  }
];
