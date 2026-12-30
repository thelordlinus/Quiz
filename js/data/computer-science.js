/**
 * 40 unique higher-education questions for Computer Science.
 * Covers DSA, Linux/Unix, macOS, Android, Windows, OS internals, bash scripting, languages, and systems.
 */
export const questions = [
  {
    id: "cs-01",
    question: "Linux / Unix ma 'inode' le file ko bare ma k store garchha, ra k store gardaina?",
    options: [
      "Stores metadata (permissions, owner, timestamps, block pointers); does NOT store the filename itself",
      "Stores filename and password; does NOT store file size",
      "Stores full file contents inside RAM only",
      "Replaces both hard links and symbolic links"
    ],
    answerIndex: 0,
    explanation: "Directory entries map filenames to inode numbers; metadata lives in the inode, which is why hard links can share the same inode."
  },
  {
    id: "cs-02",
    question: "Unix/Linux ma 'hard link' vs 'symbolic link (symlink)' bich ko critical difference k ho?",
    options: [
      "Hard link points directly to the same inode (breaks only when all links are removed); symlink stores a path string and breaks if target is moved/deleted",
      "Symlink works across filesystems and can link directories; hard link cannot cross filesystems and usually cannot link directories",
      "Hard link copies file bytes twice; symlink compresses file bytes",
      "Both A and B are true"
    ],
    answerIndex: 3,
    explanation: "Hard links share the inode (so removing original target keeps data alive via remaining link) and don't cross filesystems; symlinks store path text and cross filesystems."
  },
  {
    id: "cs-03",
    question: "Bash scripting ma `$@` vs `$*` double quotes vitra (`\"$@\"` vs `\"$*\"`) kasari farak parchhan?",
    options: [
      "\"$@\" expands each positional argument as a separate quoted word; \"$*\" joins all arguments into a single string separated by the first char of IFS",
      "\"$*\" preserves spaces in each argument; \"$@\" always strips all spaces",
      "Both always return the process PID",
      "\"$@\" only works inside arithmetic `(( ))` blocks"
    ],
    answerIndex: 0,
    explanation: "\"$@\" keeps arguments with spaces intact as separate arguments when passed to another command or loop, whereas \"$*\" merges them into one word."
  },
  {
    id: "cs-04",
    question: "OS scheduling ma 'priority inversion' bhanna le k bujhinchha, ra 'priority inheritance' le kasari help garchha?",
    options: [
      "High-priority task waits on a lock held by a low-priority task while medium-priority tasks preempt the low-priority one; inheritance temporarily boosts holder's priority",
      "CPU runs lowest-priority daemon before kernel panic handler",
      "Virtual memory swaps out high-priority threads first",
      "Deadlock occurs with zero locks"
    ],
    answerIndex: 0,
    explanation: "Priority inheritance raises the lock-holding low-priority task's priority to the waiting high-priority task's level so it can finish and release the lock sooner."
  },
  {
    id: "cs-05",
    question: "Dijkstra's shortest-path algorithm le negative-weight edges bhayeko graph ma kin wrong answer dina sakchha?",
    options: [
      "Greedy permanent-distance assumption breaks when a later path with negative edge lowers a previously finalized vertex's cost",
      "It only runs on tree graphs without cycles",
      "It requires O(V^3) matrix multiplication",
      "It cannot track vertex predecessors"
    ],
    answerIndex: 0,
    explanation: "Once Dijkstra pops a node as finalized, it assumes no shorter path will arrive later—negative edges can violate that monotonicity; Bellman-Ford handles negative weights."
  },
  {
    id: "cs-06",
    question: "Android runtime ma ART (Android Runtime) le Dalvik bhanda kun main improvement lyayo?",
    options: [
      "Ahead-of-Time (AOT) compilation and profile-guided AOT/JIT compilation with improved garbage collection",
      "Replaced Java/Kotlin bytecode with raw x86 BIOS firmware",
      "Removed app sandboxing completely",
      "Ran all apps inside a browser tab"
    ],
    answerIndex: 0,
    explanation: "ART introduced AOT compilation (and later profile-guided compilation), cutting runtime bytecode translation overhead and improving GC pauses/startup."
  },
  {
    id: "cs-07",
    question: "macOS ma `launchd` ko role Linux systemd / traditional SysV init sanga kasari milchha?",
    options: [
      "It is macOS's first user-space process (PID 1) managing system and user daemons/agents, socket/path activation, and jobs",
      "It is a filesystem driver for NTFS partitions",
      "It is a Swift compiler flag",
      "It replaces the XNU kernel scheduler"
    ],
    answerIndex: 0,
    explanation: "In macOS, `launchd` runs as PID 1 and orchestrates system daemons, per-user launch agents, and on-demand service activation."
  },
  {
    id: "cs-08",
    question: "Windows NT kernel architecture ma 'User Mode' vs 'Kernel Mode' ko core protection boundary k ho?",
    options: [
      "User mode apps have restricted address space and hardware access, invoking system services via controlled transitions into kernel mode",
      "Kernel mode runs untrusted browser extensions directly",
      "User mode has unrestricted ring-0 access to all physical RAM",
      "Windows has no privilege separation between apps and OS"
    ],
    answerIndex: 0,
    explanation: "Isolating user mode (e.g., ring 3 on x86) from kernel mode (ring 0) prevents buggy or malicious user apps from crashing or taking over kernel structures."
  },
  {
    id: "cs-09",
    question: "Hash table ma average lookup/insert O(1) bhaye pani worst-case O(n) kina huna sakchha?",
    options: [
      "Excessive hash collisions clustering keys into the same bucket/probe chain",
      "Using prime table sizes",
      "Doubling load factor capacity too early",
      "Storing integer keys"
    ],
    answerIndex: 0,
    explanation: "If many keys collide into the same bucket or probe sequence (poor hash function or adversarial inputs), operations degrade toward linear scan O(n)."
  },
  {
    id: "cs-10",
    question: "Linux ma `chmod 640 script.sh` vs `chmod 755 script.sh` le k permission set garchha (owner / group / others)?",
    options: [
      "640 = rw-r----- ; 755 = rwxr-xr-x",
      "640 = rwxr-xr-x ; 755 = rw-r-----",
      "640 = ---rwxrwx ; 755 = rwx------",
      "640 = rw-rw-rw- ; 755 = ---x--x--x"
    ],
    answerIndex: 0,
    explanation: "Read=4, Write=2, Execute=1: 6 (4+2) is rw-, 4 is r--, 0 is ---; 7 (4+2+1) is rwx, 5 (4+1) is r-x."
  },
  {
    id: "cs-11",
    question: "Virtual memory ma 'TLB (Translation Lookaside Buffer)' ko main job k ho?",
    options: [
      "Caches recent virtual-to-physical page table translations to speed up address lookup",
      "Stores compressed MP3 audio buffers on disk",
      "Encrypts Wi-Fi WPA3 handshakes",
      "Compiles C++ templates at link time"
    ],
    answerIndex: 0,
    explanation: "Walking multi-level page tables in RAM on every memory access would be slow; TLB caches hot page translations inside the MMU/CPU."
  },
  {
    id: "cs-12",
    question: "Memory-safe languages like Rust le garbage collector bina memory safety kasari enforce garchhan?",
    options: [
      "Compile-time ownership, borrowing rules, and lifetimes checked by the borrow checker",
      "Disabling all pointers and references in the language",
      "Running every variable inside a slow bytecode interpreter",
      "Allocating everything on the heap without freeing"
    ],
    answerIndex: 0,
    explanation: "Rust tracks ownership and mutable/immutable aliasing rules at compile time to prevent use-after-free and data races without a runtime GC."
  },
  {
    id: "cs-13",
    question: "TCP vs UDP bich ko transport-layer trade-off k ho?",
    options: [
      "TCP provides reliable, ordered, congestion-controlled byte streams with connection state; UDP is connectionless, low-overhead best-effort datagrams",
      "UDP guarantees packet ordering and retransmission; TCP drops packets silently without acks",
      "TCP works only at Layer 2 Ethernet; UDP works only at Layer 7 HTTP",
      "UDP cannot be used for DNS or real-time media"
    ],
    answerIndex: 0,
    explanation: "TCP trades extra handshake/ack/congestion latency for reliability and ordering, while UDP suits low-latency or loss-tolerant protocols like DNS, QUIC/HTTP3 media, and gaming."
  },
  {
    id: "cs-14",
    question: "Dynamic Programming (DP) laguna ko lagi problem ma kun dui property hunu parchha?",
    options: [
      "Overlapping subproblems ra optimal substructure",
      "Greedy choice property ra bipartite graph structure",
      "Strictly acyclic directed edges ra O(1) space",
      "Sorted arrays ra binary search monotonicity"
    ],
    answerIndex: 0,
    explanation: "Optimal substructure means optimal solution to problem builds from optimal subproblem solutions; overlapping subproblems makes memoization/tabulation worthwhile."
  },
  {
    id: "cs-15",
    question: "Android ma `Intent` (explicit vs implicit) ko core purpose k ho?",
    options: [
      "Messaging/navigation mechanism between app components or system actions (explicit names target component; implicit declares an action/data)",
      "Database schema migration tool for SQLite only",
      "Hardware boot sequence before bootloader",
      "CSS styling engine for WebViews"
    ],
    answerIndex: 0,
    explanation: "Explicit intents target a specific component class; implicit intents let Android resolve matching components via intent filters."
  },
  {
    id: "cs-16",
    question: "Bash ma `set -euo pipefail` kin defensive scripting ma use garinchha?",
    options: [
      "`-e` exits on error, `-u` errors on unset variables, `-o pipefail` makes a pipeline fail if any command in it fails",
      "It forces all scripts to run as root with sudo",
      "It converts bash syntax into Python automatically",
      "It disables all environment variables"
    ],
    answerIndex: 0,
    explanation: "By default, a pipeline's exit code is the last command's status; `pipefail` catches failures earlier in the pipe, while `-e` and `-u` catch uncaught errors and typos."
  },
  {
    id: "cs-17",
    question: "B-tree / B+ tree data structure databases ra filesystems ma kin widely use garinchha?",
    options: [
      "High branching factor keeps tree height shallow, minimizing disk/block I/O reads and supporting range scans",
      "They guarantee O(1) worst-case point lookup without comparisons",
      "They require zero pointers or keys",
      "They only work for unsorted text files"
    ],
    answerIndex: 0,
    explanation: "Matching node size to block/page size gives wide fan-out and few disk seeks; B+ trees link leaf nodes for fast sequential range queries."
  },
  {
    id: "cs-18",
    question: "MAC address vs IP address bich ko networking difference k ho?",
    options: [
      "MAC is a link-layer (Layer 2) hardware/interface identifier on a local segment; IP is a network-layer (Layer 3) logical address for routing across networks",
      "IP is permanently burned into NIC silicon; MAC changes every time you connect to Wi-Fi",
      "MAC routes packets across the public internet; IP only works inside a single Ethernet cable",
      "They are identical 128-bit values"
    ],
    answerIndex: 0,
    explanation: "ARP maps IP addresses to MAC addresses on a local subnet, while routers forward packets across networks using IP prefixes."
  },
  {
    id: "cs-19",
    question: "Deadlock ko char ota Coffman conditions madhye kun euta break gare pani deadlock avoid garna sakinchha?",
    options: [
      "Mutual exclusion, hold and wait, no preemption, or circular wait",
      "Paging, segmentation, thrashing, or context switching",
      "Caching, pipelining, branch prediction, or out-of-order execution",
      "DNS, DHCP, ARP, or NAT"
    ],
    answerIndex: 0,
    explanation: "Preventing any of the four Coffman conditions (e.g., imposing strict lock ordering to break circular wait) prevents deadlock formation."
  },
  {
    id: "cs-20",
    question: "macOS ma APFS (Apple File System) ko 'copy-on-write (cloning)' feature le file copy garda k benefit dinchha?",
    options: [
      "Clones share underlying blocks initially without duplicating data until modified, saving space and making copies near-instant",
      "Automatically deletes old files every 5 minutes",
      "Formats external USB drives as FAT16",
      "Disables file snapshots"
    ],
    answerIndex: 0,
    explanation: "APFS clones reference the same data blocks and only allocate new blocks for modified extents, making large file copies fast and space-light initially."
  },
  {
    id: "cs-21",
    question: "Graph ma 'Topological Sort' kun type of graph ma matra exist garchha?",
    options: [
      "Directed Acyclic Graph (DAG)",
      "Undirected cyclic graph",
      "Complete graph with self-loops",
      "Disconnected bipartite tree only"
    ],
    answerIndex: 0,
    explanation: "If a directed graph has a cycle, there is no valid linear ordering where every prerequisite u comes before dependent v."
  },
  {
    id: "cs-22",
    question: "Linux ma `strace` tool le k debug garna help garchha?",
    options: [
      "Traces system calls and signals made/received by a process",
      "Decompiles Java `.class` files into Kotlin",
      "Measures GPU shader frame times in Vulkan",
      "Edits BIOS CMOS voltage settings"
    ],
    answerIndex: 0,
    explanation: "`strace` intercepts syscalls (like `openat`, `read`, `connect`, `futex`) and signals, helping diagnose why a program hangs, fails permissions, or misses files."
  },
  {
    id: "cs-23",
    question: "Python ma generator function (`yield`) le normal list-returning function bhanda kun memory advantage dinchha?",
    options: [
      "Produces items lazily on demand without materializing the entire sequence in memory at once",
      "Executes all iterations 100x faster on C hardware without loops",
      "Automatically makes all variables thread-safe",
      "Eliminates the need for iteration protocols"
    ],
    answerIndex: 0,
    explanation: "Generators suspend state at `yield` and resume on `next()`, making them ideal for large streams or pipelines."
  },
  {
    id: "cs-24",
    question: "Windows PowerShell vs classic `cmd.exe` ko core architectural difference k ho?",
    options: [
      "PowerShell pipelines pass structured .NET objects, whereas cmd.exe pipelines pass plain text streams",
      "cmd.exe supports object-oriented pipelines; PowerShell only outputs raw binary bytes",
      "PowerShell cannot run external executables or scripts",
      "cmd.exe runs inside the Linux kernel"
    ],
    answerIndex: 0,
    explanation: "PowerShell cmdlets emit rich objects with properties/methods along the pipeline, making filtering/formatting structured rather than pure text-parsing."
  },
  {
    id: "cs-25",
    question: "Balanced binary search tree (like AVL or Red-Black tree) le unbalanced BST bhanda k guarantee dinchha?",
    options: [
      "Keeps height O(log n), ensuring O(log n) worst-case search, insert, and delete",
      "Guarantees O(1) insertion in all cases",
      "Eliminates key comparisons during search",
      "Works only on strings"
    ],
    answerIndex: 0,
    explanation: "Without balancing rotations/recoloring, inserting sorted keys into a plain BST degrades height to O(n); balanced trees keep height logarithmic."
  },
  {
    id: "cs-26",
    question: "HTTPS / TLS handshake ma public-key cryptography ra symmetric session keys kasari milera kaam garchhan?",
    options: [
      "Asymmetric crypto / key exchange authenticates server and establishes a shared secret, then fast symmetric encryption protects bulk traffic",
      "Symmetric encryption is used with zero keys; asymmetric crypto encrypts every pixel of CSS",
      "TLS sends plaintext passwords first and hashes them at the router",
      "Public keys are kept secret on the client browser"
    ],
    answerIndex: 0,
    explanation: "Symmetric ciphers (like AES/ChaCha20) are fast for bulk data, while asymmetric/key-exchange protocols solve key agreement and identity verification."
  },
  {
    id: "cs-27",
    question: "Android app ma `ANR (Application Not Responding)` kin trigger hunchha?",
    options: [
      "Main (UI) thread is blocked too long (e.g., heavy I/O or slow computation) so input/broadcast events aren't handled in time",
      "Device battery reaches 100%",
      "App uses too few activities",
      "User switches from dark mode to light mode"
    ],
    answerIndex: 0,
    explanation: "Blocking the Android main thread freezes UI rendering and input responsiveness, triggering an ANR dialog/kill."
  },
  {
    id: "cs-28",
    question: "Database transactions ma 'ACID' ko 'Isolation' property le k guarantee garchha?",
    options: [
      "Concurrent transactions don't expose uncommitted/conflicting intermediate states that violate consistency",
      "Data is automatically replicated to three continents",
      "Queries never use indexes",
      "Committed writes disappear after reboot"
    ],
    answerIndex: 0,
    explanation: "Isolation controls visibility of concurrent changes (e.g., Read Committed, Repeatable Read, Serializable) to prevent dirty/non-repeatable/phantom reads."
  },
  {
    id: "cs-29",
    question: "Unix/Linux ma `grep -rn \"TODO\" src/` command le k garchha?",
    options: [
      "Recursively (`-r`) searches `src/` with line numbers (`-n`) for lines matching \"TODO\"",
      "Removes (`-r`) all files named TODO",
      "Renames every file in `src/` to TODO",
      "Compiles `src/` into a shared library"
    ],
    answerIndex: 0,
    explanation: "`-r` searches subdirectories recursively and `-n` prefixes each matching line with its line number."
  },
  {
    id: "cs-30",
    question: "Compilers ma 'lexical analysis (lexing)' vs 'syntax analysis (parsing)' ko sequence ra kaam k ho?",
    options: [
      "Lexer groups character stream into tokens; parser builds an AST/parse tree according to grammar rules",
      "Parser groups characters into tokens; lexer optimizes assembly registers",
      "Lexer runs only after machine code linking",
      "Syntax analysis deletes comments and whitespace in assembly"
    ],
    answerIndex: 0,
    explanation: "Source text is first tokenized by the lexer (identifiers, keywords, operators, literals), then parsed into hierarchical syntactic structure."
  },
  {
    id: "cs-31",
    question: "CAP theorem in distributed data stores le network partition (`P`) bhayeko bela kun trade-off highlight garchha?",
    options: [
      "Choosing between Consistency (linearizability) and Availability for a given read/write operation during a partition",
      "Choosing between CPU clock speed and monitor resolution",
      "Guaranteeing 100% consistency, availability, and partition tolerance simultaneously with zero trade-offs",
      "Replacing TCP with serial ports"
    ],
    answerIndex: 0,
    explanation: "When a network partition splits nodes, a system must either reject/delay some requests to preserve consistency (CP) or serve potentially stale data to stay available (AP)."
  },
  {
    id: "cs-32",
    question: "Binary heap (min-heap) ma extract-min ko time complexity k ho, ra kina?",
    options: [
      "O(log n), because replacing root with last element requires sifting down along tree height O(log n)",
      "O(1) worst-case for both finding and removing min",
      "O(n log n) for a single pop",
      "O(n^2) because heap is sorted every pop"
    ],
    answerIndex: 0,
    explanation: "Peeking min is O(1), while removing it and restoring heap invariant via heapify-down takes up to tree height ~log2(n)."
  },
  {
    id: "cs-33",
    question: "Linux kernel ma 'zombie process' bhanna le k bujhinchha?",
    options: [
      "Process that has terminated (`exit`) but its exit status hasn't yet been read (`wait`) by its parent process",
      "Process consuming 100% GPU VRAM continuously",
      "Kernel module loaded at boot time",
      "Background cron job sleeping for 10 seconds"
    ],
    answerIndex: 0,
    explanation: "A zombie already released its memory/resources—only a process table entry remains until the parent reaps it with `wait()`/`waitpid()` (or `init`/`systemd` adopts and reaps orphans)."
  },
  {
    id: "cs-34",
    question: "Idempotency in HTTP APIs (e.g., `PUT` or `DELETE`) bhanna le k ho?",
    options: [
      "Repeating the same request multiple times produces the same server state effect as executing it once (after initial state transition)",
      "Request must fail on every second attempt",
      "Response body is always empty",
      "Request bypasses TLS encryption"
    ],
    answerIndex: 0,
    explanation: "Idempotent operations tolerate retries safely—crucial when mobile/flaky networks drop responses and clients retry."
  },
  {
    id: "cs-35",
    question: "C / C++ ma 'undefined behavior (UB)' bhanna le k bujhinchha?",
    options: [
      "Language specification imposes no requirements on program behavior (e.g., signed integer overflow, out-of-bounds access, data race), so compiler may optimize assuming UB doesn't happen",
      "Compiler always prints a warning and halts execution",
      "Program always returns -1 on Linux",
      "Variable automatically becomes null"
    ],
    answerIndex: 0,
    explanation: "Because C/C++ compilers assume UB won't occur, UB can cause seemingly bizarre runtime behavior or security bugs."
  },
  {
    id: "cs-36",
    question: "DNS ma `A` / `AAAA` record vs `CNAME` record bich ko farak k ho?",
    options: [
      "`A`/`AAAA` maps a domain name directly to IPv4/IPv6 addresses; `CNAME` aliases one domain name to another canonical domain name",
      "`CNAME` stores SSL private keys; `A` stores email SPF text",
      "`AAAA` is only for local `/etc/hosts` files",
      "There is no difference between them"
    ],
    answerIndex: 0,
    explanation: "A `CNAME` points to another hostname (requiring another lookup to resolve an IP), whereas `A` (IPv4) and `AAAA` (IPv6) point straight to IP addresses."
  },
  {
    id: "cs-37",
    question: "Merge Sort vs Quick Sort ko space and worst-case time characteristics ma k difference hunchha?",
    options: [
      "Merge Sort guarantees O(n log n) worst-case time but typically uses O(n) auxiliary space for arrays; Quick Sort averages O(n log n) with small stack space but has O(n^2) worst-case without good pivot selection",
      "Quick Sort always runs in O(n) worst-case on reverse-sorted arrays",
      "Merge Sort is always in-place O(1) space on standard arrays and O(n^2) worst-case",
      "Neither uses divide-and-conquer"
    ],
    answerIndex: 0,
    explanation: "Classic array Merge Sort needs O(n) extra buffer space while staying predictable O(n log n); Quick Sort is cache-friendly and fast in practice with randomized/median-of-three pivots."
  },
  {
    id: "cs-38",
    question: "Google's PageRank algorithm ko core intuition k ho?",
    options: [
      "A page's importance reflects incoming links weighted by the linking pages' importance and outgoing link counts (random surfer model)",
      "Ranking pages purely by how many times the keyword appears in hidden HTML comments",
      "Sorting websites alphabetically by top-level domain",
      "Giving higher rank only to pages hosted on port 8080"
    ],
    answerIndex: 0,
    explanation: "PageRank models a random web surfer following links with damping probability, treating endorsements from important pages as carrying higher weight."
  },
  {
    id: "cs-39",
    question: "macOS ma `brew` (Homebrew) le packages install garda standard `/usr/bin` ma nagari `/opt/homebrew` (Apple Silicon) ma kin rakhchha?",
    options: [
      "Keeps Homebrew-managed tools isolated from Apple's system files, SIP protections, and OS updates",
      "Because Apple Silicon CPUs cannot execute binaries in `/usr/local`",
      "Because `/opt/homebrew` is mounted on a RAM disk",
      "To disable `PATH` lookup in zsh"
    ],
    answerIndex: 0,
    explanation: "Isolating third-party package prefixes protects system integrity (SIP) and avoids collisions with Apple-supplied utilities."
  },
  {
    id: "cs-40",
    question: "Relational database ma 'B-tree index' vs 'composite index (a, b)' left-prefix rule le k bhanchha?",
    options: [
      "An index on `(a, b)` efficiently supports queries filtering on `a` alone or both `a` and `b`, but generally not `b` alone without `a`",
      "Composite index works identically regardless of column order in every query",
      "Indexes make `SELECT` slower and `INSERT` faster",
      "Composite index can only index boolean columns"
    ],
    answerIndex: 0,
    explanation: "Entries in `(a, b)` are sorted first by `a` and then by `b`, so leading prefix `a` is contiguous while `b` alone isn't sorted globally across all `a`."
  },
  
  {
    id: "cs-041",
    question: "Dijkstra को shortest-path algorithm मा कुन data structure सामान्यतः प्रयोग हुन्छ?",
    options: ["Min-heap / Priority queue", "Circular queue", "Stack", "Hash table"],
    answerIndex: 0,
    explanation: "हालसम्मको न्यूनतम दूरी भएको vertex छिटो छान्न min-priority queue प्रयोग गरिन्छ।"
  },
  {
    id: "cs-042",
    question: "Bellman–Ford algorithm ले Dijkstra को तुलनामा कुन edge प्रकार सम्हाल्न सक्छ?",
    options: ["Negative weight edges", "Zero edges मात्र", "Bidirectional मात्र", "Self-loops मात्र"],
    answerIndex: 0,
    explanation: "Bellman–Ford ले negative weights भएका graph मा पनि छोटो बाटो निकाल्छ र negative cycle पत्ता लगाउँछ।"
  },
  {
    id: "cs-043",
    question: "Kruskal र Prim एल्गोरिदम मुख्यतः के निकाल्न प्रयोग हुन्छन्?",
    options: ["Minimum Spanning Tree", "Topological sort", "Longest path", "PageRank"],
    answerIndex: 0,
    explanation: "दुवै greedy एल्गोरिदमले connected weighted undirected graph को MST बनाउँछन्।"
  },
  {
    id: "cs-044",
    question: "Directed Acyclic Graph (DAG) मा निर्भरता क्रम (ordering) निकाल्न के प्रयोग हुन्छ?",
    options: ["Topological sort", "Binary search", "Bubble sort", "Merge sort"],
    answerIndex: 0,
    explanation: "DAG मा prerequisites पूरा भएपछि मात्र कार्य आउने क्रम topological sort हो।"
  },
  {
    id: "cs-045",
    question: "Dynamic Programming (DP) लागू हुन मुख्यतः कुन दुई गुण चाहिन्छन्?",
    options: ["Overlapping subproblems र optimal substructure", "Recursion र random shuffle", "Hashing र sorting", "Pointers र threads"],
    answerIndex: 0,
    explanation: "उप-समस्या दोहोरिने र इष्टतम समाधान उप-समाधानबाट बन्ने अवस्थामा DP प्रभावकारी हुन्छ।"
  },
  {
    id: "cs-046",
    question: "Memoization र Tabulation बीचको मुख्य भिन्नता के हो?",
    options: ["Top-down recursion vs Bottom-up table", "DFS vs BFS", "RAM vs ROM", "TCP vs UDP"],
    answerIndex: 0,
    explanation: "Memoization मा recursive कलसँगै नतिजा cache गरिन्छ भने tabulation मा तालिका भरिन्छ।"
  },
  {
    id: "cs-047",
    question: "Backtracking एल्गोरिदम सामान्यतः कुन समस्या समाधानमा उपयोगी हुन्छ?",
    options: ["Constraint satisfaction / N-Queens / Sudoku", "Matrix multiplication", "Packet routing", "Disk formatting"],
    answerIndex: 0,
    explanation: "अमान्य मार्ग चाँडै काट्दै (prune) सम्भाव्य विकल्प खोज्न backtracking प्रयोग हुन्छ।"
  },
  {
    id: "cs-048",
    question: "Hash table मा collision समाधान गर्ने एक प्रचलित तरिका कुन हो?",
    options: ["Chaining / Open addressing", "Bubble swap", "Binary tree rotation", "Page replacement"],
    answerIndex: 0,
    explanation: "एउटै bucket मा धेरै keys पर्दा linked list/buckets (chaining) वा probing (open addressing) गरिन्छ।"
  },
  {
    id: "cs-049",
    question: "Balanced Binary Search Tree (जस्तै AVL वा Red-Black tree) ले किन फाइदा दिन्छ?",
    options: ["उचाइ O(log n) कायम राख्न", "सधैँ O(1) खोज", "मेमोरी शून्य गर्न", "Sort हटाउन"],
    answerIndex: 0,
    explanation: "वृक्ष सन्तुलित रहँदा search, insert र delete को worst-case समय O(log n) तिर रहन्छ।"
  },
  {
    id: "cs-050",
    question: "Trie (prefix tree) data structure मुख्यतः केका लागि उपयुक्त हुन्छ?",
    options: ["String prefix खोज र autocomplete", "Matrix inversion", "Floating-point division", "Audio mixing"],
    answerIndex: 0,
    explanation: "शब्दको अक्षर/prefix अनुसार छिटो खोज र सुझाव (autocomplete) दिन trie उपयोगी हुन्छ।"
  },
  {
    id: "cs-051",
    question: "Disjoint Set Union (Union-Find) मा 'path compression' किन प्रयोग गरिन्छ?",
    options: ["Tree समतल पारेर अपरेसन छिटो बनाउन", "Graph उल्टाउन", "Sorting गर्न", "Encryption गर्न"],
    answerIndex: 0,
    explanation: "Find गर्दा नोडलाई सिधै representative तिर जोड्दा भविष्यका खोजहरू छिटो हुन्छन्।"
  },
  {
    id: "cs-052",
    question: "P vs NP समस्यामा NP भन्नाले के जनाइन्छ?",
    options: ["दिइएको समाधान polynomial समयमा verify गर्न सकिने वर्ग", "कहिल्यै हल नहुने समस्या", "O(1) समय लाग्ने मात्र", "Sorting एल्गोरिदम मात्र"],
    answerIndex: 0,
    explanation: "Nondeterministic Polynomial (NP) वर्गका समस्याको प्रस्तावित उत्तर polynomial समयमा जाँच्न सकिन्छ।"
  },
  {
    id: "cs-053",
    question: "NP-complete समस्याको एक प्रमुख विशेषता के हो?",
    options: ["NP मा पर्ने र सबै NP समस्या polynomial-time reduce हुने", "सधैँ O(log n) मा चल्ने", "केवल arithmetic समस्या", "कुनै solution नहुने"],
    answerIndex: 0,
    explanation: "कुनै एक NP-complete समस्या polynomial समयमा हल भए सबै NP समस्या हल हुन्छन्।"
  },
  {
    id: "cs-054",
    question: "Operating System मा 'process' र 'thread' बीचको मुख्य भिन्नता के हो?",
    options: ["Process को छुट्टै address space; thread ले process भित्र स्रोत साझा गर्छ", "Thread मा CPU हुँदैन", "Process सधैँ सानो हुन्छ", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "एउटै process भित्रका threads ले heap/code साझा गर्छन् तर आफ्नै stack र registers राख्छन्।"
  },
  {
    id: "cs-055",
    question: "Deadlock हुन आवश्यक चार सर्त (Coffman conditions) मा कुन पर्छ?",
    options: ["Mutual exclusion, Hold & wait, No preemption, Circular wait", "Paging, Caching, Pipelining, Spooling", "DNS, DHCP, ARP, NAT", "ACID, BASE, CAP, ETL"],
    answerIndex: 0,
    explanation: "यी चारै अवस्था एकैसाथ भएमा process हरू deadlock मा अड्किन सक्छन्।"
  },
  {
    id: "cs-056",
    question: "Race condition रोक्न कुन synchronization संयन्त्र प्रयोग हुन्छ?",
    options: ["Mutex / Semaphore / Lock", "Compiler flag मात्र", "Keyboard interrupt", "Subnet mask"],
    answerIndex: 0,
    explanation: "साझा स्रोतमा एकैपटक असुरक्षित पहुँच रोक्न mutex वा semaphore प्रयोग गरिन्छ।"
  },
  {
    id: "cs-057",
    question: "Virtual memory मा 'page fault' कहिले आउँछ?",
    options: ["चाहिएको page भौतिक RAM मा नहुँदा", "CPU बन्द हुँदा", "हार्डडिस्क भरिएपछि मात्र", "माउस क्लिक गर्दा"],
    answerIndex: 0,
    explanation: "प्रोग्रामले सन्दर्भ गरेको page मुख्य मेमोरीमा नभए page fault उत्पन्न भई OS ले ल्याउँछ।"
  },
  {
    id: "cs-058",
    question: "Page replacement एल्गोरिदममध्ये 'LRU' को पूरा रूप के हो?",
    options: ["Least Recently Used", "Last Read Unit", "Linear Register Utility", "Low Resource Usage"],
    answerIndex: 0,
    explanation: "LRU ले सबैभन्दा पहिले प्रयोग हुन छाडेको page प्रतिस्थापन गर्छ।"
  },
  {
    id: "cs-059",
    question: "CPU scheduling मा 'context switch' हुँदा के सुरक्षित राखिन्छ?",
    options: ["Process Control Block (PCB) अवस्था", "मनिटर स्क्रिन", "नेटवर्क केबल", "कीबोर्ड लेआउट"],
    answerIndex: 0,
    explanation: "एक process रोकी अर्को चलाउँदा registers, program counter र अवस्था PCB मा सुरक्षित हुन्छन्।"
  },
  {
    id: "cs-060",
    question: "File system मा 'inode' (Unix/Linux) मा के जानकारी रहन्छ?",
    options: ["फाइलको metadata र data block ठेगाना", "फाइलको नाम मात्र", "पासवर्ड मात्र", "प्रिन्टर सेटिङ"],
    answerIndex: 0,
    explanation: "Inode ले permissions, owner, size र data blocks को pointer राख्छ (नाम directory entry मा हुन्छ)।"
  },
  {
    id: "cs-061",
    question: "OSI मोडेलको कुन तह (layer) ले IP routing र logical addressing गर्छ?",
    options: ["Network Layer (Layer 3)", "Physical Layer (Layer 1)", "Application Layer (Layer 7)", "Session Layer (Layer 5)"],
    answerIndex: 0,
    explanation: "Layer 3 (Network layer) ले packets लाई स्रोतबाट गन्तव्यसम्म route गर्न logical addressing गर्छ।"
  },
  {
    id: "cs-062",
    question: "OSI मोडेलको Data Link Layer (Layer 2) मा कुन ठेगाना मुख्यतः प्रयोग हुन्छ?",
    options: ["MAC address", "Domain name मात्र", "Port number मात्र", "SQL query"],
    answerIndex: 0,
    explanation: "Local network segment मा frames पठाउन MAC address (Layer 2) प्रयोग हुन्छ।"
  },
  {
    id: "cs-063",
    question: "TCP र UDP बीचको आधारभूत भिन्नता के हो?",
    options: ["Connection-oriented reliable vs Connectionless best-effort", "Wired vs Wireless मात्र", "IPv4 vs IPv6 मात्र", "HTTP vs FTP मात्र"],
    answerIndex: 0,
    explanation: "TCP ले क्रम, acknowledgment र retransmission दिन्छ भने UDP छिटो तर connectionless हुन्छ।"
  },
  {
    id: "cs-064",
    question: "TCP जडान स्थापना गर्दा गरिने प्रसिद्ध प्रक्रिया के हो?",
    options: ["Three-way handshake (SYN, SYN-ACK, ACK)", "Two-phase commit", "DNS zone transfer", "ARP broadcast"],
    answerIndex: 0,
    explanation: "SYN, SYN-ACK र ACK मार्फत sequence numbers मिलाएर TCP session सुरु हुन्छ।"
  },
  {
    id: "cs-065",
    question: "DNS (Domain Name System) को मुख्य काम के हो?",
    options: ["Domain नामलाई IP ठेगानामा अनुवाद गर्नु", "फाइल कम्प्रेस गर्नु", "भाइरस स्क्यान गर्नु", "स्क्रीन रेकर्ड गर्नु"],
    answerIndex: 0,
    explanation: "मानिसले पढ्ने domain name (जस्तै example.com) लाई IP address मा रूपान्तरण गर्न DNS चाहिन्छ।"
  },
  {
    id: "cs-066",
    question: "HTTP को तुलनामा HTTPS ले के अतिरिक्त सुरक्षा दिन्छ?",
    options: ["TLS/SSL बाट encryption र server authentication", "थप RAM", "छिटो CPU", "ठूलो मनिटर"],
    answerIndex: 0,
    explanation: "HTTPS ले TLS प्रयोग गरी ट्रान्समिसनमा डेटा गोपनीयता र अखण्डता जोगाउँछ।"
  },
  {
    id: "cs-067",
    question: "IPv4 ठेगाना सामान्यतः कति bit को हुन्छ?",
    options: ["32-bit", "128-bit", "16-bit", "8-bit"],
    answerIndex: 0,
    explanation: "IPv4 ठेगाना 32-bit को हुन्छ (जस्तै 192.168.1.1), जबकि IPv6 128-bit को हुन्छ।"
  },
  {
    id: "cs-068",
    question: "Subnet mask ले IP ठेगानाको कुन भाग छुट्ट्याउन मद्दत गर्छ?",
    options: ["Network भाग र Host भाग", "मनिटर रेजोलुसन", "अडियो फ्रिक्वेन्सी", "फाइल एक्सटेन्सन"],
    answerIndex: 0,
    explanation: "Subnet mask ले IP ठेगानाको कुन bits ले subnet र कुन bits ले host जनाउँछ भन्ने छुट्याउँछ।"
  },
  {
    id: "cs-069",
    question: "Firewall को मुख्य उद्देश्य के हो?",
    options: ["नियमअनुसार नेटवर्क ट्राफिक फिल्टर/नियन्त्रण गर्नु", "हार्डडिस्क चिसो पार्नु", "कोड कम्पाइल गर्नु", "ब्याट्री चार्ज गर्नु"],
    answerIndex: 0,
    explanation: "Firewall ले अनुमतिप्राप्त वा प्रतिबन्धित packets/connections छानी नेटवर्क सुरक्षा बढाउँछ।"
  },
  {
    id: "cs-070",
    question: "Database मा 'Primary Key' को मुख्य गुण के हो?",
    options: ["प्रत्येक row लाई अद्वितीय (unique) पहिचान र NULL नहुनु", "डुप्लिकेट अनिवार्य हुनु", "केवल text हुनु", "फाइल मेटाउनु"],
    answerIndex: 0,
    explanation: "Primary key ले तालिकाको हरेक रेकर्डलाई विशिष्ट रूपमा चिनाउँछ।"
  },
  {
    id: "cs-071",
    question: "Relational database मा 'Foreign Key' ले के काम गर्छ?",
    options: ["अर्को तालिकाको Primary/Unique key सँग सम्बन्ध जोड्छ", "इन्डेक्स मेटाउँछ", "ब्याकअप लिन्छ", "CPU गति बढाउँछ"],
    answerIndex: 0,
    explanation: "Foreign key ले तालिकाहरूबीच referential integrity र सम्बन्ध कायम राख्छ।"
  },
  {
    id: "cs-072",
    question: "ACID गुणहरूमा 'I' (Isolation) ले के जनाउँछ?",
    options: ["एकसाथ चल्ने transactions एकअर्काबाट अलग्गै प्रभावमा रहनु", "डेटा सधैँका लागि मेटिनु", "इन्टरनेट बन्द हुनु", "इन्डेक्स हट्नु"],
    answerIndex: 0,
    explanation: "Concurrent transactions ले एकअर्काको अधुरो परिवर्तनबाट असर नपारून् भन्ने isolation हो।"
  },
  {
    id: "cs-073",
    question: "Database normalization को मुख्य फाइदा के हो?",
    options: ["डेटा दोहोरिने (redundancy) र anomaly घटाउनु", "डेटा मेटाउनु", "नेटवर्क काट्नु", "रङ फेर्नु"],
    answerIndex: 0,
    explanation: "तालिकाहरू तर्कसंगत रूपमा विभाजन गर्दा update/insert/delete anomalies कम हुन्छन्।"
  },
  {
    id: "cs-074",
    question: "SQL मा 'JOIN' अपरेसन मुख्यतः केका लागि प्रयोग हुन्छ?",
    options: ["सम्बन्धित तालिकाका rows संयोजन गर्न", "डाटाबेस डिलिट गर्न", "पासवर्ड बदल्न", "कीबोर्ड सेट गर्न"],
    answerIndex: 0,
    explanation: "JOIN ले साझा column/शर्तका आधारमा दुई वा बढी तालिकाका डेटा जोडेर देखाउँछ।"
  },
  {
    id: "cs-075",
    question: "SQL injection आक्रमण रोक्न कुन अभ्यास सबैभन्दा प्रभावकारी मानिन्छ?",
    options: ["Parameterized queries / prepared statements", "Raw string concatenation", "सबैलाई admin दिनु", "Password plain text राख्नु"],
    answerIndex: 0,
    explanation: "प्रयोगकर्ताको इनपुटलाई SQL command सँग छुट्टै parameter का रूपमा पठाउँदा injection रोकिन्छ।"
  },
  {
    id: "cs-076",
    question: "Symmetric encryption र Asymmetric encryption बीचको मुख्य भिन्नता के हो?",
    options: ["एउटै key vs Public/Private key जोडी", "Text vs Image मात्र", "RAM vs SSD मात्र", "LAN vs WAN मात्र"],
    answerIndex: 0,
    explanation: "Symmetric मा एउटै secret key प्रयोग हुन्छ भने asymmetric मा public र private keys हुन्छन्।"
  },
  {
    id: "cs-077",
    question: "Cryptographic hash function (जस्तै SHA-256) को एक महत्त्वपूर्ण गुण के हो?",
    options: ["Fixed-size digest र सानो परिवर्तनमा ठूलो फरक (avalanche)", "डेटा सजिलै उल्ट्याउन मिल्ने", "सधैँ 0 output दिने", "कुनै input नचाहिने"],
    answerIndex: 0,
    explanation: "Hash ले निश्चित आकारको मान दिन्छ र preimage/collision प्रतिरोधी हुन डिजाइन गरिन्छ।"
  },
  {
    id: "cs-078",
    question: "Compiler र Interpreter बीचको मुख्य भिन्नता के हो?",
    options: ["सिंगो कोड पहिले अनुवाद vs लाइन-दर-लाइन/chunk मा चलाउने", "Python vs C मात्र", "Mouse vs Keyboard", "HDD vs SSD"],
    answerIndex: 0,
    explanation: "Compiler ले सामान्यतः target/machine code मा अनुवाद गर्छ र interpreter ले प्रत्यक्ष execution गर्छ।"
  },
  {
    id: "cs-079",
    question: "Compilation को चरणमा 'Lexical analysis (scanning)' ले के गर्छ?",
    options: ["Source code लाई tokens मा विभाजन गर्छ", "CPU बनाउँछ", "इन्टरनेट जोड्छ", "प्रिन्ट गर्छ"],
    answerIndex: 0,
    explanation: "Lexer/scanner ले keywords, identifiers, literals र operators का tokens बनाउँछ।"
  },
  {
    id: "cs-080",
    question: "Syntax analysis (parsing) पछि सामान्यतः कुन संरचना बन्छ?",
    options: ["Parse tree / Abstract Syntax Tree (AST)", "MP3 फाइल", "JPEG छवि", "CSV तालिका"],
    answerIndex: 0,
    explanation: "Parser ले व्याकरण नियमअनुसार tokens बाट syntax tree वा AST निर्माण गर्छ।"
  },
  {
    id: "cs-081",
    question: "Object-Oriented Programming मा 'Encapsulation' ले के जनाउँछ?",
    options: ["डेटा र त्यसमा काम गर्ने विधि बाँध्नु र आन्तरिक विवरण लुकाउनु", "केवल inheritance", "केवल loops", "फाइल मेटाउनु"],
    answerIndex: 0,
    explanation: "Encapsulation ले state र behavior लाई class भित्र समेटेर नियन्त्रित पहुँच दिन्छ।"
  },
  {
    id: "cs-082",
    question: "OOP मा 'Polymorphism' को व्यावहारिक अर्थ के हो?",
    options: ["एउटै इन्टरफेस/नामबाट फरक प्रकारअनुसार व्यवहार", "कोड नलेख्नु", "मेमोरी बढाउनु", "नेटवर्क बन्द गर्नु"],
    answerIndex: 0,
    explanation: "Overriding वा interfaces मार्फत एउटै सन्देश/कलले फरक प्रकारमा सान्दर्भिक व्यवहार देखाउन सक्छ।"
  },
  {
    id: "cs-083",
    question: "Git मा 'commit' र 'branch' बीचको सम्बन्ध के हो?",
    options: ["Commit स्न्यापसट हो; branch commits को विकास रेखा हो", "Branch फाइल मेटाउने कमान्ड हो", "Commit रिमोट सर्भर मात्र हो", "दुवै एउटै शब्द हुन्"],
    answerIndex: 0,
    explanation: "Commit ले repository को अवस्था दर्ता गर्छ र branch ले छुट्टै विकास लाइन जनाउँछ।"
  },
  {
    id: "cs-084",
    question: "Git मा 'merge conflict' सामान्यतः कहिले आउँछ?",
    options: ["दुई branches मा एउटै भागमा फरक परिवर्तन मर्ज गर्दा", "नयाँ repository बनाउँदा", "फाइटर पढ्दा", "मोनिटर अन गर्दा"],
    answerIndex: 0,
    explanation: "Git ले स्वचालित रूपमा मिलाउन नसक्ने परस्पर विरोधी परिवर्तन हुँदा conflict देखिन्छ।"
  },
  {
    id: "cs-085",
    question: "Unit testing र Integration testing बीचको मुख्य भिन्नता के हो?",
    options: ["सानो एकाइ एक्लै vs धेरै कम्पोनेन्ट मिलेर काम गर्ने जाँच", "मानिसले मात्र गर्ने vs मेसिनले मात्र", "Frontend vs Backend मात्र", "SQL vs HTML"],
    answerIndex: 0,
    explanation: "Unit test ले सानो भाग (function/class) जाँच गर्छ; integration test ले मिलेको अन्तरक्रिया जाँच गर्छ।"
  },
  {
    id: "cs-086",
    question: "CI/CD मा 'CI' (Continuous Integration) को मुख्य अभ्यास के हो?",
    options: ["कोड परिवर्तन बारम्बार merge गरी स्वचालित build/test चलाउनु", "म्यानुअल deploy मात्र", "डाटाबेस डिलिट गर्नु", "कोड लुकाउनु"],
    answerIndex: 0,
    explanation: "CI ले विकासकर्ताका परिवर्तन चाँडो एकीकृत र स्वचालित परीक्षणमार्फत प्रमाणीकरण गर्छ।"
  },
  {
    id: "cs-087",
    question: "Container (जस्तै Docker) र Virtual Machine (VM) बीचको मुख्य भिन्नता के हो?",
    options: ["Host OS kernel साझा vs छुट्टै guest OS kernel", "RAM नचाहिने vs चाहिने", "Code नहुने vs हुने", "Network नहुने vs हुने"],
    answerIndex: 0,
    explanation: "Containers ले host OS को kernel साझा गर्छन्, जबकि VMs मा छुट्टै guest OS हुन्छ।"
  },
  {
    id: "cs-088",
    question: "REST API मा 'idempotent' HTTP विधि कुन मानिन्छ?",
    options: ["GET / PUT / DELETE", "POST मात्र", "कुनै होइन", "CONNECT मात्र"],
    answerIndex: 0,
    explanation: "एउटै अनुरोध पटक-पटक गर्दा सर्भरको अवस्था GET, PUT वा DELETE (सामान्य अर्थमा) मा उस्तै रहन्छ।"
  },
  {
    id: "cs-089",
    question: "HTTP status code '404' ले सामान्यतः के जनाउँछ?",
    options: ["Not Found (स्रोत भेटिएन)", "OK (सफल)", "Created", "Gateway Timeout"],
    answerIndex: 0,
    explanation: "404 ले अनुरोध गरिएको स्रोत सर्भरमा फेला नपरेको जनाउँछ।"
  },
  {
    id: "cs-090",
    question: "HTTP status code '500' कुन श्रेणीमा पर्छ?",
    options: ["Internal Server Error (5xx)", "Success (2xx)", "Redirection (3xx)", "Client Error (4xx)"],
    answerIndex: 0,
    explanation: "5xx codes सर्भरतर्फको त्रुटि जनाउँछन्, जसमा 500 Internal Server Error पर्छ।"
  },
  {
    id: "cs-091",
    question: "Machine Learning मा 'Supervised learning' र 'Unsupervised learning' मा के फरक छ?",
    options: ["Labeled डेटा vs Unlabeled डेटामा ढाँचा खोज्ने", "Python vs C++", "CPU vs GPU", "SQL vs NoSQL"],
    answerIndex: 0,
    explanation: "Supervised मा ज्ञात उत्तर/लेबल हुन्छन्; unsupervised मा संरचना/clustering/dim-reduction खोजिन्छ।"
  },
  {
    id: "cs-092",
    question: "Machine Learning मा 'Overfitting' हुँदा के समस्या देखिन्छ?",
    options: ["Training डेटामा अति मिल्ने तर नयाँ डेटामा कमजोर प्रदर्शन", "सधैँ १००% accuracy", "मोडेल नचल्नु", "डेटा हराउनु"],
    answerIndex: 0,
    explanation: "Overfit मोडेलले तालिम डेटाको noise समेत कण्ठ गर्छ र unseen डेटामा generalization घट्छ।"
  },
  {
    id: "cs-093",
    question: "Neural network मा 'Activation function' (जस्तै ReLU वा Sigmoid) किन प्रयोग हुन्छ?",
    options: ["Non-linearity ल्याउन", "हार्डडिस्क सफा गर्न", "IP दिन", "SQL चलाउन"],
    answerIndex: 0,
    explanation: "Non-linear activation बिना बहु-तह नेटवर्कले जटिल non-linear ढाँचा सिक्न सक्दैन।"
  },
  {
    id: "cs-094",
    question: "Finite Automaton (DFA/NFA) कुन प्रकारका भाषा चिन्न प्रयोग हुन्छ?",
    options: ["Regular languages", "Context-sensitive मात्र", "Turing-undecidable मात्र", "कुनै होइन"],
    answerIndex: 0,
    explanation: "Deterministic र Nondeterministic Finite Automata ले regular languages (regular expressions सँग समतुल्य) चिन्छन्।"
  },
  {
    id: "cs-095",
    question: "Context-Free Grammar (CFG) र Pushdown Automaton (PDA) बीच कस्तो सम्बन्ध छ?",
    options: ["समान अभिव्यक्ति क्षमता (Context-Free Languages)", "कुनै सम्बन्ध छैन", "PDA ले केवल numbers चिन्छ", "CFG केवल SQL हो"],
    answerIndex: 0,
    explanation: "Pushdown automata ले stack प्रयोग गरी context-free languages चिन्न सक्छन्।"
  },
  {
    id: "cs-096",
    question: "Turing Machine को अवधारणा मुख्यतः के बुझाउन प्रयोग हुन्छ?",
    options: ["Algorithmic computation र decidability को सैद्धान्तिक सीमा", "मनिटर रङ", "प्रिन्टर गति", "केबल लम्बाइ"],
    answerIndex: 0,
    explanation: "Turing machine ले के गणना गर्न सकिन्छ र के undecidable छ भन्ने आधारभूत मोडेल दिन्छ।"
  },
  {
    id: "cs-097",
    question: "Boolean algebra मा De Morgan को नियमअनुसार ~(A · B) के बराबर हुन्छ?",
    options: ["(~A) + (~B)", "A · B", "0 मात्र", "1 मात्र"],
    answerIndex: 0,
    explanation: "De Morgan's law अनुसार conjunction को negation disjunction of negations बराबर हुन्छ।"
  },
  {
    id: "cs-098",
    question: "Logic gate मा 'XOR' (Exclusive OR) को output कहिले 1 हुन्छ?",
    options: ["दुई inputs फरक (0,1 वा 1,0) हुँदा", "दुवै 1 हुँदा मात्र", "दुवै 0 हुँदा मात्र", "कहिले हुँदैन"],
    answerIndex: 0,
    explanation: "XOR ले inputs फरक हुँदा 1 र समान हुँदा 0 दिन्छ।"
  },
  {
    id: "cs-099",
    question: "Cache memory मुख्यतः किन प्रयोग गरिन्छ?",
    options: ["CPU र मुख्य RAM बीच छिटो डेटा पहुँचका लागि", "फाइल प्रिन्ट गर्न", "माउस चलाउन", "इन्टरनेट बिल तिर्न"],
    answerIndex: 0,
    explanation: "Cache ले बारम्बार प्रयोग हुने instructions/data नजिक राखेर latency घटाउँछ।"
  },
  {
    id: "cs-100",
    question: "RAID (Redundant Array of Independent Disks) को मुख्य उद्देश्य के हो?",
    options: ["Storage प्रदर्शन, redundancy वा दुवै सुधार गर्नु", "मनिटर उज्यालो पार्नु", "कोड लेख्नु", "Wi-Fi पासवर्ड बनाउनु"],
    answerIndex: 0,
    explanation: "RAID ले striping, mirroring वा parity मार्फत गति र/वा fault tolerance बढाउँछ।"
  },

  {
    id: "cs-101",
    question: "Binary search लागू हुन array/list मा कुन शर्त अनिवार्य हुन्छ?",
    options: ["Sorted (क्रमबद्ध) हुनु", "Circular हुनु", "Hash-indexed हुनु", "Linked हुनु मात्र"],
    answerIndex: 0,
    explanation: "Binary search ले मध्य भागसँग तुलना गरी आधा भाग छोड्न डेटा sorted हुनुपर्छ।"
  },
  {
    id: "cs-102",
    question: "Merge sort को worst-case time complexity कति हुन्छ?",
    options: ["O(n log n)", "O(n^2)", "O(1)", "O(n!)"],
    answerIndex: 0,
    explanation: "Merge sort ले सूचीलाई आधा-आधा गरी विभाजन र मर्ज गर्दा सधैँ O(n log n) समय लिन्छ।"
  },
  {
    id: "cs-103",
    question: "Quick sort को average-case time complexity कति मानिन्छ?",
    options: ["O(n log n)", "O(log n)", "O(1)", "O(2^n)"],
    answerIndex: 0,
    explanation: "सन्तुलित pivot विभाजन हुँदा Quick sort औसतमा O(n log n) समयमा पूरा हुन्छ (worst case O(n^2))।"
  },
  {
    id: "cs-104",
    question: "Stack डेटा संरचनाले कुन सिद्धान्त पालना गर्छ?",
    options: ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "Random access मात्र", "Priority only"],
    answerIndex: 0,
    explanation: "Stack मा सबैभन्दा पछि राखिएको (pushed) तत्व पहिले निकालिन्छ (popped)।"
  },
  {
    id: "cs-105",
    question: "Queue डेटा संरचनाले कुन सिद्धान्त पालना गर्छ?",
    options: ["FIFO (First-In, First-Out)", "LIFO", "Tree rotation", "Page fault"],
    answerIndex: 0,
    explanation: "Queue मा पहिले enqueue गरिएको तत्व पहिले dequeue गरिन्छ।"
  },
  {
    id: "cs-106",
    question: "Graph traversal मा 'BFS' (Breadth-First Search) ले कुन डेटा संरचना मुख्यतः प्रयोग गर्छ?",
    options: ["Queue", "Stack", "Trie", "Bloom filter"],
    answerIndex: 0,
    explanation: "BFS ले तह-दर-तह (level by level) नोडहरू अन्वेषण गर्न queue प्रयोग गर्छ।"
  },
  {
    id: "cs-107",
    question: "Graph traversal मा 'DFS' (Depth-First Search) ले कुन डेटा संरचना वा विधि प्रयोग गर्छ?",
    options: ["Stack / Recursion", "Priority queue", "Hash ring", "Subnet mask"],
    answerIndex: 0,
    explanation: "DFS ले एक शाखामा गहिराइसम्म पसेर पछि फर्कन stack वा call stack (recursion) प्रयोग गर्छ।"
  },
  {
    id: "cs-108",
    question: "Doubly linked list मा प्रत्येक node मा कतिवटा pointer/reference हुन्छन्?",
    options: ["२ (next र prev)", "१ मात्र", "५", "०"],
    answerIndex: 0,
    explanation: "Doubly linked list को node ले अघिल्लो (prev) र पछिल्लो (next) node दुवैको सन्दर्भ राख्छ।"
  },
  {
    id: "cs-109",
    question: "Complete binary tree लाई array मा 0-based index i बाट राख्दा left child को index के हुन्छ?",
    options: ["2*i + 1", "i - 1", "i / 2", "i + 10"],
    answerIndex: 0,
    explanation: "0-indexed binary heap/tree मा node i को left child प्रायः 2*i + 1 र right child 2*i + 2 मा पर्छ।"
  },
  {
    id: "cs-110",
    question: "Max-heap मा root node को मान सधैँ कस्तो हुन्छ?",
    options: ["आफ्नो subtree मा सबैभन्दा ठूलो", "सबैभन्दा सानो", "शून्य", "ऋणात्मक मात्र"],
    answerIndex: 0,
    explanation: "Max-heap गुणअनुसार प्रत्येक parent node को मान आफ्ना children को मानभन्दा बढी वा बराबर हुन्छ।"
  },
  {
    id: "cs-111",
    question: "Knuth–Morris–Pratt (KMP) एल्गोरिदम मुख्यतः कुन समस्यासँग सम्बन्धित छ?",
    options: ["Pattern matching / string search", "Matrix transpose", "Disk scheduling", "IP fragmentation"],
    answerIndex: 0,
    explanation: "KMP ले prefix function (LPS) प्रयोग गरी text भित्र pattern खोज्दा अनावश्यक तुलना घटाउँछ।"
  },
  {
    id: "cs-112",
    question: "Amortized analysis मा 'aggregate' वा 'accounting' विधि किन प्रयोग गरिन्छ?",
    options: ["अपरेसन अनुक्रमको औसत लागत यथार्थपरक रूपमा बुझ्न", "RAM बढाउन", "Virus हटाउन", "SQL लेख्न"],
    answerIndex: 0,
    explanation: "कहिलेकाहीँ महँगो अपरेसन (जस्तै dynamic array resize) भए पनि धेरै अपरेसनको औसत लागत बुझ्न amortized analysis उपयोगी हुन्छ।"
  },
  {
    id: "cs-113",
    question: "Asymptotic notation मा Big-O (O) ले सामान्यतः के जनाउँछ?",
    options: ["आकार बढ्दा वृद्धि दरको माथिल्लो सीमा", "सधैँ न्यूनतम समय", "मेमोरी ठेगाना", "कम्पाइलर त्रुटि"],
    answerIndex: 0,
    explanation: "Big-O ले इनपुट आकार n बढ्दा एल्गोरिदमको वृद्धि दर कुन सीमाभन्दा माथि जाँदैन भन्ने देखाउँछ।"
  },
  {
    id: "cs-114",
    question: "Asymptotic notation मा Big-Theta (Θ) ले के जनाउँछ?",
    options: ["माथिल्लो र तल्लो दुवै तर्फबाट कडा सीमा (tight bound)", "केवल worst case", "केवल best case", "अपरिभाषित मान"],
    answerIndex: 0,
    explanation: "Θ(g(n)) ले वृद्धि दर g(n) सँग दुवैतिरबाट समान क्रममा बाँधिएको जनाउँछ।"
  },
  {
    id: "cs-115",
    question: "OS मा 'thrashing' अवस्था कहिले आउँछ?",
    options: ["भौतिक मेमोरी अपर्याप्त भई page fault र paging मा धेरै समय खर्च हुँदा", "CPU शून्य प्रतिशत चल्दा", "फाइल सेभ हुँदा मात्र", "कीबोर्ड अनप्लग हुँदा"],
    answerIndex: 0,
    explanation: "Working set मेमोरीमा नअटाउँदा निरन्तर page swap/fault भई थ्रुपुट घट्ने अवस्था thrashing हो।"
  },
  {
    id: "cs-116",
    question: "Paging मा 'internal fragmentation' कहाँ देखिन सक्छ?",
    options: ["आवश्यक डेटा पूरा page नभरिएर बाँकी भाग खेर जाँदा", "बाह्य डिस्क हराउँदा", "CPU तात्दा", "Wi-Fi टुट्दा"],
    answerIndex: 0,
    explanation: "निश्चित आकारको page भित्र डेटा सानो हुँदा page को अन्तिम भाग प्रयोग नहुने internal fragmentation हुन्छ।"
  },
  {
    id: "cs-117",
    question: "Segmentation र Paging बीचको एक प्रमुख भिन्नता के हो?",
    options: ["Segmentation तार्किक खण्डमा; Paging निश्चित आकारका pages मा", "Paging मा RAM हुँदैन", "Segmentation केवल नेटवर्क हो", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "Segmentation ले code/data/stack जस्ता logical segments प्रयोग गर्छ भने paging ले fixed-size frames/pages प्रयोग गर्छ।"
  },
  {
    id: "cs-118",
    question: "Producer–Consumer समस्या समाधान गर्न कुन संरचना/समन्वय चाहिन्छ?",
    options: ["Bounded buffer र synchronization locks/semaphores", "कुनै समन्वय नचाहिने", "केवल HTTP GET", "केवल CSS"],
    answerIndex: 0,
    explanation: "Buffer भरिएको वा खाली हुँदा प्रतीक्षा र सुरक्षित पहुँच मिलाउन mutex/semaphore आवश्यक पर्छ।"
  },
  {
    id: "cs-119",
    question: "Reader–Writer समस्यामा सामान्यतः कुन कुरामा ध्यान दिइन्छ?",
    options: ["धेरै readers सँगै पढ्न सक्ने तर writer एक्लै लेख्ने", "सबै सधैँ अड्किने", "डेटा मेटाउने", "प्रिन्टर बन्द गर्ने"],
    answerIndex: 0,
    explanation: "पढ्ने (read) कार्यले डेटा बदल्दैन तर लेख्ने (write) कार्यमा exclusive पहुँच आवश्यक हुन्छ।"
  },
  {
    id: "cs-120",
    question: "Kernel mode र User mode बीचको मुख्य सुरक्षा उद्देश्य के हो?",
    options: ["प्रयोगकर्ता प्रोग्रामले हार्डवेयर/कर्नेल सिधै बिगार्न नपाओस्", "मनिटर रङ बदल्न", "फाइल नाम लामो बनाउन", "ब्याट्री घटाउन"],
    answerIndex: 0,
    explanation: "Privilege separation ले हानिकारक वा त्रुटिपूर्ण user code बाट प्रणालीको सुरक्षा जोगाउँछ।"
  },
  {
    id: "cs-121",
    question: "User space प्रोग्रामले कर्नेल सेवा (जस्तै फाइल खोल्ने) माग्न के प्रयोग गर्छ?",
    options: ["System call", "BIOS beep", "Power button", "HDMI cable"],
    answerIndex: 0,
    explanation: "System call मार्फत प्रोग्रामले सुरक्षित रूपमा kernel mode मा गई सेवा माग्छ।"
  },
  {
    id: "cs-122",
    question: "TCP मा 'flow control' को मुख्य काम के हो?",
    options: ["Receiver को buffer क्षमताभन्दा बढी डेटा पठाउन नदिनु", "IP ठेगाना बदल्नु", "DNS क्यास गर्नु", "पासवर्ड एन्क्रिप्ट गर्नु"],
    answerIndex: 0,
    explanation: "Flow control (जस्तै sliding window / rwnd) ले प्राप्तकर्ता थिचिने गरी डेटा ओइरिन दिँदैन।"
  },
  {
    id: "cs-123",
    question: "TCP मा 'congestion control' केसँग सम्बन्धित छ?",
    options: ["नेटवर्कभित्र congestion/packet loss कम गर्ने दर समायोजन", "मनिटर brightness", "कीबोर्ड भाषा", "फाइल अनुमति"],
    answerIndex: 0,
    explanation: "Congestion control (जस्तै slow start, congestion avoidance) ले नेटवर्क भिडभाड हुँदा पठाउने दर घटाउँछ।"
  },
  {
    id: "cs-124",
    question: "ARP (Address Resolution Protocol) को मुख्य काम के हो?",
    options: ["दिएको IPv4 ठेगानाको MAC ठेगाना पत्ता लगाउनु", "वेबपेज रेन्डर गर्नु", "SQL चलाउनु", "ZIP बनाउनु"],
    answerIndex: 0,
    explanation: "Local link मा packet पठाउन ARP ले IP address सँग मिल्ने MAC address पत्ता लगाउँछ।"
  },
  {
    id: "cs-125",
    question: "DHCP (Dynamic Host Configuration Protocol) ले नेटवर्कमा के सजिलो बनाउँछ?",
    options: ["डिभाइसलाई स्वचालित रूपमा IP र नेटवर्क सेटिङ दिनु", "कम्पाइलर चलाउनु", "भाइरस मार्नु", "फोटो सम्पादन गर्नु"],
    answerIndex: 0,
    explanation: "DHCP ले hosts लाई IP address, subnet mask, gateway आदि स्वतः विनियोजन गर्न सघाउँछ।"
  },
  {
    id: "cs-126",
    question: "NAT (Network Address Translation) मुख्यतः केका लागि प्रयोग हुन्छ?",
    options: ["Private IP ठेगानालाई Public IP सँग म्याप/अनुवाद गर्न", "RAM बढाउन", "SQL query लेख्न", "PDF बनाउन"],
    answerIndex: 0,
    explanation: "NAT ले स्थानीय नेटवर्कका private addresses र बाह्य इन्टरनेटको public address बीच अनुवाद गर्छ।"
  },
  {
    id: "cs-127",
    question: "Routing protocol मा 'Dijkstra' कुन वर्गमा पर्छ?",
    options: ["Link-state routing अवधारणा", "HTML tag", "CSS property", "SQL join"],
    answerIndex: 0,
    explanation: "Link-state protocols (जस्तै OSPF) ले नेटवर्क टोपोलजी थाहा पाई shortest path निकाल्न Dijkstra प्रयोग गर्छन्।"
  },
  {
    id: "cs-128",
    question: "Web मा 'CORS' (Cross-Origin Resource Sharing) केसँग सम्बन्धित छ?",
    options: ["फरक origin बाट browser को resource पहुँच नियन्त्रण", "हार्डडिस्क विभाजन", "प्रिन्टर ड्राइभर", "अडियो कोडेक"],
    answerIndex: 0,
    explanation: "Browser सुरक्षा नीतिअन्तर्गत cross-origin अनुरोध कतिबेला अनुमति दिने भन्ने HTTP headers मार्फत CORS ले तय गर्छ।"
  },
  {
    id: "cs-129",
    question: "Cookie र LocalStorage बीचको एक व्यावहारिक भिन्नता के हो?",
    options: ["Cookie प्रायः प्रत्येक HTTP अनुरोधमा सर्भरमा जान्छ; LocalStorage जाँदैन", "LocalStorage सर्भरमा चल्छ", "Cookie मा कोड हुँदैन", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "Cookies (आकार सानो, expiry/flags सहित) HTTP headers मा पठाइन्छन् भने LocalStorage browser भित्र रहन्छ।"
  },
  {
    id: "cs-130",
    question: "Relational database मा 'Index' बनाउनुको मुख्य फाइदा के हो?",
    options: ["खोज (SELECT/lookup) छिटो बनाउनु (लेखाइमा केही अतिरिक्त लागतसहित)", "डेटा स्वतः डिलिट गर्नु", "इन्टरनेट जोड्न", "रङ फेर्न"],
    answerIndex: 0,
    explanation: "B-tree/hash जस्ता indexes ले rows छिटो खोज्न मद्दत गर्छन् तर INSERT/UPDATE मा index अद्यावधिक गर्नुपर्छ।"
  },
  {
    id: "cs-131",
    question: "Database मा 'ACID' को 'A' (Atomicity) ले के जनाउँछ?",
    options: ["Transaction का सबै कार्य पूरा हुने वा सबै रद्द हुने (all-or-nothing)", "डेटा सधैँ alphabet मा रहने", "कनेक्सन कहिल्यै नटुट्ने", "इन्डेक्स नचाहिने"],
    answerIndex: 0,
    explanation: "Atomicity ले आधा अधुरो transaction अवस्था रहन नदिई पूरा rollback वा commit गराउँछ।"
  },
  {
    id: "cs-132",
    question: "CAP theorem अनुसार distributed data store मा कुन तीन गुणमध्ये एकसाथ पूर्ण रूपमा केको व्यापार (trade-off) हुन्छ?",
    options: ["Consistency, Availability, Partition tolerance", "CPU, ALU, RAM", "HTML, CSS, JS", "TCP, UDP, IP"],
    answerIndex: 0,
    explanation: "Network partition हुँदा CAP ले consistency र availability बीचको trade-off बुझाउँछ।"
  },
  {
    id: "cs-133",
    question: "NoSQL डेटाबेसमा 'document store' को एक चिनिने उदाहरण कुन हो?",
    options: ["MongoDB", "SQLite मात्र", "Excel मात्र", "PNG"],
    answerIndex: 0,
    explanation: "MongoDB JSON/BSON-शैलीका documents भण्डारण गर्ने document database हो।"
  },
  {
    id: "cs-134",
    question: "Software engineering मा 'Agile' विकास विधिको एक मुख्य विशेषता के हो?",
    options: ["Iterative/incremental विकास र निरन्तर प्रतिक्रिया", "एकैपटक वर्षौँपछि मात्र डेलिभरी", "परीक्षण नगर्ने", "कागजी योजना मात्र"],
    answerIndex: 0,
    explanation: "Agile ले ससाना cycles/iterations मा काम गर्दै परिवर्तन र प्रतिक्रियाअनुसार छिटो अनुकूलन गर्छ।"
  },
  {
    id: "cs-135",
    question: "Software design मा 'SOLID' को 'S' (Single Responsibility Principle) ले के भन्छ?",
    options: ["एउटा module/class सँग परिवर्तन हुने एउटै मुख्य कारण/जिम्मेवारी हुनुपर्छ", "सबै कोड एउटै फाइलमा लेख्नु", "कुनै class नबनाउनु", "सबै static बनाउनु"],
    answerIndex: 0,
    explanation: "Single responsibility ले cohesion बढाउँछ र एक भाग बदल्दा अरू भागमा अनपेक्षित असर कम गर्छ।"
  },
  {
    id: "cs-136",
    question: "Design pattern मा 'Singleton' को उद्देश्य के हो?",
    options: ["कुनै class को एउटै मात्र instance सुनिश्चित र साझा पहुँच दिनु", "असीमित threads बनाउनु", "डेटाबेस मेटाउनु", "CSS कम्पाइल गर्नु"],
    answerIndex: 0,
    explanation: "Singleton ले प्रणालीभर एकल साझा instance नियन्त्रित रूपमा उपलब्ध गराउँछ।"
  },
  {
    id: "cs-137",
    question: "Design pattern मा 'Observer' (pub-sub शैलीको) केका लागि प्रयोग हुन्छ?",
    options: ["एक वस्तुको अवस्था बदलिँदा निर्भर observers लाई सूचना दिन", "Arrays sort गर्न", "IP routing गर्न", "ZIP निकाल्न"],
    answerIndex: 0,
    explanation: "Observer pattern ले subject को परिवर्तन हुँदा subscribed observers लाई स्वचालित रूपमा अद्यावधिक गर्छ।"
  },
  {
    id: "cs-138",
    question: "Microservices architecture को तुलनामा Monolithic architecture को एक विशेषता के हो?",
    options: ["एकीकृत codebase/deployment इकाईका रूपमा सुरु गर्न सजिलो", "सधैँ शून्य latency", "डेटाबेस नचाहिने", "HTML नहुने"],
    answerIndex: 0,
    explanation: "Monolith मा सुरुवाती विकास र deployment सरल हुन्छ तर ठूलो हुँदा स्वतन्त्र scaling/deployment मा चुनौती आउन सक्छ।"
  },
  {
    id: "cs-139",
    question: "Web security मा 'XSS' (Cross-Site Scripting) मुख्यतः कसरी हुन्छ?",
    options: ["अप्रमाणित इनपुटलाई browser मा script का रूपमा चल्न दिँदा", "केबल पावर काटेर", "मनिटर छोपेर", "SQL drop गरेर"],
    answerIndex: 0,
    explanation: "Output encoding/sanitization नहुँदा attacker को JavaScript अन्य प्रयोगकर्ताको browser मा चल्न सक्छ।"
  },
  {
    id: "cs-140",
    question: "CSRF (Cross-Site Request Forgery) आक्रमणले के को फाइदा उठाउँछ?",
    options: ["प्रयोगकर्ताको browser मा पहिलेदेखि रहेको authenticated session", "हार्डडिस्क खाली ठाउँ", "मोनिटर रिजोलुसन", "कीबोर्ड गति"],
    answerIndex: 0,
    explanation: "CSRF मा प्रयोगकर्ताको अनजानमा उसको authenticated session प्रयोग गरी अनपेक्षित अनुरोध पठाइन्छ।"
  },
  {
    id: "cs-141",
    question: "Password भण्डारण गर्दा सुरक्षित अभ्यासमा के गरिन्छ?",
    options: ["Strong salted hash (जस्तै Argon2/bcrypt)", "Plain text मा राख्नु", "ROT13 मात्र", "फाइल नाममा राख्नु"],
    answerIndex: 0,
    explanation: "Salted slow cryptographic hash ले rainbow table र छिटो brute-force प्रयास कठिन बनाउँछ।"
  },
  {
    id: "cs-142",
    question: "Two-Factor Authentication (2FA) ले सुरक्षा कसरी बढाउँछ?",
    options: ["फरक प्रमाण कारक (जस्तै पासवर्ड + OTP/authenticator) जोडेर", "पासवर्ड लामो मात्र पारेर", "फाइल लुकाएर", "इमेल बन्द गरेर"],
    answerIndex: 0,
    explanation: "एक कारक (जस्तै password) चुहिए पनि दोस्रो कारक बिना पहुँच रोक्न 2FA ले मद्दत गर्छ।"
  },
  {
    id: "cs-143",
    question: "Public-key cryptography मा 'Digital Signature' मुख्यतः के सुनिश्चित गर्न प्रयोग हुन्छ?",
    options: ["सन्देशको प्रामाणिकता (authenticity) र अखण्डता (integrity)", "केबल भिडियो प्ले गर्न", "RAM खाली गर्न", "Wi-Fi गति बढाउन"],
    answerIndex: 0,
    explanation: "Sender को private key ले sign गरिने signature ले स्रोत र डेटा नबदलिएको प्रमाणित गर्न सघाउँछ।"
  },
  {
    id: "cs-144",
    question: "Compiler मा 'Optimization' चरणको मुख्य उद्देश्य के हो?",
    options: ["अर्थ नबदली छिटो वा कम स्रोत खपत गर्ने कोड बनाउनु", "कोडमा syntax error थप्नु", "फाइल डिलिट गर्नु", "इन्टरनेट काट्नु"],
    answerIndex: 0,
    explanation: "Dead code elimination, loop optimization आदिले execution गति वा मेमोरी प्रयोग सुधार गर्छन्।"
  },
  {
    id: "cs-145",
    question: "Garbage collection (जस्तै Java/Go/Python मा) को मुख्य काम के हो?",
    options: ["अब प्रयोग नहुने heap memory स्वचालित रूपमा पहिचान र मुक्त गर्नु", "CPU कोर थप्नु", "नेटवर्क केबल जोड्नु", "SQL लेख्नु"],
    answerIndex: 0,
    explanation: "Reachable नभएको मेमोरी स्वतः पुनःदाबी गर्दा manual free त्रुटि र memory leaks कम हुन्छन्।"
  },
  {
    id: "cs-146",
    question: "Memory leak भनेको सामान्यतः के हो?",
    options: ["अब नचाहिने allocated मेमोरी मुक्त नगरिँदा क्रमशः मेमोरी घट्दै जाने अवस्था", "RAM भौतिक रूपमा फुट्नु", "सफ्टवेयर अपडेट हुनु", "स्क्रिन अँध्यारो हुनु"],
    answerIndex: 0,
    explanation: "प्रयोग सकिएपछि पनि references बाँकी रहे वा free नगरिए मेमोरी खपत बढ्दै जान्छ।"
  },
  {
    id: "cs-147",
    question: "Recursion मा 'base case' नराखे के हुन सक्छ?",
    options: ["Infinite recursion र stack overflow", "O(1) समयमा सकिने", "डेटाबेस बन्ने", "नेटवर्क छिटो हुने"],
    answerIndex: 0,
    explanation: "रोकिने आधार अवस्था (base case) नभए call stack भरिएर crash/stack overflow हुन्छ।"
  },
  {
    id: "cs-148",
    question: "Tail recursion को एक फाइदा के हो?",
    options: ["कतिपय compiler ले tail-call optimization गरी stack frame पुनःप्रयोग गर्न सक्छन्", "सधैँ O(1) sort गर्छ", "RAM नचाहिने", "SQL बदल्छ"],
    answerIndex: 0,
    explanation: "अन्तिम कार्य नै recursive call हुँदा उपयुक्त भाषा/compiler ले stack depth घटाउन सक्छ।"
  },
  {
    id: "cs-149",
    question: "Floating-point संख्यामा 'IEEE 754' मानक केसँग सम्बन्धित छ?",
    options: ["कम्प्युटरमा floating-point प्रतिनिधित्व र अंकगणित नियम", "समुद्री ज्वारभाटा", "ज्वालामुखी स्केल", "वनस्पति वर्गीकरण"],
    answerIndex: 0,
    explanation: "IEEE 754 ले sign, exponent र significand/mantissa तथा rounding व्यवहार परिभाषित गर्छ।"
  },
  {
    id: "cs-150",
    question: "Two's complement (2's complement) प्रतिनिधित्वको एक प्रमुख फाइदा के हो?",
    options: ["शून्यको एकल रूप र जोड/घटाउमा एउटै adder सर्किट प्रयोग", "दशमलव भिन्नाव मात्र", "रङ व्यवस्थापन", "अडियो कम्प्रेसन"],
    answerIndex: 0,
    explanation: "Two's complement मा +0 र -0 छुट्टै हुँदैनन् र binary addition ले नै घटाउ सम्हाल्न सक्छ।"
  },
  {
    id: "cs-151",
    question: "CPU मा 'Instruction pipeline' को मुख्य फाइदा के हो?",
    options: ["फरक चरणका instructions एकसाथ overlapping रूपमा चलाई throughput बढाउनु", "एकै घडीमा १०० GB RAM बनाउनु", "मनिटर ठूला बनाउनु", "कीबोर्ड हटाउनु"],
    answerIndex: 0,
    explanation: "Fetch, decode, execute आदि चरण पाइपलाइन हुँदा प्रति एकाइ समय धेरै instructions सम्पन्न हुन्छन्।"
  },
  {
    id: "cs-152",
    question: "Pipeline मा 'data hazard' कहिले आउँछ?",
    options: ["अघिल्लो instruction को नतिजा तयार नहुँदै पछिल्लोले प्रयोग गर्न खोज्दा", "पावर केबल काटिँदा", "माउस नचल्दा", "फाइल सेभ हुँदा"],
    answerIndex: 0,
    explanation: "Data dependency र pipeline latency मिल्दा data hazard आई forwarding वा stall चाहिन सक्छ।"
  },
  {
    id: "cs-153",
    question: "Branch prediction CPU मा किन महत्त्वपूर्ण छ?",
    options: ["Conditional jump अघि नै अनुमान गरी pipeline खाली (flush) हुने क्षति घटाउन", "हार्डडिस्क घुमाउन", "प्रिन्ट गर्न", "रङ फेर्न"],
    answerIndex: 0,
    explanation: "सही branch अनुमान हुँदा pipeline निरन्तर भरिएर प्रदर्शन सुधार हुन्छ।"
  },
  {
    id: "cs-154",
    question: "SSD (Solid State Drive) र HDD (Hard Disk Drive) बीचको एक मुख्य भिन्नता के हो?",
    options: ["SSD मा घुम्ने चुम्बकीय प्लेट हुँदैन (flash memory); HDD मा mechanical platters हुन्छन्", "HDD मा डेटा रहँदैन", "SSD मा पानी चाहिन्छ", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "SSD ले NAND flash प्रयोग गर्छ र सामान्यतः छिटो random access दिन्छ; HDD मा spinning platters र read/write head हुन्छन्।"
  },
  {
    id: "cs-155",
    question: "Lossless compression र Lossy compression बीचको मूल फरक के हो?",
    options: ["फाइल खोल्दा ठीक उही डेटा फिर्ता vs केही कम महत्त्वपूर्ण विवरण छोडेर सानो आकार", "MP3 vs ZIP मात्र", "RAM vs ROM", "TCP vs IP"],
    answerIndex: 0,
    explanation: "Lossless (जस्तै PNG, ZIP) मा मूल डेटा पूर्णतः फर्किन्छ; lossy (जस्तै JPEG, MP3) मा बढी कम्प्रेसनका लागि केही विवरण छोडिन्छ।"
  },
  {
    id: "cs-156",
    question: "Huffman coding मुख्यतः कुन वर्गमा पर्छ?",
    options: ["Lossless data compression (prefix code)", "Sorting algorithm", "Firewall rule", "Database join"],
    answerIndex: 0,
    explanation: "धेरै आउने चिन्हलाई छोटो bit code दिएर Huffman coding ले lossless compression गर्छ।"
  },
  {
    id: "cs-157",
    question: "Bloom filter को एक विशिष्ट गुण के हो?",
    options: ["False positive सम्भव तर false negative हुँदैन (सदस्यता परीक्षण)", "सधैँ १००% exact list दिन्छ", "भिडियो रेकर्ड गर्छ", "प्रिन्ट गर्छ"],
    answerIndex: 0,
    explanation: "Bloom filter कम मेमोरीमा set membership जाँच्न प्रयोग हुन्छ, जहाँ 'छैन' पक्का तर 'छ' अनुमानित हुन्छ।"
  },
  {
    id: "cs-158",
    question: "Skip list डेटा संरचना सामान्यतः केको विकल्पका रूपमा हेरिन्छ?",
    options: ["Balanced search tree (जस्तै search/insert/delete मा औसत O(log n))", "Sound card", "Power supply", "Monitor cable"],
    answerIndex: 0,
    explanation: "Probabilistic multi-level linked list प्रयोग गरी skip list ले O(log n) औसत खोज/अद्यावधिक दिन्छ।"
  },
  {
    id: "cs-159",
    question: "B-tree / B+ tree डेटा संरचना कहाँ व्यापक रूपमा प्रयोग हुन्छ?",
    options: ["Database indexing र file systems (block/disk storage)", "रङ प्यालेट", "अडियो मिक्सर", "माउस ड्राइभर"],
    answerIndex: 0,
    explanation: "B+ trees ले disk block reads घटाउँदै range queries र large indexes प्रभावकारी बनाउँछन्।"
  },
  {
    id: "cs-160",
    question: "Graph मा 'Strongly Connected Component' (SCC) कुन graph मा परिभाषित हुन्छ?",
    options: ["Directed graph", "Undirected tree मात्र", "Empty set मात्र", "Linear array"],
    answerIndex: 0,
    explanation: "Directed graph को SCC भित्रका प्रत्येक vertex बाट अर्को vertex मा निर्देशित बाटो हुन्छ।"
  },
  {
    id: "cs-161",
    question: "Tarjan वा Kosaraju एल्गोरिदम मुख्यतः के पत्ता लगाउन प्रयोग हुन्छन्?",
    options: ["Strongly Connected Components (SCCs)", "Shortest path with negative weights", "Prime numbers", "Huffman codes"],
    answerIndex: 0,
    explanation: "दुवै एल्गोरिदमले directed graph का strongly connected components पत्ता लगाउँछन्।"
  },
  {
    id: "cs-162",
    question: "Network flow समस्यामा 'Max-flow Min-cut theorem' ले के सम्बन्ध देखाउँछ?",
    options: ["अधिकतम flow मान र न्यूनतम s-t cut क्षमता बराबर हुन्छ", "RAM सधैँ 8GB हुन्छ", "SQL सधैँ छिटो हुन्छ", "DNS नचाहिने"],
    answerIndex: 0,
    explanation: "Flow network मा source देखि sink सम्मको अधिकतम flow र न्यूनतम capacity को cut बराबर हुन्छ।"
  },
  {
    id: "cs-163",
    question: "Ford–Fulkerson / Edmonds–Karp एल्गोरिदम कुन समस्यासँग जोडिएका छन्?",
    options: ["Maximum flow in a flow network", "Bubble sort", "Binary heap", "AES encryption"],
    answerIndex: 0,
    explanation: "Augmenting paths खोज्दै residual graph अद्यावधिक गरेर maximum flow निकालिन्छ।"
  },
  {
    id: "cs-164",
    question: "Travelling Salesman Problem (TSP) को मूल उद्देश्य के हो?",
    options: ["सबै सहर एकपटक घुमी सुरुमै फर्कने न्यूनतम लागतको चक्र खोज्नु", "दुई सङ्ख्या जोड्नु", "पासवर्ड लुकाउनु", "फाइल नाम बदल्नु"],
    answerIndex: 0,
    explanation: "TSP एक शास्त्रीय combinatorial optimization समस्या हो जहाँ Hamiltonian cycle को न्यूनतम तौल खोजिन्छ।"
  },
  {
    id: "cs-165",
    question: "0/1 Knapsack समस्या र Fractional Knapsack समस्यामा कुन फरक छ?",
    options: ["0/1 मा वस्तु पूरै लिन/नलिने (DP); Fractional मा टुक्रा लिन मिल्ने (Greedy)", "दुवै सधैँ greedy बाट हल हुन्छन्", "कुनै फरक छैन", "दुवैमा तौल हुँदैन"],
    answerIndex: 0,
    explanation: "Fractional knapsack मा value-to-weight अनुपातअनुसार greedy काम गर्छ तर 0/1 मा DP चाहिन्छ।"
  },
  {
    id: "cs-166",
    question: "Machine learning मा 'Precision' र 'Recall' बीच सामान्यतः कस्तो सन्तुलन (trade-off) देखिन्छ?",
    options: ["Threshold बदलिँदा precision बढ्दा recall घट्न वा उल्टो हुन सक्छ", "सधैँ दुवै 0 हुन्छन्", "सधैँ दुवै 100% हुन्छन्", "कुनै सम्बन्ध हुँदैन"],
    answerIndex: 0,
    explanation: "Positive मान्ने threshold कडा पार्दा precision बढ्न सक्छ तर केही positives छुट्दा recall घट्न सक्छ।"
  },
  {
    id: "cs-167",
    question: "F1-score सामान्यतः केको संयोजन हो?",
    options: ["Precision र Recall को harmonic mean", "Accuracy र RAM", "CPU र GPU", "SQL र NoSQL"],
    answerIndex: 0,
    explanation: "F1-score ले precision र recall दुवैको सन्तुलित मापन दिन्छ।"
  },
  {
    id: "cs-168",
    question: "Cross-validation (जस्तै k-fold cross-validation) मुख्यतः किन गरिन्छ?",
    options: ["फरक डेटा विभाजनमा मोडेलको सामान्यीकरण (generalization) मूल्याङ्कन गर्न", "हार्डडिस्क मेटाउन", "कोड रङ फेर्न", "नेटवर्क काट्न"],
    answerIndex: 0,
    explanation: "डेटाका विभिन्न folds मा train र validate गर्दा single split को पूर्वाग्रह कम हुन्छ।"
  },
  {
    id: "cs-169",
    question: "Regularization (जस्तै L1 / L2 वा Dropout) को मुख्य उद्देश्य के हो?",
    options: ["Overfitting घटाई unseen डेटामा प्रदर्शन सुधार्नु", "तालिम गति शून्य बनाउनु", "डेटा हराउनु", "मनिटर बन्द गर्नु"],
    answerIndex: 0,
    explanation: "अत्यधिक जटिल weights लाई दण्डित (penalty) गरेर वा dropout प्रयोग गरी regularization ले overfitting रोक्छ।"
  },
  {
    id: "cs-170",
    question: "Gradient descent एल्गोरिदममा 'learning rate' अत्यन्त ठूलो भए के हुन सक्छ?",
    options: ["Loss घट्नुको सट्टा oscillate वा diverge हुन सक्छ", "सधैँ 0.0001 सेकेन्डमा सकिन्छ", "RAM बढ्छ", "SQL चल्छ"],
    answerIndex: 0,
    explanation: "Step आकार अत्यधिक भए minimum बिन्दु नाघी loss बढ्न वा अस्थिर हुन सक्छ।"
  },
  {
    id: "cs-171",
    question: "Backpropagation एल्गोरिदम neural network मा के निकाल्न प्रयोग हुन्छ?",
    options: ["Loss function को parameters सापेक्ष gradients (chain rule बाट)", "फाइल प्रिन्ट गर्न", "IP दिन", "ZIP खोल्न"],
    answerIndex: 0,
    explanation: "Chain rule प्रयोग गरी output बाट पछाडितर्फ weights/biases को gradient गणना गरिन्छ।"
  },
  {
    id: "cs-172",
    question: "Convolutional Neural Network (CNN) मुख्यतः कुन डेटामा बढी प्रयोग हुन्छ?",
    options: ["छवि (images) र spatial grids", "केवल plain text spreadsheet", "SQL tables मात्र", "BIOS"],
    answerIndex: 0,
    explanation: "Convolution filters र pooling ले छविका स्थानीय स्थानिक विशेषता (spatial features) सिक्न मद्दत गर्छन्।"
  },
  {
    id: "cs-173",
    question: "Transformer आर्किटेक्चरको एक प्रमुख नवप्रवर्तन के हो?",
    options: ["Self-attention संयन्त्र", "पन्च कार्ड", "भ्याकुम ट्युब", "फ्लपी डिस्क"],
    answerIndex: 0,
    explanation: "Self-attention ले अनुक्रमका तत्वहरूबीचको सन्दर्भ प्रत्यक्ष रूपमा जोडेर समानान्तर प्रशोधन सहज बनाउँछ।"
  },
  {
    id: "cs-174",
    question: "Unsupervised learning मा 'K-means' मुख्यतः कुन कार्यका लागि प्रयोग हुन्छ?",
    options: ["डेटाहरूलाई K वटा समूह (clusters) मा बाँड्न", "कम्पाइलर बनाउन", "नेटवर्क केबल तान्न", "पासवर्ड डिलिट गर्न"],
    answerIndex: 0,
    explanation: "K-means ले centroid दूरीका आधारमा डेटा बिन्दुहरूलाई K clusters मा विभाजन गर्छ।"
  },
  {
    id: "cs-175",
    question: "PCA (Principal Component Analysis) सामान्यतः केका लागि प्रयोग हुन्छ?",
    options: ["Dimensionality reduction (मुख्य भिन्नताका दिशाहरूमा प्रक्षेपण)", "भाइरस बनाउन", "अडियो बजाउन", "SQL लेख्न"],
    answerIndex: 0,
    explanation: "PCA ले correlated features लाई orthogonal principal components मा रूपान्तरण गरी आयाम घटाउँछ।"
  },
  {
    id: "cs-176",
    question: "Computer vision मा 'edge detection' को एक चिरपरिचित अपरेटर/विधि कुन हो?",
    options: ["Sobel / Canny", "Bubble sort", "TCP handshake", "INNER JOIN"],
    answerIndex: 0,
    explanation: "Intensity मा तीव्र परिवर्तन भएको किनारा पत्ता लगाउन Sobel वा Canny edge detection प्रयोग हुन्छ।"
  },
  {
    id: "cs-177",
    question: "Natural Language Processing मा 'tokenization' ले के गर्छ?",
    options: ["पाठलाई शब्द, subword वा tokens का एकाइमा विभाजन गर्छ", "फाइल मेटाउँछ", "मनिटर अँध्यारो पार्छ", "ब्याट्री चार्ज गर्छ"],
    answerIndex: 0,
    explanation: "Tokenization ले raw text लाई मोडेल वा विश्लेषकले बुझ्ने tokens मा छुट्याउँछ।"
  },
  {
    id: "cs-178",
    question: "Distributed systems मा 'consensus' (जस्तै Raft वा Paxos) को मुख्य आवश्यकता के हो?",
    options: ["कतिपय नोड असफल भए पनि बाँकी नोड एउटै सहमत अवस्था/क्रममा पुग्नु", "सबै नोड बन्द हुनु", "इन्टरनेट काट्नु", "पासवर्ड नराख्नु"],
    answerIndex: 0,
    explanation: "Replicated state machine वा distributed log मा नोडहरू एकमत हुन consensus protocols प्रयोग हुन्छन्।"
  },
  {
    id: "cs-179",
    question: "Load balancer को मुख्य काम के हो?",
    options: ["आउने अनुरोधहरूलाई धेरै सर्भर/instances मा सन्तुलित रूपमा बाँड्नु", "SQL तालिका डिलिट गर्नु", "फोटो कम्प्रेस गर्नु", "कीबोर्ड स्क्यान गर्नु"],
    answerIndex: 0,
    explanation: "Load balancer ले कुनै एक सर्भरमा अत्यधिक भार पर्न नदिई उपलब्धता र मापनशीलता (scalability) बढाउँछ।"
  },
  {
    id: "cs-180",
    question: "CDN (Content Delivery Network) ले प्रयोगकर्तालाई छिटो सामग्री कसरी दिन्छ?",
    options: ["प्रयोगकर्ताको भौगोलिक रूपमा नजिकको edge server बाट cached सामग्री पठाएर", "सधैँ एउटै टाढाको डिस्कबाट", "प्रिन्टरमार्फत", "अडियो टेपबाट"],
    answerIndex: 0,
    explanation: "Edge caching ले latency घटाउँछ र मूल सर्भरको भार कम गर्छ।"
  },
  {
    id: "cs-181",
    question: "Web API मा 'Rate limiting' किन लागू गरिन्छ?",
    options: ["अत्यधिक अनुरोध (abuse/DDoS/overload) रोकी सेवा स्थिर राख्न", "रङ फेर्न", "फाइल नाम लुकाउन", "RAM घटाउन"],
    answerIndex: 0,
    explanation: "निश्चित समयमा गर्न पाइने अनुरोध सीमा तोक्दा स्रोतको दुरुपयोग र अवरोध रोक्न मद्दत मिल्छ।"
  },
  {
    id: "cs-182",
    question: "Authentication र Authorization बीचको मुख्य भिन्नता के हो?",
    options: ["पहिचान प्रमाणित गर्नु vs के गर्न अनुमति छ भन्ने तय गर्नु", "HTTP vs HTTPS", "RAM vs ROM", "SQL vs HTML"],
    answerIndex: 0,
    explanation: "Authentication ले 'तपाईँ को हो?' जाँच्दछ; authorization ले 'तपाईँलाई के पहुँच/अधिकार छ?' तय गर्छ।"
  },
  {
    id: "cs-183",
    question: "OAuth 2.0 / OpenID Connect मुख्यतः केसँग सम्बन्धित छन्?",
    options: ["प्रतिनिधित्वयुक्त पहुँच अनुमति (delegated authorization) र पहिचान", "हार्डडिस्क फर्म्याटिङ", "केबल सोल्डरिङ", "फोटो सम्पादन"],
    answerIndex: 0,
    explanation: "प्रयोगकर्ताले आफ्नो पासवर्ड नबाँडी तेस्रो-पक्ष एपलाई सीमित पहुँच दिन OAuth 2.0 व्यापक प्रयोग हुन्छ।"
  },
  {
    id: "cs-184",
    question: "GraphQL र REST बीचको एक व्यावहारिक भिन्नता के हो?",
    options: ["GraphQL मा client ले आफूलाई चाहिने fields मागेर ल्याउन सक्छ", "REST मा SQL हुँदैन", "GraphQL केवल offline हो", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "GraphQL query ले over-fetching वा under-fetching घटाई client ले तोकेका fields मात्र फिर्ता लिन सक्छ।"
  },
  {
    id: "cs-185",
    question: "WebSocket र साधारण HTTP request-response बीचको मुख्य फरक के हो?",
    options: ["दुवै दिशामा निरन्तर (full-duplex) खुला जडान vs प्रत्येक पटक छुट्टै अनुरोध/जवाफ", "WebSocket मा JSON हुँदैन", "HTTP मा IP हुँदैन", "कुनै फरक छैन"],
    answerIndex: 0,
    explanation: "Real-time chat, live feed आदिमा कम overhead मा bidirectional सन्देश पठाउन WebSocket उपयोगी हुन्छ।"
  },
  {
    id: "cs-186",
    question: "Message queue / broker (जस्तै Kafka वा RabbitMQ) आर्किटेक्चरमा किन प्रयोग हुन्छ?",
    options: ["उत्पादक र उपभोक्ता सेवाहरूलाई asynchronous रूपमा जोडी भार सहन", "मनिटर उज्यालो पार्न", "फाइल नाम फेर्न", "BIOS अपडेट गर्न"],
    answerIndex: 0,
    explanation: "Asynchronous messaging ले सेवाहरूबीच decoupling, buffering र retry व्यवस्थापन सहज बनाउँछ।"
  },
  {
    id: "cs-187",
    question: "Eventual consistency भन्नाले के बुझिन्छ?",
    options: ["नयाँ अपडेट नभए समयक्रममा सबै replicas उही अवस्थामा पुग्ने गुण", "कहिल्यै डेटा नबदलिने", "सधैँ तुरुन्त lock लाग्ने", "डेटा हराउने"],
    answerIndex: 0,
    explanation: "Distributed प्रणालीमा तुरुन्तै कडा sync नगरिए पनि अद्यावधिक रोकिएपछि replicas अन्ततः एकरूप हुन्छन्।"
  },
  {
    id: "cs-188",
    question: "Database मा 'ACID' को 'D' (Durability) ले के सुनिश्चित गर्छ?",
    options: ["Commit भएको transaction पावर/क्र्यासपछि पनि स्थायी रूपमा रहन्छ", "डेटा सधैँ RAM मा मात्र रहन्छ", "पासवर्ड मेटिन्छ", "इन्डेक्स हट्छ"],
    answerIndex: 0,
    explanation: "Durability ले सफल commit भएपछि प्रणाली विफल भए पनि डेटा सुरक्षित रहन्छ भन्ने सुनिश्चित गर्छ।"
  },
  {
    id: "cs-189",
    question: "SQL मा 'GROUP BY' र 'HAVING' बीचको मुख्य फरक के हो?",
    options: ["GROUP BY ले समूह बनाउँछ; HAVING ले समूह/aggregate परिणाममा शर्त लगाउँछ", "दुवै एउटै हुन्", "HAVING ले तालिका डिलिट गर्छ", "GROUP BY केवल DELETE मा चल्छ"],
    answerIndex: 0,
    explanation: "WHERE ले समूह बन्नुअघि row छान्छ भने HAVING ले GROUP BY पछिका समूह (जस्तै COUNT/SUM) मा शर्त राख्छ।"
  },
  {
    id: "cs-190",
    question: "Software testing मा 'regression testing' किन गरिन्छ?",
    options: ["नयाँ कोड वा bugfix ले पहिलेका चलिरहेका कार्य नबिगारेको सुनिश्चित गर्न", "कोड डिलिट गर्न", "RAM थप्न", "स्क्रिन उल्टाउन"],
    answerIndex: 0,
    explanation: "परिवर्तनपछि अवस्थित कार्यक्षमतामा कुनै नयाँ त्रुटि (regression) नआओस् भनेर पुनः परीक्षण गरिन्छ।"
  },
  {
    id: "cs-191",
    question: "Technical debt (प्राविधिक ऋण) भन्नाले के जनाइन्छ?",
    options: ["छिटो डेलिभरीका लागि लिइएका अस्थायी/अपूर्ण उपायको भविष्यको मर्मत लागत", "बैंकको ऋण मात्र", "हार्डवेयर वारेन्टी", "इन्टरनेट बिल"],
    answerIndex: 0,
    explanation: "सर्टकट वा अपूर्ण refactoring गर्दा पछि कोड बुझ्न, बदल्न वा विस्तार गर्न लाग्ने अतिरिक्त प्रयास technical debt हो।"
  },
  {
    id: "cs-192",
    question: "Code review को एक प्रमुख फाइदा के हो?",
    options: ["त्रुटि चाँडो पत्ता लाग्नु, ज्ञान बाँडिनु र गुणस्तर/पठनीयता सुधारिनु", "कोड लुकाउनु", "RAM खाली गर्नु", "इन्टरनेट काट्नु"],
    answerIndex: 0,
    explanation: "अन्य विकासकर्ताले कोड जाँच्दा edge cases, सुरक्षा त्रुटि र शैली सुधार गर्न मद्दत पुग्छ।"
  },
  {
    id: "cs-193",
    question: "Regular expression (regex) मुख्यतः केका लागि प्रयोग हुन्छ?",
    options: ["पाठभित्र ढाँचा (pattern) खोज्न, जाँच्न वा प्रतिस्थापन गर्न", "म्याट्रिक्स गुणा गर्न", "समुद्री नक्सा बनाउन", "अडियो रेकर्ड गर्न"],
    answerIndex: 0,
    explanation: "Regex ले strings मा ढाँचा मिलान (matching), validation वा parsing गर्न संक्षिप्त सूत्र दिन्छ।"
  },
  {
    id: "cs-194",
    question: "JSON र XML बीचको एक व्यावहारिक भिन्नता के हो?",
    options: ["JSON हल्का key-value/array/object ढाँचा; XML tag-आधारित markup ढाँचा", "JSON मा संख्या हुँदैन", "XML मा पाठ हुँदैन", "कुनै भिन्नता छैन"],
    answerIndex: 0,
    explanation: "Web APIs मा JSON सरल र कम्प्याक्ट मानिन्छ भने XML मा attributes, namespaces र schemas व्यापक छन्।"
  },
  {
    id: "cs-195",
    question: "Base64 encoding मुख्यतः किन प्रयोग गरिन्छ?",
    options: ["Binary डेटा (जस्तै bytes) लाई ASCII text वर्णहरूमा सुरक्षित रूपान्तरण गर्न", "डेटा सधैँका लागि गुप्त (encrypt) राख्न", "हार्डडिस्क मेटाउन", "CPU चिसो पार्न"],
    answerIndex: 0,
    explanation: "Base64 एक encoding हो (encryption होइन), जसले text-only च्यानलमा binary सुरक्षित पठाउन सघाउँछ।"
  },
  {
    id: "cs-196",
    question: "IPv6 ठेगाना सामान्यतः कति bit को हुन्छ?",
    options: ["128-bit", "32-bit", "8-bit", "4-bit"],
    answerIndex: 0,
    explanation: "IPv6 ले 128-bit ठेगाना प्रयोग गरी IPv4 ठेगाना अभाव (exhaustion) समाधान गर्न मद्दत गर्छ।"
  },
  {
    id: "cs-197",
    question: "Subnetting गर्नाले नेटवर्कमा मुख्यतः के फाइदा हुन्छ?",
    options: ["Broadcast domain सानो पार्ने, व्यवस्थापन र सुरक्षा सुधार्ने", "केबलको रङ बदल्ने", "RAM थप्ने", "SQL डिलिट गर्ने"],
    answerIndex: 0,
    explanation: "ठूलो नेटवर्कलाई ससाना subnets मा बाँड्दा ट्राफिक व्यवस्थापन र नियन्त्रण प्रभावकारी हुन्छ।"
  },
  {
    id: "cs-198",
    question: "Operating system मा 'zombie process' (defunct) सामान्यतः कुन अवस्थामा देखिन्छ?",
    options: ["Child समाप्त भए पनि parent ले exit status (wait) नपढेको अवस्था", "नयाँ फाइल बन्दा", "मनिटर स्लीप हुँदा", "प्रिन्टर अन हुँदा"],
    answerIndex: 0,
    explanation: "Child process सकिएपछि parent ले wait/waitpid मार्फत status नउठाएसम्म process table मा entry रहन्छ।"
  },
  {
    id: "cs-199",
    question: "Operating system मा 'orphan process' के हो?",
    options: ["Parent process समाप्त भए पनि चलिरहने child process", "नयाँ प्रयोगकर्ता खाता", "खाली फोल्डर", "नेटवर्क प्याकेट"],
    answerIndex: 0,
    explanation: "Parent सकिएपछि orphan child सामान्यतः init/systemd जस्ता प्रक्रियाद्वारा अपनाइन्छ।"
  },
  {
    id: "cs-200",
    question: "Algorithm डिजाइनमा 'Divide and Conquer' रणनीतिमा कुन तीन चरण हुन्छन्?",
    options: ["Divide (विभाजन), Conquer (हल), Combine (संयोजन)", "Push, Pop, Peek", "Fetch, Decode, Execute", "Select, Insert, Delete"],
    answerIndex: 0,
    explanation: "समस्यालाई ससाना भागमा बाँडी (divide), छुट्टाछुट्टै हल गरी (conquer) नतिजा जोड्ने (combine) विधि Divide and Conquer हो।"
  }
];
