/* ============================================================
   NYC Lean: events (single source of truth).
   The home page shows the next 3 upcoming events; the calendar
   page shows all upcoming, with past events listed below.
   Anything with a future date shows under "Upcoming"; once a
   date passes it moves to "Past" automatically.

   EDIT ME: add the next meetup at the top of the list:
     {
       date: "2026-06-07",   // YYYY-MM-DD (required)
       time: "2:00 PM",       // free text, "" if unknown
       location: "Mori",      // free text, "" if none / private
       locationUrl: "...",    // optional; makes the location a clickable map link
       rsvpUrl: "...",        // optional; Luma event link, shows a Register button
       title: "Textbook companion planning", // optional; omit for a regular meetup
       description: "..."     // optional, shown on the calendar page
     }
   For a talk, add a `talk` object instead of (or alongside) description
   to get a structured title / speaker / abstract template:
     {
       date: "2026-06-14",
       time: "2:00 PM",
       location: "The Pearl House",
       locationUrl: "...",
       talk: {
         title: "...",        // talk title
         titleUrl: "...",     // optional; links the talk title (e.g. slides or a recording)
         speaker: "...",      // presenter's name
         speakerUrl: "...",   // optional; links the speaker's name
         // or, for several presenters: speakers: [ { name: "...", url: "..." }, ... ]
         abstract: "...",     // talk abstract; `backticks` show as code
                              // "\n\n" starts a new paragraph
         abstractMore: "..."  // optional; collapsed behind a "Show more" control
       }
     }
   For several talks on one date, use `talks: [ {...}, {...} ]` (same
   fields as `talk`) in place of `talk`; each is shown with its own title.
   Order does not matter; entries are sorted by date.

   History below was compiled from the NYC thread on the Lean Zulip.
   ============================================================ */
window.NYC_LEAN_EVENTS = [

  /* ---- upcoming ---- (add the next meetup here) */
  { date: "2027-02-28", time: "", rsvpUrl: "https://luma.com/nt6ns1uk", location: "Location TBD", description: "Details to be announced." },

  { date: "2027-02-21", time: "", rsvpUrl: "https://luma.com/g6k30u2r", location: "Location TBD", description: "Details to be announced." },

  { date: "2027-02-14", time: "", rsvpUrl: "https://luma.com/rln9g30s", location: "Location TBD", description: "Details to be announced." },

  { date: "2027-02-07", time: "", rsvpUrl: "https://luma.com/vz3xykp2", location: "Location TBD", description: "Details to be announced." },

  { date: "2027-01-31", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/30ydwp22", location: "Location TBD",
    talk: {
      title: "Lean Systems and Cryptography with Uniqueness and Stack Allocations",
      speaker: "Alex Newman",
      abstract: "Both stack-allocated objects and uniqueness annotations are on the Lean FRO Year 4 compiler roadmap. Using AI I created a few tiny Lean unikernels to run on bare metal to test out Lean’s ability to be a systems language. They were small enough to be able to read most of the source code and merge small chunks of code at a time. At first the system was used mostly to run virtualized operating systems in the cloud, but quickly adapted to real hardware including a Pixel 9 Pro XL, a Pixel 10a, two Banana Pi R4 Wi-Fi 7 routers, and a Netgate 6100. Although written nearly completely in Lean, near-native performance and good cryptographic secret safety were achieved for research purposes. I show the importance of stack allocation/SROA, `@*` uniqueness contracts, and `@[secret]` values. Further research was started on constant-time security, but not completed in time for the abstract.",
      abstractMore: "This talk is not a merge proposal—I’m actively rewriting it from scratch and there’s still plenty of yak to shave. However, perhaps the compiler writers tasked with adding these features to Lean can learn a bit from my experiment. Uniqueness provides substantial safety for software authors while ergonomically not being burdensome. Stack allocation and SROA drove the greatest measurable speedup. Not having to worry about tracking DMA buffer ownership by hand, or worrying a private key was copied before wiping is a killer feature."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:00 PM", label: "Alex Newman" }
    ] },

  { date: "2027-01-24", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/rwwmbc96", location: "Location TBD",
    talk: {
      title: "Goedel-Prover-v3: A Frontier Lean Agent for Research-level Mathematics on a Single GPU",
      speakers: [
        { name: "Tomas Ortega" },
        { name: "Simon Park", url: "https://parksimon0808.github.io/" }
      ],
      abstract: "We will present our work on Goedel-Prover-V3, an open-source 27B model that achieves a new state-of-the-art* in formal theorem proving at < 100B scale and approaches research-level math. The model can be run locally on a single GPU for proof development.\n\nOur model saturates PutnamBench and FATE-H (undergrad- and junior grad-level problems) and sets a new state-of-the-art result on FATE-X (PhD qualifying exam-level problems) among all open-weights models. On ArXivLean June 2026 (research-level theorems), it writes a correct formal proof to 17 out of 46 research-level theorems, matching frontier models at 2T scale, at a lower cost!\n\nWe will also present mini-Lean-agent, a minimal yet powerful agentic harness for formal proofs, that we used to train the model.\n\nWe will discuss what these results suggest about the future of strong automated Lean proving with comparatively small, locally runnable models.\n\n*as of Friday, Dec 4th, 2026."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Tomas Ortega and Simon Park" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2027-01-16", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/nm79v7dp", location: "NYU Warren Weaver Hall, Room 109", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talks: [
      {
        title: "Title to be announced",
        speaker: "Yaroslav Kharkov",
        abstract: "Abstract will be announced closer to the event."
      },
      {
        title: "The Ballad of an Unfaithful Description of Computation in Mathlib",
        speaker: "Elan Roth",
        abstract: "During an independent study at the University of Pennsylvania, my collaborator and I submitted a PR to Mathlib formalizing computability theoretic reductions. After the PR was successfully merged, we realized our mistake, and its fix lay buried behind thousands of open Mathlib PRs. This talk will highlight the precariousness of truth as demonstrated by this misformalization."
      }
    ],
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:00 PM", label: "Yaroslav Kharkov" },
      { time: "4:10–4:40 PM", label: "Elan Roth: The Ballad of an Unfaithful Description of Computation in Mathlib" },
      { time: "4:40–6:00 PM", label: "Social" }
    ] },

  { date: "2027-01-10", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/fovqluv9", location: "NYU Warren Weaver Hall, Room 109", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Title to be announced",
      speaker: "Bill Peterson",
      abstract: "Abstract will be announced closer to the event."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Bill Peterson" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2026-12-13", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/9r0ui1p9", location: "NYU Warren Weaver Hall, Room 109", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Faster by Construction: Automated Implementation and Discovery of ZK Protocols in Lean",
      speakers: [
        { name: "Kristoffer Josefsson" },
        { name: "Martin Allen", url: "https://martyall.github.io" }
      ],
      abstract: "Formalizing top-level theorems in Lean enables automated discovery of provably correct zero-knowledge implementations that beat paper reference code on performance. It also turns formalization into a research engine—allowing us to swap cryptographic assumptions in place, generalize protocols, and uncover new cryptographic capabilities at speed."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Talk" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2026-12-06", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/9byfbuov", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "How to Formalize All of Mathematics",
      speaker: "Justin Asher",
      speakerUrl: "https://justinasher.me",
      abstract: "The mathematical literature contains more than 50 million pages, and formalizing it would take billions of lines of Lean. AI agents now enable large-scale formalizations, such as Fermat's Last Theorem and the Riemann hypothesis. The first formalization of Fermat's Last Theorem took 13 million lines, and a second, two months later, took under 2 million. In this talk, I will go over the bottlenecks and future of large-scale formalization."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Talk" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2026-11-22", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/oh836gax", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Iris-Lean",
      speaker: "Markus de Medeiros",
      speakerUrl: "https://www.markusde.ca",
      abstract: "Iris is a cutting-edge tool for program verification, with applications in distributed systems, cryptography, compiler correctness, and more. In this talk, I will give an overview of our recent port of Iris to Lean and describe how you can use it to verify your own systems. "
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Talk" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },
  
  { date: "2026-11-14", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/r4ltu6qs", location: "NYU Warren Weaver Hall (room TBA)", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Lean: Machine-Checked Mathematics, Software, and AI",
      speaker: "Leonardo de Moura",
      speakerUrl: "https://leodemoura.github.io",
      abstract: "Lean is an open-source programming language and proof assistant. You can use it to write mathematical definitions, theorems, and proofs, and to write programs and prove that they are correct. A small kernel checks every proof. If the kernel accepts a proof, it does not matter whether a person or an AI wrote it.\n\nLean proofs are growing exponentially: in the last twelve months, they grew by three orders of magnitude. AI systems are auto-formalizing mathematics at large scale, translating published results into Lean, and proving open conjectures. New software and hardware verification projects have started. AI agents now write much of this code and many of these proofs.\n\nIn this talk, I will explain what Lean is and how it works, using simple examples. No background in Lean or formal methods is needed. I will then show how Lean is used in mathematics, software and hardware verification, and AI, and discuss the challenges ahead."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Talk" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2026-11-08", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/86pfhyb9", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Formal verification for videogames?",
      titleUrl: "http://sprintgame.net/",
      speaker: "Zac Burton",
      abstract: "A case study on sprintgame.net, a track & field simulator, peaking at 2k WAU, whose design intent was extracted by an LLM as invariants, reviewed by hand, and proved in Lean 4 about models of the engine. In total 243 theorems were proved with no sorrys, and we tested that the proofs match the real game's shipped TypeScript on almost 1,000,000 cases. Along the way this led to 7 bugs being found and fixed! I will be walking through one full example; a lemma on threshold tables and the monotonicity theorem built on it, and the bug it exposed..."
    } },

  { date: "2026-11-01", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/9wtz3vhs", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-10-25", time: "3:00–6:00 PM", rsvpUrl: "https://luma.com/yls11ho5", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Ship Your Interpreters: Validating LLM-Written Semantics against the Binary",
      speaker: "Kiran Gopinathan",
      speakerUrl: "https://kirancodes.me",
      abstract: "Can language models write semantics for real world languages that can be trusted? Large language models are rapidly reducing the manual effort required to write the proofs for formal verification. However, the cost of writing specifications remains a bottleneck. Language semantics are one such specification, and are often large, subtle and hard to review, so an LLM-generated semantics cannot simply be checked by reading it. We propose a novel technique to make LLM-generated semantics trustworthy by verifying them against the binary implementation people actually run. We compile the language's interpreter to a machine with a formal model and prove that the binary refines the semantics, that is, “ship your interpreters”.",
      abstractMore: "We carry this out for a small WHILE language, whose C interpreter we compile to RISC-V. LLMs wrote the big-step semantics and a Lean 4 proof that the binary, run on the Sail RISC-V model, halts with a program's output exactly when the semantics derives it. The proof uses a port of MachCSL's machine-code separation logic to iris-lean, and along the way it exposed errors in the semantics' rules. The validated semantics becomes a foundation for verified tools whose guarantees reach the binary, such as a type system, a program logic, an abstract interpreter and a compiler."
    },
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:30 PM", label: "Talk" },
      { time: "4:30–6:00 PM", label: "Social" }
    ] },

  { date: "2026-10-18", time: "3:00–6:00 PM", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talks: [
      {
        title: "Formal Learning Theory in Lean 4",
        speaker: "Dhruv Gupta",
        speakerUrl: "https://zetesislabs.com/dhruv.html",
        abstract: "My work in learning theory sits at the intersection of combinatorics, measure theory, and complexity theory. I study when and how a learner can identify a function from labeled samples. Beyond machine learning, I am interested in foundational questions of broad mathematical interest: some questions of learnability are independent of ZFC, while notions of complexity and measurability connect the subject to model theory, computational geometry, and Banach space geometry, making it a natural target for Mathlib. In this talk, I will derive and formalize Pajor's inequality over infinite sets, discuss its origins in Banach space geometry, examine what formalization adds beyond the proof itself, and close with open directions for formal learning theory in Lean 4."
      },
      {
        title: "Lea: An Agent Backbone for Mathematician-Controlled Formalization in Lean",
        speakers: [
          { name: "Shaswat Patel", url: "https://shaswatpatel.github.io/" },
          { name: "Daniel Aarão Reis Arturi", url: "https://darturi.github.io/" }
        ],
        abstract: "Agentic systems now formalize research-level mathematics in Lean, but they are built for autonomy: the mathematician states a target and inspects a result. The alternative, a general-purpose coding harness, is domain-neutral and must be assembled into a formalization workspace before any mathematics begins. Mathematicians, however, report wanting to keep high-level control over how an argument is decomposed and established. We present Lea, a Lean-specific agent backbone for mathematician-facing software rather than a single interface.",
        abstractMore: "Lea exposes runs, sessions, and typed events through one application-neutral API, and ships with Lean tooling (blueprints, LSP, Loogle, SafeVerify) already wired. We report two applications built on it: LeaChat, a web client for interactive proof authoring, and LeaOverleaf, which formalizes theorems annotated directly in an Overleaf document; a session begun in either continues in the other. In a case study, a mathematician outlined a proof of the Durfee square generating function in a few natural-language messages, and Lea produced a complete Lean development from Mathlib alone, following the intended decomposition closely and requiring substantive correction at a single point. Lea and both applications are released as open source so that further mathematician-facing tools can be built on the same backbone."
      }
    ],
    schedule: [
      { time: "3:00–3:30 PM", label: "Introductions" },
      { time: "3:30–4:15 PM", label: "Dhruv Gupta: Formal Learning Theory in Lean 4" },
      { time: "4:15–5:00 PM", label: "Shaswat Patel and Daniel Aarão Reis Arturi: Lea: An Agent Backbone for Mathematician-Controlled Formalization in Lean" },
      { time: "5:00–6:00 PM", label: "Social" }
    ] },

  { date: "2026-10-11", time: "3:00–6:00 PM", location: "NYU Warren Weaver Hall, Room 1302", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "On the Alternating Bundle Problem",
      speaker: "Jack McCarthy",
      speakerUrl: "https://jackmccarthy.org",
      abstract: "Defining differential forms on manifolds has been blocked in Mathlib for over a year due to the difficulty of instantiating a smooth vector bundle of alternating maps. We analyze the `ContinuousAlternatingMap.compContinuousLinearMapCLM_contMDiff` problem, which is well known to Mathlib maintainers Kudryashov, Gouëzel and Dedecker. We present several results including a counter-example to analyticity in the infinite-dimensional, positive characteristic case; as well as positive analyticity results under mild assumptions."
    } },

  { date: "2026-10-04", time: "3:00–6:00 PM", location: "NYU Warren Weaver Hall, Room 102", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Converse to the Four-Vertex Theorem",
      speaker: "Kristoffer Josefsson",
      speakerUrl: "http://github.com/kejace",
      abstract: "I will describe formalizations of Gluck’s and Dahlberg’s Converse to the four-vertex theorem, some novel generalizations as well as a new proof in the discrete setting. I’ll also talk about some of the motivations behind the theorem accompanied by interactive visualizations."
    } },

  { date: "2026-09-27", time: "3:00–6:00 PM", location: "NYU Warren Weaver Hall, Room 102", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "qedbook: A computer algebra system that proves its answers",
      speaker: "Jon Kleid",
      speakerUrl: "https://www.linkedin.com/in/jonkleid/",
      abstract: "qedbook is a computer algebra system that provides proofs of its answers. Proof terms are emitted at the level of Lean 4's kernel, skipping the elaborator. Nanoda, a Rust reimplementation of the Lean kernel, checks the proofs in a few milliseconds, via the qedbook server or in the browser using WebAssembly. The qedbook math engine (written in C++, largely by Claude) is never trusted. I will show how the evaluation pipeline produces a proof, how the system has discovered some (very modest) new math, and how it can make AI-produced math more trustworthy for research and education."
    } },

  { date: "2026-09-20", time: "3:00–5:30 PM", location: "NYU Warren Weaver Hall, Room 102", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012",
    talk: {
      title: "Prove2Me and the formalization of Fermat's Last Theorem",
      titleUrl: "https://www.anthropic.com/research/formalizing-fermats-last-theorem",
      speaker: "Kunal Marwaha",
      speakerUrl: "https://kunalmarwaha.com/about",
      abstract: "Kunal will discuss Prove2Me, the collaborative platform used to coordinate theorem dependencies, Lean compilation, search, and reuse for Anthropic's multi-agent formalization of Fermat's Last Theorem."
    },
    schedule: [
      { time: "3:00–4:00 PM", label: "General chat" },
      { time: "4:00–5:00 PM", label: "Talk" },
      { time: "5:00–5:30 PM", label: "Discussion" }
    ] },

  { date: "2026-09-13", time: "3:00–6:00 PM", location: "NYU Warren Weaver Hall, Room 102", locationUrl: "https://www.google.com/maps/search/?api=1&query=Warren+Weaver+Hall%2C+251+Mercer+St%2C+New+York%2C+NY+10012", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-09-06", time: "2:00–4:00 PM", location: "The Pearl House", locationUrl: "https://www.google.com/maps/search/?api=1&query=The+Pearl+House%2C+160+Water+St%2C+New+York%2C+NY",
    talk: {
      title: "Composing CRDTs Convergent by Construction",
      speaker: "Alexander Städing",
      speakerUrl: "https://github.com/alexstaeding",
      abstract: "Conflict-Free Replicated Data Types (CRDTs) let replicas in distributed systems converge without central coordination, but real applications need to compose CRDTs, and classical CRDT theory does not guarantee that a composition will still converge. This talk presents a framework for building operation-based CRDTs from five combinators while preserving convergence by construction.",
      abstractMore: "The framework, its theory, and its proofs were developed entirely in Lean 4. Its reusable library, Crdtlib, serves as both a formal model and an executable verified implementation. Case studies include standard CRDTs, a complete application, and a JSON-structured tree CRDT comparable in expressiveness to Automerge. Alex will first give the 20-minute OOPSLA conference presentation and then walk through the Lean code in greater depth."
    },
    schedule: [
      { time: "2:00–2:30 PM", label: "Coffee" },
      { time: "2:30–3:15 PM", label: "Talk" },
      { time: "3:15 PM", label: "Social" }
    ] },

  { date: "2026-08-30", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY",
    talk: {
      title: "Formalizing Gromov's theorem on groups of polynomial growth in Lean",
      speaker: "Aaron Hill",
      speakerUrl: "https://github.com/Aaron1011",
      abstract: "This talk will present a Lean formalization of the forward direction of Gromov's polynomial growth theorem: every finitely generated group of polynomial growth is virtually nilpotent."
    },
    schedule: [
      { time: "2:00–2:45 PM", label: "Coffee" },
      { time: "2:45–3:45 PM", label: "Talk" },
      { time: "3:45 PM", label: "Social" }
    ] },

  { date: "2026-08-23", time: "2:00–4:00 PM", location: "The Pearl House", locationUrl: "https://www.google.com/maps/search/?api=1&query=The+Pearl+House%2C+160+Water+St%2C+New+York%2C+NY", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-08-02", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY",
    talk: {
      title: "From Proof to Practice: Extracting Verified Programs to Modern C++",
      speaker: "Joomy Korkut",
      speakerUrl: "https://joomy.korkutblech.com/",
      abstract: "Proof assistants are increasingly good environments for developing correct-by-construction programs, but deployment raises a different question: how should verified code leave the prover and enter real systems? This talk presents Crane, an extraction system from the Rocq Prover to modern C++ designed to make verified developments credible candidates for large-scale C++ integration.",
      abstractMore: "Crane generates readable functional-style C++ using disciplined ownership, stack-safe control flow, and standard zero-overhead abstractions, with support for mapping Rocq types to C++ standard-library types and other target-specific libraries. Although Crane is built for Rocq, the core questions should be familiar to Lean users: what should extraction guarantee, how much runtime should the target depend on, what should generated code look like, and how do we build trust in an unverified extractor? I will discuss Crane’s design, implementation challenges, AI-assisted development workflow, trust model, and early lessons from building a bridge between verified programming and production-oriented C++."
    } },

  { date: "2026-08-09", time: "2:00 PM", location: "Maiden Lane Public Atrium", locationUrl: "https://www.google.com/maps/search/?api=1&query=Maiden+Lane+Public+Atrium%2C+New+York%2C+NY", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-07-26", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-07-19", time: "12:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-07-12", time: "2:00 PM", location: "The Pearl House", locationUrl: "https://maps.app.goo.gl/sVi6u4CqRtn2MrWDA", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-07-05", time: "2:00 PM", location: "The Pearl House", locationUrl: "https://maps.app.goo.gl/sVi6u4CqRtn2MrWDA", description: "Open session to work on Lean and meet other people in the community. Bring a laptop." },

  { date: "2026-08-16", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY",
    talk: {
      title: "Prismriver: Formalization of Music Theory and Algorithmic Composition in Lean 4",
      speaker: "Claire Wang",
      speakerUrl: "https://clairewang.net/",
      abstract: "Music theory obeys a rich set of mathematical rules and symmetries. These symmetries follow mathematical structure which can be verified and expressed in the precise language of a proof assistant. By formalizing music theory in Lean 4, we open the door to verifiable algorithmic composition and accompaniment generation. We also enable monadic analysis of structures in music. Joint work with Leni Aniva."
    },
    schedule: [
      { time: "2:00–2:45 PM", label: "Coffee" },
      { time: "2:45–3:45 PM", label: "Talk" },
      { time: "3:45 PM", label: "Social" }
    ] },

  { date: "2026-06-28", time: "2:00 PM", location: "Nomadworks Times Square", locationUrl: "https://www.google.com/maps/search/?api=1&query=Nomadworks%2C+240+W+40th+St%2C+New+York%2C+NY+10018", rsvpUrl: "https://www.tagvenue.com/rsvp/e8012ff3-5ebf-40a8-8440-e03696561d46",
    talk: {
      title: "Numina Fuse",
      speaker: "Justin Asher",
      speakerUrl: "https://justinasher.me",
      abstract: "Numina Fuse is an autoformalization platform that enables users to interactively work with AI on their Lean projects. I will be going over the development and applications of Fuse."
    } },

  { date: "2026-06-21", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY", description: "Open discussion, short lightning talks on what you're working on, and a hands-on session to close out. Bring a laptop." },

  { date: "2026-06-14", time: "2:00 PM", location: "The Pearl House", locationUrl: "https://maps.app.goo.gl/sVi6u4CqRtn2MrWDA",
    talk: {
      title: "SampCert: Verified Differential Privacy in Lean",
      speaker: "Markus de Medeiros",
      speakerUrl: "https://www.markusde.ca",
      abstract: "Differential privacy is a suite of techniques for defining when, and how, a statistical program protects the privacy of its participants. Unfortunately, the history of differential privacy is mired with subtle implementation errors causing enormous privacy bugs. In this talk, I will go over the techniques we used to implement and verify differentially private programs in Lean."
    } },

  { date: "2026-06-07", time: "2:00 PM", location: "Tower 49", locationUrl: "https://www.google.com/maps/search/?api=1&query=Tower+49%2C+12+E+49th+St%2C+New+York%2C+NY",
    talk: {
      title: "Formalizing the Gelfand-Naimark-Segal Construction in Lean",
      speaker: "Gregory Wickham",
      speakerUrl: "http://gregorywickham.com/",
      abstract: "The GNS construction builds a Hilbert space and a *-homomorphism from a C*-algebra into the bounded operators on that space, an essential step in the proof of the Gelfand-Naimark theorem. The formalization has been merged into Mathlib."
    } },

  { date: "2026-05-31", time: "3:00 PM", location: "The Pearl House", locationUrl: "https://maps.app.goo.gl/sVi6u4CqRtn2MrWDA", description: "Open discussion, short lightning talks on who you are and what you're working on, planning for the month ahead and the group's future, and a hands-on session to close out. Bring a laptop." },

  /* ---- past ---- */
  { date: "2026-04-25", time: "12:00 PM", location: "Brooklyn Public Library, Cadman Plaza", title: "Textbook companion planning", description: "Scoped the Lean/Verso textbook companion, settling on Axler's Linear Algebra Done Right." },
  { date: "2026-04-19", time: "2:30 PM", location: "Mori", description: "Discussed a community Lean companion to Evan Chen's Infinitely Large Napkin." },
  { date: "2026-04-12", time: "2:00 PM", location: "Stavros Niarchos Foundation Library", title: "Library meetup", description: "Work on a post about the beth numbers." },
  { date: "2026-04-05", time: "3:00 PM", location: "", description: "Worked on rpylean and strict positivity of inductive types." },
  { date: "2026-03-01", time: "1:00 PM", location: "", description: "Worked on rpylean." },
  { date: "2026-02-22", time: "2:00 PM", location: "", title: "Snow-day meetup", description: "" },
  { date: "2026-02-01", time: "1:30 PM", location: "Mori", description: "" },
  { date: "2026-01-18", time: "2:00 PM", location: "", description: "Discussed PrimeNumberTheoremAnd." },
  { date: "2026-01-10", time: "1:00 PM", location: "", description: "Worked on PrimeNumberTheoremAnd." },
  { date: "2026-01-03", time: "3:00 PM", location: "Mori", description: "" },
  { date: "2025-12-20", time: "1:00 PM", location: "Mori", description: "Discussed finitely generated abelian groups." },
  { date: "2025-12-06", time: "3:00 PM", location: "Mori", description: "" },
  { date: "2025-11-22", time: "5:00 PM", location: "Mori", description: "" },
  { date: "2025-11-15", time: "", location: "", description: "" },
  { date: "2025-11-08", time: "11:00 AM", location: "Mori", description: "Discussed L'Hôpital and FormalBook." },
  { date: "2025-11-02", time: "3:00 PM", location: "Mori", description: "" },
  { date: "2025-10-25", time: "3:00 PM", location: "Mori", description: "Looked at a Mathlib PR and the Rupert-shape problem." },
  { date: "2025-10-04", time: "1:00 PM", location: "Mori", description: "" },
  { date: "2025-09-27", time: "", location: "", description: "" },
  { date: "2025-09-20", time: "", location: "", description: "Shared a spectral-theorem formalization." },
  { date: "2025-09-07", time: "1:30 PM", location: "", description: "" },
  { date: "2025-08-30", time: "1:30 PM", location: "", description: "" },
  { date: "2025-08-16", time: "3:00 PM", location: "", description: "" },
  { date: "2025-07-19", time: "2:00 PM", location: "", description: "" },
  { date: "2025-07-13", time: "2:30 PM", location: "", description: "" },
  { date: "2025-06-28", time: "2:00 PM", location: "", description: "" },
  { date: "2025-06-14", time: "", location: "", description: "" },
  { date: "2025-06-07", time: "", location: "", description: "" },
  { date: "2025-05-25", time: "12:00 PM", location: "Union Square", description: "Lean hacking at the Taiwan Festival." },
  { date: "2025-05-18", time: "1:30 PM", location: "Madison Square Park", description: "" },
  { date: "2025-05-03", time: "1:00 PM", location: "Madison Square Park", description: "" },
  { date: "2025-04-26", time: "", location: "", description: "" },
  { date: "2025-04-12", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2025-04-05", time: "1:30 PM", location: "", description: "Worked on rpylean." },
  { date: "2025-03-29", time: "1:15 PM", location: "", description: "" },
  { date: "2025-03-22", time: "1:00 PM", location: "", description: "" },
  { date: "2025-03-16", time: "5:00 PM", location: "", description: "" },
  { date: "2025-03-01", time: "3:00 PM", location: "", description: "" },
  { date: "2025-02-22", time: "1:00 PM", location: "", description: "" },
  { date: "2025-02-08", time: "1:00 PM", location: "", description: "" },
  { date: "2025-02-01", time: "1:00 PM", location: "", description: "" },
  { date: "2025-01-25", time: "12:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "Worked on PrimeNumberTheoremAnd." },
  { date: "2025-01-18", time: "1:30 PM", location: "Stumptown Coffee, Ace Hotel", description: "Finished a polynomial-span proof." },
  { date: "2025-01-11", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2025-01-04", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-12-29", time: "", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-12-07", time: "12:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-11-30", time: "3:15 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-11-23", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-11-17", time: "3:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "Dispatched the last sorry on Carleson 5.2.9." },
  { date: "2024-11-09", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-10-27", time: "1:00 PM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-10-20", time: "1:00 PM", location: "Madison Square Park", description: "Discussed ImProver." },
  { date: "2024-10-12", time: "12:00 PM", location: "Madison Square Park", description: "" },
  { date: "2024-10-05", time: "1:00 PM", location: "Madison Square Park", description: "" },
  { date: "2024-09-29", time: "11:30 AM", location: "Stumptown Coffee (29th St)", description: "Worked on a generating-functions formalization." },
  { date: "2024-09-22", time: "12:30 PM", location: "Madison Square Park", description: "" },
  { date: "2024-09-15", time: "1:00 PM", location: "Madison Square Park", description: "" },
  { date: "2024-09-08", time: "11:00 AM", location: "Stumptown Coffee, Ace Hotel", description: "" },
  { date: "2024-08-31", time: "11:00 AM", location: "Madison Square Park", description: "" },
  { date: "2024-08-24", time: "11:00 AM", location: "Madison Square Park", description: "" },
  { date: "2024-08-17", time: "11:00 AM", location: "Stumptown Coffee, Ace Hotel", description: "Worked on generatingfunctionology." },
  { date: "2024-07-21", time: "11:15 AM", location: "Stumptown Coffee, Ace Hotel", description: "Worked on Carleson lemma 5.2.9." },
  { date: "2024-07-13", time: "11:00 AM", location: "Stumptown Coffee, Ace Hotel", description: "Figured out Carleson lemma 5.1.1." },
  { date: "2024-06-09", time: "1:00 PM", location: "Chelsea Market", description: "" },
  { date: "2024-05-26", time: "1:00 PM", location: "Chelsea Market", description: "Worked through Lean tutorial puzzles." },
  { date: "2024-05-05", time: "6:00 PM", location: "Veselka, East Village", title: "The first NYC Lean meetup", description: "The group's first in-person gathering." }
];
