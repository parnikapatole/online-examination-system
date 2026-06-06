/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Exam, Question, UserAttempt } from './types';

export const DEFAULT_EXAMS: Exam[] = [
  {
    id: 'web-dev',
    title: 'Web Engineering & Advanced React',
    description: 'Deals with functional reactivity, virtual DOM diffing, async state synchronization, engine bottlenecks, and web platform APIs.',
    durationMinutes: 5,
    category: 'Software Engineering',
  },
  {
    id: 'cs-infra',
    title: 'Data Structures & Algorithm Design',
    description: 'Covers graph optimization, binary trees, dynamic programming paradigms, recursion trees, and complexity bounds.',
    durationMinutes: 8,
    category: 'Computer Science',
  },
  {
    id: 'cloud-system',
    title: 'Cloud Computing & Scalable Architecture',
    description: 'Focuses on consensus algorithms, distributed sharding, CDN propagation caching, load partitioning, and microservice mesh patterns.',
    durationMinutes: 6,
    category: 'System Architecture',
  },
  {
    id: 'cyber-sec',
    title: 'Cybersecurity, Cryptography & Threat Mitigation',
    description: 'Explores symmetric/asymmetric cryptosystems, zero-trust infrastructure, token security protocols, injections, and buffer overflows.',
    durationMinutes: 7,
    category: 'Security Engineering',
  },
  {
    id: 'database-systems',
    title: 'Database Engineering, Query Tuning & Storage',
    description: 'Covers storage engines (B-Trees, LSM-Trees), isolation states (Serializable, Snapshots), transaction write-ahead logs, and replication patterns.',
    durationMinutes: 10,
    category: 'Data Infrastructure',
  },
  {
    id: 'ai-ml',
    title: 'Machine Learning Platforms & Deep Learning',
    description: 'Deals with neural networks, backpropagation mechanics, training hyper-variables, self-attention mechanisms, and vector embeddings.',
    durationMinutes: 10,
    category: 'Artificial Intelligence',
  },
  {
    id: 'mobile-eng',
    title: 'Mobile Systems & Software Architecture',
    description: 'Focuses on virtual machinery (JVM, Dalvik/ART), reference leaks, multi-threaded schedules, native bridge compilation, and rendering layouts.',
    durationMinutes: 8,
    category: 'Software Engineering',
  },
  {
    id: 'devops-ci',
    title: 'DevOps Automation & Orchestration Design',
    description: 'Targets infrastructure as code pipelines, container isolation layers (namespaces, cgroups), high-availability clustering, and proxy gateways.',
    durationMinutes: 9,
    category: 'Operations Engineering',
  },
  {
    id: 'comp-systems',
    title: 'Computer Systems, Memory & Kernel Internals',
    description: 'Explores virtual memory paging, CPU cache lines (L1-L3 coherence), mutex contention, race patterns, and kernel/user transition interrupts.',
    durationMinutes: 8,
    category: 'Computer Science',
  },
  {
    id: 'game-engine',
    title: 'Game Engine Real-time Graphics & Simulation',
    description: 'Highlights modern shader pipelines, bounding-volume hierarchies (BVH), spatial matrices, delta physics loops, and double-buffer swaps.',
    durationMinutes: 6,
    category: 'Interactive Systems',
  },
];

export const DEFAULT_QUESTIONS: Question[] = [
  // WEB DEV QUESTIONS
  {
    id: 'web-q1',
    examId: 'web-dev',
    questionText: 'Which React Hook is specifically designed for staging updates to state transitions that can be aborted or run in the background without freezing the layout?',
    options: [
      'useReducer()',
      'useTransition()',
      'useDeferredValue()',
      'useInsertionEffect()'
    ],
    correctOptionIndex: 1,
    explanation: 'useTransition() lets you mark state updates as transactions/transitions, allowing them to be run non-blocking in the background so the user interface remains responsive during costly rendering operations.',
    tags: ['React Hooks', 'Performance'],
    difficulty: 'medium',
  },
  {
    id: 'web-q2',
    examId: 'web-dev',
    questionText: 'What occurs during a "Layout Thrashing" sequence in browser layout engines?',
    options: [
      'The browser engine completely discards the layer tree because of a graphic GPU memory overflow.',
      'Repeated writes and consecutive reads of style/layout properties force synchronous reflow calculations.',
      'A component forces too many HMR compilation segments, killing client-side memory reserves.',
      'CSS animations fail to assign "will-change" properties, resulting in jerky rendering speeds.'
    ],
    correctOptionIndex: 1,
    explanation: 'Layout Thrashing happens when JavaScript repeatedly writes to the DOM and then reads layout styles (like computed clientHeight) in rapid succession. This forces the browser to discard cached layouts and perform synchronous reflows on each iteration.',
    tags: ['Browser Engine', 'Layout Optimization'],
    difficulty: 'hard',
  },
  {
    id: 'web-q3',
    examId: 'web-dev',
    questionText: 'Under the HTTP/2 and HTTP/3 multiplexing layer, what exact issue does HTTP/3 solve by shifting from TCP to UDP?',
    options: [
      'Head-of-Line Blocking at the TCP transport connection layer',
      'Server-side resource compression bottlenecks',
      'Double TLS handshaking connection overheads',
      'Port sniffing limits on client-side proxy hubs'
    ],
    correctOptionIndex: 0,
    explanation: 'Over TCP, if a packet is lost, all subsequent multiplexed HTTP/2 streams stall because standard TCP guarantees ordered stream restoration. HTTP/3 runs on QUIC (UDP), meaning individual packet loss only stalls the stream carrying that packet, resolving Head-of-Line Blocking.',
    tags: ['Protocols', 'Networks'],
    difficulty: 'hard',
  },
  {
    id: 'web-q4',
    examId: 'web-dev',
    questionText: 'Which Tailwind v4 command or prefix is standard for adding keyframes/animations in pure utility styles?',
    options: [
      'An inline modifier classes setup e.g. "animate-pulse"',
      'Declaring theme config options under global "@theme" in the root CSS file',
      'Writing manual inline style blocks in HTML layout definitions directly',
      'Declaring raw keyframes directly inside each utility tag'
    ],
    correctOptionIndex: 1,
    explanation: 'Tailwind v4 shifts all configurations of custom animations, colors, and tokens directly inside the "@theme" directive in the main index.css file, removing the need for a separate tailwind.config.js.',
    tags: ['Tailwind CSS', 'Styles'],
    difficulty: 'easy',
  },
  {
    id: 'web-q5',
    examId: 'web-dev',
    questionText: 'What is the primary benefit of React fiber architecture compared to the legacy Stack reconciler?',
    options: [
      'It allows direct mutation of the DOM without an abstract virtual representation.',
      'It permits breaking reconciliation work into incremental chunks to avoid blocking the main thread.',
      'It supports automatic compilation of standard JS code into high-octane WebAssembly bindings.',
      'It runs component rendering logic inside background Web Service Worker threads automatically.'
    ],
    correctOptionIndex: 1,
    explanation: 'React Fiber allows the reconciler to pause, resume, prioritize, or discard work chunks dynamically, ensuring that high-priority updates (like typing inputs) are fully responsive and main-thread blocks are minimized.',
    tags: ['React Architecture', 'Advanced'],
    difficulty: 'hard',
  },

  // CS FUNDAMENTALS QUESTIONS
  {
    id: 'cs-q1',
    examId: 'cs-infra',
    questionText: 'In a standard Min-Heap data structure, what is the tight asymptotic time complexity of a decrement-key operation followed by re-balancing?',
    options: [
      'O(1) amortized',
      'O(log N)',
      'O(N)',
      'O(N log N)'
    ],
    correctOptionIndex: 1,
    explanation: 'Decrementing a key can cause the element to float up toward the root of the heap. This upward heapify process (sift-up) visits at most the height of the binary tree, which is strictly bounded by O(log N).',
    tags: ['Heaps', 'Asymptotics'],
    difficulty: 'medium',
  },
  {
    id: 'cs-q2',
    examId: 'cs-infra',
    questionText: 'Which algorithm is highly specialized for finding the single-source shortest path in a weighted graph where edge costs can be negative, but no negative cycles are reachable?',
    options: [
      'Dijkstra\'s Algorithm with Fibonacci Heaps',
      'Bellman-Ford Algorithm',
      'Floyd-Warshall Dynamic Algorithm',
      'Kruskal\'s Spanning Tree Protocol'
    ],
    correctOptionIndex: 1,
    explanation: 'Dijkstra fails on graphs with negative edge weights. The Bellman-Ford algorithm accommodates negative weights, computing single-source results in O(V * E) time, and detects reachable negative weight cycles.',
    tags: ['Graphs', 'Optimization'],
    difficulty: 'medium',
  },
  {
    id: 'cs-q3',
    examId: 'cs-infra',
    questionText: 'What is the primary advantage of a B-Tree array design compared to a balanced AVL Binary Search Tree for database storage on secondary disk drives?',
    options: [
      'Better worst-case search complexity of O(log(log N))',
      'Larger branching factor which reduces node traversals and high-cost disk I/O operations',
      'The ability to store elements in fully unordered arrays without pointer nodes',
      'Total avoidance of re-balancing operations during insert triggers'
    ],
    correctOptionIndex: 1,
    explanation: 'B-Trees have a massive branching factor (wide and shallow trees). Since database records lie on secondary disk storage, reading a node is costly; limiting traversals to just 3 or 4 deep B-Tree node fetches is much faster than crawling a deep binary AVL pathway.',
    tags: ['Database Systems', 'Trees'],
    difficulty: 'hard',
  },
  {
    id: 'cs-q4',
    examId: 'cs-infra',
    questionText: 'What core design paradigm does Floyd-Warshall depend on to discover all-pairs shortest paths in a directed structure?',
    options: [
      'Greedy Node Traversal',
      'Divide and Conquer',
      'Dynamic Programming',
      'Backtracking with Alpha-Beta pruning'
    ],
    correctOptionIndex: 2,
    explanation: 'Floyd-Warshall uses a clean Dynamic Programming grid layout. It incrementally reviews if routing paths can be optimized through helper node sub-graphs (from node 1 up to V), solving in O(V^3) complexity.',
    tags: ['Dynamic Programming', 'Graphs'],
    difficulty: 'medium',
  },
  {
    id: 'cs-q5',
    examId: 'cs-infra',
    questionText: 'If we compile standard quicksort with an initial quick "median-of-three" pivot selection safeguard, what is our absolute worst-case comparison ceiling?',
    options: [
      'O(N log N)',
      'O(N^2)',
      'O(N!)',
      'O(N^1.5)'
    ],
    correctOptionIndex: 1,
    explanation: 'Even with a fast median-of-three design, adversarial inputs can still force unbalanced partitions at each step (e.g., highly custom repeating arrays or synthetic distribution inputs), leaving the absolute worst-case complexity bound at O(N^2).',
    tags: ['Sorting', 'Complex Theory'],
    difficulty: 'hard',
  },

  // CLOUD ARCHITECTURE QUESTIONS
  {
    id: 'cloud-q1',
    examId: 'cloud-system',
    questionText: 'What core Distributed Consensus issue does the Raft protocol solve, and what are its key state roles?',
    options: [
      'Solving client caching; Roles are Node, Mesh, Proxies',
      'Ensuring replica synchronization; Roles are Leader, Follower, Candidate',
      'Managing encryption keys; Roles are Signer, Issuer, Verifier',
      'Load redistribution; Roles are Master, Worker, Sentry'
    ],
    correctOptionIndex: 1,
    explanation: 'Raft manages replicated logs over a cluster of nodes. The nodes transition cleanly among three distinct roles: Leader (handles client writes), Follower (replicates logs), and Candidate (triggers election protocols if the header leader goes down).',
    tags: ['Distributed Systems', 'Consensus'],
    difficulty: 'medium',
  },
  {
    id: 'cloud-q2',
    examId: 'cloud-system',
    questionText: 'According to CAP Theorem, what partition choice does a relational DB like PostgreSQL make during total network segregation (split)?',
    options: [
      'PG rejects system updates to guarantee absolute Consistency (CP system)',
      'PG accepts all updates with slow sync queues, ensuring Availability (AP system)',
      'PG drops partition limits completely to maintain constant partition tolerance',
      'PG switches into dynamic masterless mesh mode automatically'
    ],
    correctOptionIndex: 0,
    explanation: 'PostgreSQL relies on strong ACID properties and standard primary-secondary consensus. In a true hardware partition split where replica sync is lost, it will reject write updates on the segmented sides to ensure data is never inconsistent (CP behavior).',
    tags: ['CAP Theorem', 'Databases'],
    difficulty: 'medium',
  },
  {
    id: 'cloud-q3',
    examId: 'cloud-system',
    questionText: 'What strategy is key to Consistent Hashing, particularly when cache nodes are added or removed under massive cluster operations?',
    options: [
      'Hashing keys into standard static index slots modulo N.',
      'Mapping both web requests and servers on a single numerical wrap-around hashing ring.',
      'Broadcasting key updates across all replica nodes simultaneously using gossip channels.',
      'Restricting files to single static storage nodes based on physical client distance.'
    ],
    correctOptionIndex: 1,
    explanation: 'Consistent Hashing places servers and cached objects on a virtual mathematical ring overlay. When a server goes down, only keys stored on that localized slice are reassigned, sparing 90%+ of the remaining nodes from catastrophic cache invalidation fires.',
    tags: ['Hashing', 'Scalability'],
    difficulty: 'hard',
  },
  {
    id: 'cloud-q4',
    examId: 'cloud-system',
    questionText: 'What is the role of a dead-letter queue (DLQ) in asynchronous event messaging brokers (like RabbitMQ or AWS SQS)?',
    options: [
      'Optimizing query response speeds for expired metadata',
      'Isolating and storing messages that cannot be successfully processed after multiple retry attempts',
      'Dumping spam messages dynamically based on origin IP',
      'Broadcasting status metrics of offline database nodes'
    ],
    correctOptionIndex: 1,
    explanation: 'A DLQ isolates bad, un-parseable, or faulty messages that cause consumer crashes. Instead of clogging the queue or throwing processing errors indefinitely, the broken events transition into the DLQ for manual inspection by support teams.',
    tags: ['Asynchronous Design', 'Brokers'],
    difficulty: 'easy',
  },
  {
    id: 'cloud-q5',
    examId: 'cloud-system',
    questionText: 'Under heavy microservices choreography, what are the primary tradeoffs of a "Saga Pattern" compared to standard two-phase commit (2PC) transactions?',
    options: [
      'Sagas completely avoid network queries but require extreme GPU hardware capacity.',
      'Sagas trade off immediate consistency for eventual consistency, using compensating events to revert failures non-blockingly.',
      'Sagas guarantee absolute ACID guarantees at the cost of instant lock closures.',
      'Sagas only execute inside isolated local client caches without server queries.'
    ],
    correctOptionIndex: 1,
    explanation: 'Two-Phase Commit (2PC) blocks resources on all participant servers until complete, causing severe performance bottlenecks. Sagas execute separate local transactions in series. If a transaction down the chain fails, Sagas run manual "compensating transactions" to undo the partial edits, upholding eventual consistency.',
    tags: ['System Design Patterns', 'Microservices'],
    difficulty: 'hard',
  },

  // CYBERSECURITY QUESTIONS
  {
    id: 'sec-q1',
    examId: 'cyber-sec',
    questionText: 'Which of the following describes the fundamental distinction between symmetric and asymmetric cryptography models?',
    options: [
      'Symmetric employs a single secret key for both operations, whereas asymmetric utilizes a mathematically linked public-private key pair.',
      'Symmetric encryption is structurally slower and more complex to calculate than asymmetric models.',
      'Asymmetric algorithms are strictly confined to local browser contexts with symmetric models for cloud queries.',
      'Symmetric security requires active connection handshakes while asymmetric runs completely offline.'
    ],
    correctOptionIndex: 0,
    explanation: 'Symmetric cryptography utilizes a single matching secret key to encrypt and decrypt information. Asymmetric cryptography resolves key-sharing issues by creating a public key to safely encrypt and a corresponding private key held securely to decrypt.',
    tags: ['Cryptography', 'Security Protocols'],
    difficulty: 'easy',
  },
  {
    id: 'sec-q2',
    examId: 'cyber-sec',
    questionText: 'Which architectural framework operates under the primary constraint of "never trust, always verify" in order to systematically prevent lateral breach elevation?',
    options: [
      'Token Ring Topology Encryption',
      'Zero Trust Network Architecture (ZTNA)',
      'Asymmetric Key Rotating Framework',
      'Encrypted Stateful WebSocket Handshaking'
    ],
    correctOptionIndex: 1,
    explanation: 'Zero Trust Network Architecture (ZTNA) eliminates default inside trust, requiring continuous token authorizations, micro-segmentation, and device health audits at every access transition point, stopping intruders from moving laterally.',
    tags: ['Architecture', 'Threat Mitigation'],
    difficulty: 'medium',
  },
  {
    id: 'sec-q3',
    examId: 'cyber-sec',
    questionText: 'How does a Cross-Site Request Forgery (CSRF) attack hijack a client browser context to target an authenticated web application?',
    options: [
      'It executes high-frequency port scanning on the client device during active compilation runs.',
      'It tricks the browser into sending authenticated server requests with original credentials to a site where the user has an active session.',
      'It overrides the local HMR host routing loop to capture dynamic layout keystrokes.',
      'It poisons the client DNS Resolver memory to redirect all browser queries to a cloned UI.'
    ],
    correctOptionIndex: 1,
    explanation: 'CSRF exploits automatic browser session cookie handling. A malicious site prompts the browser to dispatch background requests to the target app; because the user is logged in, the browser appends credentials automatically, triggering actions without user consent.',
    tags: ['Web Security', 'Vulnerabilities'],
    difficulty: 'hard',
  },

  // DATABASE SYSTEMS QUESTIONS
  {
    id: 'db-q1',
    examId: 'database-systems',
    questionText: 'What is the core architectural write-path benefit and cost of an LSM-Tree index compared to a traditional B-Tree?',
    options: [
      'LSM-Trees suffer from extreme write lock delays but guarantee near-instant range searches.',
      'LSM-Trees maximize write speeds through sequential appends to a MemTable/SSTable system, trading off read speed which might span multiple files.',
      'LSM-Trees discard raw indices on power losses to bypass log creation overheads.',
      'LSM-Trees can only operate on volatility buffers, forcing constant main memory locks.'
    ],
    correctOptionIndex: 1,
    explanation: 'LSM-Trees convert random writes into sequential appends by logging to an in-memory MemTable and flushing sorted runs to SSTables on disk. This gives outstanding write speeds, but reads can slow because multiple SSTable files must be searched unless optimized with Bloom filters.',
    tags: ['Storage Engines', 'Indexing'],
    difficulty: 'hard',
  },
  {
    id: 'db-q2',
    examId: 'database-systems',
    questionText: 'Which transaction Isolation Level provides complete safety against Dirty Reads, Non-repeatable Reads, and Phantom Reads?',
    options: [
      'Read Committed',
      'Read Uncommitted',
      'Repeatable Read',
      'Serializable'
    ],
    correctOptionIndex: 3,
    explanation: 'Serializable isolation treats transactions as if they occurred in a isolated serial sequence. It completely blocks all concurrency anomalies (dirty reads, non-repeatable reads, phantom reads) at the cost of high transaction lock blocks.',
    tags: ['Transactions', 'Concurrency'],
    difficulty: 'medium',
  },
  {
    id: 'db-q3',
    examId: 'database-systems',
    questionText: 'What is the role of a Write-Ahead Log (WAL) inside transactional database storage engines?',
    options: [
      'Compressing cold dataset blocks before archiving indexes into slow tape spaces.',
      'Recording all modifications to a sequential disk log before updating data page blocks, guaranteeing ACID durability.',
      'Serving database execution query steps dynamically to secondary clusters.',
      'Encrypting data buffers in memory to block operating system file reads.'
    ],
    correctOptionIndex: 1,
    explanation: 'WAL ensures durability. Appending transaction records sequentially to disk is extremely fast; in the event of a sudden system crash, the database can safely replay the log from the last checkpoint to restore data page integrity completely.',
    tags: ['ACID Properties', 'Durability'],
    difficulty: 'medium',
  },

  // MACHINE LEARNING QUESTIONS
  {
    id: 'ai-q1',
    examId: 'ai-ml',
    questionText: 'Which mathematical component inside a Transformer neural network enables it to weigh elements across arbitrary distances simultaneously?',
    options: [
      'Gradient clipping momentum thresholds',
      'Self-Attention mechanism using Query, Key, and Value vector mappings',
      'Sigmoid activation scales over deep convolutional layers',
      'L2 penalty weight decay configurations in feed-forward maps'
    ],
    correctOptionIndex: 1,
    explanation: 'Self-Attention projects tokens into Query, Key, and Value vectors. Correlating Queries and Keys gives dynamic relevance coefficients used to scale Value vectors, letting the network map semantic bonds without step limits.',
    tags: ['Transformers', 'Neural Networks'],
    difficulty: 'hard',
  },
  {
    id: 'ai-q2',
    examId: 'ai-ml',
    questionText: 'What is the primary role of a Vector Database in modern LLM Retrieval-Augmented Generation (RAG) pipelines?',
    options: [
      'Compiling standard TypeScript source code structures into fast native CUDA kernels.',
      'Running low-latency mathematical searches to extract documents matching semantic embedding dimensions.',
      'Holding relational tables and secondary keys for user login metadata.',
      'Monitoring request-response packet structures of web proxy setups.'
    ],
    correctOptionIndex: 1,
    explanation: 'Vector Databases leverage indices like HNSW to find similar high-dimensional embeddings. During RAG, query strings are embedded and similar chunks are fetched from vector databases to supply LLM context buffers with factual references.',
    tags: ['Vector Databases', 'RAG Design'],
    difficulty: 'medium',
  },
  {
    id: 'ai-q3',
    examId: 'ai-ml',
    questionText: 'In neural network optimization, what causes the classic Vanishing Gradient phenomenon?',
    options: [
      'The learning coefficients scale exponentially, throwing parameters off mathematical boundaries.',
      'Gradients shrink exponentially during backward leaps due to cumulative multiplications of tiny fractional derivatives in activations like Sigmoid.',
      'The host GPU encounters severe VRAM allocation spikes, discarding deep learning variables.',
      'The initialization layer starts with absolute zero loss targets, yielding zero weight adjustments.'
    ],
    correctOptionIndex: 1,
    explanation: 'Activations like Sigmoid and Tanh have derivatives bounded below 0.25. As gradients flow back through deep networks, chain-rule multiplications cause the adjustments to shrink exponentially, leaving the earliest layers with virtually static weights.',
    tags: ['Optimization', 'Deep Learning'],
    difficulty: 'medium',
  },

  // MOBILE SYSTEMS QUESTIONS
  {
    id: 'mob-q1',
    examId: 'mobile-eng',
    questionText: 'How does Android’s contemporary ART environment speed runtime performance compared to the legacy Dalvik VM?',
    options: [
      'ART runs bytecode compilation entirely on cloud nodes, reducing terminal workloads.',
      'ART employs Ahead-Of-Time (AOT) compiler routines paired with JIT profiling to build precompiled machine binaries.',
      'ART replaces the garbage collection core, forcing hand-written pointer releases.',
      'ART completely turns off layout compilation, using pre-rasterized layout images.'
    ],
    correctOptionIndex: 1,
    explanation: 'Dalvik compiled and translated code to native files on every runtime query (JIT). ART uses AOT during system downtime or installation to create native binaries, and JIT profiling for high-frequency code branches, achieving smoother frame pacing.',
    tags: ['Virtual Machines', 'Compilers'],
    difficulty: 'hard',
  },
  {
    id: 'mob-q2',
    examId: 'mobile-eng',
    questionText: 'Which programmatic pattern regularly triggers memory leaks in modern mobile applications?',
    options: [
      'Retaining a reference to an active Activity or View context inside a long-lived background singleton or thread.',
      'Initiating too many async threads during initialization steps.',
      'Converting responsive views into static graphics layouts.',
      'Parsing unstructured JSON strings without assigning strict type structures.'
    ],
    correctOptionIndex: 0,
    explanation: 'Activity contexts change frequently during device rotations. If an active UI context is captured inside a permanent static helper class or background worker thread, garbage collectors cannot reclamation the old system blocks, causing memory leaks.',
    tags: ['Memory Management', 'Memory Leaks'],
    difficulty: 'medium',
  },
  {
    id: 'mob-q3',
    examId: 'mobile-eng',
    questionText: 'What is the primary role of the Main Thread (UI Thread) inside mobile operating systems?',
    options: [
      'Handling high-throughput background network transmissions synchronously.',
      'Rendering UI, dispatching user gesture events, and calling quick layout cycle stages.',
      'Running database transactional writes to secondary flash components.',
      'Compiling heavy assets into runtime memory spaces.'
    ],
    correctOptionIndex: 1,
    explanation: 'The Main Thread executes layout calculations, processes touch triggers, and draws page items. Because screen refreshes occur every ~16ms (for 60Hz), running long queries or network calls on the Main Thread blocks it, producing visual lag.',
    tags: ['Concurrency', 'UI Thread'],
    difficulty: 'easy',
  },

  // DEVOPS & INFRASTRUCTURE QUESTIONS
  {
    id: 'ops-q1',
    examId: 'devops-ci',
    questionText: 'Which Linux system subsystems form the fundamental virtualization and sandbox boundaries of container technologies?',
    options: [
      'Ext4 File Systems partitions and system swap logs',
      'Namespaces (isolating system targets) and Control Groups (limits on CPU, memory, and IO resources)',
      'Symmetric Multiprocessing registers and standard virtual frame channels',
      'Kernel module links and root terminal scripts'
    ],
    correctOptionIndex: 1,
    explanation: 'Containers do not boot hypervised operating systems. Instead, the container runtime uses Linux Namespaces to create isolated resource layers (PID, NET, Mount) and Control Groups (cgroups) to restrict resource bounds (CPU, memory).',
    tags: ['Containers', 'Linux Kernel'],
    difficulty: 'hard',
  },
  {
    id: 'ops-q2',
    examId: 'devops-ci',
    questionText: 'What is the distinct benefit of deploying a Canary rollout compared to a full Blue-Green deployment swap?',
    options: [
      'Canaries bypass system monitoring setup completely.',
      'Canaries route traffic to a small cluster of operations, lowering overall risk by measuring performance targets before wide deployment.',
      'Canaries translate application code into hardware configurations directly.',
      'Canaries replicate server contents to backup locations without network delays.'
    ],
    correctOptionIndex: 1,
    explanation: 'Blue-Green switches 100% of traffic between systems. A Canary strategy slowly redirects a tiny portion of user traffic to the update (e.g. 5%), letting devs analyze logs, error counts, and metrics to fix issues before wide release.',
    tags: ['CI/CD Protocols', 'Deployments'],
    difficulty: 'medium',
  },
  {
    id: 'ops-q3',
    examId: 'devops-ci',
    questionText: 'What issue does the DevOps "Infrastructure as Code" (IaC) methodology primarily resolve?',
    options: [
      'Slower execution in database queries.',
      'Configuration drift, untracked changes, and inconsistent manual server installations.',
      'Slow code execution speeds in browser applications.',
      'Inefficiencies in UI typography scaling.'
    ],
    correctOptionIndex: 1,
    explanation: 'IaC models environment layouts inside source files (e.g. Terraform). This lets infrastructure transitions undergo standard auditing, code reviews, and automatic version tracking, completely eliminating manual deployment variations.',
    tags: ['IaC', 'Automation'],
    difficulty: 'easy',
  },

  // COMPUTER SYSTEMS QUESTIONS
  {
    id: 'sys-q1',
    examId: 'comp-systems',
    questionText: 'How does an operating system page table translate a program virtual address to a physical data block?',
    options: [
      'By looking up the virtual page index in the page table (via MMU/TLB) to extract the physical frame, appending the offset.',
      'By running the virtual index value through SHA-256 and querying regional servers.',
      'By checking database records in background application routes.',
      'By pausing the processor pipeline until memory blocks refresh.'
    ],
    correctOptionIndex: 0,
    explanation: 'Virtual address values contain a page indicator and an offset. The processor Memory Management Unit (MMU) reads the index in the page table, translates it to a physical frame number, and appends the offset parameter.',
    tags: ['Memory Translation', 'Operating Systems'],
    difficulty: 'hard',
  },
  {
    id: 'sys-q2',
    examId: 'comp-systems',
    questionText: 'What defines a concurrent Race Condition, and how do systems prevent it?',
    options: [
      'Web proxy speeds exceeding data rates; solved with cache lines.',
      'Multiple execution lines Mutating shared data without synchronization, producing unpredictable answers; solved using Mutex locks or Semaphores.',
      'Query steps hitting the storage indexes in a sequential loop; solved with RAM caching.',
      'Layout engines updating frames faster than VSync triggers; countered with debouncing.'
    ],
    correctOptionIndex: 1,
    explanation: 'Race conditions happen if instructions update shared spaces out-of-order. This is guarded against by Mutual Exclusion (Mutex) locks or Semaphores, which ensure only one program execution path enters critical sections at a time.',
    tags: ['Concurrency', 'Operating Systems'],
    difficulty: 'medium',
  },
  {
    id: 'sys-q3',
    examId: 'comp-systems',
    questionText: 'In computer CPU architecture, what is the purpose of L1, L2, and L3 processor cache lines?',
    options: [
      'Providing cloud-based database backup buffers.',
      'Staging sequential instructions to bypass slower main memory retrieve delays.',
      'Storing security certificates in persistent storage modules.',
      'Allocating graphics memory for visual rendering tasks.'
    ],
    correctOptionIndex: 1,
    explanation: 'Reading from RAM is extremely slow compared to CPU speed. Multilevel CPU caches keep high-frequency inputs closer to the calculating core inside progressively faster (but smaller) semiconductor memory modules, avoiding stall loops.',
    tags: ['CPU Architecture', 'Caching'],
    difficulty: 'easy',
  },

  // GAME ENGINE QUESTIONS
  {
    id: 'game-q1',
    examId: 'game-engine',
    questionText: 'In real-time shader pipelines, what optimization target is a Bounding Volume Hierarchy (BVH) built to accomplish?',
    options: [
      'Managing background audio files.',
      'Grouping scene mesh elements into nested bounding boxes, allowing raytracers to quickly skip empty spaces.',
      'Relocating relational data items to faster backend spaces.',
      'Measuring overall framework request loads.'
    ],
    correctOptionIndex: 1,
    explanation: 'A BVH arranges polygons in standard nested bounding shapes. Raytracers perform fast intersection tests on the boxes instead of checks on millions of triangles. Only when a ray hits a bounding box does the math drill down into individual meshes.',
    tags: ['Graphics Systems', 'Raytracing'],
    difficulty: 'hard',
  },
  {
    id: 'game-q2',
    examId: 'game-engine',
    questionText: 'What visual issue does "Double Buffering" solve inside computer display controllers?',
    options: [
      'Duplicate database record creation.',
      'Visual tearing and flickering, by writing elements into an offline buffer before swapping it to the screen during VSync.',
      'Flat sprite conversion into detailed surfaces.',
      'Processing speeds in browser environments.'
    ],
    correctOptionIndex: 1,
    explanation: 'Double Buffering draws new states to an offline "back buffer". Once rendering finishes, the system swaps it to the "front buffer" during vertical blanking intervals (VSync). This prevents half-drawn buffer sections from displaying, eliminating screen tearing.',
    tags: ['Graphics Core', 'Display Tech'],
    difficulty: 'medium',
  },
  {
    id: 'game-q3',
    examId: 'game-engine',
    questionText: 'Why do real-time physical simulation engines utilize "Fixed Delta Time" instead of variable frame-rate intervals?',
    options: [
      'To limit graphic outputs to simple retro layouts.',
      'To ensure deterministic, consistent physics solver calculations regardless of rendering peaks and frame rate fluctuations.',
      'To store gamer score lines into database storage nodes.',
      'To reduce the memory footprints of visual animations.'
    ],
    correctOptionIndex: 1,
    explanation: 'Variable frames can result in massive frame delays (e.g., loading screens). If a physics solver calculates motion with volatile step times, objects can move past collision boundaries without detection. Fixed updates ensure a constant delta-time boundary for mathematical stability.',
    tags: ['Physics Run', 'Simulations'],
    difficulty: 'medium',
  },
];

export const DEFAULT_MOCK_ATTEMPTS: UserAttempt[] = [
  {
    id: 'att-1',
    userId: 'st-01',
    userName: 'Alice Vance',
    examId: 'web-dev',
    examTitle: 'Web Engineering & Advanced React',
    score: 100,
    totalQuestions: 5,
    correctAnswers: 5,
    timeSpentSeconds: 145,
    answers: {
      'web-q1': 1,
      'web-q2': 1,
      'web-q3': 0,
      'web-q4': 1,
      'web-q5': 1,
    },
    flaggedQuestionIds: [],
    createdAt: '2026-06-05T14:24:00Z',
  },
  {
    id: 'att-2',
    userId: 'st-02',
    userName: 'Devon Miller',
    examId: 'web-dev',
    examTitle: 'Web Engineering & Advanced React',
    score: 80,
    totalQuestions: 5,
    correctAnswers: 4,
    timeSpentSeconds: 180,
    answers: {
      'web-q1': 1,
      'web-q2': 1,
      'web-q3': 1, // wrong select (correct is 0)
      'web-q4': 1,
      'web-q5': 1,
    },
    flaggedQuestionIds: ['web-q3'],
    createdAt: '2026-06-06T01:10:00Z',
  },
  {
    id: 'att-3',
    userId: 'st-03',
    userName: 'Clara Oswald',
    examId: 'cs-infra',
    examTitle: 'Data Structures & Algorithm Design',
    score: 80,
    totalQuestions: 5,
    correctAnswers: 4,
    timeSpentSeconds: 220,
    answers: {
      'cs-q1': 1,
      'cs-q2': 1,
      'cs-q3': 2, // wrong
      'cs-q4': 2,
      'cs-q5': 1,
    },
    flaggedQuestionIds: [],
    createdAt: '2026-06-06T03:45:00Z',
  },
  {
    id: 'att-4',
    userId: 'st-04',
    userName: 'Marcus Aurelius',
    examId: 'cloud-system',
    examTitle: 'Cloud Computing & Scalable Architecture',
    score: 60,
    totalQuestions: 5,
    correctAnswers: 3,
    timeSpentSeconds: 195,
    answers: {
      'cloud-q1': 1,
      'cloud-q2': 1,
      'cloud-q3': 0, // wrong (correct is 1)
      'cloud-q4': 1,
      'cloud-q5': 2, // wrong (correct is 1)
    },
    flaggedQuestionIds: ['cloud-q3', 'cloud-q5'],
    createdAt: '2026-06-04T12:12:00Z',
  },
  {
    id: 'att-5',
    userId: 'st-01',
    userName: 'Alice Vance',
    examId: 'cloud-system',
    examTitle: 'Cloud Computing & Scalable Architecture',
    score: 80,
    totalQuestions: 5,
    correctAnswers: 4,
    timeSpentSeconds: 210,
    answers: {
      'cloud-q1': 1,
      'cloud-q2': 1,
      'cloud-q3': 1,
      'cloud-q4': 1,
      'cloud-q5': 0, // wrong
    },
    flaggedQuestionIds: [],
    createdAt: '2026-06-06T06:30:00Z',
  }
];
