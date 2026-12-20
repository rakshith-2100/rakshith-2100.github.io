// ================= PROJECT DATA (edit here) =================
// video/poster are optional. Projects without a video show a designed heading banner instead.
// arch = architecture diagram: a list of rows; each row has a label and nodes.
// A node can be a string or { name, sub }. flow:true draws arrows between nodes in the row.
const projects = [
  {
    id: "evidence-atlas",
    title: "Evidence Atlas",
    subtitle: "AI research assistant where every claim traces to a quote",
    date: "Nov – Dec 2026",
    emoji: "🔎",
    hue: 280,
    tags: ["Deep Agents", "LangSmith", "Agentic RAG", "Bedrock", "FastAPI", "React"],
    video: "assets/evidence-atlas-demo.mp4",
    poster: "assets/evidence-atlas-thumb.png",
    github: "https://github.com/rakshith-2100/Evidence_Atlas",
    brief:
      "Ask a research question and get an article written only from scientific papers, where every sentence leads back to an exact quote. It finds the papers itself, reads them in full, verifies each claim and cuts anything it cannot support.",
    more: [
      "Find: plans 3 to 6 sub-questions, searches arXiv, OpenAlex and Semantic Scholar, screens abstracts while results stream in, chains citations, then reranks and selects 4 to 12 papers. Streaming the screen cut search time from about 10 minutes to 2.5.",
      "Read: papers are parsed from arXiv HTML or PubMed Central XML into a document tree. Small corpora go to a whole-paper reader; larger ones to an agentic RAG reader built on LangChain Deep Agents with BM25 + Titan embeddings, reciprocal-rank fusion and Cohere rerank.",
      "Verify: code checks every quote word for word against the cited passage, then a verifier from a different model family judges each claim. The app refuses to start if the checker and the writer share a model family.",
      "Write and check: a design agent plans the article, a writer drafts it, and each sentence is checked against its cited claims. Unsupported sentences are rewritten at most twice, then cut and listed on a \"cutting room floor\".",
      "Web app: FastAPI + SQLite backend with a React frontend, accounts with admin approval, per-user spending limits, resumable jobs, LangSmith tracing, and chat on the article to ask questions, dig deeper or rewrite with versioned undo.",
      "Demo run: 424 papers found, 8 read in full, 122 of 140 claims kept, **116 / 116 items traced**, for **$0.47** in model calls. 176 passing tests."
    ],
    principle: "No claim without a quote, and the checker is never the author. A sentence survives only if it traces back to an exact passage that a different model has verified.",
    arch: [
      { label: "You", nodes: [{ name: "React + Vite web app", sub: "ask · watch progress · chat on the article" }] },
      { label: "Backend", nodes: [{ name: "FastAPI", sub: "accounts · spending caps · job runner · SQLite" }] },
      { label: "Pipeline", flow: true, nodes: [
        { name: "Find", sub: "plan · search · screen" }, { name: "Read", sub: "whole paper or Deep Agents RAG" },
        { name: "Verify", sub: "quote check + claim verifier" }, { name: "Compare", sub: "agreements · conflicts · gaps" },
        { name: "Write", sub: "design agent + writer" }, { name: "Check", sub: "sentence verifier · trace walk" } ] },
      { label: "Sources", nodes: ["arXiv", "OpenAlex", "Semantic Scholar", "PubMed Central"] },
      { label: "Retrieval", flow: true, nodes: [
        { name: "BM25 + Titan embeddings", sub: "hybrid search" }, { name: "Reciprocal-rank fusion", sub: "" },
        { name: "Cohere rerank", sub: "" } ] },
      { label: "Models · AWS Bedrock", nodes: [
        { name: "DeepSeek V3.2", sub: "plan · extract · compare" }, { name: "Qwen3-Next 80B", sub: "verify · different family" },
        { name: "GLM-5", sub: "write" }, { name: "Nova Micro / Lite", sub: "screen · vision" } ] },
      { label: "Output", nodes: [{ name: "Traceable article", sub: "every sentence, table cell and figure links to a quote" }] }
    ]
  },
  {
    id: "devagent",
    title: "DevAgent",
    subtitle: "Safe Terminal Coding Agent",
    date: "Sep – Oct 2026",
    emoji: "🛡️",
    hue: 250,
    tags: ["LangGraph", "Python", "SQLite", "Bedrock", "LLM Evals"],
    video: "assets/devagent-demo.mp4",
    poster: "assets/devagent-thumb.png",
    github: "https://github.com/rakshith-2100/Devagent",
    brief:
      "An open-source terminal coding agent where safety is built in, not hoped for. Give it a task in plain English and it explores your repo, edits code, runs the tests and reports back, all on its own git branch so your working copy is never touched until you decide.",
    more: [
      "LangGraph state machines with human-in-the-loop approvals, SQLite-checkpointed sessions, read-only subagents and automatic context compaction.",
      "A rule-based policy engine tiers every tool call by risk into allow, approve or deny, with hard caps on steps, tokens, cost and time, plus prompt-injection defenses.",
      "Every run is traced to JSONL (verdicts, latency, cost). An offline eval harness uses YAML benchmark cases, deterministic graders and an LLM judge scoring root cause, minimality and honesty.",
      "Demo: a bookshop bug where a coupon makes the total go up. The agent finds the one-line sign error, fixes it and takes pytest from 2 failing to 24 passing."
    ],
    principle: "The model produces intentions, never effects. A proposed tool call changes nothing until it passes the policy engine and runs inside a sandbox.",
    arch: [
      { label: "You", nodes: [{ name: "Terminal CLI", sub: "REPL · slash commands · approvals" }] },
      { label: "Agent graph · LangGraph", flow: true, loop: true, nodes: [
        { name: "agent", sub: "think" }, { name: "policy", sub: "decide" },
        { name: "execute", sub: "act" }, { name: "finalize", sub: "report" } ] },
      { label: "Under the graph", nodes: [
        { name: "Model layer", sub: "Bedrock · OpenRouter · offline mock" },
        { name: "Policy engine", sub: "allow · approve · deny" },
        { name: "Sandbox + tools", sub: "path confinement · allowlist" } ] },
      { label: "Isolation", nodes: [{ name: "Git worktree per run", sub: "devagent/<run-id> branch · nothing merged without you" }] },
      { label: "Cross-cutting", nodes: [
        { name: "Context", sub: "repo map · notes · compaction" }, { name: "Trace", sub: "JSONL + logs" },
        { name: "Sessions", sub: "SQLite checkpoints" }, { name: "Evals", sub: "YAML cases · LLM judge" } ] }
    ]
  },
  {
    id: "voice-agent",
    title: "COD Confirmation Voice Agent",
    subtitle: "Hindi voice agent that confirms cash-on-delivery orders · Ongoing",
    date: "Dec 2026 – Present",
    emoji: "🎙️",
    hue: 15,
    ongoing: true,
    tags: ["Whisper fine-tuning", "Speech-to-text", "Bedrock", "GLM 4.7 Flash", "Kokoro TTS", "Hindi"],
    audio: "assets/voice-agent-demo.mp4",
    brief:
      "A Hindi voice agent that calls cash-on-delivery customers before dispatch, checks they still want the order and that the address is right, and records one of six outcomes. Confirming COD orders up front cuts parcels refused at the door and shipped back (RTO). The agent replies 0.5 to 1.9 s after the customer stops speaking.",
    more: [
      "Speech-to-text: fine-tuned all 1.55B parameters of Whisper large-v3 on about 150 hours of Hindi speech (AI4Bharat Kathbath) on a DGX Spark, cutting word error rate from **24.5% to 7.7%** and character error rate from 8.5% to 2.3% on 500 held-out clips.",
      "Understanding: short exact replies such as हाँ or नहीं are matched by keyword in under 1 ms; anything else goes to GLM 4.7 Flash, picked after a Hindi intent test of 11 Bedrock models as the only one to get all 14 test replies right.",
      "Safe by design: a fixed dialog script picks every line from templates filled with order data. The LLM only classifies intent and never writes what the agent says, so it cannot promise a price, date or refund.",
      "Latency: a turn went from about 15.6 s to **0.5–1.9 s** by moving intent detection to Bedrock, keyword-matching plain replies, streaming the Kokoro voice (164 ms to first sound) and pre-generating the line that follows a \"yes\". Slow steps time out and the agent asks again instead of going silent.",
      "Tests: **38 of 40** scripted Hindi and Hinglish conversations reach the right outcome, and 48 of 48 offline dialog-branch tests pass.",
      "Ongoing: currently a browser prototype. Next steps are a telephony connection (8 kHz audio), better recognition of very short replies, outcome webhooks to the order system, and a pilot on about 500 orders to measure the drop in RTO."
    ],
    // Optional "training" section on the project page: write-up, a training curve and detail tables.
    training: {
      title: "Speech model training",
      intro: [
        "The agent's speech-to-text is Whisper large-v3, fine-tuned for Hindi. Training ran on one NVIDIA DGX Spark over 12–13 December 2026 and cut the word error rate on 500 held-out clips from **24.5% to 7.7%**, and the character error rate from **8.5% to 2.3%**.",
        "Out of the box, Whisper got about one word in four wrong, and only 3 of 20 sampled sentences came out perfect. Most errors were the right sound with the wrong spelling (अतिथि → अथिती), English words written in Latin script (ओबीसी → OBC), misheard words, names, and words split in the wrong place.",
        "All 1.55B parameters were fine-tuned (no LoRA), with Hindi transcription fixed as the task. Audio was decoded on the fly with ffmpeg in a pool of 8 threads and turned into log-mel features in the batch builder, so nothing had to be precomputed to disk."
      ],
      curve: {
        title: "Error rate on the same 500 validation clips, in %",
        steps: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500],
        maxStep: 5000,
        series: [
          { name: "WER", values: [24.5, 12.87, 10.71, 10.04, 9.21, 8.67, 7.99, 7.74] },
          { name: "CER", values: [8.5, 3.97, 3.36, 3.14, 2.69, 2.6, 2.29, 2.26] }
        ],
        gapNote: "Steps 4,000–5,000: scores not recorded",
        caption: "Step 0 is the untrained model. Two thirds of the gain came in the first 500 steps; after that WER kept falling by about 1 point per 1,000 steps. Validation loss fell at every evaluation (0.102 → 0.063), so there was no sign of overfitting by step 3,500."
      },
      tables: [
        { title: "Setup", rows: [
          ["Starting model", "openai/whisper-large-v3 · 1.55B parameters"],
          ["Data", "AI4Bharat Kathbath (Hindi) · 91,752 training clips, 3,151 validation clips · about 150 hours of read speech"],
          ["Clips used", "1–30 s long with non-empty text · transcripts normalised to Unicode NFC"],
          ["Evaluation", "First 500 validation clips · WER and CER after removing punctuation"],
          ["Hardware", "NVIDIA DGX Spark · GB10 · 128 GB unified memory · CUDA 13"],
          ["Software", "PyTorch, Hugging Face Transformers and Datasets · JupyterLab in tmux over SSH"]
        ] },
        { title: "Training settings", rows: [
          ["Batch", "8 clips × 4 gradient accumulation = 32 clips per update"],
          ["Learning rate", "1e-5 · 500 warm-up steps · linear decay"],
          ["Schedule", "5,000 steps (about 1.75 epochs) · roughly 15 hours"],
          ["Precision", "fp32 weights, bf16 compute · gradient checkpointing · fused AdamW"],
          ["Evaluation & checkpoints", "Every 500 steps · best-WER checkpoint loaded at the end"],
          ["Resources", "About 11 s per update · ~50 GB memory · GPU 96% busy"]
        ] }
      ],
      notes: [
        { title: "Problems solved along the way", points: [
          "Data-loader workers deadlocked inside the spectrogram code, so training hung before step 1. Fixed by using no worker processes and decoding audio in a thread pool.",
          "Datasets 5.x needed torchcodec and system ffmpeg to read audio. Fixed by reading audio as raw bytes and decoding it with an ffmpeg binary inside the virtual environment.",
          "The first evaluation crashed with an OverflowError because generated text was padded with -100. Fixed by replacing negative ids with the pad token before decoding.",
          "The kernel was interrupted overnight near step 3,500. Progress was read from trainer_state.json and training resumed from the checkpoint, losing nothing because checkpoints held the optimizer state and data position."
        ] },
        { title: "Next steps for the model", points: [
          "Test on real call audio, including phone-quality 8 kHz recordings.",
          "Train a second stage on Kathbath plus IndicVoices Hindi, with background noise and speed changes added to about 40% of clips.",
          "Add consented recordings of one-word answers (हाँ, नहीं, जी), the agent's main weak point.",
          "Try fine-tuning whisper-large-v3-turbo for a faster decoder."
        ] }
      ]
    },
    principle: "A fixed script runs the call and the customer's reply only picks the next branch. The LLM classifies, it never speaks.",
    arch: [
      { label: "Customer", nodes: [{ name: "Browser prototype", sub: "mic · voice detector · 16 kHz audio" }] },
      { label: "Each turn", flow: true, nodes: [
        { name: "Speech-to-text", sub: "Whisper large-v3 · Hindi fine-tune" },
        { name: "Understand", sub: "keyword match → else GLM 4.7 Flash" },
        { name: "Dialog script", sub: "fixed templates + order data" },
        { name: "Text-to-speech", sub: "Kokoro · streamed" } ] },
      { label: "Call flow", flow: true, nodes: [
        { name: "Right person?", sub: "" }, { name: "Still want it?", sub: "" }, { name: "Address right?", sub: "" } ] },
      { label: "Outcome · one of six", nodes: [{ name: "Sent to the order system", sub: "e.g. confirmed · address update · callback" }] },
      { label: "Infrastructure", nodes: [
        { name: "Speech gateway", sub: "GPU · /stt + TTS" }, { name: "AWS Bedrock", sub: "GLM 4.7 Flash" },
        { name: "Safeguards", sub: "4 s / 6 s timeouts → ask again" } ] }
    ]
  },
  {
    id: "analyst",
    title: "Autonomous Data Analyst",
    subtitle: "Ask questions over any CSV",
    date: "Aug – Sep 2026",
    emoji: "📊",
    hue: 170,
    tags: ["FastAPI", "React", "pandas", "OpenAI", "AWS ECS"],
    github: "https://github.com/rakshith-2100/Data-Analyst_Autonomous",
    brief:
      "Answers plain-English questions over any CSV with charts and tables. A hand-written deterministic state machine drives the flow, and every number comes from LLM-written pandas code executed in a sandbox.",
    more: [
      "Self-healing reliability: named per-failure retry budgets, a signature loop-breaker (same error twice means escalate) and model escalation to GPT-4.1.",
      "A validation ladder where 4 of 6 checks need no LLM call at all.",
      "Model-written code runs in a sandboxed subprocess with a wall-clock timeout. Sessions and chart artifacts persist in SQLite. Deployed on AWS ECS."
    ],
    principle: "Each turn is the same loop: action does the work, a validator judges it, a transition decides what happens next. Only transitions route.",
    arch: [
      { label: "Client", nodes: [{ name: "React + TypeScript SPA", sub: "Vite frontend" }] },
      { label: "Backend", nodes: [{ name: "FastAPI", sub: "API · sessions · SQLite" }] },
      { label: "State machine · chat path", flow: true, nodes: [
        "CLASSIFY", "PLAN_STEP", "WRITE_CODE", "EXECUTE", "CHECK", "COMPOSE", "DELIVER" ] },
      { label: "Error branches", flow: true, nodes: ["ENRICH → REPAIR", "REDUCE", { name: "ESCALATE", sub: "re-strategize → GPT-4.1 → fail honestly" }] },
      { label: "Safety & storage", nodes: [
        { name: "Sandboxed subprocess", sub: "timeout-bounded pandas execution" },
        { name: "Validators", sub: "4 of 6 need no LLM" }, { name: "SQLite", sub: "sessions · charts" } ] },
      { label: "Deploy", nodes: [{ name: "AWS ECS", sub: "containerised service" }] }
    ]
  },
  {
    id: "dqn",
    title: "Deep Q-Learning Trading Agent",
    subtitle: "Reinforcement learning built from scratch on NIFTY-50 · Self project",
    date: "May – Jul 2023",
    emoji: "🎮",
    hue: 330,
    tags: ["Reinforcement Learning", "Deep Q-Network", "TensorFlow", "NIFTY-50"],
    github: "https://github.com/rakshith-2100/Deep-Q-Learning-Trading-Agent",
    brief:
      "A Deep Q-Learning trading agent built in TensorFlow on 10 years of NIFTY-50 data, targeting risk-adjusted returns. Trained with experience replay and an epsilon-greedy strategy, it achieved 7.3% overall trading returns.",
    more: [
      "Data: NIFTY-50 daily prices from 2010 to 2019, cleaned thoroughly, with the opening price as the day's representative price.",
      "State: the relative price change over a 10-day window, squashed through a sigmoid into the range 0 to 1, so recent price movement is emphasised.",
      "Reward: the profit from a trade, max(sell price - buy price, 0).",
      "Exploration: epsilon starts at 1 and decays, so the agent moves from exploring market conditions to exploiting what it has learned.",
      "Training: experiences (state, action, reward, next state, done) are stored in replay memory and sampled in batches of 32; 1000 episodes with discount factor gamma = 0.95; the network is trained on the squared error between its Q-value and the Bellman target.",
      "Result: **7.3% overall trading returns.**"
    ],
    principle: "A neural network approximates Q(s, a). Its output is pulled toward the Bellman target R + gamma * max Q'(s', a'), minimising the mean squared error.",
    arch: [
      { label: "Data", nodes: [{ name: "NIFTY-50 daily prices", sub: "10 years · 2010 – 2019 · cleaned · open price" }] },
      { label: "Environment", flow: true, nodes: [
        { name: "State", sub: "10-day price differences → sigmoid" }, { name: "Action", sub: "chosen by the agent" },
        { name: "Reward", sub: "max(sell − buy, 0)" } ] },
      { label: "Agent", flow: true, nodes: [
        { name: "Deep Q-network", sub: "TensorFlow · outputs Q-values" }, { name: "Epsilon-greedy", sub: "explore ↔ exploit, ε decays from 1" },
        { name: "Replay memory", sub: "(s, a, r, s′, done)" } ] },
      { label: "Learning step · repeats each batch", flow: true, nodes: [
        { name: "Sample batch", sub: "size 32" }, { name: "Bellman target", sub: "R + γ·max Q′ · γ = 0.95" },
        { name: "MSE loss", sub: "Q vs target" }, { name: "Update weights", sub: "gradient descent" } ] },
      { label: "Outcome", flow: true, nodes: [{ name: "1000 episodes", sub: "" }, { name: "7.3% overall returns", sub: "" }] }
    ]
  },
  {
    id: "chess",
    title: "Deep Carlsen",
    subtitle: "Deep learning chess position evaluator · G Season of Code, WnCC, IIT Bombay",
    date: "May – Jul 2023",
    emoji: "♟️",
    hue: 200,
    tags: ["Deep Learning", "Autoencoders", "Siamese Network", "DeepChess"],
    github: "https://github.com/rakshith-2100/SOC-DeepChess",
    brief:
      "A deep learning model that analyses multiple chess positions and predicts the most favourable chess state. It encodes 50k+ chess games as 773x1 bitstrings and initialises a Siamese network with autoencoder weights, reaching 94% training and 91% testing F1.",
    more: [
      "Idea: instead of scoring one position, the network compares two and picks the one more likely to win, following the DeepChess paper.",
      "Data: games from the CCRL database; win or loss positions sampled from each game and converted to 773-bit bitstrings (50k+ games encoded).",
      "Pos2Vec: stacked autoencoders (773-600-400-200-100), trained one layer at a time without labels, then used to initialise the supervised network.",
      "Siamese network: two copies of Pos2Vec side by side with a 400-200-100-2 head that compares the two positions. Trained on random (win, loss) pairs in either order, ReLU activations, learning rate 0.01, cross-entropy loss.",
      "Result: **94% training and 91% testing F1** after training and optimising the model."
    ],
    principle: "Instead of scoring a single position, the network is taught to compare two and pick the one more likely to win.",
    arch: [
      { label: "Data", flow: true, nodes: [
        { name: "CCRL chess games", sub: "50k+ games encoded" }, { name: "Sample W/L positions", sub: "per game" },
        { name: "Bitstrings", sub: "773 × 1 features" } ] },
      { label: "Stage 1 · unsupervised · Pos2Vec", flow: true, nodes: [
        "773", "600", "400", "200", "100" ] },
      { label: "Stage 2 · supervised · Siamese network", nodes: [
        { name: "Pos2Vec copy A", sub: "shared pretrained weights" }, { name: "Pos2Vec copy B", sub: "shared pretrained weights" } ] },
      { label: "Comparison head", flow: true, nodes: ["400", "200", "100", { name: "2", sub: "which position is better" }] },
      { label: "Training", nodes: [{ name: "Random W/L pairs · ReLU · lr 0.01 · cross-entropy", sub: "94% train F1 · 91% test F1" }] }
    ]
  },
  {
    id: "pneumonia",
    title: "Pneumonia Detection Using CNN",
    subtitle: "Course project · Guide: Prof. Amit Sethi, IIT Bombay",
    date: "Feb – May 2025",
    emoji: "🩻",
    hue: 160,
    tags: ["Computer Vision", "CNN features", "DenseNet", "SVM"],
    brief:
      "A pneumonia detection pipeline on chest X-rays that uses features from pretrained CNNs and classical classifiers. The final pairing, DenseNet features with an RBF-kernel SVM, delivered an AUC of 0.80 on held-out validation data.",
    more: [
      "Extracted image features from several CNN backbones: VGG, ResNet and DenseNet.",
      "Trained and tuned classical classifiers, Random Forest and Support Vector Machines, on each backbone's features to find the strongest pairings.",
      "Finalised DenseNet feature extraction with an RBF-kernel SVM.",
      "Result: **AUC of 0.80** on held-out validation data."
    ],
    principle: "Separate feature extraction from classification, then compare every backbone and classifier pairing to choose the best one.",
    arch: [
      { label: "Input", nodes: [{ name: "Chest X-ray images", sub: "pneumonia vs normal" }] },
      { label: "Feature extractors · CNN backbones", nodes: ["VGG", "ResNet", { name: "DenseNet", sub: "selected" }] },
      { label: "Classifiers · tuned", nodes: ["Random Forest", { name: "SVM (RBF kernel)", sub: "selected" }] },
      { label: "Selection", flow: true, nodes: [{ name: "Compare pairings", sub: "" }, { name: "DenseNet + RBF SVM", sub: "AUC 0.80 on held-out data" }] }
    ]
  },
  {
    id: "satellite",
    title: "Satellite Image Segmentation",
    subtitle: "Course project · Guide: Prof. B.K. Mohan, IIT Bombay",
    date: "Mar – May 2024",
    emoji: "🛰️",
    hue: 100,
    tags: ["Image Segmentation", "Hyperspectral", "GLCM", "PCA", "SVM / ANN / RF"],
    brief:
      "Hyperspectral image segmentation using GLCM texture features and PCA. More than 200 spectral bands were reduced to one composite band, and SVM, ANN and Random Forest models reached a Dice score of 0.74.",
    more: [
      "Applied PCA for dimensionality reduction, reducing 200+ spectral bands to a single composite band while retaining more than 50% of the variance in the images.",
      "Computed GLCM texture features and built an eigenvalue feature from a 64x64 GLCM.",
      "Trained SVM, ANN and Random Forest models on those features.",
      "Result: **Dice score of 0.74.**"
    ],
    principle: "Compress hundreds of spectral bands into one informative band, then segment using texture.",
    arch: [
      { label: "Input", nodes: [{ name: "Hyperspectral image", sub: "200+ spectral bands" }] },
      { label: "Dimensionality reduction", nodes: [{ name: "PCA", sub: "one composite band · >50% variance kept" }] },
      { label: "Feature engineering", flow: true, nodes: [{ name: "GLCM texture", sub: "64 × 64" }, { name: "Eigenvalue feature", sub: "" }] },
      { label: "Models", nodes: ["SVM", "ANN", "Random Forest"] },
      { label: "Result", nodes: [{ name: "Segmentation", sub: "Dice score 0.74" }] }
    ]
  },
  {
    id: "trading",
    title: "ML-Based Trading Engine",
    subtitle: "Guide: Debdoot Mukherjee, AI Head, Meesho",
    date: "Jun – Aug 2024",
    emoji: "📈",
    hue: 30,
    tags: ["BigQuery", "PySpark", "GCP", "XGBoost", "LightGBM", "Random Forest"],
    brief:
      "Feature engineering at scale for a trading agent: data for 10k+ tickers ingested into GCS and 1TB+ processed in BigQuery, with 5,000+ technical features engineered from 5 years of OHLCV data across 100+ firms.",
    more: [
      "Engineered 5k+ technical features from 5 years of OHLCV for 100+ firms using GCP, PySpark, TA-Lib and other tools.",
      "Ingested data for 10k+ tickers into Google Cloud Storage and processed 1TB+ in BigQuery, producing clean, partitioned datasets for training.",
      "Trained XGBoost, LightGBM and Random Forest models with hyperparameter tuning.",
      "Selected the top 2,000 features for the trading agent."
    ],
    arch: [
      { label: "Ingest", nodes: [{ name: "Google Cloud Storage", sub: "data for 10k+ tickers" }] },
      { label: "Process", nodes: [{ name: "BigQuery", sub: "1TB+ · clean, partitioned datasets" }] },
      { label: "Features", nodes: [{ name: "PySpark + TA-Lib", sub: "5,000+ features · 5 yrs OHLCV · 100+ firms" }] },
      { label: "Modelling", flow: true, nodes: [
        { name: "XGBoost · LightGBM · Random Forest", sub: "hyperparameter tuned" }, { name: "Feature selection", sub: "top 2,000" },
        { name: "Trading agent", sub: "" } ] }
    ]
  }
];
// ============================================================

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
document.getElementById("year").textContent = new Date().getFullYear();

const grid = $("#projectGrid");
const modal = $("#modal"), modalBody = $("#modalBody");
const detail = $("#detail"), detailBody = $("#detailBody"), crumb = $("#detailCrumb");
let lastFocus = null;

const chips = tags => `<div class="chips">${tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`;

// ---- Cards on the page ----
projects.forEach((p, i) => {
  // A div (not a button) so a playable <video> can live inside the card.
  const card = document.createElement("div");
  card.tabIndex = 0; card.setAttribute("role", "button");
  card.className = "pcard reveal" + (p.video ? " featured" : "");
  card.style.setProperty("--h", p.hue);
  const media = p.video
    ? `<div class="pmedia" title="Play demo"><img src="${p.poster}" alt="${esc(p.title)} demo"><span class="play">▶</span><span class="badge">Demo video</span></div>`
    : `<div class="pbanner"><span class="emoji">${p.emoji}</span><span class="pnum">0${i + 1}</span>${p.ongoing ? `<span class="badge">Ongoing</span>` : ""}</div>`;
  const audio = p.audio ? `<div class="paudio"><span class="m-label">🔊 Demo call audio</span><audio src="${p.audio}" controls preload="metadata"></audio></div>` : "";
  card.innerHTML = `${media}
    <div class="pinfo">
      <div class="row"><h3>${esc(p.title)}</h3><span class="date">${esc(p.date)}</span></div>
      <p class="psub">${esc(p.subtitle)}</p>
      ${chips(p.tags)}
      ${audio}
      <span class="open">View details →</span>
    </div>`;
  card.addEventListener("click", () => openModal(p));
  // Using the audio player must not open the details popup.
  const au = card.querySelector(".paudio");
  if (au) au.addEventListener("click", e => e.stopPropagation());
  // Hide the player if the audio file is missing, so the card never shows a dead player.
  if (au) au.querySelector("audio").addEventListener("error", () => { au.hidden = true; });
  card.addEventListener("keydown", e => {
    if (e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(p); }
  });
  // Clicking the video thumbnail plays the demo right in the card; the rest of the card opens details.
  const pm = card.querySelector(".pmedia");
  if (pm) pm.addEventListener("click", e => {
    e.stopPropagation();
    if (pm.classList.contains("playing")) return;
    document.querySelectorAll(".pmedia.playing video").forEach(v => v.pause());
    pm.classList.add("playing");
    card.style.transform = "";
    pm.innerHTML = `<video src="${p.video}" poster="${p.poster}" controls autoplay playsinline></video>`;
  });
  // cursor spotlight
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });
  grid.append(card);
});

// ---- Popup ----
function openModal(p) {
  lastFocus = document.activeElement;
  document.querySelectorAll(".pmedia.playing video, .paudio audio").forEach(m => m.pause());
  modalBody.innerHTML = `
    <div class="m-band" style="--h:${p.hue}">
      <span class="emoji">${p.emoji}</span>
      <div><p class="eyebrow-sm">${esc(p.date)}</p><h3 class="m-title">${esc(p.title)}</h3><p class="psub">${esc(p.subtitle)}</p></div>
    </div>
    <div class="m-sec"><span class="m-label">Overview</span><p class="m-brief">${esc(p.brief)}</p></div>
    ${p.audio ? `<div class="m-sec paudio"><span class="m-label">🔊 Demo call audio</span><audio src="${p.audio}" controls preload="metadata"></audio></div>` : ""}
    <div class="m-sec"><span class="m-label">Built with</span>${chips(p.tags)}</div>
    <div class="m-actions">
      <button class="btn primary" id="moreBtn">${p.video ? "Watch demo &amp; architecture →" : "Architecture &amp; details →"}</button>
      ${p.github ? `<a class="btn" href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
    </div>`;
  $("#moreBtn").addEventListener("click", () => { closeModal(true); openDetail(p); });
  modal.hidden = false;
  document.body.classList.add("lock");
  $("#moreBtn").focus();
}
function closeModal(keepLock) {
  modalBody.querySelectorAll("audio").forEach(m => m.pause());
  modal.hidden = true;
  if (!keepLock) { document.body.classList.remove("lock"); lastFocus && lastFocus.focus(); }
}
modal.addEventListener("click", e => { if (e.target.hasAttribute("data-close")) closeModal(); });

// ---- Architecture diagram ----
function archHTML(rows) {
  return rows.map((row, ri) => {
    const nodes = row.nodes.map((n, ni) => {
      const o = typeof n === "string" ? { name: n } : n;
      const arrow = row.flow && ni < row.nodes.length - 1 ? `<span class="arr">→</span>` : "";
      return `<div class="node"><b>${esc(o.name)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</div>${arrow}`;
    }).join("");
    const down = ri < rows.length - 1 ? `<div class="down">↓</div>` : "";
    return `<div class="arow"><div class="alabel">${esc(row.label)}${row.loop ? " <em>↻ loops until done</em>" : ""}</div>
      <div class="nodes">${nodes}</div></div>${down}`;
  }).join("");
}

// ---- Training curve (inline SVG line chart) ----
function curveSVG(c) {
  const W = 720, H = 300, L = 46, R = 640, T = 24, B = 250;
  const maxV = Math.ceil(Math.max(...c.series.flatMap(s => s.values)) / 5) * 5 + 1;
  const x = st => L + st / c.maxStep * (R - L), y = v => B - v / maxV * (B - T);
  const colors = ["var(--a2)", "var(--a3)"];
  const lastStep = c.steps[c.steps.length - 1];
  const yTicks = []; for (let v = 0; v < maxV; v += 5) yTicks.push(v);
  const xTicks = []; for (let st = 0; st <= c.maxStep; st += 1000) xTicks.push(st);
  const grid = yTicks.map(v => `<line x1="${L}" x2="${R}" y1="${y(v)}" y2="${y(v)}" class="cv-grid"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("");
  const xs = xTicks.map(st => `<text x="${x(st)}" y="${B + 18}" text-anchor="middle">${st.toLocaleString("en-US")}</text>`).join("");
  const gap = lastStep < c.maxStep ? `<rect x="${x(lastStep)}" y="${T}" width="${R - x(lastStep)}" height="${B - T}" class="cv-gap"/>
    <text x="${(x(lastStep) + R) / 2}" y="${T + 18}" text-anchor="middle">${esc(c.gapNote || "")}</text>` : "";
  const lines = c.series.map((s, k) => {
    const pts = c.steps.map((st, i) => [x(st), y(s.values[i])]);
    const last = s.values[s.values.length - 1];
    return `<path d="${pts.map((q, i) => (i ? "L" : "M") + q.join(",")).join(" ")}" fill="none" stroke="${colors[k]}" stroke-width="2.5"/>
      ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="${colors[k]}"><title>${esc(s.name)} at step ${c.steps[i].toLocaleString("en-US")}: ${s.values[i]}%</title></circle>`).join("")}
      <text x="${pts[0][0] + 10}" y="${pts[0][1] - 8}" class="cv-lbl">${esc(s.name)} ${s.values[0]}%</text>
      <text x="${pts[pts.length - 1][0] + 8}" y="${pts[pts.length - 1][1] + (k ? 16 : -10)}" class="cv-lbl" fill="${colors[k]}">${esc(s.name)} ${last}%</text>`;
  }).join("");
  const legend = c.series.map((s, k) => `<span><i style="background:${colors[k]}"></i>${esc(s.name === "WER" ? "WER · word error rate" : s.name === "CER" ? "CER · character error rate" : s.name)}</span>`).join("");
  return `<div class="curve card"><p class="cv-title">${esc(c.title)}</p><div class="cv-legend">${legend}</div>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${grid}${xs}${gap}${lines}
      <text x="${R}" y="${B + 40}" text-anchor="end">Training step</text></svg>
    ${c.caption ? `<p class="cv-cap">${fmt(c.caption)}</p>` : ""}</div>`;
}

function trainingHTML(t) {
  const tables = t.tables.map(tb => `<div class="card ttable"><span class="m-label">${esc(tb.title)}</span>
    <table>${tb.rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table></div>`).join("");
  const notes = t.notes.map(n => `<h3 class="t-h">${esc(n.title)}</h3><ul class="hl">${n.points.map(pt => `<li>${fmt(pt)}</li>`).join("")}</ul>`).join("");
  return `<h2 class="d-h">${esc(t.title)}</h2>
    ${t.intro.map(para => `<p class="t-p">${fmt(para)}</p>`).join("")}
    ${t.curve ? curveSVG(t.curve) : ""}
    <div class="tgrid">${tables}</div>
    ${notes}`;
}

// ---- Full project page ----
function openDetail(p) {
  crumb.textContent = p.title;
  const top = p.video
    ? `<div class="video-wrap"><video src="${p.video}" poster="${p.poster}" controls preload="metadata"></video></div>`
    : `<div class="dbanner" style="--h:${p.hue}"><span class="emoji">${p.emoji}</span><h1>${esc(p.title)}</h1><p>${esc(p.subtitle)}</p></div>`;
  detailBody.innerHTML = `
    ${top}
    <div class="d-title">${p.video ? `<h1>${esc(p.title)}</h1><p class="psub">${esc(p.subtitle)} · ${esc(p.date)}</p>` : `<p class="psub">${esc(p.date)}</p>`}
      ${chips(p.tags)}
      ${p.github ? `<a class="btn primary small" href="${p.github}" target="_blank" rel="noopener">View on GitHub →</a>` : ""}</div>
    ${p.audio ? `<h2 class="d-h">Demo call audio</h2><div class="paudio card"><audio src="${p.audio}" controls preload="metadata" onerror="this.parentElement.previousElementSibling.hidden=this.parentElement.hidden=true"></audio></div>` : ""}
    <h2 class="d-h">Architecture</h2>
    ${p.principle ? `<p class="principle">${esc(p.principle)}</p>` : ""}
    <div class="arch card">${archHTML(p.arch)}</div>
    ${p.training ? trainingHTML(p.training) : ""}
    <h2 class="d-h">Highlights</h2>
    <ul class="hl">${[p.brief, ...p.more].map(t => `<li>${fmt(t)}</li>`).join("")}</ul>`;
  detail.hidden = false;
  document.body.classList.add("lock");
  detail.scrollTop = 0;
  $("#detailBack").focus();
}
function closeDetail() {
  detail.querySelectorAll("video, audio").forEach(m => m.pause());
  detail.hidden = true;
  document.body.classList.remove("lock");
  lastFocus && lastFocus.focus();
}
$("#detailBack").addEventListener("click", closeDetail);
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!modal.hidden) closeModal(); else if (!detail.hidden) closeDetail();
});

// ---- Scroll reveal ----
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ================= EXPERIENCE (edit here) =================
// Use **text** for bold. A company can have `projects`; those show as clickable boxes inside it.
const experience = [
  {
    id: "cyient", company: "Cyient", role: "Data Scientist", date: "Nov 2025 – Present", place: "Bangalore",
    brief: "Computer vision and LLM-agent systems across two projects.",
    projects: [
      { id: "p1", n: "Project 1", title: "FTTH Landbase Creation", date: "Jul 2026 – Present",
        tags: ["Object detection", "Vision-language models", "Segmentation", "LangGraph", "MLflow"],
        points: [
          "Trained object-detection models (YOLO family) for several utility asset types, with data annotation, leakage-free splits, augmentation, GPU training and a model registry for experiment tracking.",
          "Applied a vision-language model to complex assets that need more intelligence to identify, and geolocated detections from street-level imagery.",
          "Built an aerial-imagery segmentation agent for sidewalks, roads, crosswalks and vegetation, and validated its output against OpenStreetMap.",
          "Own the computer-vision modules of the team's multi-agent pipeline (LangGraph, Celery, PostGIS)."
        ] },
      { id: "p2", n: "Project 2", title: "Aerospace Test-Case Automation", date: "Nov 2025 – Jun 2026",
        tags: ["Graph RAG", "Multi-agent", "Hybrid retrieval", "On-premise LLMs"],
        points: [
          "Architected a multi-agent RAG pipeline that drafts, parses and computes expected outputs for test cases, **cutting hours of manual test writing to minutes**.",
          "Designed a graph-based RAG engine that maps dependencies between requirements and traverses them to build tiered, token-budgeted prompts, with full detail for direct dependencies and summaries for deeper ones.",
          "Built a traceability engine linking requirements to test cases through hybrid keyword and vector-embedding retrieval with LLM-based final selection, reaching **94% recall**.",
          "Benchmarked open-source LLMs fully on-premise, so documents stay inside the network."
        ] }
    ]
  },
  {
    id: "accolade", company: "Accolade Tech Solutions", role: "Machine Learning Intern", date: "May 2023 – Aug 2024", place: "Remote",
    brief: "Face-recognition attendance system.",
    tags: ["FaceNet", "Face recognition"],
    points: [
      "Built an automated FaceNet attendance system, computing facial encodings for 250+ identities for tracking and recording.",
      "Validated the pipeline on real production data, achieving **87% F1** for accurate face matching and reliable attendance attribution."
    ]
  }
];
// ==========================================================

const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function showPopup(html) {
  lastFocus = lastFocus || document.activeElement;
  modalBody.innerHTML = html;
  modal.hidden = false;
  document.body.classList.add("lock");
  const f = modalBody.querySelector("button, a"); f && f.focus();
}

function projectPopup(co, pr) {
  showPopup(`
    <div class="m-band" style="--h:250">
      <span class="emoji">💼</span>
      <div><p class="eyebrow-sm">${esc(co.company)} · ${esc(pr.n)} · ${esc(pr.date)}</p><h3 class="m-title">${esc(pr.title)}</h3></div>
    </div>
    <div class="m-sec"><span class="m-label">What I did</span><ul class="m-points">${pr.points.map(t => `<li>${fmt(t)}</li>`).join("")}</ul></div>
    <div class="m-sec"><span class="m-label">Tech</span>${chips(pr.tags)}</div>
    <div class="m-actions"><button class="btn" id="backCo">← ${esc(co.company)}</button></div>`);
  $("#backCo").addEventListener("click", () => companyPopup(co));
}

function companyPopup(co) {
  const body = co.projects
    ? `<div class="m-sec"><span class="m-label">Overview</span><p class="m-brief">${esc(co.brief)}</p></div>
       <div class="m-sec"><span class="m-label">Projects · click to open</span></div>
       <div class="m-projects">${co.projects.map((p, i) => `
         <button class="mproj" data-i="${i}"><span>${esc(p.n)}</span><b>${esc(p.title)}</b><small>${esc(p.date)}</small></button>`).join("")}</div>`
    : `<div class="m-sec"><span class="m-label">What I did</span><ul class="m-points">${co.points.map(t => `<li>${fmt(t)}</li>`).join("")}</ul></div>
       <div class="m-sec"><span class="m-label">Tech</span>${chips(co.tags)}</div>`;
  showPopup(`
    <div class="m-band" style="--h:200">
      <span class="emoji">🏢</span>
      <div><p class="eyebrow-sm">${esc(co.place)} · ${esc(co.date)}</p><h3 class="m-title">${esc(co.company)}</h3><p class="psub">${esc(co.role)}</p></div>
    </div>
    ${body}`);
  modalBody.querySelectorAll(".mproj").forEach(b => b.addEventListener("click", () => projectPopup(co, co.projects[+b.dataset.i])));
}

const xp = $("#xpFlow");
experience.forEach((co, i) => {
  const box = document.createElement("div");
  box.className = "xbox reveal" + (co.projects ? " big" : "");
  box.tabIndex = 0; box.setAttribute("role", "button");
  box.innerHTML = `
    <span class="xdate">${esc(co.date)}</span>
    <h3>${esc(co.company)}</h3>
    <p class="xrole">${esc(co.role)}</p>
    <p class="xbrief">${esc(co.brief)}</p>
    ${co.projects ? `<div class="xprojs">${co.projects.map((p, j) => `
      <button class="xproj" data-j="${j}"><span>${esc(p.n)}</span>${esc(p.title)}</button>`).join("")}</div>` : chips(co.tags)}
    <span class="open">View details →</span>`;
  const open = () => { lastFocus = box; companyPopup(co); };
  box.addEventListener("click", open);
  box.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  box.querySelectorAll(".xproj").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation(); lastFocus = b; projectPopup(co, co.projects[+b.dataset.j]);
  }));
  xp.append(box);
  if (i < experience.length - 1) xp.insertAdjacentHTML("beforeend", `<span class="xarr">↑</span>`);
  io.observe(box);
});

// ================= CREATIVE LAYER =================
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

// ---- Neural-network background that reacts to the mouse ----
(() => {
  const cv = $("#net"); if (!cv) return;
  const ctx = cv.getContext("2d");
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, (W * H) / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.6 }));
  };
  addEventListener("resize", resize); resize();
  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  const LINK = 130;
  const frame = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 140) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }   // nodes shy away from the cursor
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) { ctx.strokeStyle = `rgba(124,140,255,${(1 - d / LINK) * .28})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const m = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (m < 190) { ctx.strokeStyle = `rgba(34,211,238,${(1 - m / 190) * .55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = m < 190 ? "rgba(34,211,238,.9)" : "rgba(160,170,255,.65)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  };
  if (!reduce) frame();
})();

// ---- Scroll progress bar + cursor glow ----
(() => {
  const bar = $("#progress"), glow = $("#glow");
  addEventListener("scroll", () => {
    const m = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (m > 0 ? scrollY / m * 100 : 0) + "%";
  }, { passive: true });
  if (finePointer) addEventListener("pointermove", e => { glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; glow.style.opacity = 1; });
})();

// ---- 3D tilt on cards ----
if (finePointer && !reduce) {
  document.querySelectorAll(".pcard, .pillars > div").forEach(el => {
    el.addEventListener("pointermove", e => {
      if (el.querySelector(".pmedia.playing")) return; // keep the card still while a video plays
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-6px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}
