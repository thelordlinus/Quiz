/**
 * 1000 unique higher-education questions for Computer Science.
 * Covers DSA, Linux/Unix, macOS, Android, Windows, OS internals, bash scripting, languages, and systems.
 */
export const questions = [
{
    "id": "cs-01",
    "question": "Linux / Unix मा 'inode' ले file बारे के store गर्छ र के store गर्दैन?",
    "options": [
      "Only filename and password",
      "Metadata (permissions, owner, blocks); filename store गर्दैन",
      "Full file contents in RAM",
      "Hard link र symlink दुवै हटाउँछ"
    ],
    "answerIndex": 1,
    "explanation": "Directory entry ले filename लाई inode number सँग जोड्छ; metadata (permissions, owner, timestamps, block pointers) inode मा रहन्छ।"
  },
  {
    "id": "cs-02",
    "question": "Unix/Linux मा 'hard link' र 'symbolic link (symlink)' बीचको मुख्य फरक के हो?",
    "options": [
      "Hard link ले bytes copy गर्छ; symlink ले compress गर्छ",
      "Symlink ले filesystem नाघ्दैन; hard link ले नाघ्छ",
      "Hard link एउटै inode मा जोड्छ; symlink ले path string राख्छ (र दुवैमा माथिका फरक लागू हुन्छन्)",
      "दुवैले directory link गर्न सक्दैनन्"
    ],
    "answerIndex": 2,
    "explanation": "Hard link ले एउटै inode साझा गर्छ र एउटै filesystem भित्र रहन्छ; symlink ले path राख्छ, target मेटिए break हुन्छ, र filesystem नाघ्न सक्छ।"
  },
  {
    "id": "cs-03",
    "question": "Bash scripting मा double quotes भित्र `\"$@\"` र `\"$*\"` कसरी फरक पर्छन्?",
    "options": [
      "\"$*\" ले spaces हटाउँछ; \"$@\" ले राख्दैन",
      "दुवैले सधैँ process PID दिन्छन्",
      "\"$@\" गणितीय `(( ))` मा मात्र चल्छ",
      "\"$@\" ले हरेक argument छुट्टै word बनाउँछ; \"$*\" ले IFS को पहिलो char ले जोडेर single string बनाउँछ"
    ],
    "answerIndex": 3,
    "explanation": "\"$@\" ले space भएका arguments लाई छुट्टै राख्छ जबकि \"$*\" ले सबैलाई एउटै string मा जोड्छ।"
  },
  {
    "id": "cs-04",
    "question": "OS scheduling मा 'priority inversion' के हो र 'priority inheritance' ले कसरी समाधान गर्छ?",
    "options": [
      "Low-priority task ले राखेको lock मा high-priority task पर्खँदा medium task ले preempt गर्नु; inheritance ले holder को priority अस्थायी रूपमा बढाउँछ",
      "Kernel panic अघि lowest-priority daemon चलाउनु",
      "Virtual memory ले high-priority thread पहिले swap गर्नु",
      "Lock बिना नै deadlock हुनु"
    ],
    "answerIndex": 0,
    "explanation": "Priority inheritance ले lock समातेको low-priority task को priority बढाएर छिटो काम सकेर lock छोड्न मद्दत गर्छ।"
  },
  {
    "id": "cs-05",
    "question": "Negative-weight edge भएको graph मा Dijkstra को shortest-path algorithm किन गलत हुन सक्छ?",
    "options": [
      "यो cycle बिनाको tree मा मात्र चल्छ",
      "पहिले finalized vertex को दूरी पछि negative edge ले घटाउन सक्दा greedy मान्यता टुट्छ",
      "यसलाई O(V^3) matrix multiplication चाहिन्छ",
      "यसले predecessor track गर्न सक्दैन"
    ],
    "answerIndex": 1,
    "explanation": "Dijkstra ले एकपटक pop गरेको vertex को दूरी अन्तिम मान्छ; negative edge ले पछि छोटो बाटो दिन सक्छ (जसलाई Bellman–Ford ले सम्हाल्छ)।"
  },
  {
    "id": "cs-06",
    "question": "Android runtime मा ART ले Dalvik को तुलनामा कुन मुख्य सुधार ल्यायो?",
    "options": [
      "Bytecode हटाई raw x86 BIOS राख्यो",
      "App sandboxing पूर्ण रूपमा हटायो",
      "Ahead-of-Time (AOT) / profile-guided compilation र राम्रो garbage collection",
      "सबै app browser tab भित्र चलायो"
    ],
    "answerIndex": 2,
    "explanation": "ART ले AOT र profile-guided compilation ल्याएर runtime translation घटाई startup र GC सुधार गर्‍यो।"
  },
  {
    "id": "cs-07",
    "question": "macOS मा `launchd` को काम Linux को systemd / SysV init सँग कसरी मिल्छ?",
    "options": [
      "यो NTFS partition को filesystem driver हो",
      "यो Swift compiler को flag हो",
      "यो XNU kernel scheduler को विकल्प हो",
      "यो PID 1 user-space process हो जसले daemons, agents र on-demand services चलाउँछ"
    ],
    "answerIndex": 3,
    "explanation": "macOS मा `launchd` ले PID 1 का रूपमा system/user services, socket/path activation र scheduled jobs व्यवस्थापन गर्छ।"
  },
  {
    "id": "cs-08",
    "question": "Windows NT kernel मा 'User Mode' र 'Kernel Mode' बीचको मुख्य सुरक्षा सीमा के हो?",
    "options": [
      "User mode को address space र hardware पहुँच सीमित हुन्छ र kernel services नियन्त्रित transition बाट लिन्छ",
      "Kernel mode ले सिधै untrusted browser extension चलाउँछ",
      "User mode लाई सबै physical RAM मा ring-0 पहुँच हुन्छ",
      "Windows मा app र OS बीच privilege विभाजन हुँदैन"
    ],
    "answerIndex": 0,
    "explanation": "User mode र kernel mode छुट्ट्याउँदा faulty वा malicious app ले kernel structures बिगार्न वा कब्जा गर्न पाउँदैन।"
  },
  {
    "id": "cs-09",
    "question": "Hash table मा average O(1) भए पनि worst-case O(n) किन हुन सक्छ?",
    "options": [
      "Prime table size प्रयोग गर्दा",
      "धेरै keys एउटै bucket वा probe chain मा hash collision भई cluster बन्दा",
      "Load factor छिटो बढाउँदा",
      "Integer keys राख्दा"
    ],
    "answerIndex": 1,
    "explanation": "धेरै collisions भएमा lookup वा insert ले bucket/probe chain मा linear scan गर्नुपर्ने भई O(n) पुग्छ।"
  },
  {
    "id": "cs-10",
    "question": "Linux मा `chmod 640 script.sh` र `chmod 755 script.sh` ले के permission दिन्छन् (owner / group / others)?",
    "options": [
      "640 = rwxr-xr-x ; 755 = rw-r-----",
      "640 = ---rwxrwx ; 755 = rwx------",
      "640 = rw-r----- ; 755 = rwxr-xr-x",
      "640 = rw-rw-rw- ; 755 = ---x--x--x"
    ],
    "answerIndex": 2,
    "explanation": "Read=4, Write=2, Execute=1 अनुसार 6 (4+2) = rw-, 4 = r--, 0 = ---; र 7 = rwx, 5 = r-x हुन्छ।"
  },
  {
    "id": "cs-11",
    "question": "Virtual memory मा 'TLB (Translation Lookaside Buffer)' को मुख्य काम के हो?",
    "options": [
      "Disk मा MP3 buffer राख्छ",
      "Wi-Fi WPA3 handshake encrypt गर्छ",
      "C++ template compile गर्छ",
      "Virtual-to-physical page translation cache गरेर address lookup छिटो बनाउँछ"
    ],
    "answerIndex": 3,
    "explanation": "हरेक memory access मा page table walk महँगो हुने भएकाले TLB ले हालै प्रयोग भएका page mappings छिटो उपलब्ध गराउँछ।"
  },
  {
    "id": "cs-12",
    "question": "Rust जस्ता memory-safe भाषाले garbage collector बिना memory safety कसरी लागू गर्छन्?",
    "options": [
      "Compile-time ownership, borrowing नियम र lifetimes (borrow checker) मार्फत",
      "सबै pointers र references निषेध गरेर",
      "हरेक variable लाई slow bytecode interpreter मा चलाएर",
      "सबै heap मा राखेर कहिल्यै free नगरी"
    ],
    "answerIndex": 0,
    "explanation": "Rust को borrow checker ले compile समयमै ownership र aliasing जाँचेर use-after-free र data race रोक्छ।"
  },
  {
    "id": "cs-13",
    "question": "Transport layer मा TCP र UDP बीचको मुख्य trade-off के हो?",
    "options": [
      "UDP ले ordering/retransmission ग्यारेन्टी गर्छ; TCP ले ack बिना packet फाल्छ",
      "TCP ले reliable, ordered, congestion-controlled stream दिन्छ; UDP connectionless र कम overhead को datagram हो",
      "TCP Layer 2 मा मात्र र UDP Layer 7 मा मात्र चल्छ",
      "UDP ले DNS वा real-time media मा काम गर्दैन"
    ],
    "answerIndex": 1,
    "explanation": "TCP मा reliability र ordering को अतिरिक्त overhead हुन्छ; UDP कम latency वा loss-tolerant काम (DNS, media, gaming) मा उपयुक्त हुन्छ।"
  },
  {
    "id": "cs-14",
    "question": "Dynamic Programming (DP) लागू गर्न समस्यामा कुन दुई गुण चाहिन्छ?",
    "options": [
      "Greedy choice र bipartite graph",
      "Strictly acyclic edge र O(1) space",
      "Overlapping subproblems र optimal substructure",
      "Sorted array र binary search monotonicity"
    ],
    "answerIndex": 2,
    "explanation": "Optimal substructure ले subproblem को optimal उत्तरबाट मूल उत्तर बन्छ भन्ने देखाउँछ र overlapping subproblems ले memoization/tabulation उपयोगी बनाउँछ।"
  },
  {
    "id": "cs-15",
    "question": "Android मा `Intent` (explicit vs implicit) को मुख्य उद्देश्य के हो?",
    "options": [
      "SQLite को schema migration tool",
      "Bootloader अघिको hardware boot क्रम",
      "WebView को CSS styling engine",
      "App components वा system actions बीच messaging/navigation (explicit ले target तोक्छ, implicit ले action/data जनाउँछ)"
    ],
    "answerIndex": 3,
    "explanation": "Explicit intent ले तोकिएको component चलाउँछ भने implicit intent ले intent filter मिल्ने component खोज्छ।"
  },
  {
    "id": "cs-16",
    "question": "Bash scripting मा `set -euo pipefail` किन प्रयोग गरिन्छ?",
    "options": [
      "`-e` ले error मा exit गर्छ, `-u` ले unset variable मा error दिन्छ, `-o pipefail` ले pipeline को कुनै command फेल भए pipeline फेल मान्छ",
      "सबै script लाई sudo सहित root मा चलाउँछ",
      "Bash लाई स्वचालित Python मा बदल्छ",
      "सबै environment variable निषेध गर्छ"
    ],
    "answerIndex": 0,
    "explanation": "सामान्यतया pipeline को exit status अन्तिम command को मात्र हुन्छ; `pipefail` सँगै `-e` र `-u` ले गल्ती छिटो समात्छन्।"
  },
  {
    "id": "cs-17",
    "question": "Database र filesystem मा B-tree / B+ tree किन धेरै प्रयोग हुन्छन्?",
    "options": [
      "यी सधैँ O(1) worst-case lookup दिन्छन्",
      "उच्च branching factor ले tree height सानो राख्छ, disk/block I/O घटाउँछ र range scan सजिलो बनाउँछ",
      "यसमा pointer वा key चाहिँदैन",
      "यी unsorted text file मा मात्र चल्छन्"
    ],
    "answerIndex": 1,
    "explanation": "Block/page size अनुसार node राख्दा थोरै disk read मा धेरै keys अटाउँछन् र B+ tree मा leaf nodes जोडिएकाले range scan छिटो हुन्छ।"
  },
  {
    "id": "cs-18",
    "question": "Networking मा MAC address र IP address बीचको फरक के हो?",
    "options": [
      "IP NIC silicon मा स्थायी हुन्छ; MAC हरेक Wi-Fi मा बदलिन्छ",
      "MAC ले public internet मा route गर्छ; IP एउटै cable मा मात्र चल्छ",
      "MAC local segment को Layer 2 identifier हो; IP networks पार routing गर्ने Layer 3 logical address हो",
      "दुवै ठ्याक्कै एउटै 128-bit मान हुन्"
    ],
    "answerIndex": 2,
    "explanation": "Local subnet मा ARP ले IP लाई MAC मा जोड्छ भने routers ले IP prefix हेरेर packet फरक network मा पठाउँछन्।"
  },
  {
    "id": "cs-19",
    "question": "Deadlock का चार Coffman conditions मध्ये कम्तीमा एउटा तोड्दा के हुन्छ?",
    "options": [
      "Paging र segmentation सुरु हुन्छ",
      "Caching र pipelining बन्द हुन्छ",
      "DNS र DHCP काम गर्दैनन्",
      "Deadlock बन्न रोक्न सकिन्छ (जस्तै mutual exclusion, hold and wait, no preemption वा circular wait तोडेर)"
    ],
    "answerIndex": 3,
    "explanation": "चार Coffman conditions मध्ये कुनै एक (जस्तै lock ordering बाट circular wait) तोडे deadlock हुन पाउँदैन।"
  },
  {
    "id": "cs-20",
    "question": "macOS को APFS मा 'copy-on-write (cloning)' ले file copy गर्दा के फाइदा दिन्छ?",
    "options": [
      "सुरुमा data नदोहोऱ्याई एउटै blocks साझा गर्छ र परिवर्तन भएपछि मात्र नयाँ block लेख्छ, जसले ठाउँ बचाउँछ र copy छिटो बनाउँछ",
      "हरेक ५ मिनेटमा पुराना file आफैँ मेटाउँछ",
      "बाह्य USB drive लाई FAT16 बनाउँछ",
      "File snapshot सुविधा बन्द गर्छ"
    ],
    "answerIndex": 0,
    "explanation": "APFS clone ले सुरुमा उही data blocks देखाउँछ र फेरबदल भएको भाग मात्र छुट्टै लेख्छ।"
  },
  {
    "id": "cs-21",
    "question": "Graph मा 'Topological Sort' कुन प्रकारको graph मा मात्र सम्भव हुन्छ?",
    "options": [
      "Undirected cyclic graph",
      "Directed Acyclic Graph (DAG)",
      "Self-loop भएको complete graph",
      "Disconnected bipartite tree मात्र"
    ],
    "answerIndex": 1,
    "explanation": "Cycle भएको directed graph मा निर्भरता (prerequisite -> dependent) को वैध linear क्रम सम्भव हुँदैन।"
  },
  {
    "id": "cs-22",
    "question": "Linux मा `strace` tool ले के debug गर्न मद्दत गर्छ?",
    "options": [
      "Java `.class` file लाई Kotlin मा decompile गर्छ",
      "Vulkan मा GPU shader frame time नाप्छ",
      "Process ले गर्ने/पाउने system calls र signals trace गर्छ",
      "BIOS CMOS voltage सेटिङ बदल्छ"
    ],
    "answerIndex": 2,
    "explanation": "`strace` ले `openat`, `read`, `connect`, `futex` जस्ता syscalls र signals देखाएर hang वा permission समस्या पत्ता लगाउन सघाउँछ।"
  },
  {
    "id": "cs-23",
    "question": "Python मा generator function (`yield`) ले सामान्य list फर्काउने function भन्दा के memory फाइदा दिन्छ?",
    "options": [
      "सबै loop C hardware मा १०० गुणा छिटो चलाउँछ",
      "सबै variable लाई स्वतः thread-safe बनाउँछ",
      "Iteration protocol को आवश्यकता हटाउँछ",
      "पूरा sequence एकैपटक RAM मा नराखी आवश्यकताअनुसार lazily item दिन्छ"
    ],
    "answerIndex": 3,
    "explanation": "Generator ले `yield` मा अवस्था रोकेर `next()` मा फेरि चल्छ, जसले ठूला data stream मा RAM जोगाउँछ।"
  },
  {
    "id": "cs-24",
    "question": "Windows PowerShell र पुरानो `cmd.exe` बीचको मुख्य संरचनात्मक फरक के हो?",
    "options": [
      "PowerShell pipeline मा structured .NET objects पठाउँछ; cmd.exe ले plain text stream पठाउँछ",
      "cmd.exe मा object pipeline छ; PowerShell मा raw binary मात्र छ",
      "PowerShell ले बाह्य executable चलाउन सक्दैन",
      "cmd.exe Linux kernel भित्र चल्छ"
    ],
    "answerIndex": 0,
    "explanation": "PowerShell cmdlets ले properties र methods सहितका objects पठाउने भएकाले filtering र formatting सजिलो हुन्छ।"
  },
  {
    "id": "cs-25",
    "question": "Balanced binary search tree (AVL वा Red-Black tree) ले unbalanced BST भन्दा के ग्यारेन्टी दिन्छ?",
    "options": [
      "सबै अवस्थामा O(1) insertion दिन्छ",
      "Height लाई O(log n) राखेर search, insert र delete को worst-case O(log n) सुनिश्चित गर्छ",
      "Search गर्दा key तुलना गर्नु पर्दैन",
      "String मा मात्र काम गर्छ"
    ],
    "answerIndex": 1,
    "explanation": "Sorted keys हाल्दा साधारण BST को height O(n) पुग्न सक्छ, तर balanced tree ले rotations/recoloring बाट height O(log n) राख्छ।"
  },
  {
    "id": "cs-26",
    "question": "HTTPS / TLS handshake मा public-key cryptography र symmetric session key कसरी सँगै काम गर्छन्?",
    "options": [
      "Asymmetric crypto बिना key राखिन्छ; CSS pixel asymmetric ले encrypt हुन्छ",
      "TLS ले सुरुमा plaintext password पठाई router मा hash गर्छ",
      "Asymmetric/key-exchange ले server प्रमाणित गरी shared secret बनाउँछ; त्यसपछि छिटो symmetric encryption ले bulk data जोगाउँछ",
      "Public key client browser भित्र गोप्य राखिन्छ"
    ],
    "answerIndex": 2,
    "explanation": "Key exchange र identity verification पछि bulk data छिटो encrypt/decrypt गर्न AES/ChaCha20 जस्ता symmetric keys प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-27",
    "question": "Android app मा `ANR (Application Not Responding)` किन आउँछ?",
    "options": [
      "Battery १००% पुगेपछि",
      "Activity संख्या कम भएपछि",
      "Dark mode बाट light mode मा सार्दा",
      "Main (UI) thread लामो समय block भएर input वा broadcast समयमै handle हुन नसक्दा"
    ],
    "answerIndex": 3,
    "explanation": "UI thread मा heavy I/O वा ढिलो काम चलाउँदा screen र touch प्रतिक्रिया रोकिई ANR ट्रिगर हुन्छ।"
  },
  {
    "id": "cs-28",
    "question": "Database transaction मा 'ACID' को 'Isolation' गुणले के सुनिश्चित गर्छ?",
    "options": [
      "एकैसाथ चल्ने transactions का uncommitted वा conflicting बीचका अवस्था अरूले नदेखून्",
      "Data स्वतः तीन महादेशमा replicate हुन्छ",
      "Query ले कहिल्यै index प्रयोग गर्दैन",
      "Committed write reboot पछि हराउँछ"
    ],
    "answerIndex": 0,
    "explanation": "Isolation ले dirty, non-repeatable वा phantom read जस्ता concurrency समस्या नियन्त्रण गर्छ।"
  },
  {
    "id": "cs-29",
    "question": "Unix/Linux मा `grep -rn \"TODO\" src/` command ले के गर्छ?",
    "options": [
      "TODO नामका सबै file मेटाउँछ (`-r`)",
      "`src/` भित्र recursively (`-r`) र line number (`-n`) सहित \"TODO\" खोज्छ",
      "`src/` का सबै file को नाम TODO राख्छ",
      "`src/` लाई shared library मा compile गर्छ"
    ],
    "answerIndex": 1,
    "explanation": "`-r` ले भित्री folder सम्म खोज्छ र `-n` ले मिलेका हरेक लाइनको line number देखाउँछ।"
  },
  {
    "id": "cs-30",
    "question": "Compiler मा 'lexical analysis (lexing)' र 'syntax analysis (parsing)' को क्रम र काम के हो?",
    "options": [
      "Parser ले tokens बनाउँछ; lexer ले register मिलाउँछ",
      "Lexer linking पछि मात्र चल्छ",
      "Lexer ले character stream लाई tokens मा बाँड्छ; parser ले grammar अनुसार AST/parse tree बनाउँछ",
      "Syntax analysis ले assembly का comment मेटाउँछ"
    ],
    "answerIndex": 2,
    "explanation": "पहिले lexer ले source text लाई tokens (identifiers, keywords, operators, literals) मा छुट्याउँछ, अनि parser ले syntactic संरचना बनाउँछ।"
  },
  {
    "id": "cs-31",
    "question": "Distributed system को CAP theorem ले network partition (`P`) हुँदा कुन छनोट देखाउँछ?",
    "options": [
      "CPU clock speed र monitor resolution बीचको छनोट",
      "Consistency, availability र partition tolerance तीनै १००% सँगै",
      "TCP को सट्टा serial port प्रयोग",
      "Partition हुँदा read/write मा Consistency (linearizability) र Availability बीचको व्यापार-सम्झौता"
    ],
    "answerIndex": 3,
    "explanation": "Network partition हुँदा प्रणालीले सही/ताजा डेटाका लागि केही अनुरोध रोक्न सक्छ (CP) वा उपलब्ध रहन पुरानो डेटा दिन सक्छ (AP)।"
  },
  {
    "id": "cs-32",
    "question": "Binary heap (min-heap) मा extract-min को time complexity कति हुन्छ र किन?",
    "options": [
      "O(log n), किनकि root हटाई अन्तिम तत्व राखेर heap गुण मिलाउन tree height (O(log n)) सम्म sift-down गर्नुपर्छ",
      "Worst-case मा O(1)",
      "एउटा pop मा O(n log n)",
      "हरेक pop मा sort हुने भएकाले O(n^2)"
    ],
    "answerIndex": 0,
    "explanation": "Min हेर्न O(1) लाग्छ, तर निकालेर heapify-down गर्दा height ~log2(n) सम्म तल झर्नुपर्छ।"
  },
  {
    "id": "cs-33",
    "question": "Linux kernel मा 'zombie process' भन्नाले के बुझिन्छ?",
    "options": [
      "१००% GPU VRAM खाइरहने process",
      "सकिएको (`exit`) process जसको exit status parent ले अझै `wait` गरेर पढिसकेको छैन",
      "Boot बेला load हुने kernel module",
      "१० सेकेन्ड सुतिरहेको cron job"
    ],
    "answerIndex": 1,
    "explanation": "Zombie process को memory र resources मुक्त भइसकेका हुन्छन्; parent ले `wait()`/`waitpid()` नगरेसम्म process table entry मात्र बाँकी रहन्छ।"
  },
  {
    "id": "cs-34",
    "question": "HTTP API (जस्तै `PUT` वा `DELETE`) मा 'idempotency' भन्नाले के हो?",
    "options": [
      "हरेक दोस्रो प्रयासमा request फेल हुनु",
      "Response body सधैँ खाली हुनु",
      "एउटै request पटक-पटक दोहोऱ्याउँदा पनि server को अवस्था एकैपटक चलेपछिकै जस्तो रहनु",
      "Request ले TLS encryption छल्नु"
    ],
    "answerIndex": 2,
    "explanation": "Network टुटेर client ले retry गर्दा पनि idempotent request ले दोहोरो असर पार्दैन।"
  },
  {
    "id": "cs-35",
    "question": "C / C++ मा 'undefined behavior (UB)' भन्नाले के बुझिन्छ?",
    "options": [
      "Compiler ले सधैँ warning दिएर रोक्छ",
      "Program ले Linux मा सधैँ -1 फर्काउँछ",
      "Variable स्वतः null हुन्छ",
      "भाषाको नियमले व्यवहार तोक्दैन (जस्तै signed overflow, out-of-bounds, data race) र compiler ले UB हुँदैन मानी optimization गर्छ"
    ],
    "answerIndex": 3,
    "explanation": "UB भएमा program अप्रत्याशित रूपमा चल्न वा security bug बन्न सक्छ किनकि compiler ले UB नहुने आधारमा code optimize गर्छ।"
  },
  {
    "id": "cs-36",
    "question": "DNS मा `A` / `AAAA` record र `CNAME` record बीचको फरक के हो?",
    "options": [
      "`A`/`AAAA` ले domain लाई सिधै IPv4/IPv6 मा जोड्छ; `CNAME` ले एउटा domain लाई अर्को canonical domain name मा alias गर्छ",
      "`CNAME` मा SSL private key र `A` मा SPF हुन्छ",
      "`AAAA` स्थानीय `/etc/hosts` मा मात्र चल्छ",
      "यी दुईमा कुनै फरक छैन"
    ],
    "answerIndex": 0,
    "explanation": "`CNAME` ले अर्को domain name देखाउँछ (जसको IP पछि lookup हुन्छ) भने `A` र `AAAA` ले सिधै IP address दिन्छन्।"
  },
  {
    "id": "cs-37",
    "question": "Merge Sort र Quick Sort को space तथा worst-case समयमा के फरक हुन्छ?",
    "options": [
      "Reverse-sorted array मा Quick Sort सधैँ O(n) मा चल्छ",
      "Merge Sort को worst-case O(n log n) हुन्छ (array मा प्रायः O(n) extra space); Quick Sort को औसत O(n log n) हुन्छ तर खराब pivot मा worst-case O(n^2) हुन सक्छ",
      "Merge Sort सधैँ O(1) space र O(n^2) worst-case हुन्छ",
      "दुवै divide-and-conquer होइनन्"
    ],
    "answerIndex": 1,
    "explanation": "Array को Merge Sort ले O(n) अतिरिक्त ठाउँ लिई O(n log n) ग्यारेन्टी दिन्छ; Quick Sort cache-friendly हुन्छ तर pivot छनोट कमजोर भए O(n^2) पुग्न सक्छ।"
  },
  {
    "id": "cs-38",
    "question": "Google को PageRank algorithm को मूल अवधारणा के हो?",
    "options": [
      "Hidden HTML comment मा keyword कति पटक छ भन्ने आधारमा rank गर्नु",
      "Top-level domain अनुसार वर्णानुक्रममा मिलाउनु",
      "महत्वपूर्ण पृष्ठ र थोरै outgoing link भएका पृष्ठबाट आउने link लाई बढी तौल दिई पृष्ठको महत्व मापन गर्नु",
      "Port 8080 का site लाई मात्र उच्च rank दिनु"
    ],
    "answerIndex": 2,
    "explanation": "PageRank ले random web surfer मोडेलबाट लिंकको महत्व र outgoing लिंक सङ्ख्याअनुसार पृष्ठको ranking तय गर्छ।"
  },
  {
    "id": "cs-39",
    "question": "macOS मा Homebrew (`brew`) ले Apple Silicon मा `/usr/bin` सट्टा `/opt/homebrew` किन प्रयोग गर्छ?",
    "options": [
      "Apple Silicon ले `/usr/local` का binary चलाउँदैन",
      "`/opt/homebrew` RAM disk मा mount हुन्छ",
      "zsh मा `PATH` खोज्न बन्द गर्न",
      "Homebrew का package लाई Apple का system files, SIP र OS update बाट छुट्टै र सुरक्षित राख्न"
    ],
    "answerIndex": 3,
    "explanation": "छुट्टै prefix राख्दा System Integrity Protection (SIP) र प्रणालीका files सँग जुध्ने वा OS update मा हराउने जोखिम कम हुन्छ।"
  },
  {
    "id": "cs-40",
    "question": "Relational database को composite index `(a, b)` को left-prefix नियमले के भन्छ?",
    "options": [
      "`(a, b)` index ले `a` मात्र वा `a` र `b` दुवै भएको query मा फाइदा दिन्छ, तर प्रायः `a` बिना `b` मात्र खोज्दा पूरै काम दिँदैन",
      "हरेक query मा column क्रम जस्तोसुकै भए पनि एउटै काम दिन्छ",
      "Index ले `SELECT` ढिलो र `INSERT` छिटो बनाउँछ",
      "Composite index boolean column मा मात्र बन्छ"
    ],
    "answerIndex": 0,
    "explanation": "`(a, b)` index पहिले `a` र त्यसपछि `b` अनुसार क्रमबद्ध हुन्छ, त्यसैले सुरुको भाग `a` मा सिधा खोज्न सजिलो हुन्छ।"
  },
  {
    "id": "cs-041",
    "question": "Dijkstra को shortest-path algorithm मा कुन data structure सामान्यतः प्रयोग हुन्छ?",
    "options": [
      "Circular queue",
      "Min-heap / Priority queue",
      "Stack",
      "Hash table"
    ],
    "answerIndex": 1,
    "explanation": "हालसम्मको न्यूनतम दूरी भएको vertex छिटो छान्न min-priority queue प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-042",
    "question": "Bellman–Ford algorithm ले Dijkstra को तुलनामा कुन edge प्रकार सम्हाल्न सक्छ?",
    "options": [
      "Zero edges मात्र",
      "Bidirectional मात्र",
      "Negative weight edges",
      "Self-loops मात्र"
    ],
    "answerIndex": 2,
    "explanation": "Bellman–Ford ले negative weights भएका graph मा पनि छोटो बाटो निकाल्छ र negative cycle पत्ता लगाउँछ।"
  },
  {
    "id": "cs-043",
    "question": "Kruskal र Prim एल्गोरिदम मुख्यतः के निकाल्न प्रयोग हुन्छन्?",
    "options": [
      "Topological sort",
      "Longest path",
      "PageRank",
      "Minimum Spanning Tree"
    ],
    "answerIndex": 3,
    "explanation": "दुवै greedy एल्गोरिदमले connected weighted undirected graph को MST बनाउँछन्।"
  },
  {
    "id": "cs-044",
    "question": "Directed Acyclic Graph (DAG) मा निर्भरता क्रम (ordering) निकाल्न के प्रयोग हुन्छ?",
    "options": [
      "Topological sort",
      "Binary search",
      "Bubble sort",
      "Merge sort"
    ],
    "answerIndex": 0,
    "explanation": "DAG मा prerequisites पूरा भएपछि मात्र कार्य आउने क्रम topological sort हो।"
  },
  {
    "id": "cs-045",
    "question": "Dynamic Programming (DP) लागू हुन मुख्यतः कुन दुई गुण चाहिन्छन्?",
    "options": ["Recursion र random shuffle", "Overlapping subproblems र optimal substructure", "Hashing र sorting", "Pointers र threads"],
    "answerIndex": 1,
    "explanation": "उप-समस्या दोहोरिने (overlapping subproblems) र इष्टतम समाधान उप-समाधानबाट बन्ने (optimal substructure) अवस्थामा DP प्रभावकारी हुन्छ।"
  },
  {
    "id": "cs-046",
    "question": "Memoization र Tabulation बीचको मुख्य भिन्नता के हो?",
    "options": ["DFS vs BFS", "RAM vs ROM", "Top-down recursion vs Bottom-up table", "TCP vs UDP"],
    "answerIndex": 2,
    "explanation": "Memoization मा top-down recursion सँगै नतिजा cache गरिन्छ भने tabulation मा bottom-up तालिका भरिन्छ।"
  },
  {
    "id": "cs-047",
    "question": "Backtracking एल्गोरिदम सामान्यतः कुन समस्या समाधानमा उपयोगी हुन्छ?",
    "options": ["Matrix multiplication", "Packet routing", "Disk formatting", "Constraint satisfaction / N-Queens / Sudoku"],
    "answerIndex": 3,
    "explanation": "अमान्य मार्ग चाँडै काट्दै (prune) सम्भाव्य विकल्प खोज्न backtracking प्रयोग हुन्छ।"
  },
  {
    "id": "cs-048",
    "question": "Hash table मा collision समाधान गर्ने एक प्रचलित तरिका कुन हो?",
    "options": ["Chaining / Open addressing", "Bubble swap", "Binary tree rotation", "Page replacement"],
    "answerIndex": 0,
    "explanation": "एउटै bucket मा धेरै keys पर्दा linked list/buckets (chaining) वा probing (open addressing) गरिन्छ।"
  },
  {
    "id": "cs-049",
    "question": "Balanced Binary Search Tree (जस्तै AVL वा Red-Black tree) ले किन फाइदा दिन्छ?",
    "options": ["सधैँ O(1) खोज", "उचाइ O(log n) कायम राख्न", "मेमोरी शून्य गर्न", "Sort हटाउन"],
    "answerIndex": 1,
    "explanation": "वृक्ष सन्तुलित रहँदा search, insert र delete को worst-case समय O(log n) तिर रहन्छ।"
  },
  {
    "id": "cs-050",
    "question": "Trie (prefix tree) data structure मुख्यतः केका लागि उपयुक्त हुन्छ?",
    "options": ["Matrix inversion", "Floating-point division", "String prefix खोज र autocomplete", "Audio mixing"],
    "answerIndex": 2,
    "explanation": "शब्दको अक्षर वा prefix अनुसार छिटो खोज र सुझाव (autocomplete) दिन trie उपयोगी हुन्छ।"
  },
  {
    "id": "cs-051",
    "question": "Disjoint Set Union (Union-Find) मा 'path compression' किन प्रयोग गरिन्छ?",
    "options": ["Graph उल्टाउन", "Sorting गर्न", "Encryption गर्न", "Tree समतल पारेर अपरेसन छिटो बनाउन"],
    "answerIndex": 3,
    "explanation": "Find गर्दा नोडलाई सिधै representative तिर जोड्दा भविष्यका खोजहरू छिटो हुन्छन्।"
  },
  {
    "id": "cs-052",
    "question": "P vs NP समस्यामा NP भन्नाले के जनाइन्छ?",
    "options": ["दिइएको समाधान polynomial समयमा verify गर्न सकिने वर्ग", "कहिल्यै हल नहुने समस्या", "O(1) समय लाग्ने मात्र", "Sorting एल्गोरिदम मात्र"],
    "answerIndex": 0,
    "explanation": "Nondeterministic Polynomial (NP) वर्गका समस्याको प्रस्तावित उत्तर polynomial समयमा जाँच्न सकिन्छ।"
  },
  {
    "id": "cs-053",
    "question": "NP-complete समस्याको एक प्रमुख विशेषता के हो?",
    "options": ["सधैँ O(log n) मा चल्ने", "NP मा पर्ने र सबै NP समस्या polynomial-time reduce हुने", "केवल arithmetic समस्या", "कुनै solution नहुने"],
    "answerIndex": 1,
    "explanation": "कुनै एक NP-complete समस्या polynomial समयमा हल भए सबै NP समस्या हल हुन्छन्।"
  },
  {
    "id": "cs-054",
    "question": "Operating System मा 'process' र 'thread' बीचको मुख्य भिन्नता के हो?",
    "options": ["Thread मा CPU हुँदैन", "Process सधैँ सानो हुन्छ", "Process को छुट्टै address space; thread ले process भित्र स्रोत साझा गर्छ", "कुनै भिन्नता छैन"],
    "answerIndex": 2,
    "explanation": "एउटै process भित्रका threads ले heap/code साझा गर्छन् तर आफ्नै stack र registers राख्छन्।"
  },
  {
    "id": "cs-055",
    "question": "Deadlock हुन आवश्यक चार सर्त (Coffman conditions) मा कुन पर्छ?",
    "options": ["Paging, Caching, Pipelining, Spooling", "DNS, DHCP, ARP, NAT", "ACID, BASE, CAP, ETL", "Mutual exclusion, Hold & wait, No preemption, Circular wait"],
    "answerIndex": 3,
    "explanation": "यी चारै अवस्था एकैसाथ भएमा process हरू deadlock मा अड्किन सक्छन्।"
  },
  {
    "id": "cs-056",
    "question": "Race condition रोक्न कुन synchronization संयन्त्र प्रयोग हुन्छ?",
    "options": ["Mutex / Semaphore / Lock", "Compiler flag मात्र", "Keyboard interrupt", "Subnet mask"],
    "answerIndex": 0,
    "explanation": "साझा स्रोतमा एकैपटक असुरक्षित पहुँच रोक्न mutex वा semaphore प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-057",
    "question": "Virtual memory मा 'page fault' कहिले आउँछ?",
    "options": ["CPU बन्द हुँदा", "चाहिएको page भौतिक RAM मा नहुँदा", "हार्डडिस्क भरिएपछि मात्र", "माउस क्लिक गर्दा"],
    "answerIndex": 1,
    "explanation": "प्रोग्रामले सन्दर्भ गरेको page मुख्य मेमोरीमा नभए page fault उत्पन्न भई OS ले ल्याउँछ।"
  },
  {
    "id": "cs-058",
    "question": "Page replacement एल्गोरिदममध्ये 'LRU' को पूरा रूप के हो?",
    "options": ["Last Read Unit", "Linear Register Utility", "Least Recently Used", "Low Resource Usage"],
    "answerIndex": 2,
    "explanation": "LRU ले सबैभन्दा पहिले प्रयोग हुन छाडेको page प्रतिस्थापन गर्छ।"
  },
  {
    "id": "cs-059",
    "question": "CPU scheduling मा 'context switch' हुँदा के सुरक्षित राखिन्छ?",
    "options": ["मनिटर स्क्रिन", "नेटवर्क केबल", "कीबोर्ड लेआउट", "Process Control Block (PCB) अवस्था"],
    "answerIndex": 3,
    "explanation": "एक process रोकी अर्को चलाउँदा registers, program counter र अवस्था PCB मा सुरक्षित हुन्छन्।"
  },
  {
    "id": "cs-060",
    "question": "File system मा 'inode' (Unix/Linux) मा के जानकारी रहन्छ?",
    "options": ["फाइलको metadata र data block ठेगाना", "फाइलको नाम मात्र", "पासवर्ड मात्र", "प्रिन्टर सेटिङ"],
    "answerIndex": 0,
    "explanation": "Inode ले permissions, owner, size र data blocks को pointer राख्छ (नाम directory entry मा हुन्छ)।"
  },
  {
    "id": "cs-061",
    "question": "OSI मोडेलको कुन तह (layer) ले IP routing र logical addressing गर्छ?",
    "options": ["Physical Layer (Layer 1)", "Network Layer (Layer 3)", "Application Layer (Layer 7)", "Session Layer (Layer 5)"],
    "answerIndex": 1,
    "explanation": "Layer 3 (Network layer) ले packets लाई स्रोतबाट गन्तव्यसम्म route गर्न logical addressing गर्छ।"
  },
  {
    "id": "cs-062",
    "question": "OSI मोडेलको Data Link Layer (Layer 2) मा कुन ठेगाना मुख्यतः प्रयोग हुन्छ?",
    "options": ["Domain name मात्र", "Port number मात्र", "MAC address", "SQL query"],
    "answerIndex": 2,
    "explanation": "Local network segment मा frames पठाउन MAC address (Layer 2) प्रयोग हुन्छ।"
  },
  {
    "id": "cs-063",
    "question": "TCP र UDP बीचको आधारभूत भिन्नता के हो?",
    "options": ["Wired vs Wireless मात्र", "IPv4 vs IPv6 मात्र", "HTTP vs FTP मात्र", "Connection-oriented reliable vs Connectionless best-effort"],
    "answerIndex": 3,
    "explanation": "TCP ले क्रम, acknowledgment र retransmission दिन्छ भने UDP छिटो तर connectionless हुन्छ।"
  },
  {
    "id": "cs-064",
    "question": "TCP जडान स्थापना गर्दा गरिने प्रसिद्ध प्रक्रिया के हो?",
    "options": ["Three-way handshake (SYN, SYN-ACK, ACK)", "Two-phase commit", "DNS zone transfer", "ARP broadcast"],
    "answerIndex": 0,
    "explanation": "SYN, SYN-ACK र ACK मार्फत sequence numbers मिलाएर TCP session सुरु हुन्छ।"
  },
  {
    "id": "cs-065",
    "question": "DNS (Domain Name System) को मुख्य काम के हो?",
    "options": ["फाइल कम्प्रेस गर्नु", "Domain नामलाई IP ठेगानामा अनुवाद गर्नु", "भाइरस स्क्यान गर्नु", "स्क्रीन रेकर्ड गर्नु"],
    "answerIndex": 1,
    "explanation": "मानिसले पढ्ने domain name (जस्तै example.com) लाई IP address मा रूपान्तरण गर्न DNS चाहिन्छ।"
  },
  {
    "id": "cs-066",
    "question": "HTTP को तुलनामा HTTPS ले के अतिरिक्त सुरक्षा दिन्छ?",
    "options": ["थप RAM", "छिटो CPU", "TLS/SSL बाट encryption र server authentication", "ठूलो मनिटर"],
    "answerIndex": 2,
    "explanation": "HTTPS ले TLS प्रयोग गरी transmission मा डेटा गोपनीयता र अखण्डता जोगाउँछ।"
  },
  {
    "id": "cs-067",
    "question": "IPv4 ठेगाना सामान्यतः कति bit को हुन्छ?",
    "options": ["128-bit", "16-bit", "8-bit", "32-bit"],
    "answerIndex": 3,
    "explanation": "IPv4 ठेगाना 32-bit को हुन्छ (जस्तै 192.168.1.1), जबकि IPv6 128-bit को हुन्छ।"
  },
  {
    "id": "cs-068",
    "question": "Subnet mask ले IP ठेगानाको कुन भाग छुट्ट्याउन मद्दत गर्छ?",
    "options": ["Network भाग र Host भाग", "मनिटर रेजोलुसन", "अडियो फ्रिक्वेन्सी", "फाइल एक्सटेन्सन"],
    "answerIndex": 0,
    "explanation": "Subnet mask ले IP ठेगानाको कुन bits ले subnet र कुन bits ले host जनाउँछ भन्ने छुट्याउँछ।"
  },
  {
    "id": "cs-069",
    "question": "Firewall को मुख्य उद्देश्य के हो?",
    "options": ["हार्डडिस्क चिसो पार्नु", "नियमअनुसार नेटवर्क ट्राफिक फिल्टर/नियन्त्रण गर्नु", "कोड कम्पाइल गर्नु", "ब्याट्री चार्ज गर्नु"],
    "answerIndex": 1,
    "explanation": "Firewall ले अनुमतिप्राप्त वा प्रतिबन्धित packets/connections छानी नेटवर्क सुरक्षा बढाउँछ।"
  },
  {
    "id": "cs-070",
    "question": "Database मा 'Primary Key' को मुख्य गुण के हो?",
    "options": ["डुप्लिकेट अनिवार्य हुनु", "केवल text हुनु", "प्रत्येक row लाई अद्वितीय (unique) पहिचान र NULL नहुनु", "फाइल मेटाउनु"],
    "answerIndex": 2,
    "explanation": "Primary key ले तालिकाको हरेक रेकर्डलाई विशिष्ट रूपमा चिनाउँछ।"
  },
  {
    "id": "cs-071",
    "question": "Relational database मा 'Foreign Key' ले के काम गर्छ?",
    "options": ["इन्डेक्स मेटाउँछ", "ब्याकअप लिन्छ", "CPU गति बढाउँछ", "अर्को तालिकाको Primary/Unique key सँग सम्बन्ध जोड्छ"],
    "answerIndex": 3,
    "explanation": "Foreign key ले तालिकाहरूबीच referential integrity र सम्बन्ध कायम राख्छ।"
  },
  {
    "id": "cs-072",
    "question": "ACID गुणहरूमा 'I' (Isolation) ले के जनाउँछ?",
    "options": ["एकसाथ चल्ने transactions एकअर्काबाट अलग्गै प्रभावमा रहनु", "डेटा सधैँका लागि मेटिनु", "इन्टरनेट बन्द हुनु", "इन्डेक्स हट्नु"],
    "answerIndex": 0,
    "explanation": "Concurrent transactions ले एकअर्काको अधुरो परिवर्तनबाट असर नपारून् भन्ने isolation हो।"
  },
  {
    "id": "cs-073",
    "question": "Database normalization को मुख्य फाइदा के हो?",
    "options": ["डेटा मेटाउनु", "डेटा दोहोरिने (redundancy) र anomaly घटाउनु", "नेटवर्क काट्नु", "रङ फेर्नु"],
    "answerIndex": 1,
    "explanation": "तालिकाहरू तर्कसंगत रूपमा विभाजन गर्दा update/insert/delete anomalies कम हुन्छन्।"
  },
  {
    "id": "cs-074",
    "question": "SQL मा 'JOIN' अपरेसन मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["डाटाबेस डिलिट गर्न", "पासवर्ड बदल्न", "सम्बन्धित तालिकाका rows संयोजन गर्न", "कीबोर्ड सेट गर्न"],
    "answerIndex": 2,
    "explanation": "JOIN ले साझा column वा शर्तका आधारमा दुई वा बढी तालिकाका डेटा जोडेर देखाउँछ।"
  },
  {
    "id": "cs-075",
    "question": "SQL injection आक्रमण रोक्न कुन अभ्यास सबैभन्दा प्रभावकारी मानिन्छ?",
    "options": ["Raw string concatenation", "सबैलाई admin दिनु", "Password plain text राख्नु", "Parameterized queries / prepared statements"],
    "answerIndex": 3,
    "explanation": "प्रयोगकर्ताको इनपुटलाई SQL command सँग छुट्टै parameter का रूपमा पठाउँदा injection रोकिन्छ।"
  },
  {
    "id": "cs-076",
    "question": "Symmetric encryption र Asymmetric encryption बीचको मुख्य भिन्नता के हो?",
    "options": ["एउटै key vs Public/Private key जोडी", "Text vs Image मात्र", "RAM vs SSD मात्र", "LAN vs WAN मात्र"],
    "answerIndex": 0,
    "explanation": "Symmetric मा एउटै secret key प्रयोग हुन्छ भने asymmetric मा public र private keys हुन्छन्।"
  },
  {
    "id": "cs-077",
    "question": "Cryptographic hash function (जस्तै SHA-256) को एक महत्त्वपूर्ण गुण के हो?",
    "options": ["डेटा सजिलै उल्ट्याउन मिल्ने", "Fixed-size digest र सानो परिवर्तनमा ठूलो फरक (avalanche)", "सधैँ 0 output दिने", "कुनै input नचाहिने"],
    "answerIndex": 1,
    "explanation": "Hash ले निश्चित आकारको मान दिन्छ र preimage/collision प्रतिरोधी हुन डिजाइन गरिन्छ।"
  },
  {
    "id": "cs-078",
    "question": "Compiler र Interpreter बीचको मुख्य भिन्नता के हो?",
    "options": ["Python vs C मात्र", "Mouse vs Keyboard", "सिंगो कोड पहिले अनुवाद vs लाइन-दर-लाइन/chunk मा चलाउने", "HDD vs SSD"],
    "answerIndex": 2,
    "explanation": "Compiler ले सामान्यतः target/machine code मा अनुवाद गर्छ र interpreter ले प्रत्यक्ष execution गर्छ।"
  },
  {
    "id": "cs-079",
    "question": "Compilation को चरणमा 'Lexical analysis (scanning)' ले के गर्छ?",
    "options": ["CPU बनाउँछ", "इन्टरनेट जोड्छ", "प्रिन्ट गर्छ", "Source code लाई tokens मा विभाजन गर्छ"],
    "answerIndex": 3,
    "explanation": "Lexer/scanner ले keywords, identifiers, literals र operators का tokens बनाउँछ।"
  },
  {
    "id": "cs-080",
    "question": "Syntax analysis (parsing) पछि सामान्यतः कुन संरचना बन्छ?",
    "options": ["Parse tree / Abstract Syntax Tree (AST)", "MP3 फाइल", "JPEG छवि", "CSV तालिका"],
    "answerIndex": 0,
    "explanation": "Parser ले व्याकरण नियमअनुसार tokens बाट syntax tree वा AST निर्माण गर्छ।"
  },
 {
    "id": "cs-081",
    "question": "Object-Oriented Programming मा 'Encapsulation' ले के जनाउँछ?",
    "options": ["केवल inheritance", "डेटा र विधि बाँध्नु र विवरण लुकाउनु", "केवल loops", "फाइल मेटाउनु"],
    "answerIndex": 1,
    "explanation": "Encapsulation ले state र behavior लाई class भित्र समेटेर नियन्त्रित पहुँच दिन्छ।"
  },
  {
    "id": "cs-082",
    "question": "OOP मा 'Polymorphism' को व्यावहारिक अर्थ के हो?",
    "options": ["कोड नलेख्नु", "मेमोरी बढाउनु", "एउटै इन्टरफेसबाट प्रकारअनुसार व्यवहार", "नेटवर्क बन्द गर्नु"],
    "answerIndex": 2,
    "explanation": "Overriding वा interfaces मार्फत एउटै कलले फरक प्रकारमा सान्दर्भिक व्यवहार देखाउन सक्छ।"
  },
  {
    "id": "cs-083",
    "question": "Git मा 'commit' र 'branch' बीचको सम्बन्ध के हो?",
    "options": ["Branch फाइल मेटाउने कमान्ड हो", "Commit रिमोट सर्भर मात्र हो", "दुवै एउटै शब्द हुन्", "Commit स्न्यापसट हो; branch विकास रेखा हो"],
    "answerIndex": 3,
    "explanation": "Commit ले repository को अवस्था दर्ता गर्छ र branch ले छुट्टै विकास लाइन जनाउँछ।"
  },
  {
    "id": "cs-084",
    "question": "Git मा 'merge conflict' सामान्यतः कहिले आउँछ?",
    "options": ["दुई branches मा एउटै भागमा फरक परिवर्तन मर्ज गर्दा", "नयाँ repository बनाउँदा", "फाइल पढ्दा", "मोनिटर अन गर्दा"],
    "answerIndex": 0,
    "explanation": "Git ले स्वचालित रूपमा मिलाउन नसक्ने परस्पर विरोधी परिवर्तन हुँदा conflict देखिन्छ।"
  },
  {
    "id": "cs-085",
    "question": "Unit testing र Integration testing बीचको मुख्य भिन्नता के हो?",
    "options": ["मानिसले मात्र vs मेसिनले मात्र", "सानो एकाइ एक्लै vs मिलेको कम्पोनेन्ट जाँच", "Frontend vs Backend मात्र", "SQL vs HTML"],
    "answerIndex": 1,
    "explanation": "Unit test ले सानो भाग (function/class) जाँच गर्छ; integration test ले मिलेको अन्तरक्रिया जाँच गर्छ।"
  },
  {
    "id": "cs-086",
    "question": "CI/CD मा 'CI' (Continuous Integration) को मुख्य अभ्यास के हो?",
    "options": ["म्यानुअल deploy मात्र", "डाटाबेस डिलिट गर्नु", "कोड बारम्बार merge गरी स्वचालित build/test चलाउनु", "कोड लुकाउनु"],
    "answerIndex": 2,
    "explanation": "CI ले विकासकर्ताका परिवर्तन चाँडो एकीकृत र स्वचालित परीक्षणमार्फत प्रमाणीकरण गर्छ।"
  },
  {
    "id": "cs-087",
    "question": "Container (जस्तै Docker) र Virtual Machine (VM) बीचको मुख्य भिन्नता के हो?",
    "options": ["RAM नचाहिने vs चाहिने", "Code नहुने vs हुने", "Network नहुने vs हुने", "Host OS kernel साझा vs छुट्टै guest OS kernel"],
    "answerIndex": 3,
    "explanation": "Containers ले host OS को kernel साझा गर्छन्, जबकि VMs मा छुट्टै guest OS हुन्छ।"
  },
  {
    "id": "cs-088",
    "question": "REST API मा 'idempotent' HTTP विधि कुन मानिन्छ?",
    "options": ["GET / PUT / DELETE", "POST मात्र", "कुनै होइन", "CONNECT मात्र"],
    "answerIndex": 0,
    "explanation": "एउटै अनुरोध पटक-पटक गर्दा सर्भरको अवस्था GET, PUT वा DELETE (सामान्य अर्थमा) मा उस्तै रहन्छ।"
  },
  {
    "id": "cs-089",
    "question": "HTTP status code '404' ले सामान्यतः के जनाउँछ?",
    "options": ["OK (सफल)", "Not Found (स्रोत भेटिएन)", "Created", "Gateway Timeout"],
    "answerIndex": 1,
    "explanation": "404 ले अनुरोध गरिएको स्रोत सर्भरमा फेला नपरेको जनाउँछ।"
  },
  {
    "id": "cs-090",
    "question": "HTTP status code '500' कुन श्रेणीमा पर्छ?",
    "options": ["Success (2xx)", "Redirection (3xx)", "Internal Server Error (5xx)", "Client Error (4xx)"],
    "answerIndex": 2,
    "explanation": "5xx codes सर्भरतर्फको त्रुटि जनाउँछन्, जसमा 500 Internal Server Error पर्छ।"
  },
  {
    "id": "cs-091",
    "question": "Machine Learning मा 'Supervised learning' र 'Unsupervised learning' मा के फरक छ?",
    "options": ["Python vs C++", "CPU vs GPU", "SQL vs NoSQL", "Labeled डेटा vs Unlabeled डेटामा ढाँचा खोज्ने"],
    "answerIndex": 3,
    "explanation": "Supervised मा ज्ञात उत्तर/लेबल हुन्छन्; unsupervised मा संरचना/clustering/dim-reduction खोजिन्छ।"
  },
  {
    "id": "cs-092",
    "question": "Machine Learning मा 'Overfitting' हुँदा के समस्या देखिन्छ?",
    "options": ["Training मा अति मिल्ने तर नयाँ डेटामा कमजोर", "सधैँ १००% accuracy", "मोडेल नचल्नु", "डेटा हराउनु"],
    "answerIndex": 0,
    "explanation": "Overfit मोडेलले तालिम डेटाको noise समेत कण्ठ गर्छ र unseen डेटामा generalization घट्छ।"
  },
  {
    "id": "cs-093",
    "question": "Neural network मा 'Activation function' (जस्तै ReLU वा Sigmoid) किन प्रयोग हुन्छ?",
    "options": ["हार्डडिस्क सफा गर्न", "Non-linearity ल्याउन", "IP दिन", "SQL चलाउन"],
    "answerIndex": 1,
    "explanation": "Non-linear activation बिना बहु-तह नेटवर्कले जटिल non-linear ढाँचा सिक्न सक्दैन।"
  },
  {
    "id": "cs-094",
    "question": "Finite Automaton (DFA/NFA) कुन प्रकारका भाषा चिन्न प्रयोग हुन्छ?",
    "options": ["Context-sensitive मात्र", "Turing-undecidable मात्र", "Regular languages", "कुनै होइन"],
    "answerIndex": 2,
    "explanation": "Deterministic र Nondeterministic Finite Automata ले regular languages (regular expressions सँग समतुल्य) चिन्छन्।"
  },
  {
    "id": "cs-095",
    "question": "Context-Free Grammar (CFG) र Pushdown Automaton (PDA) बीच कस्तो सम्बन्ध छ?",
    "options": ["कुनै सम्बन्ध छैन", "PDA ले केवल numbers चिन्छ", "CFG केवल SQL हो", "समान अभिव्यक्ति क्षमता (Context-Free Languages)"],
    "answerIndex": 3,
    "explanation": "Pushdown automata ले stack प्रयोग गरी context-free languages चिन्न सक्छन्।"
  },
  {
    "id": "cs-096",
    "question": "Turing Machine को अवधारणा मुख्यतः के बुझाउन प्रयोग हुन्छ?",
    "options": ["Computation र decidability को सैद्धान्तिक सीमा", "मनिटर रङ", "प्रिन्टर गति", "केबल लम्बाइ"],
    "answerIndex": 0,
    "explanation": "Turing machine ले के गणना गर्न सकिन्छ र के undecidable छ भन्ने आधारभूत मोडेल दिन्छ।"
  },
  {
    "id": "cs-097",
    "question": "Boolean algebra मा De Morgan को नियमअनुसार ~(A · B) के बराबर हुन्छ?",
    "options": ["A · B", "(~A) + (~B)", "0 मात्र", "1 मात्र"],
    "answerIndex": 1,
    "explanation": "De Morgan's law अनुसार conjunction को negation disjunction of negations बराबर हुन्छ।"
  },
  {
    "id": "cs-098",
    "question": "Logic gate मा 'XOR' (Exclusive OR) को output कहिले 1 हुन्छ?",
    "options": ["दुवै 1 हुँदा मात्र", "दुवै 0 हुँदा मात्र", "दुई inputs फरक (0,1 वा 1,0) हुँदा", "कहिले हुँदैन"],
    "answerIndex": 2,
    "explanation": "XOR ले inputs फरक हुँदा 1 र समान हुँदा 0 दिन्छ।"
  },
  {
    "id": "cs-099",
    "question": "Cache memory मुख्यतः किन प्रयोग गरिन्छ?",
    "options": ["फाइल प्रिन्ट गर्न", "माउस चलाउन", "इन्टरनेट बिल तिर्न", "CPU र RAM बीच छिटो डेटा पहुँचका लागि"],
    "answerIndex": 3,
    "explanation": "Cache ले बारम्बार प्रयोग हुने instructions/data नजिक राखेर latency घटाउँछ।"
  },
  {
    "id": "cs-100",
    "question": "RAID (Redundant Array of Independent Disks) को मुख्य उद्देश्य के हो?",
    "options": ["Storage गति, redundancy वा दुवै सुधार गर्नु", "मनिटर उज्यालो पार्नु", "कोड लेख्नु", "Wi-Fi पासवर्ड बनाउनु"],
    "answerIndex": 0,
    "explanation": "RAID ले striping, mirroring वा parity मार्फत गति र/वा fault tolerance बढाउँछ।"
  },
  {
    "id": "cs-101",
    "question": "Binary search लागू हुन array/list मा कुन शर्त अनिवार्य हुन्छ?",
    "options": ["Circular हुनु", "Sorted (क्रमबद्ध) हुनु", "Hash-indexed हुनु", "Linked हुनु मात्र"],
    "answerIndex": 1,
    "explanation": "Binary search ले मध्य भागसँग तुलना गरी आधा भाग छोड्न डेटा sorted हुनुपर्छ।"
  },
  {
    "id": "cs-102",
    "question": "Merge sort को worst-case time complexity कति हुन्छ?",
    "options": ["O(n^2)", "O(1)", "O(n log n)", "O(n!)"],
    "answerIndex": 2,
    "explanation": "Merge sort ले सूचीलाई आधा-आधा गरी विभाजन र मर्ज गर्दा सधैँ O(n log n) समय लिन्छ।"
  },
  {
    "id": "cs-103",
    "question": "Quick sort को average-case time complexity कति मानिन्छ?",
    "options": ["O(log n)", "O(1)", "O(2^n)", "O(n log n)"],
    "answerIndex": 3,
    "explanation": "सन्तुलित pivot विभाजन हुँदा Quick sort औसतमा O(n log n) समयमा पूरा हुन्छ (worst case O(n^2))।"
  },
  {
    "id": "cs-104",
    "question": "Stack डेटा संरचनाले कुन सिद्धान्त पालना गर्छ?",
    "options": ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "Random access मात्र", "Priority only"],
    "answerIndex": 0,
    "explanation": "Stack मा सबैभन्दा पछि राखिएको (pushed) तत्व पहिले निकालिन्छ (popped)।"
  },
  {
    "id": "cs-105",
    "question": "Queue डेटा संरचनाले कुन सिद्धान्त पालना गर्छ?",
    "options": ["LIFO", "FIFO (First-In, First-Out)", "Tree rotation", "Page fault"],
    "answerIndex": 1,
    "explanation": "Queue मा पहिले enqueue गरिएको तत्व पहिले dequeue गरिन्छ।"
  },
  {
    "id": "cs-106",
    "question": "Graph traversal मा 'BFS' (Breadth-First Search) ले कुन डेटा संरचना मुख्यतः प्रयोग गर्छ?",
    "options": ["Stack", "Trie", "Queue", "Bloom filter"],
    "answerIndex": 2,
    "explanation": "BFS ले तह-दर-तह (level by level) नोडहरू अन्वेषण गर्न queue प्रयोग गर्छ।"
  },
  {
    "id": "cs-107",
    "question": "Graph traversal मा 'DFS' (Depth-First Search) ले कुन डेटा संरचना वा विधि प्रयोग गर्छ?",
    "options": ["Priority queue", "Hash ring", "Subnet mask", "Stack / Recursion"],
    "answerIndex": 3,
    "explanation": "DFS ले एक शाखामा गहिराइसम्म पसेर पछि फर्कन stack वा call stack (recursion) प्रयोग गर्छ।"
  },
  {
    "id": "cs-108",
    "question": "Doubly linked list मा प्रत्येक node मा कतिवटा pointer/reference हुन्छन्?",
    "options": ["२ (next र prev)", "१ मात्र", "५", "०"],
    "answerIndex": 0,
    "explanation": "Doubly linked list को node ले अघिल्लो (prev) र पछिल्लो (next) node दुवैको सन्दर्भ राख्छ।"
  },
  {
    "id": "cs-109",
    "question": "Complete binary tree लाई array मा 0-based index i बाट राख्दा left child को index के हुन्छ?",
    "options": ["i - 1", "2*i + 1", "i / 2", "i + 10"],
    "answerIndex": 1,
    "explanation": "0-indexed binary heap/tree मा node i को left child प्रायः 2*i + 1 र right child 2*i + 2 मा पर्छ।"
  },
  {
    "id": "cs-110",
    "question": "Max-heap मा root node को मान सधैँ कस्तो हुन्छ?",
    "options": ["सबैभन्दा सानो", "शून्य", "आफ्नो subtree मा सबैभन्दा ठूलो", "ऋणात्मक मात्र"],
    "answerIndex": 2,
    "explanation": "Max-heap गुणअनुसार प्रत्येक parent node को मान आफ्ना children को मानभन्दा बढी वा बराबर हुन्छ।"
  },
  {
    "id": "cs-111",
    "question": "Knuth–Morris–Pratt (KMP) एल्गोरिदम मुख्यतः कुन समस्यासँग सम्बन्धित छ?",
    "options": ["Matrix transpose", "Pattern matching / string search", "Disk scheduling", "IP fragmentation"],
    "answerIndex": 1,
    "explanation": "KMP ले prefix function (LPS) प्रयोग गरी text भित्र pattern खोज्दा अनावश्यक तुलना घटाउँछ।"
  },
  {
    "id": "cs-112",
    "question": "Amortized analysis मा 'aggregate' वा 'accounting' विधि किन प्रयोग गरिन्छ?",
    "options": ["RAM बढाउन", "Virus हटाउन", "अपरेसन अनुक्रमको औसत लागत यथार्थपरक बुझ्न", "SQL लेख्न"],
    "answerIndex": 2,
    "explanation": "कहिलेकाहीँ महँगो अपरेसन (जस्तै dynamic array resize) भए पनि धेरै अपरेसनको औसत लागत बुझ्न amortized analysis उपयोगी हुन्छ।"
  },
  {
    "id": "cs-113",
    "question": "Asymptotic notation मा Big-O (O) ले सामान्यतः के जनाउँछ?",
    "options": ["सधैँ न्यूनतम समय", "मेमोरी ठेगाना", "कम्पाइलर त्रुटि", "आकार बढ्दा वृद्धि दरको माथिल्लो सीमा"],
    "answerIndex": 3,
    "explanation": "Big-O ले इनपुट आकार n बढ्दा एल्गोरिदमको वृद्धि दर कुन सीमाभन्दा माथि जाँदैन भन्ने देखाउँछ।"
  },
  {
    "id": "cs-114",
    "question": "Asymptotic notation मा Big-Theta (Θ) ले के जनाउँछ?",
    "options": ["माथिल्लो र तल्लो दुवै तर्फबाट कडा सीमा (tight bound)", "केवल worst case", "केवल best case", "अपरिभाषित मान"],
    "answerIndex": 0,
    "explanation": "Θ(g(n)) ले वृद्धि दर g(n) सँग दुवैतिरबाट समान क्रममा बाँधिएको जनाउँछ।"
  },
  {
    "id": "cs-115",
    "question": "OS मा 'thrashing' अवस्था कहिले आउँछ?",
    "options": ["CPU शून्य प्रतिशत चल्दा", "RAM अपर्याप्त भई paging/page fault मा धेरै समय खर्च हुँदा", "फाइल सेभ हुँदा मात्र", "कीबोर्ड अनप्लग हुँदा"],
    "answerIndex": 1,
    "explanation": "Working set मेमोरीमा नअटाउँदा निरन्तर page swap/fault भई throughput घट्ने अवस्था thrashing हो।"
  },
  {
    "id": "cs-116",
    "question": "Paging मा 'internal fragmentation' कहाँ देखिन सक्छ?",
    "options": ["बाह्य डिस्क हराउँदा", "CPU तात्दा", "आवश्यक डेटा पूरा page नभरिएर बाँकी भाग खेर जाँदा", "Wi-Fi टुट्दा"],
    "answerIndex": 2,
    "explanation": "निश्चित आकारको page भित्र डेटा सानो हुँदा page को अन्तिम भाग प्रयोग नहुने internal fragmentation हुन्छ।"
  },
  {
    "id": "cs-117",
    "question": "Segmentation र Paging बीचको एक प्रमुख भिन्नता के हो?",
    "options": ["Paging मा RAM हुँदैन", "Segmentation केवल नेटवर्क हो", "कुनै भिन्नता छैन", "Segmentation तार्किक खण्डमा; Paging निश्चित pages मा"],
    "answerIndex": 3,
    "explanation": "Segmentation ले code/data/stack जस्ता logical segments प्रयोग गर्छ भने paging ले fixed-size frames/pages प्रयोग गर्छ।"
  },
  {
    "id": "cs-118",
    "question": "Producer–Consumer समस्या समाधान गर्न कुन संरचना/समन्वय चाहिन्छ?",
    "options": ["Bounded buffer र synchronization locks/semaphores", "कुनै समन्वय नचाहिने", "केवल HTTP GET", "केवल CSS"],
    "answerIndex": 0,
    "explanation": "Buffer भरिएको वा खाली हुँदा प्रतीक्षा र सुरक्षित पहुँच मिलाउन mutex/semaphore आवश्यक पर्छ।"
  },
  {
    "id": "cs-119",
    "question": "Reader–Writer समस्यामा सामान्यतः कुन कुरामा ध्यान दिइन्छ?",
    "options": ["सबै सधैँ अड्किने", "धेरै readers सँगै पढ्न सक्ने तर writer एक्लै लेख्ने", "डेटा मेटाउने", "प्रिन्टर बन्द गर्ने"],
    "answerIndex": 1,
    "explanation": "पढ्ने (read) कार्यले डेटा बदल्दैन तर लेख्ने (write) कार्यमा exclusive पहुँच आवश्यक हुन्छ।"
  },
  {
    "id": "cs-120",
    "question": "Kernel mode र User mode बीचको मुख्य सुरक्षा उद्देश्य के हो?",
    "options": ["मनिटर रङ बदल्न", "फाइल नाम लामो बनाउन", "User प्रोग्रामले hardware/kernel सिधै बिगार्न नपाओस्", "ब्याट्री घटाउन"],
    "answerIndex": 2,
    "explanation": "Privilege separation ले हानिकारक वा त्रुटिपूर्ण user code बाट प्रणालीको सुरक्षा जोगाउँछ।"
  },
  {
    "id": "cs-121",
    "question": "User space प्रोग्रामले कर्नेल सेवा (जस्तै फाइल खोल्ने) माग्न के प्रयोग गर्छ?",
    "options": ["BIOS beep", "Power button", "HDMI cable", "System call"],
    "answerIndex": 3,
    "explanation": "System call मार्फत प्रोग्रामले सुरक्षित रूपमा kernel mode मा गई सेवा माग्छ।"
  },
  {
    "id": "cs-122",
    "question": "TCP मा 'flow control' को मुख्य काम के हो?",
    "options": ["Receiver को buffer क्षमताभन्दा बढी डेटा पठाउन नदिनु", "IP ठेगाना बदल्नु", "DNS क्यास गर्नु", "पासवर्ड एन्क्रिप्ट गर्नु"],
    "answerIndex": 0,
    "explanation": "Flow control (जस्तै sliding window / rwnd) ले प्राप्तकर्ता थिचिने गरी डेटा ओइरिन दिँदैन।"
  },
  {
    "id": "cs-123",
    "question": "TCP मा 'congestion control' केसँग सम्बन्धित छ?",
    "options": ["मनिटर brightness", "नेटवर्क भिडभाड/packet loss कम गर्ने दर समायोजन", "कीबोर्ड भाषा", "फाइल अनुमति"],
    "answerIndex": 1,
    "explanation": "Congestion control (जस्तै slow start, congestion avoidance) ले नेटवर्क भिडभाड हुँदा पठाउने दर घटाउँछ।"
  },
  {
    "id": "cs-124",
    "question": "ARP (Address Resolution Protocol) को मुख्य काम के हो?",
    "options": ["वेबपेज रेन्डर गर्नु", "SQL चलाउनु", "दिएको IPv4 ठेगानाको MAC ठेगाना पत्ता लगाउनु", "ZIP बनाउनु"],
    "answerIndex": 2,
    "explanation": "Local link मा packet पठाउन ARP ले IP address सँग मिल्ने MAC address पत्ता लगाउँछ।"
  },
  {
    "id": "cs-125",
    "question": "DHCP (Dynamic Host Configuration Protocol) ले नेटवर्कमा के सजिलो बनाउँछ?",
    "options": ["कम्पाइलर चलाउनु", "भाइरस मार्नु", "फोटो सम्पादन गर्नु", "डिभाइसलाई स्वतः IP र नेटवर्क सेटिङ दिनु"],
    "answerIndex": 3,
    "explanation": "DHCP ले hosts लाई IP address, subnet mask, gateway आदि स्वतः विनियोजन गर्न सघाउँछ।"
  },
  {
    "id": "cs-126",
    "question": "NAT (Network Address Translation) मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Private IP ठेगानालाई Public IP सँग म्याप/अनुवाद गर्न", "RAM बढाउन", "SQL query लेख्न", "PDF बनाउन"],
    "answerIndex": 0,
    "explanation": "NAT ले स्थानीय नेटवर्कका private addresses र बाह्य इन्टरनेटको public address बीच अनुवाद गर्छ।"
  },
  {
    "id": "cs-127",
    "question": "Routing protocol मा 'Dijkstra' कुन वर्गमा पर्छ?",
    "options": ["HTML tag", "Link-state routing अवधारणा", "CSS property", "SQL join"],
    "answerIndex": 1,
    "explanation": "Link-state protocols (जस्तै OSPF) ले नेटवर्क टोपोलजी थाहा पाई shortest path निकाल्न Dijkstra प्रयोग गर्छन्।"
  },
  {
    "id": "cs-128",
    "question": "Web मा 'CORS' (Cross-Origin Resource Sharing) केसँग सम्बन्धित छ?",
    "options": ["हार्डडिस्क विभाजन", "प्रिन्टर ड्राइभर", "फरक origin बाट browser को resource पहुँच नियन्त्रण", "अडियो कोडेक"],
    "answerIndex": 2,
    "explanation": "Browser सुरक्षा नीतिअन्तर्गत cross-origin अनुरोध कतिबेला अनुमति दिने भन्ने HTTP headers मार्फत CORS ले तय गर्छ।"
  },
  {
    "id": "cs-129",
    "question": "Cookie र LocalStorage बीचको एक व्यावहारिक भिन्नता के हो?",
    "options": ["LocalStorage सर्भरमा चल्छ", "Cookie मा कोड हुँदैन", "कुनै भिन्नता छैन", "Cookie प्रायः HTTP अनुरोधमा सर्भरमा जान्छ; LocalStorage जाँदैन"],
    "answerIndex": 3,
    "explanation": "Cookies (आकार सानो, expiry/flags सहित) HTTP headers मा पठाइन्छन् भने LocalStorage browser भित्र रहन्छ।"
  },
  {
    "id": "cs-130",
    "question": "Relational database मा 'Index' बनाउनुको मुख्य फाइदा के हो?",
    "options": ["खोज (SELECT/lookup) छिटो बनाउनु", "डेटा स्वतः डिलिट गर्नु", "इन्टरनेट जोड्न", "रङ फेर्न"],
    "answerIndex": 0,
    "explanation": "B-tree/hash जस्ता indexes ले rows छिटो खोज्न मद्दत गर्छन् तर INSERT/UPDATE मा index अद्यावधिक गर्नुपर्छ।"
  },
  {
    "id": "cs-131",
    "question": "Database मा 'ACID' को 'A' (Atomicity) ले के जनाउँछ?",
    "options": ["डेटा सधैँ alphabet मा रहने", "Transaction का सबै कार्य पूरा हुने वा सबै रद्द हुने", "कनेक्सन कहिल्यै नटुट्ने", "इन्डेक्स नचाहिने"],
    "answerIndex": 1,
    "explanation": "Atomicity ले आधा अधुरो transaction अवस्था रहन नदिई पूरा rollback वा commit गराउँछ।"
  },
  {
    "id": "cs-132",
    "question": "CAP theorem अनुसार distributed data store मा कुन तीन गुणको व्यापार (trade-off) बुझाइन्छ?",
    "options": ["CPU, ALU, RAM", "HTML, CSS, JS", "Consistency, Availability, Partition tolerance", "TCP, UDP, IP"],
    "answerIndex": 2,
    "explanation": "Network partition हुँदा CAP ले consistency र availability बीचको trade-off बुझाउँछ।"
  },
  {
    "id": "cs-133",
    "question": "NoSQL डेटाबेसमा 'document store' को एक चिनिने उदाहरण कुन हो?",
    "options": ["SQLite मात्र", "Excel मात्र", "PNG", "MongoDB"],
    "answerIndex": 3,
    "explanation": "MongoDB JSON/BSON-शैलीका documents भण्डारण गर्ने document database हो।"
  },
  {
    "id": "cs-134",
    "question": "Software engineering मा 'Agile' विकास विधिको एक मुख्य विशेषता के हो?",
    "options": ["Iterative/incremental विकास र निरन्तर प्रतिक्रिया", "एकैपटक वर्षौँपछि मात्र डेलिभरी", "परीक्षण नगर्ने", "कागजी योजना मात्र"],
    "answerIndex": 0,
    "explanation": "Agile ले ससाना cycles/iterations मा काम गर्दै परिवर्तन र प्रतिक्रियाअनुसार छिटो अनुकूलन गर्छ।"
  },
  {
    "id": "cs-135",
    "question": "Software design मा 'SOLID' को 'S' (Single Responsibility Principle) ले के भन्छ?",
    "options": ["सबै कोड एउटै फाइलमा लेख्नु", "Module/class सँग परिवर्तन हुने एउटै मुख्य जिम्मेवारी हुनुपर्छ", "कुनै class नबनाउनु", "सबै static बनाउनु"],
    "answerIndex": 1,
    "explanation": "Single responsibility ले cohesion बढाउँछ र एक भाग बदल्दा अरू भागमा अनपेक्षित असर कम गर्छ।"
  },
  {
    "id": "cs-136",
    "question": "Design pattern मा 'Singleton' को उद्देश्य के हो?",
    "options": ["असीमित threads बनाउनु", "डेटाबेस मेटाउनु", "Class को एउटै मात्र instance सुनिश्चित र साझा पहुँच दिनु", "CSS कम्पाइल गर्नु"],
    "answerIndex": 2,
    "explanation": "Singleton ले प्रणालीभर एकल साझा instance नियन्त्रित रूपमा उपलब्ध गराउँछ।"
  },
  {
    "id": "cs-137",
    "question": "Design pattern मा 'Observer' (pub-sub शैलीको) केका लागि प्रयोग हुन्छ?",
    "options": ["Arrays sort गर्न", "IP routing गर्न", "ZIP निकाल्न", "वस्तुको अवस्था बदलिँदा निर्भर observers लाई सूचना दिन"],
    "answerIndex": 3,
    "explanation": "Observer pattern ले subject को परिवर्तन हुँदा subscribed observers लाई स्वचालित रूपमा अद्यावधिक गर्छ।"
  },
  {
    "id": "cs-138",
    "question": "Microservices architecture को तुलनामा Monolithic architecture को एक विशेषता के हो?",
    "options": ["एकीकृत codebase/deployment बाट सुरु गर्न सजिलो", "सधैँ शून्य latency", "डेटाबेस नचाहिने", "HTML नहुने"],
    "answerIndex": 0,
    "explanation": "Monolith मा सुरुवाती विकास र deployment सरल हुन्छ तर ठूलो हुँदा स्वतन्त्र scaling/deployment मा चुनौती आउन सक्छ।"
  },
  {
    "id": "cs-139",
    "question": "Web security मा 'XSS' (Cross-Site Scripting) मुख्यतः कसरी हुन्छ?",
    "options": ["केबल पावर काटेर", "अप्रमाणित input लाई browser मा script का रूपमा चलाउँदा", "मनिटर छोपेर", "SQL drop गरेर"],
    "answerIndex": 1,
    "explanation": "Output encoding/sanitization नहुँदा attacker को JavaScript अन्य प्रयोगकर्ताको browser मा चल्न सक्छ।"
  },
  {
    "id": "cs-140",
    "question": "CSRF (Cross-Site Request Forgery) आक्रमणले के को फाइदा उठाउँछ?",
    "options": ["हार्डडिस्क खाली ठाउँ", "मोनिटर रिजोलुसन", "Browser मा पहिलेदेखि रहेको authenticated session", "कीबोर्ड गति"],
    "answerIndex": 2,
    "explanation": "CSRF मा प्रयोगकर्ताको अनजानमा उसको authenticated session प्रयोग गरी अनपेक्षित अनुरोध पठाइन्छ।"
  },
  {
    "id": "cs-141",
    "question": "Password भण्डारण गर्दा सुरक्षित अभ्यासमा के गरिन्छ?",
    "options": ["Plain text मा राख्नु", "ROT13 मात्र", "फाइल नाममा राख्नु", "Strong salted hash (जस्तै Argon2/bcrypt)"],
    "answerIndex": 3,
    "explanation": "Salted slow cryptographic hash ले rainbow table र छिटो brute-force प्रयास कठिन बनाउँछ।"
  },
  {
    "id": "cs-142",
    "question": "Two-Factor Authentication (2FA) ले सुरक्षा कसरी बढाउँछ?",
    "options": ["फरक प्रमाण कारक (जस्तै password + OTP) जोडेर", "पासवर्ड लामो मात्र पारेर", "फाइल लुकाएर", "इमेल बन्द गरेर"],
    "answerIndex": 0,
    "explanation": "एक कारक (जस्तै password) चुहिए पनि दोस्रो कारक बिना पहुँच रोक्न 2FA ले मद्दत गर्छ।"
  },
  {
    "id": "cs-143",
    "question": "Public-key cryptography मा 'Digital Signature' मुख्यतः के सुनिश्चित गर्न प्रयोग हुन्छ?",
    "options": ["केवल भिडियो प्ले गर्न", "सन्देशको authenticity र integrity", "RAM खाली गर्न", "Wi-Fi गति बढाउन"],
    "answerIndex": 1,
    "explanation": "Sender को private key ले sign गरिने signature ले स्रोत र डेटा नबदलिएको प्रमाणित गर्न सघाउँछ।"
  },
  {
    "id": "cs-144",
    "question": "Compiler मा 'Optimization' चरणको मुख्य उद्देश्य के हो?",
    "options": ["कोडमा syntax error थप्नु", "फाइल डिलिट गर्नु", "अर्थ नबदली छिटो वा कम स्रोत खपत गर्ने कोड बनाउनु", "इन्टरनेट काट्नु"],
    "answerIndex": 2,
    "explanation": "Dead code elimination, loop optimization आदिले execution गति वा मेमोरी प्रयोग सुधार गर्छन्।"
  },
  {
    "id": "cs-145",
    "question": "Garbage collection (जस्तै Java/Go/Python मा) को मुख्य काम के हो?",
    "options": ["CPU कोर थप्नु", "नेटवर्क केबल जोड्नु", "SQL लेख्नु", "प्रयोग नहुने heap memory स्वतः पहिचान र मुक्त गर्नु"],
    "answerIndex": 3,
    "explanation": "Reachable नभएको मेमोरी स्वतः पुनःदाबी गर्दा manual free त्रुटि र memory leaks कम हुन्छन्।"
  },
  {
    "id": "cs-146",
    "question": "Memory leak भनेको सामान्यतः के हो?",
    "options": ["नचाहिने allocated मेमोरी मुक्त नगरिँदा खपत बढ्दै जाने अवस्था", "RAM भौतिक रूपमा फुट्नु", "सफ्टवेयर अपडेट हुनु", "स्क्रिन अँध्यारो हुनु"],
    "answerIndex": 0,
    "explanation": "प्रयोग सकिएपछि पनि references बाँकी रहे वा free नगरिए मेमोरी खपत बढ्दै जान्छ।"
  },
  {
    "id": "cs-147",
    "question": "Recursion मा 'base case' नराखे के हुन सक्छ?",
    "options": ["O(1) समयमा सकिने", "Infinite recursion र stack overflow", "डेटाबेस बन्ने", "नेटवर्क छिटो हुने"],
    "answerIndex": 1,
    "explanation": "रोकिने आधार अवस्था (base case) नभए call stack भरिएर crash/stack overflow हुन्छ।"
  },
  {
    "id": "cs-148",
    "question": "Tail recursion को एक फाइदा के हो?",
    "options": ["सधैँ O(1) sort गर्छ", "RAM नचाहिने", "Compiler ले tail-call optimization गरी stack frame पुनःप्रयोग गर्न सक्छ", "SQL बदल्छ"],
    "answerIndex": 2,
    "explanation": "अन्तिम कार्य नै recursive call हुँदा उपयुक्त भाषा/compiler ले stack depth घटाउन सक्छ।"
  },
  {
    "id": "cs-149",
    "question": "Floating-point संख्यामा 'IEEE 754' मानक केसँग सम्बन्धित छ?",
    "options": ["समुद्री ज्वारभाटा", "ज्वालामुखी स्केल", "वनस्पति वर्गीकरण", "कम्प्युटरमा floating-point प्रतिनिधित्व र अंकगणित नियम"],
    "answerIndex": 3,
    "explanation": "IEEE 754 ले sign, exponent र significand/mantissa तथा rounding व्यवहार परिभाषित गर्छ।"
  },
  {
    "id": "cs-150",
    "question": "Two's complement (2's complement) प्रतिनिधित्वको एक प्रमुख फाइदा के हो?",
    "options": ["दशमलव भिन्नाव मात्र", "रङ व्यवस्थापन", "अडियो कम्प्रेसन", "शून्यको एकल रूप र जोड/घटाउमा एउटै adder सर्किट"],
    "answerIndex": 3,
    "explanation": "Two's complement मा +0 र -0 छुट्टै हुँदैनन् र binary addition ले नै घटाउ सम्हाल्न सक्छ।"
  },
  {
    "id": "cs-151",
    "question": "CPU मा 'Instruction pipeline' को मुख्य फाइदा के हो?",
    "options": ["फरक चरणका instructions एकसाथ overlapping रूपमा चलाई throughput बढाउनु", "एकै घडीमा १०० GB RAM बनाउनु", "मनिटर ठूला बनाउनु", "कीबोर्ड हटाउनु"],
    "answerIndex": 0,
    "explanation": "Fetch, decode, execute आदि चरण pipeline हुँदा प्रति एकाइ समय धेरै instructions सम्पन्न हुन्छन्।"
  },
  {
    "id": "cs-152",
    "question": "Pipeline मा 'data hazard' कहिले आउँछ?",
    "options": ["पावर केबल काटिँदा", "अघिल्लो instruction को नतिजा तयार नहुँदै पछिल्लोले प्रयोग गर्न खोज्दा", "माउस नचल्दा", "फाइल सेभ हुँदा"],
    "answerIndex": 1,
    "explanation": "Data dependency र pipeline latency मिल्दा data hazard आई forwarding वा stall चाहिन सक्छ।"
  },
  {
    "id": "cs-153",
    "question": "Branch prediction CPU मा किन महत्त्वपूर्ण छ?",
    "options": ["हार्डडिस्क घुमाउन", "प्रिन्ट गर्न", "Conditional jump अघि नै अनुमान गरी pipeline flush क्षति घटाउन", "रङ फेर्न"],
    "answerIndex": 2,
    "explanation": "सही branch अनुमान हुँदा pipeline निरन्तर भरिएर प्रदर्शन सुधार हुन्छ।"
  },
  {
    "id": "cs-154",
    "question": "SSD (Solid State Drive) र HDD (Hard Disk Drive) बीचको एक मुख्य भिन्नता के हो?",
    "options": ["HDD मा डेटा रहँदैन", "SSD मा पानी चाहिन्छ", "कुनै भिन्नता छैन", "SSD मा flash memory (घुम्ने प्लेट हुँदैन); HDD मा mechanical platters हुन्छन्"],
    "answerIndex": 3,
    "explanation": "SSD ले NAND flash प्रयोग गर्छ र सामान्यतः छिटो random access दिन्छ; HDD मा spinning platters र read/write head हुन्छन्।"
  },
  {
    "id": "cs-155",
    "question": "Lossless compression र Lossy compression बीचको मूल फरक के हो?",
    "options": ["फाइल खोल्दा ठीक उही डेटा फिर्ता vs केही कम विवरण छोडेर सानो आकार", "MP3 vs ZIP मात्र", "RAM vs ROM", "TCP vs IP"],
    "answerIndex": 0,
    "explanation": "Lossless (जस्तै PNG, ZIP) मा मूल डेटा पूर्णतः फर्किन्छ; lossy (जस्तै JPEG, MP3) मा बढी compression का लागि केही विवरण छोडिन्छ।"
  },
  {
    "id": "cs-156",
    "question": "Huffman coding मुख्यतः कुन वर्गमा पर्छ?",
    "options": ["Sorting algorithm", "Lossless data compression (prefix code)", "Firewall rule", "Database join"],
    "answerIndex": 1,
    "explanation": "धेरै आउने चिन्हलाई छोटो bit code दिएर Huffman coding ले lossless compression गर्छ।"
  },
  {
    "id": "cs-157",
    "question": "Bloom filter को एक विशिष्ट गुण के हो?",
    "options": ["सधैँ १००% exact list दिन्छ", "भिडियो रेकर्ड गर्छ", "False positive सम्भव तर false negative हुँदैन (सदस्यता परीक्षण)", "प्रिन्ट गर्छ"],
    "answerIndex": 2,
    "explanation": "Bloom filter कम मेमोरीमा set membership जाँच्न प्रयोग हुन्छ, जहाँ 'छैन' पक्का तर 'छ' अनुमानित हुन्छ।"
  },
  {
    "id": "cs-158",
    "question": "Skip list डेटा संरचना सामान्यतः केको विकल्पका रूपमा हेरिन्छ?",
    "options": ["Sound card", "Power supply", "Monitor cable", "Balanced search tree (औसत O(log n) खोज/अद्यावधिक)"],
    "answerIndex": 3,
    "explanation": "Probabilistic multi-level linked list प्रयोग गरी skip list ले O(log n) औसत खोज/अद्यावधिक दिन्छ।"
  },
  {
    "id": "cs-159",
    "question": "B-tree / B+ tree डेटा संरचना कहाँ व्यापक रूपमा प्रयोग हुन्छ?",
    "options": ["Database indexing र file systems (block/disk storage)", "रङ प्यालेट", "अडियो मिक्सर", "माउस ड्राइभर"],
    "answerIndex": 0,
    "explanation": "B+ trees ले disk block reads घटाउँदै range queries र large indexes प्रभावकारी बनाउँछन्।"
  },
  {
    "id": "cs-160",
    "question": "Graph मा 'Strongly Connected Component' (SCC) कुन graph मा परिभाषित हुन्छ?",
    "options": ["Undirected tree मात्र", "Directed graph", "Empty set मात्र", "Linear array"],
    "answerIndex": 1,
    "explanation": "Directed graph को SCC भित्रका प्रत्येक vertex बाट अर्को vertex मा निर्देशित बाटो हुन्छ।"
  },
  {
    "id": "cs-161",
    "question": "Tarjan वा Kosaraju एल्गोरिदम मुख्यतः के पत्ता लगाउन प्रयोग हुन्छन्?",
    "options": ["Negative-weight shortest path", "Prime numbers", "Strongly Connected Components (SCCs)", "Huffman codes"],
    "answerIndex": 2,
    "explanation": "दुवै एल्गोरिदमले directed graph का strongly connected components पत्ता लगाउँछन्।"
  },
  {
    "id": "cs-162",
    "question": "Network flow समस्यामा 'Max-flow Min-cut theorem' ले के सम्बन्ध देखाउँछ?",
    "options": ["RAM सधैँ 8GB हुन्छ", "SQL सधैँ छिटो हुन्छ", "DNS नचाहिने", "अधिकतम flow मान र न्यूनतम s-t cut क्षमता बराबर हुन्छ"],
    "answerIndex": 3,
    "explanation": "Flow network मा source देखि sink सम्मको अधिकतम flow र न्यूनतम capacity को cut बराबर हुन्छ।"
  },
  {
    "id": "cs-163",
    "question": "Ford–Fulkerson / Edmonds–Karp एल्गोरिदम कुन समस्यासँग जोडिएका छन्?",
    "options": ["Maximum flow in a flow network", "Bubble sort", "Binary heap", "AES encryption"],
    "answerIndex": 0,
    "explanation": "Augmenting paths खोज्दै residual graph अद्यावधिक गरेर maximum flow निकालिन्छ।"
  },
  {
    "id": "cs-164",
    "question": "Travelling Salesman Problem (TSP) को मूल उद्देश्य के हो?",
    "options": ["दुई सङ्ख्या जोड्नु", "सबै सहर एकपटक घुमी सुरुमै फर्कने न्यूनतम लागतको चक्र खोज्नु", "पासवर्ड लुकाउनु", "फाइल नाम बदल्नु"],
    "answerIndex": 1,
    "explanation": "TSP एक शास्त्रीय combinatorial optimization समस्या हो जहाँ Hamiltonian cycle को न्यूनतम तौल खोजिन्छ।"
  },
  {
    "id": "cs-165",
    "question": "0/1 Knapsack समस्या र Fractional Knapsack समस्यामा कुन फरक छ?",
    "options": ["दुवै सधैँ greedy बाट हल हुन्छन्", "कुनै फरक छैन", "0/1 मा वस्तु पूरै लिन/नलिने (DP); Fractional मा टुक्रा लिन मिल्ने (Greedy)", "दुवैमा तौल हुँदैन"],
    "answerIndex": 2,
    "explanation": "Fractional knapsack मा value-to-weight अनुपातअनुसार greedy काम गर्छ तर 0/1 मा DP चाहिन्छ।"
  },
  {
    "id": "cs-166",
    "question": "Machine learning मा 'Precision' र 'Recall' बीच सामान्यतः कस्तो सन्तुलन (trade-off) देखिन्छ?",
    "options": ["सधैँ दुवै 0 हुन्छन्", "सधैँ दुवै 100% हुन्छन्", "कुनै सम्बन्ध हुँदैन", "Threshold बदलिँदा precision बढ्दा recall घट्न वा उल्टो हुन सक्छ"],
    "answerIndex": 3,
    "explanation": "Positive मान्ने threshold कडा पार्दा precision बढ्न सक्छ तर केही positives छुट्दा recall घट्न सक्छ।"
  },
  {
    "id": "cs-167",
    "question": "F1-score सामान्यतः केको संयोजन हो?",
    "options": ["Precision र Recall को harmonic mean", "Accuracy र RAM", "CPU र GPU", "SQL र NoSQL"],
    "answerIndex": 0,
    "explanation": "F1-score ले precision र recall दुवैको सन्तुलित मापन दिन्छ।"
  },
  {
    "id": "cs-168",
    "question": "Cross-validation (जस्तै k-fold cross-validation) मुख्यतः किन गरिन्छ?",
    "options": ["हार्डडिस्क मेटाउन", "फरक डेटा विभाजनमा मोडेलको generalization मूल्याङ्कन गर्न", "कोड रङ फेर्न", "नेटवर्क काट्न"],
    "answerIndex": 1,
    "explanation": "डेटाका विभिन्न folds मा train र validate गर्दा single split को पूर्वाग्रह कम हुन्छ।"
  },
  {
    "id": "cs-169",
    "question": "Regularization (जस्तै L1 / L2 वा Dropout) को मुख्य उद्देश्य के हो?",
    "options": ["तालिम गति शून्य बनाउनु", "डेटा हराउनु", "Overfitting घटाई unseen डेटामा प्रदर्शन सुधार्नु", "मनिटर बन्द गर्नु"],
    "answerIndex": 2,
    "explanation": "अत्यधिक जटिल weights लाई दण्डित (penalty) गरेर वा dropout प्रयोग गरी regularization ले overfitting रोक्छ।"
  },
  {
    "id": "cs-170",
    "question": "Gradient descent एल्गोरिदममा 'learning rate' अत्यन्त ठूलो भए के हुन सक्छ?",
    "options": ["सधैँ 0.0001 सेकेन्डमा सकिन्छ", "RAM बढ्छ", "SQL चल्छ", "Loss घट्नुको सट्टा oscillate वा diverge हुन सक्छ"],
    "answerIndex": 3,
    "explanation": "Step आकार अत्यधिक भए minimum बिन्दु नाघी loss बढ्न वा अस्थिर हुन सक्छ।"
  },
  {
    "id": "cs-171",
    "question": "Backpropagation एल्गोरिदम neural network मा के निकाल्न प्रयोग हुन्छ?",
    "options": ["Loss function को parameters सापेक्ष gradients (chain rule बाट)", "फाइल प्रिन्ट गर्न", "IP दिन", "ZIP खोल्न"],
    "answerIndex": 0,
    "explanation": "Chain rule प्रयोग गरी output बाट पछाडितर्फ weights/biases को gradient गणना गरिन्छ।"
  },
  {
    "id": "cs-172",
    "question": "Convolutional Neural Network (CNN) मुख्यतः कुन डेटामा बढी प्रयोग हुन्छ?",
    "options": ["केवल plain text spreadsheet", "छवि (images) र spatial grids", "SQL tables मात्र", "BIOS"],
    "answerIndex": 1,
    "explanation": "Convolution filters र pooling ले छविका स्थानीय spatial features सिक्न मद्दत गर्छन्।"
  },
  {
    "id": "cs-173",
    "question": "Transformer आर्किटेक्चरको एक प्रमुख नवप्रवर्तन के हो?",
    "options": ["पन्च कार्ड", "भ्याकुम ट्युब", "Self-attention संयन्त्र", "फ्लपी डिस्क"],
    "answerIndex": 2,
    "explanation": "Self-attention ले अनुक्रमका तत्वहरूबीचको सन्दर्भ प्रत्यक्ष रूपमा जोडेर समानान्तर प्रशोधन सहज बनाउँछ।"
  },
  {
    "id": "cs-174",
    "question": "Unsupervised learning मा 'K-means' मुख्यतः कुन कार्यका लागि प्रयोग हुन्छ?",
    "options": ["कम्पाइलर बनाउन", "नेटवर्क केबल तान्न", "पासवर्ड डिलिट गर्न", "डेटाहरूलाई K वटा समूह (clusters) मा बाँड्न"],
    "answerIndex": 3,
    "explanation": "K-means ले centroid दूरीका आधारमा डेटा बिन्दुहरूलाई K clusters मा विभाजन गर्छ।"
  },
  {
    "id": "cs-175",
    "question": "PCA (Principal Component Analysis) सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Dimensionality reduction (मुख्य भिन्नताका दिशाहरूमा प्रक्षेपण)", "भाइरस बनाउन", "अडियो बजाउन", "SQL लेख्न"],
    "answerIndex": 0,
    "explanation": "PCA ले correlated features लाई orthogonal principal components मा रूपान्तरण गरी आयाम घटाउँछ।"
  },
  {
    "id": "cs-176",
    "question": "Computer vision मा 'edge detection' को एक चिरपरिचित अपरेटर/विधि कुन हो?",
    "options": ["Bubble sort", "Sobel / Canny", "TCP handshake", "INNER JOIN"],
    "answerIndex": 1,
    "explanation": "Intensity मा तीव्र परिवर्तन भएको किनारा पत्ता लगाउन Sobel वा Canny edge detection प्रयोग हुन्छ।"
  },
  {
    "id": "cs-177",
    "question": "Natural Language Processing मा 'tokenization' ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "मनिटर अँध्यारो पार्छ", "पाठलाई शब्द, subword वा tokens का एकाइमा विभाजन गर्छ", "ब्याट्री चार्ज गर्छ"],
    "answerIndex": 2,
    "explanation": "Tokenization ले raw text लाई मोडेल वा विश्लेषकले बुझ्ने tokens मा छुट्याउँछ।"
  },
  {
    "id": "cs-178",
    "question": "Distributed systems मा 'consensus' (जस्तै Raft वा Paxos) को मुख्य आवश्यकता के हो?",
    "options": ["सबै नोड बन्द हुनु", "इन्टरनेट काट्नु", "पासवर्ड नराख्नु", "केही नोड असफल भए पनि बाँकी नोड एउटै सहमत अवस्था/क्रममा पुग्नु"],
    "answerIndex": 3,
    "explanation": "Replicated state machine वा distributed log मा नोडहरू एकमत हुन consensus protocols प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-179",
    "question": "Load balancer को मुख्य काम के हो?",
    "options": ["आउने अनुरोधहरूलाई धेरै सर्भर/instances मा सन्तुलित रूपमा बाँड्नु", "SQL तालिका डिलिट गर्नु", "फोटो कम्प्रेस गर्नु", "कीबोर्ड स्क्यान गर्नु"],
    "answerIndex": 0,
    "explanation": "Load balancer ले कुनै एक सर्भरमा अत्यधिक भार पर्न नदिई उपलब्धता र scalability बढाउँछ।"
  },
  {
    "id": "cs-180",
    "question": "CDN (Content Delivery Network) ले प्रयोगकर्तालाई छिटो सामग्री कसरी दिन्छ?",
    "options": ["सधैँ एउटै टाढाको डिस्कबाट", "नजिकको edge server बाट cached सामग्री पठाएर", "प्रिन्टरमार्फत", "अडियो टेपबाट"],
    "answerIndex": 1,
    "explanation": "Edge caching ले latency घटाउँछ र मूल सर्भरको भार कम गर्छ।"
  },
 {
    "id": "cs-181",
    "question": "Web API मा 'Rate limiting' किन लागू गरिन्छ?",
    "options": ["रङ फेर्न", "अत्यधिक अनुरोध (abuse/DDoS/overload) रोकी सेवा स्थिर राख्न", "फाइल नाम लुकाउन", "RAM घटाउन"],
    "answerIndex": 1,
    "explanation": "निश्चित समयमा गर्न पाइने अनुरोध सीमा तोक्दा स्रोतको दुरुपयोग र अवरोध रोक्न मद्दत मिल्छ।"
  },
  {
    "id": "cs-182",
    "question": "Authentication र Authorization बीचको मुख्य भिन्नता के हो?",
    "options": ["HTTP vs HTTPS", "RAM vs ROM", "पहिचान प्रमाणित गर्नु vs के गर्न अनुमति छ भन्ने तय गर्नु", "SQL vs HTML"],
    "answerIndex": 2,
    "explanation": "Authentication ले 'तपाईँ को हो?' जाँच्दछ; authorization ले 'तपाईँलाई के पहुँच/अधिकार छ?' तय गर्छ।"
  },
  {
    "id": "cs-183",
    "question": "OAuth 2.0 / OpenID Connect मुख्यतः केसँग सम्बन्धित छन्?",
    "options": ["हार्डडिस्क फर्म्याटिङ", "केबल सोल्डरिङ", "फोटो सम्पादन", "Delegated authorization र पहिचान"],
    "answerIndex": 3,
    "explanation": "प्रयोगकर्ताले आफ्नो पासवर्ड नबाँडी तेस्रो-पक्ष एपलाई सीमित पहुँच दिन OAuth 2.0 व्यापक प्रयोग हुन्छ।"
  },
  {
    "id": "cs-184",
    "question": "GraphQL र REST बीचको एक व्यावहारिक भिन्नता के हो?",
    "options": ["GraphQL मा client ले आफूलाई चाहिने fields मागेर ल्याउन सक्छ", "REST मा SQL हुँदैन", "GraphQL केवल offline हो", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "GraphQL query ले over-fetching वा under-fetching घटाई client ले तोकेका fields मात्र फिर्ता लिन सक्छ।"
  },
  {
    "id": "cs-185",
    "question": "WebSocket र साधारण HTTP request-response बीचको मुख्य फरक के हो?",
    "options": ["WebSocket मा JSON हुँदैन", "दुवै दिशामा निरन्तर (full-duplex) जडान vs छुट्टै अनुरोध/जवाफ", "HTTP मा IP हुँदैन", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "Real-time chat, live feed आदिमा कम overhead मा bidirectional सन्देश पठाउन WebSocket उपयोगी हुन्छ।"
  },
  {
    "id": "cs-186",
    "question": "Message queue / broker (जस्तै Kafka वा RabbitMQ) आर्किटेक्चरमा किन प्रयोग हुन्छ?",
    "options": ["मनिटर उज्यालो पार्न", "फाइल नाम फेर्न", "Producer र consumer सेवाहरूलाई asynchronous रूपमा जोडी भार सहन", "BIOS अपडेट गर्न"],
    "answerIndex": 2,
    "explanation": "Asynchronous messaging ले सेवाहरूबीच decoupling, buffering र retry व्यवस्थापन सहज बनाउँछ।"
  },
  {
    "id": "cs-187",
    "question": "Eventual consistency भन्नाले के बुझिन्छ?",
    "options": ["कहिल्यै डेटा नबदलिने", "सधैँ तुरुन्त lock लाग्ने", "डेटा हराउने", "नयाँ अपडेट नभए समयक्रममा सबै replicas उही अवस्थामा पुग्ने गुण"],
    "answerIndex": 3,
    "explanation": "Distributed प्रणालीमा तुरुन्तै कडा sync नगरिए पनि अद्यावधिक रोकिएपछि replicas अन्ततः एकरूप हुन्छन्।"
  },
  {
    "id": "cs-188",
    "question": "Database मा 'ACID' को 'D' (Durability) ले के सुनिश्चित गर्छ?",
    "options": ["Commit भएको transaction पावर/क्र्यासपछि पनि स्थायी रहन्छ", "डेटा सधैँ RAM मा मात्र रहन्छ", "पासवर्ड मेटिन्छ", "इन्डेक्स हट्छ"],
    "answerIndex": 0,
    "explanation": "Durability ले सफल commit भएपछि प्रणाली विफल भए पनि डेटा सुरक्षित रहन्छ भन्ने सुनिश्चित गर्छ।"
  },
  {
    "id": "cs-189",
    "question": "SQL मा 'GROUP BY' र 'HAVING' बीचको मुख्य फरक के हो?",
    "options": ["दुवै एउटै हुन्", "GROUP BY ले समूह बनाउँछ; HAVING ले समूह/aggregate परिणाममा शर्त लगाउँछ", "HAVING ले तालिका डिलिट गर्छ", "GROUP BY केवल DELETE मा चल्छ"],
    "answerIndex": 1,
    "explanation": "WHERE ले समूह बन्नुअघि row छान्छ भने HAVING ले GROUP BY पछिका समूह (जस्तै COUNT/SUM) मा शर्त राख्छ।"
  },
  {
    "id": "cs-190",
    "question": "Software testing मा 'regression testing' किन गरिन्छ?",
    "options": ["कोड डिलिट गर्न", "RAM थप्न", "नयाँ कोड वा bugfix ले पहिलेका चलिरहेका कार्य नबिगारेको जाँच्न", "स्क्रिन उल्टाउन"],
    "answerIndex": 2,
    "explanation": "परिवर्तनपछि अवस्थित कार्यक्षमतामा कुनै नयाँ त्रुटि (regression) नआओस् भनेर पुनः परीक्षण गरिन्छ।"
  },
  {
    "id": "cs-191",
    "question": "Technical debt (प्राविधिक ऋण) भन्नाले के जनाइन्छ?",
    "options": ["बैंकको ऋण मात्र", "हार्डवेयर वारेन्टी", "इन्टरनेट बिल", "छिटो डेलिभरीका अस्थायी उपायको भविष्यको मर्मत लागत"],
    "answerIndex": 3,
    "explanation": "सर्टकट वा अपूर्ण refactoring गर्दा पछि कोड बुझ्न, बदल्न वा विस्तार गर्न लाग्ने अतिरिक्त प्रयास technical debt हो।"
  },
  {
    "id": "cs-192",
    "question": "Code review को एक प्रमुख फाइदा के हो?",
    "options": ["त्रुटि चाँडो पत्ता लाग्नु, ज्ञान बाँडिनु र गुणस्तर सुधारिनु", "कोड लुकाउनु", "RAM खाली गर्नु", "इन्टरनेट काट्नु"],
    "answerIndex": 0,
    "explanation": "अन्य विकासकर्ताले कोड जाँच्दा edge cases, सुरक्षा त्रुटि र शैली सुधार गर्न मद्दत पुग्छ।"
  },
  {
    "id": "cs-193",
    "question": "Regular expression (regex) मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["म्याट्रिक्स गुणा गर्न", "पाठभित्र pattern खोज्न, जाँच्न वा प्रतिस्थापन गर्न", "समुद्री नक्सा बनाउन", "अडियो रेकर्ड गर्न"],
    "answerIndex": 1,
    "explanation": "Regex ले strings मा ढाँचा मिलान (matching), validation वा parsing गर्न संक्षिप्त सूत्र दिन्छ।"
  },
  {
    "id": "cs-194",
    "question": "JSON र XML बीचको एक व्यावहारिक भिन्नता के हो?",
    "options": ["JSON मा संख्या हुँदैन", "XML मा पाठ हुँदैन", "JSON हल्का key-value/array/object; XML tag-आधारित markup", "कुनै भिन्नता छैन"],
    "answerIndex": 2,
    "explanation": "Web APIs मा JSON सरल र compact मानिन्छ भने XML मा attributes, namespaces र schemas व्यापक छन्।"
  },
  {
    "id": "cs-195",
    "question": "Base64 encoding मुख्यतः किन प्रयोग गरिन्छ?",
    "options": ["डेटा सधैँका लागि गुप्त राख्न", "हार्डडिस्क मेटाउन", "CPU चिसो पार्न", "Binary डेटा लाई ASCII text वर्णहरूमा सुरक्षित रूपान्तरण गर्न"],
    "answerIndex": 3,
    "explanation": "Base64 एक encoding हो (encryption होइन), जसले text-only च्यानलमा binary सुरक्षित पठाउन सघाउँछ।"
  },
  {
    "id": "cs-196",
    "question": "IPv6 ठेगाना सामान्यतः कति bit को हुन्छ?",
    "options": ["128-bit", "32-bit", "8-bit", "4-bit"],
    "answerIndex": 0,
    "explanation": "IPv6 ले 128-bit ठेगाना प्रयोग गरी IPv4 ठेगाना अभाव (exhaustion) समाधान गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-197",
    "question": "Subnetting गर्नाले नेटवर्कमा मुख्यतः के फाइदा हुन्छ?",
    "options": ["केबलको रङ बदल्ने", "Broadcast domain सानो पार्ने, व्यवस्थापन र सुरक्षा सुधार्ने", "RAM थप्ने", "SQL डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "ठूलो नेटवर्कलाई ससाना subnets मा बाँड्दा ट्राफिक व्यवस्थापन र नियन्त्रण प्रभावकारी हुन्छ।"
  },
  {
    "id": "cs-198",
    "question": "Operating system मा 'zombie process' (defunct) सामान्यतः कुन अवस्थामा देखिन्छ?",
    "options": ["नयाँ फाइल बन्दा", "मनिटर स्लीप हुँदा", "Child सकिए पनि parent ले exit status (wait) नपढेको अवस्था", "प्रिन्टर अन हुँदा"],
    "answerIndex": 2,
    "explanation": "Child process सकिएपछि parent ले wait/waitpid मार्फत status नउठाएसम्म process table मा entry रहन्छ।"
  },
  {
    "id": "cs-199",
    "question": "Operating system मा 'orphan process' के हो?",
    "options": ["नयाँ प्रयोगकर्ता खाता", "खाली फोल्डर", "नेटवर्क प्याकेट", "Parent process समाप्त भए पनि चलिरहने child process"],
    "answerIndex": 3,
    "explanation": "Parent सकिएपछि orphan child सामान्यतः init/systemd जस्ता प्रक्रियाद्वारा अपनाइन्छ।"
  },
  {
    "id": "cs-200",
    "question": "Algorithm डिजाइनमा 'Divide and Conquer' रणनीतिमा कुन तीन चरण हुन्छन्?",
    "options": ["Divide (विभाजन), Conquer (हल), Combine (संयोजन)", "Push, Pop, Peek", "Fetch, Decode, Execute", "Select, Insert, Delete"],
    "answerIndex": 0,
    "explanation": "समस्यालाई ससाना भागमा बाँडी (divide), छुट्टाछुट्टै हल गरी (conquer) नतिजा जोड्ने (combine) विधि Divide and Conquer हो।"
  },

  {
    "id": "cs-201",
    "question": "x86-64 र ARM64 (AArch64) आर्किटेक्चर बीच instruction सेट को मुख्य भिन्नता के हो?",
    "options": ["CISC variable-length vs RISC fixed 32-bit instructions", "RAM नहुने vs हुने", "Binary नहुने vs हुने", "Keyboard नहुने vs हुने"],
    "answerIndex": 0,
    "explanation": "x86-64 सामान्यतः CISC variable-length instructions प्रयोग गर्छ भने ARM64 fixed-width 32-bit RISC instructions र load-store मोडेलमा आधारित छ।"
  },
  {
    "id": "cs-202",
    "question": "Bash मा `[[ -z \"$var\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["फाइल अस्तित्व", "`$var` खाली (empty / length 0) string हो कि होइन", "नेटवर्क ping", "PID सङ्ख्या"],
    "answerIndex": 1,
    "explanation": "`-z` ले string को लम्बाइ शून्य भए true दिन्छ; quotes भित्र राख्दा खाली वा unset variable सुरक्षित रूपमा जाँचिन्छ।"
  },
  {
    "id": "cs-203",
    "question": "Linux मा `dmesg` command मुख्यतः के हेर्न प्रयोग हुन्छ?",
    "options": ["CSS styles", "Kernel ring buffer सन्देश (boot/hardware/driver logs)", "SQL tables", "Browser history"],
    "answerIndex": 1,
    "explanation": "`dmesg` ले kernel boot सन्देश, hardware detection, USB/PCI events र driver warnings देखाउँछ।"
  },
  {
    "id": "cs-204",
    "question": "C भाषामा `volatile` keyword ले compiler लाई के जनाउँछ?",
    "options": ["Variable सधैँ read-only हुन्छ", "Variable को मान बाह्य कारण (ISR/hardware) ले अप्रत्याशित बदल्न सक्छ; cache/optimize नगर", "Variable heap मा जान्छ", "Variable string बन्छ"],
    "answerIndex": 1,
    "explanation": "`volatile` ले compiler लाई register मा मान cache नगरी हरेक पटक memory बाट पढ्न/लेख्न बाध्य पार्छ।"
  },
  {
    "id": "cs-205",
    "question": "Mobile SoC (System on a Chip) मा 'big.LITTLE' वा heterogeneous cores को मुख्य फाइदा के हो?",
    "options": ["मनिटर रङ बदल्ने", "Heavy काममा performance cores र हल्का काममा efficiency cores प्रयोग गरी battery जोगाउने", "SIM हटाउने", "Bluetooth बन्द गर्ने"],
    "answerIndex": 1,
    "explanation": "Background वा हल्का कार्य efficiency cores मा र demanding कार्य big cores मा चलाउँदा power खपत घट्छ।"
  },
  {
    "id": "cs-206",
    "question": "Java मा JVM (Java Virtual Machine) को 'JIT compiler' को मुख्य काम के हो?",
    "options": ["CSS बनाउने", "Hot bytecode लाई native machine code मा compile गरी गति बढाउने", "फाइल मेटाउने", "IP बाड्ने"],
    "answerIndex": 1,
    "explanation": "Just-In-Time (JIT) compiler ले बारम्बार चल्ने bytecode लाई native code मा रूपान्तरण गरेर execution छिटो बनाउँछ।"
  },
  {
    "id": "cs-207",
    "question": "Python मा `is` र `==` operator बीचको मुख्य भिन्नता के हो?",
    "options": ["`is` ले मान र `==` ले मेमोरी ठेगाना जाँच्छ", "`is` ले object identity (एउटै object हो कि) र `==` ले value equality जाँच्छ", "दुवै एउटै हुन्", "`is` केवल integer मा चल्छ"],
    "answerIndex": 1,
    "explanation": "`==` ले सामग्री/मान समान छ कि जाँच गर्छ भने `is` ले दुई reference एउटै memory object तर्फ देखाउँछन् कि हेर्छ।"
  },
  {
    "id": "cs-208",
    "question": "Assembly भाषामा 'stack pointer' (जस्तै `rsp` वा `sp`) सामान्यतः के ट्र्याक गर्न प्रयोग हुन्छ?",
    "options": ["GPU temperature", "Call stack को हालको शीर्ष (top) ठेगाना", "Wi-Fi signal", "Disk sector"],
    "answerIndex": 1,
    "explanation": "`PUSH`/`POP` र function call/return हुँदा stack pointer ले stack को हालको स्थान अद्यावधिक गर्छ।"
  },
  {
    "id": "cs-209",
    "question": "C++ मा 'RAII' (Resource Acquisition Is Initialization) को मूल सिद्धान्त के हो?",
    "options": ["Global variable मात्र प्रयोग गर्ने", "Resource (memory/file/lock) को जीवनचक्र object को constructor/destructor सँग जोड्ने", "Pointer नलेख्ने", "Loop नचलाउने"],
    "answerIndex": 1,
    "explanation": "Object scope बाहिर निस्कँदा destructor स्वतः चल्ने भएकाले RAII बाट resource leak कम हुन्छ।"
  },
  {
    "id": "cs-210",
    "question": "Laptop मा 'thermal throttling' किन हुन्छ?",
    "options": ["Battery १००% भएपछि", "तापक्रम सुरक्षित सीमा नाघ्दा overheating रोक्न clock speed/power घटाइँदा", "SSD खाली हुँदा", "Wi-Fi अफ हुँदा"],
    "answerIndex": 1,
    "explanation": "Cooling क्षमताभन्दा बढी ताप उत्पन्न हुँदा CPU/GPU ले ताप घटाउन frequency र power limit गर्छन्।"
  },
  {
    "id": "cs-211",
    "question": "Linux मा `lsof` command ले के जानकारी दिन्छ?",
    "options": ["List Open Files (प्रक्रियाहरूले खोलेका files, sockets र pipes)", "List Saved Passwords", "Local Server Uptime", "Large System Output"],
    "answerIndex": 0,
    "explanation": "Unix/Linux मा sockets र devices समेत file descriptor का रूपमा खुल्ने भएकाले `lsof` ले कुन process ले कुन resource खोलेको देखाउँछ।"
  },
  {
    "id": "cs-212",
    "question": "Bash मा command substitution को आधुनिक र nesting-सजिलो रूप कुन हो?",
    "options": ["`$(command)` syntax", "`##command##` syntax", "`@@command@@` syntax", "`%%command%%` syntax"],
    "answerIndex": 0,
    "explanation": "`$(...)` ले backticks `` `...` `` को तुलनामा सजिलै भित्र अर्को `$(...)` राख्न र escaping बुझ्न सहज बनाउँछ।"
  },
  {
    "id": "cs-213",
    "question": "Segment tree डेटा संरचना मुख्यतः कुन कार्यका लागि उपयोगी हुन्छ?",
    "options": ["Range queries (जस्तै range sum/min) र point/range updates मा O(log n)", "Image compression", "DHCP lease", "Audio playback"],
    "answerIndex": 0,
    "explanation": "Segment tree ले array का intervals मा योग, न्यूनतम वा अधिकतम छिटो निकाल्न र अद्यावधिक गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-214",
    "question": "Linux kernel मा 'interrupt handler (ISR)' लेख्दा किन छोटो र छिटो राख्नुपर्छ?",
    "options": ["Interrupt सन्दर्भमा blocking/sleep गर्न नमिल्ने र अन्य interrupts/scheduling ढिलो हुन सक्ने भएकाले", "RAM बढाउन", "SQL चलाउन", "प्रिन्ट गर्न"],
    "answerIndex": 0,
    "explanation": "Top-half ISR छिटो काम गरी भारी काम bottom-half (workqueue/tasklet) मा सार्दा प्रणाली उत्तरदायी रहन्छ।"
  },
  {
    "id": "cs-215",
    "question": "LPDDR (Low Power Double Data Rate) RAM मोबाइल र thin laptop मा किन रुचाइन्छ?",
    "options": ["कम भोल्टेज र power खपतमा उच्च ब्यान्डविथ दिने भएकाले", "फाइल कम्प्रेस गर्ने भएकाले", "मनिटर रङ बदल्ने भएकाले", "SIM कार्ड राख्ने भएकाले"],
    "answerIndex": 0,
    "explanation": "LPDDR मेमोरीले कम power मा मोबाइल/ल्यापटपको ब्याट्री आयु जोगाउँदै गति दिन्छ।"
  },
  {
    "id": "cs-216",
    "question": "C भाषामा `malloc` र `calloc` बीचको एक मुख्य भिन्नता के हो?",
    "options": ["`calloc` ले allocated bytes लाई शून्य (zero) initialize गर्छ; `malloc` ले गर्दैन", "`malloc` ले disk मा लेख्छ", "`calloc` ले pointer फर्काउँदैन", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "`calloc(n, size)` ले `n * size` bytes छुट्याई सबै bits 0 मा सेट गर्छ, जबकि `malloc(size)` uninitialized memory दिन्छ।"
  },
  {
    "id": "cs-217",
    "question": "C++ मा `std::unique_ptr` र `std::shared_ptr` बीचको मुख्य फरक के हो?",
    "options": ["`unique_ptr` मा एकल स्वामित्व (exclusive ownership); `shared_ptr` मा reference count बाट साझा स्वामित्व", "`shared_ptr` ले stack मात्र प्रयोग गर्छ", "`unique_ptr` ले memory leak गर्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`unique_ptr` copy हुँदैन (move मात्र हुन्छ), जबकि `shared_ptr` ले reference count शून्य भएपछि object मुक्त गर्छ।"
  },
  {
    "id": "cs-218",
    "question": "Java मा `String` वस्तुहरू सामान्यतः किन immutable बनाइन्छन्?",
    "options": ["Thread safety, string pool caching र security (जस्तै class loading/URL/path) का लागि", "RAM नचाहिने भएकाले", "Loop नचल्ने भएकाले", "मनिटर उज्यालो पार्न"],
    "answerIndex": 0,
    "explanation": "Immutable string नबदलिने भएकाले साझा pool मा सुरक्षित रहन्छ र hashCode स्थिर रहन्छ।"
  },
  {
    "id": "cs-219",
    "question": "Python मा list comprehension र generator expression बीचको फरक के हो?",
    "options": ["List comprehension ले पूरा list तुरुन्त बनाउँछ; generator expression ले lazy iterator दिन्छ", "Generator ले syntax error दिन्छ", "List comprehension मा loop हुँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`[x*x for x in n]` तुरुन्त list बन्छ भने `(x*x for x in n)` मागिएअनुसार मान निकाल्छ।"
  },
  {
    "id": "cs-220",
    "question": "Assembly मा `MOV` instruction ले सामान्यतः के गर्छ?",
    "options": ["Source operand को मान destination register वा memory मा सार्छ/कपी गर्छ", "हार्डडिस्क फर्म्याट गर्छ", "नेटवर्क काट्छ", "मनिटर बन्द गर्छ"],
    "answerIndex": 0,
    "explanation": "`MOV` (वा arch-specific `LDR`/`STR`) ले registers र memory बीच डेटा सार्ने आधारभूत काम गर्छ।"
  },
  {
    "id": "cs-221",
    "question": "CPU मा 'Out-of-Order Execution' किन प्रयोग गरिन्छ?",
    "options": ["कुनै instruction डेटा/मेमोरी पर्खिरहँदा तयार भएका स्वतन्त्र instructions अगाडि चलाएर idle cycles घटाउन", "RAM मेटाउन", "रङ फेर्न", "कीबोर्ड बन्द गर्न"],
    "answerIndex": 0,
    "explanation": "Dependency नभएका instructions पहिले execute गरी reorder buffer बाट क्रम मिलाउँदा IPC (instructions per cycle) बढ्छ।"
  },
  {
    "id": "cs-222",
    "question": "Fenwick Tree (Binary Indexed Tree) कुन समस्यामा segment tree को हल्का विकल्प बन्न सक्छ?",
    "options": ["Prefix sum र point update अपरेसनहरू O(log n) मा गर्न", "Graph cycle खोज्न", "Regex match गर्न", "DNS resolve गर्न"],
    "answerIndex": 0,
    "explanation": "Fenwick tree ले कम memory र सरल bit manipulation बाट prefix queries र point updates दिन्छ।"
  },
  {
    "id": "cs-223",
    "question": "Linux मा `journalctl` command कुन logging प्रणालीसँग सम्बन्धित छ?",
    "options": ["systemd journal logs हेर्न र छान्न", "Windows Registry सम्पादन गर्न", "Photoshop layers हेर्न", "BIOS flash गर्न"],
    "answerIndex": 0,
    "explanation": "`journalctl` ले kernel, service र unit logs समय, boot वा unit अनुसार फिल्टर गरेर देखाउँछ।"
  },
  {
    "id": "cs-224",
    "question": "Bash मा `IFS` (Internal Field Separator) variable ले के नियन्त्रण गर्छ?",
    "options": ["Word splitting र `read`/`$*` मा प्रयोग हुने delimiter वर्णहरू", "CPU clock speed", "Screen resolution", "SQL port"],
    "answerIndex": 0,
    "explanation": "Default `IFS` मा space, tab र newline हुन्छन्, जसले string कसरी words मा विभाजन हुन्छ भन्ने तय गर्छ।"
  },
  {
    "id": "cs-225",
    "question": "OS मा 'spinlock' र 'mutex' (sleeping lock) बीचको एक मुख्य फरक के हो?",
    "options": ["Spinlock ले lock नपाएसम्म CPU loop (spin) गर्छ; mutex ले process/thread लाई sleep मा राख्न सक्छ", "Mutex मा CPU चाहिँदैन", "Spinlock केवल disk मा चल्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "छोटो lock अवधिमा context-switch खर्च जोगाउन spinlock र लामो प्रतीक्षामा CPU जोगाउन mutex उपयोगी हुन्छ।"
  },
  {
    "id": "cs-226",
    "question": "Mobile chipset मा 'NPU' (Neural Processing Unit) को मुख्य भूमिका के हो?",
    "options": ["AI / machine learning inference (जस्तै camera/voice/on-device AI) कम power मा छिटो चलाउनु", "सिम कार्ड काट्नु", "चार्जर बनाउनु", "स्क्रिन उल्टाउनु"],
    "answerIndex": 0,
    "explanation": "NPU ले matrix/tensor operations मा specialized hardware प्रयोग गरी CPU/GPU को भार र power खपत घटाउँछ।"
  },
  {
    "id": "cs-227",
    "question": "C भाषामा 'dangling pointer' कहिले बन्छ?",
    "options": ["Pointer ले पहिले नै `free` भइसकेको वा scope सकिएको memory देखाउँदा", "Pointer `NULL` हुँदा", "Integer 0 हुँदा", "Array खाली हुँदा"],
    "answerIndex": 0,
    "explanation": "मुक्त भइसकेको memory तर्फको pointer प्रयोग गर्दा undefined behavior वा security vulnerability आउन सक्छ।"
  },
  {
    "id": "cs-228",
    "question": "C++ मा 'virtual function' र 'vtable' (virtual method table) ले के सम्भव बनाउँछ?",
    "options": ["Base class pointer/reference मार्फत runtime polymorphism (dynamic dispatch)", "Compile-time constant मात्र", "Memory leak", "SQL join"],
    "answerIndex": 0,
    "explanation": "Virtual function call हुँदा object को vptr बाट vtable हेरेर वास्तविक derived class को method छानिन्छ।"
  },
  {
    "id": "cs-229",
    "question": "Java मा `ArrayList` र `LinkedList` बीचको एक सामान्य फरक के हो?",
    "options": ["`ArrayList` मा index बाट O(1) random access; `LinkedList` मा node references मार्फत लिंक", "`LinkedList` मा element हुँदैन", "`ArrayList` sorted मात्र हुन्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`ArrayList` भित्र array रहने भएकाले index access छिटो हुन्छ, जबकि `LinkedList` doubly-linked nodes बाट बन्छ।"
  },
  {
    "id": "cs-230",
    "question": "Python मा `with` statement (`context manager`) ले मुख्यतः के सुनिश्चित गर्छ?",
    "options": ["Block सकिएपछि (normal वा exception आए पनि) `__exit__` मार्फत resource सफा/बन्द हुनु", "कोड १० गुणा छिटो चल्नु", "Variable global हुनु", "Internet जोड्नु"],
    "answerIndex": 0,
    "explanation": "फाइल, lock वा connection जस्ता resources प्रयोगपछि स्वतः close/release गर्न `with` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-231",
    "question": "Assembly मा 'register' र 'main memory (RAM)' बीचको मुख्य फरक के हो?",
    "options": ["Registers CPU भित्र हुन्छन्, सानो तर अत्यन्त छिटा; RAM बाह्य/ठूलो तर तुलनात्मक रूपमा ढिलो", "RAM CPU भित्र हुन्छ", "Registers disk मा हुन्छन्", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "ALU ले सिधै registers मा छिटो काम गर्छ, जबकि RAM बाट डेटा ल्याउन/राख्न बढी cycles लाग्छन्।"
  },
  {
    "id": "cs-232",
    "question": "Laptop मा 'NVMe' SSD ले पुरानो SATA SSD को तुलनामा किन छिटो गति दिन सक्छ?",
    "options": ["PCIe lanes र NVMe queue/parallelism प्रोटोकल प्रयोग गर्ने भएकाले", "CD/DVD drive प्रयोग गर्ने भएकाले", "Floppy disk प्रयोग गर्ने भएकाले", "Serial port प्रयोग गर्ने भएकाले"],
    "answerIndex": 0,
    "explanation": "NVMe ले PCIe bus मार्फत हजारौँ queues र उच्च concurrency दिई IOPS र throughput बढाउँछ।"
  },
  {
    "id": "cs-233",
    "question": "Linux मा `chmod +x` वा `1` execute bit ले directory मा के अर्थ राख्छ?",
    "options": ["Directory भित्र प्रवेश गर्ने (traverse/cd) र path खोज्ने अनुमति", "Directory मेटाउने कमान्ड", "Directory zip गर्ने तरिका", "Directory लुकाउने तरिका"],
    "answerIndex": 0,
    "explanation": "Directory मा execute (`x`) अनुमति नभए त्यसभित्रका files/subdirectories मा traverse गर्न सकिँदैन।"
  },
  {
    "id": "cs-234",
    "question": "Bash मा `export VAR=value` ले के गर्छ?",
    "options": ["`VAR` लाई environment variable बनाएर child processes मा उपलब्ध गराउँछ", "फाइल मेटाउँछ", "नेटवर्क काट्छ", "मनिटर बन्द गर्छ"],
    "answerIndex": 0,
    "explanation": "Export नगरिएको shell variable वर्तमान shell मै सीमित रहन्छ; export गरेपछि spawn हुने child processes ले पाउँछन्।"
  },
  {
    "id": "cs-235",
    "question": "A* (A-star) pathfinding एल्गोरिदममा `f(n) = g(n) + h(n)` मा `h(n)` ले के जनाउँछ?",
    "options": ["सुरुदेखि `n` सम्मको वास्तविक लागत", "`n` देखि लक्ष्य (goal) सम्मको अनुमानित लागत (heuristic)", "कुल nodes सङ्ख्या", "Hash value"],
    "answerIndex": 1,
    "explanation": "`g(n)` सुरुदेखिको वास्तविक लागत हो र `h(n)` लक्ष्यसम्म पुग्न लाग्ने admissible heuristic अनुमान हो।"
  },
  {
    "id": "cs-236",
    "question": "Linux kernel मा 'device driver' को मुख्य काम के हो?",
    "options": ["Hardware उपकरणको विवरण लुकाएर मानक kernel/OS interface मार्फत नियन्त्रण प्रदान गर्नु", "HTML पेज बनाउनु", "MP3 गाउनु", "पासवर्ड बिर्सनु"],
    "answerIndex": 0,
    "explanation": "Device driver ले विशिष्ट hardware registers र interrupts सम्हाली OS/applications लाई एकरूप interface दिन्छ।"
  },
  {
    "id": "cs-237",
    "question": "ARM आर्किटेक्चरमा 'Thumb' वा 'Thumb-2' instruction set को मुख्य फाइदा के हो?",
    "options": ["Code density (सानो code size र कम memory/cache footprint)", "मनिटर रङ थप्ने", "हार्डडिस्क घुमाउने", "कीबोर्ड सफा गर्ने"],
    "answerIndex": 0,
    "explanation": "16-bit/32-bit Thumb instructions ले code आकार घटाई embedded र mobile प्रणालीमा memory/cache दक्षता बढाउँछन्।"
  },
  {
    "id": "cs-238",
    "question": "C भाषामा `sizeof` operator कहिले मूल्याङ्कन (evaluate) हुन्छ?",
    "options": ["प्रायः compile समयमा (VLA जस्ता runtime अवस्थाबाहेक)", "केवल network call पछि", "केवल disk format पछि", "कहिले हुँदैन"],
    "answerIndex": 0,
    "explanation": "`sizeof` ले type वा expression को byte आकार दिन्छ; variable-length array बाहेक यो compile समयमै तय हुन्छ।"
  },
  {
    "id": "cs-239",
    "question": "C++ मा `const` member function ले के सुनिश्चित गर्छ?",
    "options": ["त्यो function भित्र object को non-mutable state परिवर्तन गरिँदैन", "Function सधैँ static हुन्छ", "Return type void हुन्छ", "Loop चल्दैन"],
    "answerIndex": 0,
    "explanation": "`const` method ले `*this` लाई const राख्ने भएकाले `const` object बाट पनि सुरक्षित कल गर्न मिल्छ।"
  },
  {
    "id": "cs-240",
    "question": "Java मा `interface` र `abstract class` बीचको एक मुख्य फरक के हो?",
    "options": ["Class ले धेरै interfaces implement गर्न सक्छ; सामान्यतः एक class मात्र extend गर्न सक्छ", "Interface मा method signature हुँदैन", "Abstract class मा constructor हुँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Java मा single inheritance of classes हुन्छ तर एक class ले बहुविध interfaces implement गर्न सक्छ।"
  },
  {
    "id": "cs-241",
    "question": "Python मा 'GIL' (Global Interpreter Lock) मुख्यतः कुन कार्यान्वयन (CPython) मा देखिन्छ?",
    "options": ["CPython मा एकै process भित्र एकैपटक एक thread मात्र Python bytecode चलाउन पाउने lock", "HTML parser", "SQL index", "USB cable"],
    "answerIndex": 0,
    "explanation": "CPython को GIL ले memory management सुरक्षित राख्छ तर CPU-bound multi-threading मा `multiprocessing` उपयोगी बनाउँछ।"
  },
  {
    "id": "cs-242",
    "question": "Assembly मा 'jump' वा 'branch' instruction ले के गर्छ?",
    "options": ["Program counter (instruction pointer) बदली अर्को instruction ठेगानामा नियन्त्रण सार्छ", "RAM खाली गर्छ", "मनिटर रङ फेर्छ", "फाइल मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "Unconditional (`JMP`/`B`) वा conditional (`JE`/`BEQ`) branch ले loops र conditionals बनाउँछ।"
  },
  {
    "id": "cs-243",
    "question": "Laptop मा 'Thunderbolt / USB4' port को एक प्रमुख विशेषता के हो?",
    "options": ["एउटै cable बाट उच्च-गति data, display र power delivery समर्थन गर्न सक्ने", "केवल अडियो मात्र", "केवल floppy disk मात्र", "केवल parallel printer मात्र"],
    "answerIndex": 0,
    "explanation": "USB4/Thunderbolt ले PCIe tunneling, display output र charging एउटै USB-C connector मा जोड्छ।"
  },
  {
    "id": "cs-244",
    "question": "Linux मा `top` वा `htop` command मुख्यतः के अनुगमन गर्न प्रयोग हुन्छ?",
    "options": ["Running processes, CPU/memory उपयोग र load average", "Git commits", "HTML tags", "SQL schemas"],
    "answerIndex": 0,
    "explanation": "`top`/`htop` ले real-time मा कुन process ले कति CPU र RAM खाइरहेको छ भन्ने देखाउँछ।"
  },
  {
    "id": "cs-245",
    "question": "Bash script मा `$?` ले के मान दिन्छ?",
    "options": ["पछिल्लो चलेको command को exit status code (0 = सफल)", "हालको प्रयोगकर्ता नाम", "CPU कोर सङ्ख्या", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "Unix/Linux परम्पराअनुसार 0 ले सामान्यतः सफलता र गैर-शून्य (1–255) ले त्रुटि/अवस्था जनाउँछ।"
  },
  {
    "id": "cs-246",
    "question": "Priority queue मा सामान्यतः कुन तत्व सबैभन्दा पहिले निकालिन्छ?",
    "options": ["सबैभन्दा उच्च priority (वा min-heap मा न्यूनतम key) भएको तत्व", "सधैँ अन्तिममा थपिएको तत्व", "सधैँ बीचको तत्व", "अनियमित तत्व"],
    "answerIndex": 0,
    "explanation": "Priority queue ले FIFO भन्दा priority क्रमअनुसार तत्व dequeue गर्छ।"
  },
  {
    "id": "cs-247",
    "question": "OS मा 'semaphore' र 'mutex' बीचको एक सामान्य अवधारणात्मक फरक के हो?",
    "options": ["Semaphore मा integer counter (resource permits) हुन्छ; mutex सामान्यतः ownership सहितको mutual exclusion lock हो", "Mutex मा counter सधैँ १०० हुन्छ", "Semaphore केवल file हो", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Counting semaphore ले सीमित संख्याका स्रोत बाँड्न सक्छ भने mutex ले एकल exclusive access जनाउँछ।"
  },
  {
    "id": "cs-248",
    "question": "Mobile chipset मा 'ISP' (Image Signal Processor) ले के काम गर्छ?",
    "options": ["Camera sensor बाट आएको raw डेटा प्रशोधन गरी noise reduction, HDR र रंग सन्तुलन गर्छ", "SIM PIN राख्छ", "ब्याट्री तौल नाप्छ", "कीबोर्ड लाइट बाल्छ"],
    "answerIndex": 0,
    "explanation": "Dedicated ISP ले कम power र छिटो गतिमा demosaicing, exposure/white balance र video/photo pipeline सम्हाल्छ।"
  },
  {
    "id": "cs-249",
    "question": "x86 र ARM दुवैमा 'Endianness' (Little-endian vs Big-endian) ले के जनाउँछ?",
    "options": ["Multi-byte डेटा memory मा कुन byte क्रम (LSB पहिले वा MSB पहिले) मा राखिन्छ", "स्क्रिनको चौडाइ", "CPU को रङ", "फाइलको नाम"],
    "answerIndex": 0,
    "explanation": "Little-endian मा least significant byte सानो address मा र big-endian मा most significant byte सानो address मा राखिन्छ।"
  },
  {
    "id": "cs-250",
    "question": "C भाषामा `static` local variable को एक विशेष गुण के हो?",
    "options": ["Function सकिए पनि यसको मान program अवधिभर कायम रहन्छ (तर scope local नै हुन्छ)", "हरेक कलमा शून्य हुन्छ", "Global जस्तै जताततै देखिन्छ", "Heap मा डिलिट हुन्छ"],
    "answerIndex": 0,
    "explanation": "Static local variable को storage duration static हुन्छ तर दृश्यता (scope) सोही block/function भित्र सीमित रहन्छ।"
  },
  {
    "id": "cs-251",
    "question": "C++ मा 'move semantics' (`std::move` र rvalue reference `&&`) को मुख्य फाइदा के हो?",
    "options": ["अनावश्यक deep copy नगरी स्रोत (जस्तै heap buffer) को स्वामित्व सार्ने", "कोड लुकाउने", "नेटवर्क काट्ने", "RAM मेटाउने"],
    "answerIndex": 0,
    "explanation": "Temporary वा expirying वस्तुबाट संसाधन सार्दा copy लागत जोगिएर प्रदर्शन सुध्रिन्छ।"
  },
  {
    "id": "cs-252",
    "question": "Java मा `try-with-resources` statement कहिले प्रयोग गरिन्छ?",
    "options": ["`AutoCloseable` संसाधन (जस्तै stream/connection) block सकिएपछि स्वतः close गर्न", "Loop अनन्त बनाउन", "Class rename गर्न", "IP बदल्न"],
    "answerIndex": 0,
    "explanation": "`try-with-resources` ले exception आए पनि संसाधन स्वतः बन्द हुने सुनिश्चित गर्छ।"
  },
  {
    "id": "cs-253",
    "question": "Python मा dictionary (`dict`) को औसत lookup समय कति हुन्छ?",
    "options": ["O(1)", "O(n!)", "O(2^n)", "O(n log n)"],
    "answerIndex": 0,
    "explanation": "Python `dict` hash table मा आधारित भएकाले key बाट औसतमा O(1) समयमा मान भेटिन्छ।"
  },
  {
    "id": "cs-254",
    "question": "Assembly मा 'flags register' (जस्तै Zero Flag `ZF`, Carry Flag `CF`) कहिले अद्यावधिक हुन्छ?",
    "options": ["Arithmetic वा logical instructions चलेपछि अवस्था जनाउन", "मनिटर अफ हुँदा", "माउस हलाउँदा", "प्रिन्ट गर्दा"],
    "answerIndex": 0,
    "explanation": "शून्य नतिजा (`ZF`), carry/borrow (`CF`), चिन्ह (`SF`) वा overflow (`OF`) जस्ता flags ले conditional jumps लाई आधार दिन्छन्।"
  },
  {
    "id": "cs-255",
    "question": "Laptop मा 'ACPI' (Advanced Configuration and Power Interface) मुख्यतः केसँग सम्बन्धित छ?",
    "options": ["Power management, sleep/hibernate, battery र hardware configuration", "HTML/CSS styling", "SQL queries", "Audio MP3 tags"],
    "answerIndex": 0,
    "explanation": "ACPI ले OS र firmware/hardware बीच power states, thermal zones र device events समन्वय गर्छ।"
  },
  {
    "id": "cs-256",
    "question": "Linux मा `/proc` र `/sys` (sysfs) virtual filesystems केका लागि प्रयोग हुन्छन्?",
    "options": ["Kernel र hardware/process अवस्था हेर्न वा नियन्त्रण गर्न interface दिन", "फोटो एल्बम राख्न", "संगीत बजाउन", "इमेल पठाउन"],
    "answerIndex": 0,
    "explanation": "`/proc` ले processes र kernel जानकारी दिन्छ भने `/sys` ले devices, drivers र kernel subsystems को संरचना देखाउँछ।"
  },
  {
    "id": "cs-257",
    "question": "Bash मा `grep` को `-i` flag ले के गर्छ?",
    "options": ["Case-insensitive खोज (ठूलो/सानो अक्षर नछुट्ट्याई)", "Line उल्टाउने", "फाइल मेटाउने", "RAM नाप्ने"],
    "answerIndex": 0,
    "explanation": "`grep -i` ले pattern खोज्दा uppercase र lowercase दुवै रूप मिलाउँछ।"
  },
  {
    "id": "cs-258",
    "question": "Graph मा 'Bipartite graph' भन्नाले के बुझिन्छ?",
    "options": ["Vertices लाई दुई disjoint समूहमा बाँड्न सकिने graph जहाँ edges दुई फरक समूहबीच मात्र हुन्छन्", "सबै edges weight 0 भएको graph", "Tree मात्र", "Cycle मात्र"],
    "answerIndex": 0,
    "explanation": "Odd-length cycle नभएको graph bipartite हुन्छ र 2-coloring वा BFS/DFS बाट जाँच्न सकिन्छ।"
  },
  {
    "id": "cs-259",
    "question": "OS मा 'starvation' समस्या कसरी कम गर्न सकिन्छ?",
    "options": ["Aging (लामो समय पर्खने प्रक्रियाको priority बिस्तारै बढाउने) प्रयोग गरेर", "सधैँ सानो priority दिएर", "CPU बन्द गरेर", "RAM झिकेर"],
    "answerIndex": 0,
    "explanation": "Aging ले लामो समय प्रतीक्षा गरिरहेका low-priority processes लाई अन्ततः CPU पाउने अवसर दिन्छ।"
  },
  {
    "id": "cs-260",
    "question": "Mobile SoC मा 'Modem' (baseband) को मुख्य काम के हो?",
    "options": ["Cellular संचार (जस्तै 4G/5G, LTE, NR) का signal modulation/demodulation र protocol सम्हाल्ने", "स्क्रीनको ग्लास बनाउने", "ब्याट्री चार्ज गर्ने", "कीबोर्ड टाइप गर्ने"],
    "answerIndex": 0,
    "explanation": "Modem ले wireless radio signals र cellular network protocols मार्फत voice/data संचार सम्भव बनाउँछ।"
  },
  {
    "id": "cs-261",
    "question": "x86-64 मा 'SIMD' extensions (जस्तै SSE / AVX) को मुख्य फाइदा के हो?",
    "options": ["एउटै instruction बाट धेरै डेटा तत्व (vector) मा समानान्तर गणना (data parallelism)", "फाइल कम्प्रेस गर्ने मात्र", "मनिटर घुमाउने", "BIOS मेटाउने"],
    "answerIndex": 0,
    "explanation": "Single Instruction, Multiple Data ले multimedia, math र signal processing छिटो बनाउँछ।"
  },
  {
    "id": "cs-262",
    "question": "C भाषामा `NULL` pointer dereference गर्दा सामान्यतः के हुन्छ?",
    "options": ["Undefined behavior (प्रायः segmentation fault / crash)", "0 प्रिन्ट हुन्छ", "Memory स्वतः allocate हुन्छ", "Compiler सधैँ रोक्छ"],
    "answerIndex": 0,
    "explanation": "अमान्य/शून्य ठेगाना पढ्न वा लेख्न खोज्दा OS ले segmentation fault दिई प्रक्रिया रोक्न सक्छ।"
  },
  {
    "id": "cs-263",
    "question": "C++ मा 'operator overloading' ले के दिन्छ?",
    "options": ["Custom class/type का लागि `+`, `<<`, `[]` जस्ता operators को अर्थ परिभाषित गर्ने सुविधा", "नयाँ CPU बनाउने", "नेटवर्क काट्ने", "फाइल मेटाउने"],
    "answerIndex": 0,
    "explanation": "Operator overloading ले user-defined types लाई स्वाभाविक गणितीय वा indexing syntax दिन सघाउँछ।"
  },
  {
    "id": "cs-264",
    "question": "Java मा `final` keyword variable, method वा class मा लगाउँदा के अर्थ हुन्छ?",
    "options": ["Variable पुन: assign नहुने, method override नहुने, वा class subclass नहुने", "सधैँ public हुने", "सधैँ static हुने", "डिलिट हुने"],
    "answerIndex": 0,
    "explanation": "`final` ले immutability/non-reassignability, non-overridability वा inheritance रोक जनाउँछ।"
  },
  {
    "id": "cs-265",
    "question": "Python मा 'decorator' (`@decorator`) सामान्यतः के हो?",
    "options": ["अर्को function/method लाई बेरेर (wrap) त्यसको व्यवहार विस्तार वा परिमार्जन गर्ने callable", "CSS नियम", "SQL तालिका", "हार्डवेयर पोर्ट"],
    "answerIndex": 0,
    "explanation": "Decorator ले मूल function को logic नबिगार्दै logging, auth, timing वा caching जस्ता कार्य थप्न सक्छ।"
  },
  {
    "id": "cs-266",
    "question": "Assembly मा 'stack frame' (base pointer / frame pointer) किन उपयोगी हुन्छ?",
    "options": ["Function का local variables, parameters र return ठेगाना व्यवस्थित रूपमा पहुँच गर्न", "मनिटर उज्यालो पार्न", "Wi-Fi जोड्न", "RAM खाली गर्न"],
    "answerIndex": 0,
    "explanation": "Stack frame ले nested calls र local variables को offset स्पष्ट र सुरक्षित राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-267",
    "question": "Laptop मा 'SODIMM' र 'LPDDR soldered' RAM बीचको एक व्यावहारिक भिन्नता के हो?",
    "options": ["SODIMM सामान्यतः replaceable/upgradeable slot हो; soldered RAM motherboard मा स्थायी जोडिएको हुन्छ", "Soldered RAM मा power चाहिँदैन", "SODIMM disk हो", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "SODIMM module बदल्न/थप्न सजिलो हुन्छ भने soldered RAM पातलो डिजाइन र कम power/latency का लागि जोडिन्छ।"
  },
  {
    "id": "cs-268",
    "question": "Linux मा `tar -czf archive.tar.gz folder/` कमान्डमा `-c`, `-z`, `-f` को अर्थ के हो?",
    "options": ["`-c` create, `-z` gzip compress, `-f` file नाम तोक्ने", "`-c` copy, `-z` zip, `-f` force delete", "`-c` check, `-z` zero, `-f` format", "`-c` count, `-z` zoom, `-f` find"],
    "answerIndex": 0,
    "explanation": "`tar` ले files/directories मिलाएर archive बनाउँछ र `-z` ले gzip मार्फत compress गर्छ।"
  },
  {
    "id": "cs-269",
    "question": "Bash मा `2>&1` redirection ले के गर्छ?",
    "options": ["Standard error (fd 2) लाई standard output (fd 1) मा पठाउँछ", "फाइल मेटाउँछ", "इन्टरनेट बन्द गर्छ", "CPU रोक्छ"],
    "answerIndex": 0,
    "explanation": "Stderr (`2`) लाई stdout (`1`) सँगै एउटै log file वा pipe मा पठाउन `2>&1` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-270",
    "question": "Monotonic stack डेटा संरचना सामान्यतः कुन समस्यामा छिटो समाधान दिन्छ?",
    "options": ["Next greater/smaller element (जस्तै histogram rectangle) O(n) मा निकाल्न", "Matrix inverse", "DNS lookup", "AES encryption"],
    "answerIndex": 0,
    "explanation": "Stack भित्रका तत्वलाई increasing वा decreasing क्रममा राख्दा प्रत्येक तत्व एकपटक push/pop भई O(n) समय लाग्छ।"
  },
  {
    "id": "cs-271",
    "question": "Linux kernel मा 'module' (`lsmod`, `modprobe`) को मुख्य फाइदा के हो?",
    "options": ["पूरै kernel पुनः compile नगरी आवश्यकताअनुसार driver/feature load वा unload गर्न सकिने", "RAM हटाउने", "SQL चलाउने", "स्क्रिन उल्टाउने"],
    "answerIndex": 0,
    "explanation": "Kernel modules ले runtime मा kernel क्षमता विस्तार गर्न र नचाहिँदा हटाउन सजिलो बनाउँछन्।"
  },
  {
    "id": "cs-272",
    "question": "Mobile chipset मा 'UFS' (Universal Flash Storage) सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Smartphone को non-volatile internal storage (full-duplex छिटो read/write)", "CPU cooling fan", "SIM tray", "Earphone jack"],
    "answerIndex": 0,
    "explanation": "UFS ले पुरानो eMMC को तुलनामा उच्च गति र command queueing दिई app load र storage I/O सुधार गर्छ।"
  },
  {
    "id": "cs-273",
    "question": "ARM आर्किटेक्चरमा 'exception levels' (जस्तै EL0, EL1, EL2, EL3) ले के बुझाउँछ?",
    "options": ["Privilege र isolation तहहरू (application, OS kernel, hypervisor, secure monitor)", "स्क्रिनको brightness तह", "ब्याट्रीको प्रतिशत", "फाइलको आकार"],
    "answerIndex": 0,
    "explanation": "ARMv8/v9 को exception levels ले user apps, kernel र virtualization/security बीच स्पष्ट सुरक्षा सीमा दिन्छ।"
  },
  {
    "id": "cs-274",
    "question": "C भाषामा `typedef` र `#define` macro बीचको एक महत्त्वपूर्ण भिन्नता के हो?",
    "options": ["`typedef` compiler ले बुझ्ने type alias हो; `#define` preprocessor text substitution हो", "`#define` ले memory allocate गर्छ", "`typedef` ले loop चलाउँछ", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "`typedef` ले type सुरक्षा र pointer syntax मा स्पष्टता दिन्छ, जबकि `#define` macro ले literal text प्रतिस्थापन गर्छ।"
  },
  {
    "id": "cs-275",
    "question": "C++ मा 'template' को मुख्य उद्देश्य के हो?",
    "options": ["Generic programming (फरक data types मा एउटै type-safe code पुनःप्रयोग)", "हार्डडिस्क मेटाउने", "नेटवर्क काट्ने", "मनिटर अफ गर्ने"],
    "answerIndex": 0,
    "explanation": "Function र class templates ले compile समयमा आवश्यक प्रकारअनुसार कोड उत्पादन गर्छन्।"
  },
  {
    "id": "cs-276",
    "question": "Java मा `equals()` र `hashCode()` सँगसँगै किन override गरिन्छ?",
    "options": ["`HashMap`/`HashSet` जस्ता hash-based collections मा समान मान भएका वस्तु सही भेटिन", "कोड छिटो कम्पाइल हुन", "RAM खाली गर्न", "स्क्रीन रङ फेर्न"],
    "answerIndex": 0,
    "explanation": "`a.equals(b)` true भए `a.hashCode() == b.hashCode()` हुनुपर्ने नियम पालना नहुँदा hash collection मा त्रुटि आउन सक्छ।"
  },
  {
    "id": "cs-277",
    "question": "Python मा `enumerate(iterable)` ले के दिन्छ?",
    "options": ["(index, item) जोडीहरूको iterator", "सूचीको औसत", "फाइलको नाम", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "Loop मा index counter छुट्टै राख्न नपराई `(0, val0), (1, val1)...` पाउन `enumerate` प्रयोग हुन्छ।"
  },
  {
    "id": "cs-278",
    "question": "Assembly मा 'NOP' (No Operation) instruction कहिलेकाहीँ किन देखिन्छ?",
    "options": ["Alignment, timing/delay वा instruction patching/debugging सन्दर्भमा", "कम्प्युटर बन्द गर्न", "डेटाबेस डिलिट गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "`NOP` ले register/memory नबदली एक cycle वा स्थान ओगट्ने काम गर्छ।"
  },
  {
    "id": "cs-279",
    "question": "Laptop मा 'Li-ion / Li-Po battery' को स्वास्थ्य जोगाउन कुन व्यवहार सामान्यतः सहयोगी हुन्छ?",
    "options": ["अत्यधिक ताप (overheating) र लामो समय १००% वा ०% मा अड्किनबाट जोगाउने (चार्ज सीमा सुविधा भए प्रयोग गर्ने)", "ब्याट्री तताउने", "पानीमा राख्ने", "फर्म्याट गर्ने"],
    "answerIndex": 0,
    "explanation": "उच्च ताप र extreme charge states ले lithium-ion cell को capacity degradation छिटो बनाउन सक्छ।"
  },
  {
    "id": "cs-280",
    "question": "Linux मा `systemctl status <service>` कमान्डले के देखाउँछ?",
    "options": ["systemd सेवाको active/inactive अवस्था, PID, memory र हालका logs", "Git branch सूची", "HTML source", "SQL rows"],
    "answerIndex": 0,
    "explanation": "`systemctl status` बाट सेवा चलिरहेको छ कि छैन, त्रुटि आए कि छैन र recent log lines के छन् भन्ने थाहा हुन्छ।"
  },
  {
    "id": "cs-281",
    "question": "Bash मा `trap 'cleanup' EXIT` ले के काम गर्छ?",
    "options": ["Script exit हुँदा (सामान्य वा त्रुटिमा) `cleanup` function चलाएर अस्थायी फाइल आदि सफा गर्छ", "इन्टरनेट काट्छ", "कम्प्युटर रिस्टार्ट गर्छ", "RAM बढाउँछ"],
    "answerIndex": 0,
    "explanation": "`trap` ले signal वा `EXIT` घटनामा cleanup handler चलाउन सजिलो बनाउँछ।"
  },
  {
    "id": "cs-282",
    "question": "Rolling hash (जस्तै Rabin–Karp एल्गोरिदममा) किन प्रयोग गरिन्छ?",
    "options": ["Sliding window मा substring को hash O(1) मा अद्यावधिक गरी छिटो pattern खोज्न", "Sorting गर्न", "DHCP दिन", "ZIP खोल्न"],
    "answerIndex": 0,
    "explanation": "अघिल्लो अक्षर हटाई नयाँ अक्षर जोड्दा पूरै substring पुनः hash नगरी छिटो जाँच्न सकिन्छ।"
  },
  {
    "id": "cs-283",
    "question": "OS मा 'copy-on-write (COW)' को एक मुख्य फाइदा के हो?",
    "options": ["डेटा नबदलिएसम्म प्रतिलिपि (जस्तै `fork()` पछि) ढिला गरी मेमोरी र समय जोगाउने", "सधैँ दुई गुणा RAM लिने", "डिस्क मेटाउने", "कीबोर्ड बन्द गर्ने"],
    "answerIndex": 0,
    "explanation": "Parent र child ले सुरुमा एउटै physical pages साझा गर्छन् र लेख्न खोज्दा मात्र छुट्टै page बनाइन्छ।"
  },
  {
    "id": "cs-284",
    "question": "CPU cache मा 'cache hit' र 'cache miss' बीचको फरक के हो?",
    "options": ["चाहिएको डेटा cache मा भेटिए hit; नभई तलको cache/RAM बाट ल्याउनुपरे miss", "Miss मा CPU छिटो हुन्छ", "Hit मा डेटा हराउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Cache hit मा कम latency मा डेटा पाइन्छ भने miss हुँदा stall र बढी latency आउन सक्छ।"
  },
  {
    "id": "cs-285",
    "question": "x86-64 मा 'syscall' instruction को मुख्य उद्देश्य के हो?",
    "options": ["User space बाट fast/controlled रूपमा kernel system call प्रवेश गर्ने", "स्क्रिन सफा गर्ने", "प्रिन्ट गर्ने", "ब्याट्री चार्ज गर्ने"],
    "answerIndex": 0,
    "explanation": "64-bit x86 मा `syscall` ले privilege transition गरी kernel service handler मा पुर्‍याउँछ।"
  },
  {
    "id": "cs-286",
    "question": "C भाषामा `restrict` pointer qualifier ले compiler लाई के जानकारी दिन्छ?",
    "options": ["त्यो pointer मार्फत पहुँच हुने memory मा अन्य alias pointer बाट लेखाइ हुँदैन भन्ने संकेत", "Pointer constant हुन्छ", "Pointer void हुन्छ", "Pointer NULL हुन्छ"],
    "answerIndex": 0,
    "explanation": "Aliasing नहुने जानकारीले compiler लाई pointer loads/stores राम्रोसँग optimize गर्न सघाउँछ।"
  },
  {
    "id": "cs-287",
    "question": "C++ मा 'diamond problem' सामान्यतः कुन अवस्थामा देखिन्छ?",
    "options": ["Multiple inheritance मा एउटै base class दुई बाटोबाट derived class मा आउँदा (जसलाई `virtual` inheritance ले सुधार्छ)", "Single loop मा", "Switch case मा", "Comment लेख्दा"],
    "answerIndex": 0,
    "explanation": "Base class लाई `virtual` inherit गर्दा साझा subobject को ambiguity कम हुन्छ।"
  },
  {
    "id": "cs-288",
    "question": "Java मा `checked exception` र `unchecked exception` (`RuntimeException`) बीचको फरक के हो?",
    "options": ["Checked exception मा compile-time मा catch वा throws घोषणा आवश्यक; unchecked मा अनिवार्य हुँदैन", "Unchecked exception मा error हुँदैन", "Checked केवल network हो", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Java compiler ले checked exceptions ह्यान्डल वा declare भएको छ कि छैन भनेर जाँच गर्छ।"
  },
  {
    "id": "cs-289",
    "question": "Python मा `set` डेटा संरचनाको एक प्रमुख गुण के हो?",
    "options": ["Unique तत्वहरूको संग्रह र औसत O(1) membership (`in`) जाँच", "क्रमबद्ध duplicate सूची", "SQL तालिका", "हार्डवेयर ड्राइभर"],
    "answerIndex": 0,
    "explanation": "Hash-based `set` ले दोहोरिएका तत्व हटाउँछ र membership परीक्षण छिटो बनाउँछ।"
  },
  {
    "id": "cs-290",
    "question": "Assembly मा 'addressing mode' (जस्तै immediate, direct, register, indirect) ले के निर्धारण गर्छ?",
    "options": ["Instruction को operand कहाँ छ वा कसरी प्रभावकारी ठेगाना गणना गरिन्छ", "मनिटरको आकार", "फाइलको नाम", "इमेल ठेगाना"],
    "answerIndex": 0,
    "explanation": "Addressing mode ले constant value, register, सीधा memory ठेगाना वा register-indirect ठेगाना प्रयोग गर्ने तरिका तोक्छ।"
  },
  {
    "id": "cs-291",
    "question": "Laptop मा 'MUX switch' वा GPU switching को मुख्य फाइदा के हो?",
    "options": ["आवश्यकताअनुसार integrated GPU (battery बचत) वा discrete GPU (gaming/3D प्रदर्शन) छनोट गर्न सघाउने", "RAM मेटाउने", "कीबोर्ड हटाउने", "BIOS लक गर्ने"],
    "answerIndex": 0,
    "explanation": "Discrete GPU बाट सीधा display मा जोड्ने वा iGPU मा स्विच गर्ने सुविधाले battery र frame performance मिलाउँछ।"
  },
  {
    "id": "cs-292",
    "question": "Linux मा `rsync` tool सामान्यतः `cp` भन्दा किन रुचाइन्छ?",
    "options": ["Delta transfer (परिवर्तित भाग मात्र) र permissions/symlinks/resume सहित नेटवर्क/स्थानीय sync गर्न", "भिडियो एडिट गर्न", "SQL बनाउन", "IP दिन"],
    "answerIndex": 0,
    "explanation": "`rsync` ले ठूला directories वा remote backups मा नबदलिएका फाइल/भाग नपठाई समय र ब्यान्डविथ जोगाउँछ।"
  },
  {
    "id": "cs-293",
    "question": "Bash मा `&&` र `||` operators बीचको क्रमबद्ध व्यवहार के हो?",
    "options": ["`cmd1 && cmd2` मा `cmd1` सफल (0) भए मात्र `cmd2` चल्छ; `cmd1 || cmd2` मा `cmd1` फेल भए मात्र `cmd2` चल्छ", "दुवै सधैँ सँगै चल्छन्", "`||` मा error आउँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Short-circuit logic अनुसार `&&` ले सफलतामा र `||` ले असफलतामा अर्को command चलाउँछ।"
  },
  {
    "id": "cs-294",
    "question": "Trie मा सबै शब्दहरूको कुल लम्बाइ `L` हुँदा शब्द खोज्ने (search) समय जटिलता सामान्यतः कति हुन्छ?",
    "options": ["O(m), जहाँ m खोजिने शब्दको लम्बाइ हो", "O(n!)", "O(2^m)", "O(1) सधैँ"],
    "answerIndex": 0,
    "explanation": "Trie मा खोज समय शब्दका अक्षर संख्या `m` मा निर्भर गर्छ, शब्दकोशका कुल शब्द `n` मा होइन।"
  },
  {
    "id": "cs-295",
    "question": "OS मा 'priority scheduling' सँगै 'preemptive' हुँदा के हुन्छ?",
    "options": ["नयाँ उच्च-priority प्रक्रिया आए चलिरहेको कम-priority प्रक्रिया रोकेर त्यसलाई CPU दिइन्छ", "प्रक्रिया कहिल्यै रोकिँदैन", "RAM खाली हुन्छ", "डिस्क फर्म्याट हुन्छ"],
    "answerIndex": 0,
    "explanation": "Preemptive priority scheduling ले उच्च प्राथमिकताको कार्यलाई तुरुन्त प्रतिक्रिया दिन सघाउँछ।"
  },
  {
    "id": "cs-296",
    "question": "Mobile chipset मा 'DSP' (Digital Signal Processor) सामान्यतः केमा प्रयोग हुन्छ?",
    "options": ["Audio/voice processing, sensors र continuous signal filtering कम power मा गर्न", "सिम कार्ड काट्न", "स्क्रीन तताउन", "फाइल नाम फेर्न"],
    "answerIndex": 0,
    "explanation": "DSP ले अडियो, noise cancellation, always-on sensors आदिमा दक्ष signal math गर्छ।"
  },
  {
    "id": "cs-297",
    "question": "ARM64 मा function call गर्दा सामान्यतः arguments र return value कहाँ राखिन्छन् (AAPCS64)?",
    "options": ["सुरुका arguments `x0`–`x7` registers मा र return value प्रायः `x0` मा", "मनिटरमा", "हार्डडिस्कमा", "कीबोर्डमा"],
    "answerIndex": 0,
    "explanation": "AAPCS64 calling convention अनुसार `x0`–`x7` registers बाट छिटो arguments पास हुन्छन् र `x0` मा परिणाम फर्किन्छ।"
  },
  {
    "id": "cs-298",
    "question": "C भाषामा `enum` (enumeration) मुख्यतः किन प्रयोग गरिन्छ?",
    "options": ["सम्बन्धित integer constants लाई पढ्न सजिलो नाम दिन", "फाइल कम्प्रेस गर्न", "नेटवर्क routing गर्न", "स्क्रिन उल्टाउन"],
    "answerIndex": 0,
    "explanation": "`enum` ले magic numbers को सट्टा अर्थपूर्ण symbolic names प्रयोग गर्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-299",
    "question": "C++ मा `std::vector` को capacity र size बीचको भिन्नता के हो?",
    "options": ["`size()` हाल रहेका तत्व सङ्ख्या हो; `capacity()` reallocation बिना अटाउन सक्ने कुल तत्व क्षमता हो", "दुवै सधैँ बराबर हुन्छन्", "`capacity()` disk आकार हो", "`size()` byte होइन"],
    "answerIndex": 0,
    "explanation": "`vector` भरिएपछि capacity बढ्दा नयाँ buffer allocate भई तत्व सारिन सक्छन्।"
  },
  {
    "id": "cs-300",
    "question": "Java मा `garbage collector` ले कुन heap वस्तुहरूलाई सुरक्षित (reachable) मान्छ?",
    "options": ["GC roots (जस्तै active threads, stack references, static fields) बाट पुग्न सकिने वस्तुहरू", "सबै पुराना वस्तुहरू", "फाइलभित्रका strings", "नेटवर्क packets"],
    "answerIndex": 0,
    "explanation": "Reachability graph बाट पुग्न नसकिने (unreachable) वस्तुहरू garbage collection का लागि योग्य मानिन्छन्।"
  },

  {
    "id": "cs-301",
    "question": "Linux मा `ps aux` कमान्डमा `STAT` स्तम्भको `Z` अक्षरले के जनाउँछ?",
    "options": ["Zombie process", "Zero memory", "Zoned disk", "Zip daemon"],
    "answerIndex": 0,
    "explanation": "`ps` को `STAT` कोडमा `Z` ले defunct/zombie प्रक्रिया जनाउँछ जुन समाप्त भए पनि parent ले exit status उठाउन बाँकी हुन्छ।"
  },
  {
    "id": "cs-302",
    "question": "Python मा `*args` र `**kwargs` ले function परिभाषामा के सम्भव बनाउँछन्?",
    "options": ["निश्चित एक integer मात्र", "फरक सङ्ख्याका positional (`*args`) र keyword (`**kwargs`) arguments", "केवल file path", "केवल SQL string"],
    "answerIndex": 1,
    "explanation": "`*args` ले अतिरिक्त positional मान tuple मा र `**kwargs` ले named arguments dict मा समेट्छ।"
  },
  {
    "id": "cs-303",
    "question": "C भाषामा `struct` र `union` बीचको एक आधारभूत भिन्नता के हो?",
    "options": ["`union` मा RAM हुँदैन", "`struct` का सदस्यको छुट्टै स्थान; `union` का सदस्यले एउटै memory साझा गर्छन्", "`union` मा integer हुँदैन", "कुनै भिन्नता छैन"],
    "answerIndex": 1,
    "explanation": "`struct` को आकार सबै सदस्यको कुल/aligned योग वरिपरि हुन्छ भने `union` को आकार सबैभन्दा ठूलो सदस्यको आकारमा निर्भर गर्छ।"
  },
  {
    "id": "cs-304",
    "question": "C++ मा `std::map` (`std::set`) र `std::unordered_map` (`std::unordered_set`) बीचको मुख्य फरक के हो?",
    "options": ["दुवैमा sort हुँदैन", "`std::map` sorted tree मा आधारित; `std::unordered_map` hash table मा आधारित", "`std::unordered_map` disk मा चल्छ", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "`std::map` ले प्रायः red-black tree बाट O(log n) र sorted order दिन्छ भने `std::unordered_map` ले औसत O(1) hash lookup दिन्छ।"
  },
  {
    "id": "cs-305",
    "question": "Java मा `volatile` field ले multi-threaded कोडमा के सुनिश्चित गर्न मद्दत गर्छ?",
    "options": ["मेमोरी चुहावट रोक्छ", "अन्य threads ले सो variable को ताजा मान देखून् (visibility) र reordering सीमित होस्", "स्क्रिन चम्काउँछ", "SQL छिटो चलाउँछ"],
    "answerIndex": 1,
    "explanation": "Java को `volatile` ले thread-local cache बाट पुरानो मान पढ्ने समस्या कम गरी happens-before visibility दिन्छ।"
  },
  {
    "id": "cs-306",
    "question": "Assembly मा `PUSH` र `POP` instructions सामान्यतः कुन डेटा संरचनासँग काम गर्छन्?",
    "options": ["Queue", "Stack", "B-tree", "Trie"],
    "answerIndex": 1,
    "explanation": "`PUSH` ले stack pointer घटाई/सारी डेटा राख्छ र `POP` ले शीर्षबाट डेटा निकालेर stack pointer सार्छ।"
  },
  {
    "id": "cs-307",
    "question": "CPU मा 'L1 cache' लाई सामान्यतः कुन दुई भागमा बाँडिएको देखिन्छ?",
    "options": ["RAM र ROM", "Instruction cache (L1i) र Data cache (L1d)", "SSD र HDD", "GPU र NPU"],
    "answerIndex": 1,
    "explanation": "Harvard/split L1 संरचनामा instructions र data का छुट्टाछुट्टै caches हुँदा fetch र load/store एकसाथ छिटो हुन्छन्।"
  },
  {
    "id": "cs-308",
    "question": "Laptop मा 'OLED' र 'IPS LCD' display प्यानल बीचको एक प्रमुख भिन्नता के हो?",
    "options": ["OLED मा sound card हुन्छ", "OLED मा प्रत्येक pixel स्वयं प्रकाश दिन्छ (गहिरो कालो); IPS मा backlight प्यानल हुन्छ", "IPS मा रंग हुँदैन", "कुनै भिन्नता छैन"],
    "answerIndex": 1,
    "explanation": "OLED ले अँध्यारो दृश्यमा pixels पूर्ण रूपमा निभाउन सक्ने भएकाले contrast उच्च हुन्छ।"
  },
  {
    "id": "cs-309",
    "question": "Mobile chipset मा '5G mmWave' र 'Sub-6 GHz' बीचको व्यावहारिक सन्तुलन के हो?",
    "options": ["Sub-6 GHz मा तार चाहिन्छ", "mmWave मा अत्यधिक उच्च गति तर छोटो दायरा/अवरोधमा कमजोर; Sub-6 GHz मा फराकिलो कभरेज", "mmWave मा wifi चल्दैन", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "उच्च आवृत्तिको mmWave ले उच्च throughput दिन्छ तर पर्खाल/दूरीमा छिटो क्षीण हुन्छ।"
  },
  {
    "id": "cs-310",
    "question": "Bash मा `mktemp -d` कमान्डले के गर्छ?",
    "options": ["फाइल डिलिट गर्छ", "सुरक्षित रूपमा अद्वितीय अस्थायी directory (temp folder) बनाउँछ", "नेटवर्क ping गर्छ", "CPU overclock गर्छ"],
    "answerIndex": 1,
    "explanation": "`mktemp -d` ले नाम नजुध्ने गरी अस्थायी कामका लागि छुट्टै temp directory सिर्जना गर्छ।"
  },
  {
    "id": "cs-311",
    "question": "Linux मा `awk` tool मुख्यतः कुन कार्यका लागि चिनिन्छ?",
    "options": ["Text/column/field प्रशोधन र pattern-action रिपोर्टिङ", "GPU driver compile गर्न", "BIOS password reset गर्न", "SSD partition बनाउन"],
    "answerIndex": 0,
    "explanation": "`awk` ले लाइनहरूलाई field separator अनुसार स्तम्भ (columns) मा बाँडी छिटो गणना र छनोट गर्न सहज बनाउँछ।"
  },
  {
    "id": "cs-312",
    "question": "Graph मा 'Cycle detection' गर्न undirected graph मा DFS गर्दा कुन अवस्था महत्वपूर्ण हुन्छ?",
    "options": ["Visited छिमेकी भेटिए तर त्यो सिधा `parent` node नभए cycle हुन्छ", "सबै edge weight 1 भए मात्र", "Queue खाली हुँदा मात्र", "कुनै जाँच नचाहिने"],
    "answerIndex": 0,
    "explanation": "Undirected graph मा फर्किने बाटो parent तर्फको edge हो; त्योबाहेक अर्को visited vertex भेटिए cycle मानिन्छ।"
  },
  {
    "id": "cs-313",
    "question": "OS मा 'demand paging' को मुख्य अवधारणा के हो?",
    "options": ["प्रोग्राम सुरु हुँदा आवश्यक नपरेसम्म सबै pages RAM मा नल्याई चाहिएका page मात्र लोड गर्ने", "सबै disk एकैपटक RAM मा सार्ने", "Swap हटाउने", "Cache बन्द गर्ने"],
    "answerIndex": 0,
    "explanation": "Demand paging ले सुरुवाती लोड समय र अनावश्यक RAM प्रयोग घटाउँछ।"
  },
  {
    "id": "cs-314",
    "question": "Linux kernel मा 'RCU' (Read-Copy-Update) synchronization किन प्रयोग गरिन्छ?",
    "options": ["धेरै readers हुँदा lock overhead बिना छिटो पढ्न र अपडेटमा सुरक्षित प्रतिस्थापन गर्न", "फाइल नाम बदल्न", "मनिटर रङ थप्न", "USB disconnect गर्न"],
    "answerIndex": 0,
    "explanation": "RCU ले read-heavy kernel डेटा संरचनामा reader lock को झन्झट कम गरी उच्च scalability दिन्छ।"
  },
  {
    "id": "cs-315",
    "question": "x86-64 मा 'rip-relative addressing' (instruction pointer relative) को एक फाइदा के हो?",
    "options": ["Position-Independent Code (PIC) / shared libraries सजिलो र छिटो बन्छ", "RAM नचाहिने", "Keyboard नचाहिने", "Loop नचल्ने"],
    "answerIndex": 0,
    "explanation": "हालको `RIP` सापेक्ष ठेगाना प्रयोग गर्दा shared library जुनसुकै base address मा load भए पनि कोड सजिलै चल्छ।"
  },
  {
    "id": "cs-316",
    "question": "C भाषामा `fprintf` र `sprintf` बीचको मुख्य फरक के हो?",
    "options": ["`fprintf` ले FILE stream मा लेख्छ; `sprintf` (वा सुरक्षित `snprintf`) ले char buffer/string मा लेख्छ", "`sprintf` ले disk मा लेख्छ", "`fprintf` ले int मात्र लिन्छ", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "`fprintf(stream, ...)` ले फाइल/stdout/stderr मा र `snprintf(buf, size, ...)` ले सीमित आकारको string मा लेख्छ।"
  },
  {
    "id": "cs-317",
    "question": "C++ मा `constexpr` keyword को मुख्य उद्देश्य के हो?",
    "options": ["Expression वा function लाई compile समयमै (सकेसम्म) मूल्याङ्कन गर्न योग्य बनाउने", "फाइल मेटाउने", "नेटवर्क काट्ने", "स्क्रिन अफ गर्ने"],
    "answerIndex": 0,
    "explanation": "`constexpr` ले compile-time computation र constant expression आवश्यक ठाउँमा मान प्रयोग गर्न सघाउँछ।"
  },
  {
    "id": "cs-318",
    "question": "Java मा `synchronized` method वा block ले के गर्छ?",
    "options": ["सम्बन्धित monitor lock लिई एक समयमा एक thread मात्र सो critical section मा प्रवेश गर्न दिन्छ", "थप RAM दिन्छ", "Class डिलिट गर्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 0,
    "explanation": "`synchronized` ले साझा mutable डेटामा race condition रोक्न mutual exclusion दिन्छ।"
  },
  {
    "id": "cs-319",
    "question": "Python मा `deepcopy` र `copy` (shallow copy) बीचको मुख्य फरक के हो?",
    "options": ["`deepcopy` ले भित्री nested वस्तुहरू पनि छुट्टै प्रतिलिपि बनाउँछ; shallow copy ले भित्री reference साझा गर्छ", "Shallow copy ले disk मा लेख्छ", "`deepcopy` ले string मेटाउँछ", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "List भित्र अर्को list हुँदा shallow copy मा भित्री list बदल्दा मूलमा असर पर्न सक्छ; `deepcopy` ले छुट्टै प्रतिलिपि बनाउँछ।"
  },
  {
    "id": "cs-320",
    "question": "Assembly मा 'calling convention' (जस्तै System V AMD64 ABI) ले के निर्धारण गर्छ?",
    "options": ["कुन registers मा arguments/return दिइन्छ, कुन callee-saved/caller-saved हुन्, र stack कसरी मिलाइन्छ", "स्क्रिनको रङ", "कीबोर्डको लेआउट", "ब्याट्रीको क्षमता"],
    "answerIndex": 0,
    "explanation": "फरक compiler वा assembly कोडबीच सुरक्षित function calls हुन calling convention मिल्नुपर्छ।"
  },
  {
    "id": "cs-321",
    "question": "Laptop मा 'PCIe lanes' को भूमिका के हो?",
    "options": ["CPU र NVMe SSD, discrete GPU, Wi-Fi/Thunderbolt जस्ता उच्च-गति उपकरणबीच सीधा point-to-point डेटा मार्ग", "स्क्रिन सफा गर्ने", "ब्याट्री चिसो पार्ने", "माउस क्लिक गर्ने"],
    "answerIndex": 0,
    "explanation": "PCIe lanes ले peripheral उपकरणहरूलाई उच्च ब्यान्डविथ र कम latency मा प्रणालीसँग जोड्छन्।"
  },
  {
    "id": "cs-322",
    "question": "Linux मा `df -h` कमान्डले के देखाउँछ?",
    "options": ["Mounted filesystems को कुल, प्रयोग र खाली disk space मानव-पठनीय एकाइमा", "चलिरहेका Python threads", "Git log", "DNS cache"],
    "answerIndex": 0,
    "explanation": "`df -h` (disk free, human-readable) ले partition/mount अनुसार storage बाँकी कति छ देखाउँछ।"
  },
  {
    "id": "cs-323",
    "question": "Bash मा `read -r line` मा `-r` flag किन प्रायः प्रयोग गरिन्छ?",
    "options": ["Backslash (`\\`) लाई escape character नमानी जस्ताको तस्तै पढ्न", "लाइन मेटाउन", "फाइल zip गर्न", "PID देखाउन"],
    "answerIndex": 0,
    "explanation": "`-r` बिना `read` ले अन्त्य वा बीचका backslash लाई विशेष अर्थ दिई परिवर्तन गर्न सक्छ।"
  },
  {
    "id": "cs-324",
    "question": "Sliding window प्रविधि सामान्यतः कुन समस्यामा समय जटिलता घटाउन प्रयोग हुन्छ?",
    "options": ["Contiguous subarray/substring मा अधिकतम/न्यूनतम वा शर्त मिल्ने सञ्झ्याल O(n) मा निकाल्न", "Matrix determinant", "RSA key generation", "Disk partition"],
    "answerIndex": 0,
    "explanation": "सञ्झ्यालको बायाँ र दायाँ किनारा सार्दै जाँदा हरेक पटक सुरुदेखि गणना नगरी O(n) समयमा उत्तर निकाल्न सकिन्छ।"
  },
  {
    "id": "cs-325",
    "question": "OS मा 'Banker's algorithm' मुख्यतः कुन कार्यसँग सम्बन्धित छ?",
    "options": ["Deadlock avoidance (सुरक्षित resource allocation अवस्था जाँच्ने)", "Page compression", "Audio equalizer", "Font rendering"],
    "answerIndex": 0,
    "explanation": "अधिकतम माग र उपलब्ध स्रोत हेरेर सुरक्षित क्रम (safe sequence) छ कि छैन जाँच्न Banker's algorithm प्रयोग हुन्छ।"
  },
  {
    "id": "cs-326",
    "question": "Mobile chipset मा 'GPU' र 'CPU' बीचको एक मुख्य फरक के हो?",
    "options": ["GPU मा धेरै cores बाट समानान्तर graphics/tensor गणना; CPU मा कम तर छिटा general-purpose cores", "CPU मा registers हुँदैनन्", "GPU ले OS चलाउँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "CPU ले विविध sequential/control-heavy कार्य छिटो गर्छ भने GPU ले हजारौँ parallel threads बाट rendering/compute गर्छ।"
  },
  {
    "id": "cs-327",
    "question": "ARM64 मा 'load-store architecture' भन्नाले के बुझिन्छ?",
    "options": ["Arithmetic/logic instructions ले सिधै memory मा काम नगरी `LDR`/`STR` बाट registers मार्फत मात्र काम गर्ने", "सबै डेटा disk मा राख्ने", "RAM नचाहिने", "Keyboard मात्र प्रयोग गर्ने"],
    "answerIndex": 0,
    "explanation": "Load-store RISC मोडेलमा डेटा registers मा लोड गरी गणना गरिन्छ र आवश्यकताअनुसार store गरिन्छ।"
  },
  {
    "id": "cs-328",
    "question": "C भाषामा `argc` र `argv` `main` function मा के जनाउँछन्?",
    "options": ["`argc` command-line argument सङ्ख्या र `argv` ती arguments को strings array", "`argc` फाइल आकार र `argv` पासवर्ड", "`argc` PID र `argv` port", "`argc` राम र `argv` डिस्क"],
    "answerIndex": 0,
    "explanation": "प्रोग्राम चलाउँदा दिइएका command-line arguments को गन्ती `argc` र तिनका strings `argv` मा आउँछन्।"
  },
  {
    "id": "cs-329",
    "question": "C++ मा 'namespace' किन प्रयोग गरिन्छ?",
    "options": ["ठूला वा बहु-लाइब्रेरी परियोजनामा नाम जुध्ने (name collision) समस्या रोक्न", "Loop छिटो चलाउन", "RAM खाली गर्न", "मनिटर बन्द गर्न"],
    "answerIndex": 0,
    "explanation": "`namespace` ले identifiers लाई छुट्टै दायरामा राखेर एउटै नामका function/class बीच द्वन्द्व घटाउँछ।"
  },
  {
    "id": "cs-330",
    "question": "Java मा `StringBuilder` सामान्यतः `String` भन्दा कुन अवस्थामा उपयोगी हुन्छ?",
    "options": ["Loop भित्र बारम्बार string जोड्दा/बदल्दा अनावश्यक intermediate objects घटाउन", "सधैँ static integer राख्न", "फाइल डिलिट गर्न", "नेटवर्क ping गर्न"],
    "answerIndex": 0,
    "explanation": "`String` immutable भएकाले बारम्बार concatenation गर्दा धेरै प्रतिलिपि बन्न सक्छन्; `StringBuilder` mutable buffer प्रयोग गर्छ।"
  },
  {
    "id": "cs-331",
    "question": "Python मा tuple र list बीचको एक आधारभूत भिन्नता के हो?",
    "options": ["Tuple immutable (सृजनापछि तत्व बदल्न/थप्न नमिल्ने) हुन्छ; list mutable हुन्छ", "List मा संख्या हुँदैन", "Tuple मा loop चल्दैन", "कुनै भिन्नता छैन"],
    "answerIndex": 0,
    "explanation": "Tuple नबदलिने भएकाले hashable तत्व भए dict key वा set मा पनि प्रयोग गर्न सकिन्छ।"
  },
  {
    "id": "cs-332",
    "question": "Assembly मा 'label' (जस्तै `loop_start:`) ले के काम गर्छ?",
    "options": ["कोड वा डेटाको कुनै ठेगानालाई पढ्न सजिलो प्रतीकात्मक नाम दिन्छ", "हार्डडिस्क सफा गर्छ", "Wi-Fi काट्छ", "स्क्रिन उल्टाउँछ"],
    "answerIndex": 0,
    "explanation": "Assembler ले label लाई वास्तविक memory address/offset मा रूपान्तरण गरी jump वा data reference सजिलो बनाउँछ।"
  },
  {
    "id": "cs-333",
    "question": "Laptop मा 'TPM' (Trusted Platform Module) चिप मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Hardware-backed cryptographic keys, secure boot/bitlocker/disk encryption समर्थन", "मनिटर उज्यालो पार्न", "अडियो रेकर्ड गर्न", "फोटो कम्प्रेस गर्न"],
    "answerIndex": 0,
    "explanation": "TPM ले encryption keys र प्रणाली अखण्डता मापन सुरक्षित हार्डवेयर सीमामा राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-334",
    "question": "Linux मा `du -sh <dir>` कमान्डले के देखाउँछ?",
    "options": ["तोकिएको directory र त्यसभित्रका फाइलले लिएको कुल disk usage संक्षिप्त रूपमा", "खुला TCP ports", "CPU temperature", "Running kernel version"],
    "answerIndex": 0,
    "explanation": "`du -sh` (disk usage, summary, human-readable) ले कुनै folder ले कति ठाउँ ओगटेको छ देखाउँछ।"
  },
  {
    "id": "cs-335",
    "question": "Bash मा `sed` tool सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Stream editor बाट पाठमा खोज/प्रतिस्थापन (substitution), लाइन छनोट वा सम्पादन गर्न", "फाइल मेटाउन मात्र", "RAM जाँच्न", "BIOS बदल्न"],
    "answerIndex": 0,
    "explanation": "`sed` ले इनपुट स्ट्रिम वा फाइलमा pattern अनुसार text रूपान्तरण/हटाउने काम छिटो गर्छ।"
  },
  {
    "id": "cs-336",
    "question": "Two-pointer प्रविधि सामान्यतः कहाँ छिटो काम गर्छ?",
    "options": ["Sorted array मा जोडी/योग खोज्ने वा array/string मा inplace तुलना/partition गर्ने काममा", "DNS lookup मा", "SQL schema बनाउन", "मनिटर चलाउन"],
    "answerIndex": 0,
    "explanation": "दुई pointers (जस्तै सुरु र अन्त्यबाट वा fast/slow) मिलाएर चलाउँदा nested loop बाट O(n) तिर झार्न सकिन्छ।"
  },
  {
    "id": "cs-337",
    "question": "OS मा 'deadlock detection' र 'deadlock recovery' बीच के फरक छ?",
    "options": ["Detection ले चक्रीय प्रतीक्षा/अवस्था पत्ता लगाउँछ; recovery ले process abort वा resource preempt गरी फुकाउँछ", "Recovery मा RAM थपिन्छ", "Detection मा disk मेटाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Deadlock भइसकेपछि प्रणाली चलायमान राख्न detection पछि recovery उपाय (जस्तै process रोक्ने) अपनाइन्छ।"
  },
  {
    "id": "cs-338",
    "question": "Mobile SoC मा 'LPAA / Always-On' कम-पावर सेन्सर प्रशोधन किन उपयोगी हुन्छ?",
    "options": ["मुख्य CPU निदाउँदा पनि step/wake/sensor डेटा कम ब्याट्रीमा टिप्न", "स्क्रिन सधैँ उज्यालो राख्न", "चार्जर छिटो तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 0,
    "explanation": "ठूला cores नब्युँझाई सानो sensor/DSP मार्गबाट डेटा टिप्दा standby ब्याट्री जीवन बढ्छ।"
  },
  {
    "id": "cs-339",
    "question": "x86-64 मा 'Virtualization extensions' (जस्तै Intel VT-x / AMD-V) ले के सजिलो बनाउँछ?",
    "options": ["Hardware-assisted virtualization मार्फत guest OS हरू सुरक्षित र उच्च प्रदर्शनमा चलाउन", "फाइल नाम बदल्न", "कीबोर्ड सफा गर्न", "प्रिन्ट गर्न"],
    "answerIndex": 0,
    "explanation": "Hardware virtualization ले hypervisor र guest बीच privilege/memory isolation र trap/exit व्यवस्थापन प्रभावकारी बनाउँछ।"
  },
  {
    "id": "cs-340",
    "question": "C भाषामा `assert(cond)` macro मुख्यतः केका लागि प्रयोग गरिन्छ?",
    "options": ["विकास/परीक्षणमा हुनुपर्ने invariant/शर्त जाँच्न (असत्य भए सन्देशसहित abort)", "Production password राख्न", "Loop छिटो बनाउन", "RAM बढाउन"],
    "answerIndex": 0,
    "explanation": "`assert` ले programmer को धारणा/अवस्था गलत भए चाँडै bug पत्ता लगाउन सघाउँछ (`NDEBUG` मा निष्क्रिय हुन सक्छ)।"
  },
  {
    "id": "cs-341",
    "question": "C++ मा 'Rule of Three / Five' मुख्यतः केसँग सम्बन्धित छ?",
    "options": ["Raw pointer/resource व्यवस्थापन गर्ने class मा destructor, copy/move constructor र copy/move assignment को सन्तुलन", "HTML tags", "SQL indexes", "CSS grid"],
    "answerIndex": 0,
    "explanation": "आफैँ resource स्वामित्व राख्ने class मा copy/move र destructor नमिल्दा double-free वा leak हुन सक्छ।"
  },
  {
    "id": "cs-342",
    "question": "Java मा `JVM` को 'ClassLoader' को मुख्य काम के हो?",
    "options": ["आवश्यक `.class` bytecode फाइलहरू runtime मा खोज्न, लोड गर्न र लिङ्क/प्रारम्भ गर्न", "मनिटर रङ बदल्न", "फाइल मेटाउन", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "ClassLoader ले namespace isolation र dynamically classes load गर्ने सुविधा दिन्छ।"
  },
  {
    "id": "cs-343",
    "question": "Python मा `lambda` function सामान्यतः कस्तो हुन्छ?",
    "options": ["सानो एक-expression को anonymous (नाम नभएको) function", "ठूलो SQL database", "हार्डवेयर ड्राइभर", "अपरेटिङ सिस्टम"],
    "answerIndex": 0,
    "explanation": "`lambda x: x * 2` जस्ता छोटो callback वा `key=` तर्क दिन `lambda` प्रयोग हुन्छ।"
  },
  {
    "id": "cs-344",
    "question": "Assembly मा 'immediate operand' भन्नाले के बुझिन्छ?",
    "options": ["Memory वा register मा नखोजी instruction भित्रै सिधै दिइएको स्थिर मान (constant)", "हार्डडिस्क ठेगाना", "इमेल ठेगाना", "फाइलको आकार"],
    "answerIndex": 0,
    "explanation": "जस्तै `ADD EAX, 5` वा `MOV W0, #10` मा `5` वा `10` immediate constant हो।"
  },
  {
    "id": "cs-345",
    "question": "Laptop मा 'USB Power Delivery (USB PD)' ले के सुविधा दिन्छ?",
    "options": ["USB-C बाट आवश्यकताअनुसार voltage/current वार्ता गरी सुरक्षित र छिटो charging तथा power दिशा तय गर्ने", "केवल माउस चलाउने", "फाइल कम्प्रेस गर्ने", "स्क्रिन उल्टाउने"],
    "answerIndex": 0,
    "explanation": "USB PD ले फोनदेखि ल्यापटपसम्म सुरक्षित रूपमा उच्च wattage power delivery गर्न सघाउँछ।"
  },
  {
    "id": "cs-346",
    "question": "Linux मा `kill -15 <PID>` (`SIGTERM`) र `kill -9 <PID>` (`SIGKILL`) बीचको मुख्य फरक के हो?",
    "options": ["`SIGTERM` प्रक्रियाले catch/cleanup गर्न सक्ने graceful termination हो; `SIGKILL` रोक्न/catch गर्न नसकिने तुरुन्त अन्त्य हो", "`SIGKILL` ले फाइल जोगाउँछ", "`SIGTERM` ले RAM थप्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`SIGTERM` मा प्रक्रियाले फाइल/स्रोत सफा गर्न पाउँछ भने `SIGKILL` सिधै kernel ले लागू गर्छ।"
  },
  {
    "id": "cs-347",
    "question": "Bash मा `${var:-default}` parameter expansion ले के गर्छ?",
    "options": ["`$var` unset वा खाली भए अस्थायी रूपमा `default` मान प्रयोग गर्छ", "`$var` मेटाउँछ", "फाइल प्रिन्ट गर्छ", "नेटवर्क काट्छ"],
    "answerIndex": 0,
    "explanation": "Environment वा argument नदिएमा fallback मान राख्न `${var:-default}` धेरै उपयोगी हुन्छ।"
  },
  {
    "id": "cs-348",
    "question": "Kadane को एल्गोरिदम मुख्यतः कुन समस्या हल गर्न प्रयोग गरिन्छ?",
    "options": ["1D array मा contiguous subarray को अधिकतम योग (maximum subarray sum) O(n) मा निकाल्न", "Shortest path", "Huffman tree", "Subnetting"],
    "answerIndex": 0,
    "explanation": "हालसम्मको subarray योग ऋणात्मक भए नयाँ सुरुवात गर्दै जाँदा Kadane ले O(n) समयमा अधिकतम योग दिन्छ।"
  },
  {
    "id": "cs-349",
    "question": "OS मा 'round-robin' CPU scheduling को एक प्रमुख विशेषता के हो?",
    "options": ["प्रत्येक ready प्रक्रियालाई निश्चित समय (time quantum/slice) पालैपालो दिने", "सबैभन्दा लामो प्रक्रिया मात्र चलाउने", "RAM खाली राख्ने", "कीबोर्ड बन्द गर्ने"],
    "answerIndex": 0,
    "explanation": "Time quantum सकिएपछि प्रक्रिया पछाडि सरेर अर्कोले मौका पाउने भएकाले time-sharing र responsiveness सुधार हुन्छ।"
  },
  {
    "id": "cs-350",
    "question": "Mobile chipset मा 'thermal interface material (TIM) / vapor chamber' किन प्रयोग गरिन्छ?",
    "options": ["SoC बाट निस्कने ताप छिटो फैलाउन र बाहिर निकाल्न", "ब्याट्री चार्ज गर्न", "सिम कार्ड पत्ता लगाउन", "स्क्रिन तताउन"],
    "answerIndex": 0,
    "explanation": "Vapor chamber वा graphite/TIM ले तातो एकै ठाउँमा जम्मा हुन नदिई sustained प्रदर्शन सुधार्छ।"
  },
  {
    "id": "cs-351",
    "question": "ARM आर्किटेक्चरमा 'NEON' (Advanced SIMD) मुख्यतः केमा प्रयोग हुन्छ?",
    "options": ["Multimedia, audio/video, DSP र vector/ML गणना छिटो गर्न", "BIOS password राख्न", "फाइल मेटाउन", "माउस हलाउन"],
    "answerIndex": 0,
    "explanation": "ARM NEON vector registers ले एकसाथ धेरै डेटा तत्वमा गणना गरेर media र ML कार्य छिटो बनाउँछ।"
  },
  {
    "id": "cs-352",
    "question": "C भाषामा `strcat` भन्दा `strncat` वा `snprintf` किन सुरक्षित मानिन्छ?",
    "options": ["Destination buffer आकार नाघेर buffer overflow हुने जोखिम सीमित गर्न", "कोड सानो बनाउन मात्र", "Loop नचलाउन", "RAM बढाउन"],
    "answerIndex": 0,
    "explanation": "असीमित append गर्दा buffer नाघी memory corruption हुन सक्छ; आकार सीमा तोक्दा सुरक्षा बढ्छ।"
  },
  {
    "id": "cs-353",
    "question": "C++ मा `std::optional` (C++17) ले के व्यक्त गर्न मद्दत गर्छ?",
    "options": ["कुनै मान हुन पनि सक्छ वा नहुन पनि सक्छ (null/empty state बिना heap allocation)", "सधैँ integer array", "नेटवर्क socket", "मनिटर रङ"],
    "answerIndex": 0,
    "explanation": "Sentinel मान (जस्तै -1) वा pointer बिना अनुपस्थित मान स्पष्ट रूपमा जनाउन `std::optional` उपयोगी हुन्छ।"
  },
  {
    "id": "cs-354",
    "question": "Java मा `interface` भित्र `default` method राख्दा के फाइदा हुन्छ?",
    "options": ["अवस्थित implementing classes नभाँची नयाँ विधि थप्न वा साझा कार्यान्वयन दिन", "Class डिलिट गर्न", "RAM हटाउन", "Wi-Fi काट्न"],
    "answerIndex": 0,
    "explanation": "`default` method ले interface विकास गर्दा backward compatibility राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-355",
    "question": "Python मा exception समात्न कुन blocks प्रयोग गरिन्छ?",
    "options": ["`try` र `except` (साथै `else` र `finally`)", "`if` र `switch` मात्र", "`for` र `goto`", "`def` र `class` मात्र"],
    "answerIndex": 0,
    "explanation": "`try` भित्र त्रुटि आए `except` चल्छ, नआए `else`, र अन्त्यमा सधैँ `finally` चल्छ।"
  },
  {
    "id": "cs-356",
    "question": "Assembly मा 'subroutine / function call' गर्दा सामान्यतः के सुरक्षित गर्नुपर्छ?",
    "options": ["फर्कने ठेगाना (return address) र आवश्यक registers/stack अवस्था", "मनिटर स्विच", "केबल रङ", "फाइल एक्सटेन्सन"],
    "answerIndex": 0,
    "explanation": "Subroutine सकिएपछि caller सही ठाउँमा फर्कन र आफ्ना मान नबिग्रियोस् भन्न return address/registers व्यवस्थापन चाहिन्छ।"
  },
  {
    "id": "cs-357",
    "question": "Laptop मा 'Wi-Fi 6 / Wi-Fi 6E' ले पुरानो Wi-Fi को तुलनामा कुन सुधार दिन्छ?",
    "options": ["OFDMA/MU-MIMO मार्फत धेरै उपकरण भएको नेटवर्कमा दक्षता र 6 GHz band (6E मा) समर्थन", "केबल नचाहिने मात्र", "RAM बढाउने", "SSD फर्म्याट गर्ने"],
    "answerIndex": 0,
    "explanation": "OFDMA र 6 GHz स्पेक्ट्रमले घना Wi-Fi वातावरणमा latency र throughput सुधार गर्न मद्दत गर्छन्।"
  },
  {
    "id": "cs-358",
    "question": "Linux मा `find /var/log -name \"*.log\" -mtime -7` कमान्डले के खोज्छ?",
    "options": ["`/var/log` भित्र पछिल्लो ७ दिनभित्र modified भएका `*.log` फाइलहरू", "७ GB भन्दा ठूला भिडियो", "७ वटा users", "७ वटा ports"],
    "answerIndex": 0,
    "explanation": "`-name` ले नाम ढाँचा र `-mtime -7` ले ७ दिनभित्र फेरिएका फाइल छान्छ।"
  },
  {
    "id": "cs-359",
    "question": "Bash मा `cut -d':' -f1 /etc/passwd` ले के निकाल्छ?",
    "options": ["`:` delimiter अनुसार `/etc/passwd` को पहिलो field (प्रयोगकर्ता नाम)", "फाइलको अन्तिम लाइन", "RAM आकार", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "`-d':'` ले colon लाई separator तोक्छ र `-f1` ले पहिलो स्तम्भ देखाउँछ।"
  },
  {
    "id": "cs-360",
    "question": "Binary tree मा 'inorder traversal' (Left, Root, Right) को एक विशेष गुण के हो?",
    "options": ["Binary Search Tree (BST) मा inorder traversal गर्दा मानहरू ascending (बढ्दो) क्रममा आउँछन्", "सधैँ descending आउँछन्", "Leaf मात्र आउँछन्", "कुनै क्रम हुँदैन"],
    "answerIndex": 0,
    "explanation": "BST को बायाँ subtree सानो र दायाँ ठूलो हुने भएकाले Left -> Root -> Right ले क्रमबद्ध मान दिन्छ।"
  },
  {
    "id": "cs-361",
    "question": "OS मा 'shared memory' IPC (Inter-Process Communication) को एक प्रमुख फाइदा के हो?",
    "options": ["डेटा कपी नगरी सिधै साझा memory क्षेत्र पढ्न/लेख्न सकिने भएकाले छिटो हुन्छ", "इन्टरनेट चाहिँदैन", "पासवर्ड चाहिँदैन", "डिस्क नचाहिने"],
    "answerIndex": 0,
    "explanation": "Pipe/socket मा kernel buffer मार्फत डेटा सर्ने तुलनामा shared memory छिटो हुन्छ तर race रोक्न lock/semaphore चाहिन्छ।"
  },
  {
    "id": "cs-362",
    "question": "Mobile chipset मा 'process node' (जस्तै 4nm / 3nm class) सानो हुँदा सामान्यतः के फाइदा पाइन्छ?",
    "options": ["समान प्रदर्शनमा कम power खपत वा समान power मा उच्च transistor घनत्व/प्रदर्शन", "स्क्रिन ठूलो हुन्छ", "ब्याट्री आफैँ चार्ज हुन्छ", "फाइल डिलिट हुन्छ"],
    "answerIndex": 0,
    "explanation": "उन्नत lithography node ले capacitance र power खपत घटाई दक्षता बढाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-363",
    "question": "x86-64 मा 'Page Table' को काम के हो?",
    "options": ["Virtual memory address लाई physical RAM frame address मा रूपान्तरण र permissions जाँच्ने", "अडियो बजाउने", "SQL चलाउने", "फाइल कम्प्रेस गर्ने"],
    "answerIndex": 0,
    "explanation": "MMU ले page table हेरेर address translation र read/write/execute अनुमति लागू गर्छ।"
  },
  {
    "id": "cs-364",
    "question": "C भाषामा `errno` variable सामान्यतः कहिले अर्थपूर्ण हुन्छ?",
    "options": ["Library/system call ले त्रुटि जनाउँदा त्रुटि कारण पत्ता लगाउन", "हरेक सफल loop पछि", "प्रोग्राम सुरु हुनुअघि मात्र", "कहिले हुँदैन"],
    "answerIndex": 0,
    "explanation": "कल असफल भएपछि `errno` (जस्तै `ENOENT`, `EACCES`) जाँच्दा त्रुटिको प्रकृति थाहा हुन्छ।"
  },
  {
    "id": "cs-365",
    "question": "C++ मा 'pure virtual function' (`= 0`) भएको class लाई सामान्यतः के भनिन्छ?",
    "options": ["Abstract class (जसको सीधा instance बनाउन मिल्दैन)", "Static array", "Text file", "Network packet"],
    "answerIndex": 0,
    "explanation": "Pure virtual function ले derived class ले सो विधि लागू गर्नुपर्ने interface सम्झौता तोक्छ।"
  },
  {
    "id": "cs-366",
    "question": "Java मा `static` block कहिले चल्छ?",
    "options": ["Class पहिलो पटक JVM मा load/initialize हुँदा (सामान्यतः constructor भन्दा पहिले)", "प्रोग्राम सकिएपछि", "कहिले चल्दैन", "फाइल मेटाउँदा"],
    "answerIndex": 0,
    "explanation": "Static initialization block ले class-level static variables सेट गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-367",
    "question": "Python मा `zip(list1, list2)` ले के गर्छ?",
    "options": ["दुई वा बढी iterables का समकक्षी तत्व जोडेर tuples को iterator बनाउँछ", "फाइल zip गर्छ", "सूची उल्टाउँछ", "डेटाबेस मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "`zip([1, 2], ['a', 'b'])` ले `(1, 'a')` र `(2, 'b')` क्रमशः दिन्छ।"
  },
  {
    "id": "cs-368",
    "question": "Assembly मा 'bit shift' (`SHL`/`SAL`, `SHR`, `SAR`) को एक व्यावहारिक उपयोग के हो?",
    "options": ["२ को घातले छिटो गुणन/भाग, bit masking वा bit flags जाँच्ने काममा", "स्क्रिन सफा गर्ने", "पासवर्ड डिलिट गर्ने", "IP खोज्ने"],
    "answerIndex": 0,
    "explanation": "Arithmetic/logical shift ले bit-level हेरफेर र छिटो शक्ति-अफ-२ गणना सजिलो बनाउँछ।"
  },
  {
    "id": "cs-369",
    "question": "Laptop मा 'refresh rate' (जस्तै 60Hz vs 120Hz/144Hz) ले के जनाउँछ?",
    "options": ["Display प्यानल प्रति सेकेन्ड कति पटक नयाँ frame देखाउन सक्छ", "ब्याट्री क्षमता", "SSD आकार", "Wi-Fi गति"],
    "answerIndex": 0,
    "explanation": "उच्च refresh rate (Hz) ले scrolling र motion थप सहज (smooth) देखाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-370",
    "question": "Linux मा `chmod 4755 file` मा सुरुको `4` ले के विशेष अनुमति जनाउँछ?",
    "options": ["Setuid (चलाउँदा फाइलको owner को अधिकारमा चल्ने)", "Sticky bit", "Read-only disk", "Hidden file"],
    "answerIndex": 0,
    "explanation": "Executable मा setuid (`4`) सेट भए सामान्य प्रयोगकर्ताले चलाउँदा पनि owner को अनुमतिमा execute हुन सक्छ।"
  },
  {
    "id": "cs-371",
    "question": "Bash मा `xargs` command किन प्रयोग गरिन्छ?",
    "options": ["Standard input बाट आएका items लाई अर्को command को arguments का रूपमा पास गर्न", "फाइल नाम बदल्न मात्र", "RAM नाप्न", "स्क्रिन अफ गर्न"],
    "answerIndex": 0,
    "explanation": "`find ... | xargs rm` जस्तै ठाउँमा pipe बाहिरको डेटा arguments मा रूपान्तरण गर्न `xargs` उपयोगी हुन्छ।"
  },
  {
    "id": "cs-372",
    "question": "Graph मा 'Floyd–Warshall' एल्गोरिदम मुख्यतः के निकाल्न प्रयोग हुन्छ?",
    "options": ["All-pairs shortest paths (सबै जोडी vertices बीचको छोटो दूरी)", "Single MST", "Topological order", "Hash collisions"],
    "answerIndex": 0,
    "explanation": "Intermediate vertex `k` मार्फत दूरी अद्यावधिक गर्दै Floyd–Warshall ले सबै जोडीबीचको shortest path दिन्छ।"
  },
  {
    "id": "cs-373",
    "question": "OS मा 'file descriptor' (Unix/Linux) सामान्यतः के हो?",
    "options": ["खुला फाइल, pipe, socket वा I/O स्रोतलाई जनाउने गैर-ऋणात्मक integer handle", "हार्डडिस्कको नाम", "CPU कोर", "Wi-Fi पासवर्ड"],
    "answerIndex": 0,
    "explanation": "`0` (stdin), `1` (stdout), `2` (stderr) लगायत हरेक खुला स्रोत kernel ले file descriptor बाट ट्र्याक गर्छ।"
  },
  {
    "id": "cs-374",
    "question": "Mobile chipset मा 'AI accelerator / INT8 quantization' किन प्रयोग गरिन्छ?",
    "options": ["मोडेलको आकार घटाउन र कम power/memory मा छिटो inference चलाउन", "स्क्रिन ठूला बनाउन", "ब्याट्री फर्म्याट गर्न", "फाइल मेटाउन"],
    "answerIndex": 0,
    "explanation": "FP32 को सट्टा कम bit (जस्तै INT8) प्रयोग गर्दा bandwidth र power बच्दै inference छिटो हुन सक्छ।"
  },
  {
    "id": "cs-375",
    "question": "ARM64 मा `SP` (Stack Pointer) alignment सामान्यतः किन महत्त्वपूर्ण हुन्छ?",
    "options": ["AArch64 मा stack pointer alignment नियम नमिले stack access मा alignment fault आउन सक्छ", "मनिटर रङ बदल्न", "फाइल कम्प्रेस गर्न", "SQL लेख्न"],
    "answerIndex": 0,
    "explanation": "ARM64 ABI/hardware ले stack alignment (सामान्यतः 16-byte) अपेक्षा गर्छ; नमिले fault हुन सक्छ।"
  },
  {
    "id": "cs-376",
    "question": "C भाषामा `const char *p` र `char * const p` बीचको फरक के हो?",
    "options": ["`const char *p` मा देखाएको char नबदलिने; `char * const p` मा pointer `p` को ठेगाना नबदलिने", "दुवै एउटै हुन्", "`char * const p` ले int मात्र राख्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`const` को स्थितिअनुसार point गरिएको डेटा वा pointer आफैँ immutable हुन्छ।"
  },
  {
    "id": "cs-377",
    "question": "C++ मा `std::array` र raw C array बीचको एक फाइदा के हो?",
    "options": ["आकार (`size()`), iterators र value semantics सहित सुरक्षित standard container सुविधा", "RAM नचाहिने", "Loop नचल्ने", "Disk मा चल्ने"],
    "answerIndex": 0,
    "explanation": "`std::array` ले stack/fixed-size array को गति राख्दै STL algorithms सँग सहज काम गर्न दिन्छ।"
  },
  {
    "id": "cs-378",
    "question": "Java मा `String Pool` (interned strings) को मुख्य फाइदा के हो?",
    "options": ["समान string literals पुन: प्रयोग गरेर heap memory बचत र तुलना छिटो बनाउन", "डेटा डिलिट गर्न", "नेटवर्क काट्न", "स्क्रिन अफ गर्न"],
    "answerIndex": 0,
    "explanation": "एउटै literal धेरै ठाउँमा भए पनि pool बाट साझा सन्दर्भ दिँदा memory जोगिन्छ।"
  },
  {
    "id": "cs-379",
    "question": "Python मा `any()` र `all()` built-in functions ले के गर्छन्?",
    "options": ["`any()` मा कम्तीमा एक truthy भए True; `all()` मा सबै truthy भए True", "दुवैले सूची sort गर्छन्", "दुवैले फाइल मेटाउँछन्", "कुनै काम गर्दैनन्"],
    "answerIndex": 0,
    "explanation": "शर्तहरू जाँच्दा `any(conds)` ले कुनै एक र `all(conds)` ले सबै सत्य छन् कि छैनन् भनेर Boolean दिन्छ।"
  },
  {
    "id": "cs-380",
    "question": "Assembly मा 'endianness' को प्रभाव कहिले स्पष्ट देखिन्छ?",
    "options": ["Multi-byte integer लाई byte-by-byte memory वा network/file layout मा हेर्दा/लेख्दा", "१-byte char पढ्दा मात्र", "मनिटर अफ हुँदा", "माउस नहलाउँदा"],
    "answerIndex": 0,
    "explanation": "जस्तै 32-bit `0x12345678` लाई memory bytes मा हेर्दा little-endian र big-endian को क्रम फरक देखिन्छ।"
  },
  {
    "id": "cs-381",
    "question": "Laptop मा 'DDR5' RAM ले पुरानो 'DDR4' को तुलनामा सामान्यतः के ल्याउँछ?",
    "options": ["उच्च transfer rate, on-die ECC र dual sub-channel architecture", "हार्डडिस्कको सट्टा floppy", "सिम कार्ड स्लट", "मनिटर स्पिकर"],
    "answerIndex": 0,
    "explanation": "DDR5 ले उच्च ब्यान्डविथ र सुधारिएको power/channel दक्षता दिन्छ।"
  },
  {
    "id": "cs-382",
    "question": "Linux मा `uname -r` कमान्डले के देखाउँछ?",
    "options": ["चलिरहेको Linux kernel release संस्करण", "प्रयोगकर्ताको पासवर्ड", "Disk को free space", "Wi-Fi को नाम"],
    "answerIndex": 0,
    "explanation": "`uname -r` ले हाल boot भएको kernel version string प्रिन्ट गर्छ।"
  },
  {
    "id": "cs-383",
    "question": "Bash मा `local` keyword function भित्र किन प्रयोग गरिन्छ?",
    "options": ["Variable लाई सो function भित्र मात्र सीमित राख्न (बाहिरको variable नबिग्रियोस्)", "फाइल मेटाउन", "नेटवर्क काट्न", "CPU रोक्न"],
    "answerIndex": 0,
    "explanation": "`local` नराखे function भित्रको assignment ले बाहिरको उही नामको variable बदल्न सक्छ।"
  },
  {
    "id": "cs-384",
    "question": "Binary search tree मा 'insertion' को औसत समय जटिलता सामान्यतः कति हुन्छ?",
    "options": ["O(log n)", "O(n!)", "O(2^n)", "O(1) सधैँ"],
    "answerIndex": 0,
    "explanation": "सन्तुलित/औसत अवस्थामा BST को उचाइ ~log2(n) हुने भएकाले insertion/search औसतमा O(log n) मा हुन्छ।"
  },
  {
    "id": "cs-385",
    "question": "OS मा 'IPC' (Inter-Process Communication) को एक उदाहरण कुन हो?",
    "options": ["Pipe / Message queue / Shared memory / Socket", "Keyboard keycap", "Monitor bezel", "Power cord"],
    "answerIndex": 0,
    "explanation": "छुट्टै address space भएका processes बीच डेटा वा सन्देश आदानप्रदान गर्न IPC संयन्त्र प्रयोग हुन्छ।"
  },
  {
    "id": "cs-386",
    "question": "Mobile chipset मा '5G / LTE carrier aggregation' ले के फाइदा दिन्छ?",
    "options": ["दुई वा बढी frequency bands जोडेर उच्च गति वा राम्रो क्षमता दिन", "स्क्रिन उल्टाउन", "ब्याट्री डिलिट गर्न", "फाइल नाम फेर्न"],
    "answerIndex": 0,
    "explanation": "Carrier aggregation ले उपलब्ध spectrum खण्डहरू संयोजन गरी throughput र स्थायित्व सुधार्छ।"
  },
  {
    "id": "cs-387",
    "question": "x86-64 मा 'ABI' (Application Binary Interface) र 'API' बीचको मुख्य फरक के हो?",
    "options": ["API source/interface स्तरको सम्झौता हो; ABI compiled binary/machine स्तर (registers, calling, layout) को सम्झौता हो", "दुवै एउटै हुन्", "ABI केवल HTML हो", "API केवल RAM हो"],
    "answerIndex": 0,
    "explanation": "Code पुनः compile नगरी binary/library काम गर्न ABI मिल्नुपर्छ।"
  },
  {
    "id": "cs-388",
    "question": "C भाषामा `realloc(ptr, new_size)` कल गर्दा के ध्यान दिनुपर्छ?",
    "options": ["Fail भए `NULL` फर्काउन सक्ने भएकाले मूल pointer सीधा overwrite नगरी सुरक्षित रूपमा ह्यान्डल गर्नुपर्छ", "`realloc` ले disk मेटाउँछ", "`realloc` मा size चाहिँदैन", "कुनै जोखिम हुँदैन"],
    "answerIndex": 0,
    "explanation": "`ptr = realloc(ptr, new_size)` सिधै लेख्दा fail भए `ptr` `NULL` भई पुरानो block को reference हराउन सक्छ।"
  },
  {
    "id": "cs-389",
    "question": "C++ मा `std::sort` सामान्यतः कुन time complexity मा चल्छ?",
    "options": ["O(n log n)", "O(n^3)", "O(1)", "O(n!)"],
    "answerIndex": 0,
    "explanation": "Standard library को `std::sort` (प्रायः introsort) ले औसत र worst-case मा O(n log n) समय दिन्छ।"
  },
  {
    "id": "cs-390",
    "question": "Java मा `Collection` र `Map` बीचको एक मुख्य फरक के हो?",
    "options": ["`Collection` ले एकल elements (जस्तै List/Set) राख्छ; `Map` ले key-value जोडी राख्छ", "`Map` मा element हुँदैन", "`Collection` केवल int राख्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`HashMap`/`TreeMap` `Map` हुन् र key बाट value खोज्छन्, जबकि `ArrayList`/`HashSet` `Collection` हुन्।"
  },
  {
    "id": "cs-391",
    "question": "Python मा `setdefault` वा `collections.defaultdict` किन उपयोगी हुन्छ?",
    "options": ["Key नभएको अवस्थामा पहिले default मान (जस्तै `list` वा `int`) स्वतः तयार गरेर कोड सरल बनाउन", "फाइल मेटाउन", "नेटवर्क काट्न", "स्क्रिन अफ गर्न"],
    "answerIndex": 0,
    "explanation": "Grouping वा counting गर्दा हरेक पटक `if key not in d:` लेख्न नपराई `defaultdict` ले काम सहज बनाउँछ।"
  },
  {
    "id": "cs-392",
    "question": "Assembly मा 'branch predictor miss' हुँदा pipeline मा के असर पर्न सक्छ?",
    "options": ["गलत अनुमान गरिएका instructions रद्द (flush) गरी सही बाटोबाट पुनः fetch गर्नुपर्दा cycles खेर जान सक्छन्", "RAM बढ्छ", "फाइल डिलिट हुन्छ", "मनिटर खुल्छ"],
    "answerIndex": 0,
    "explanation": "Misprediction penalty ले branch-heavy कोडको गति घटाउन सक्छ।"
  },
  {
    "id": "cs-393",
    "question": "Laptop मा 'PWM' (Pulse Width Modulation) dimming कहिलेकाहीँ केसँग सम्बन्धित मानिन्छ?",
    "options": ["Display brightness नियन्त्रण गर्न छिटो अन/अफ (duty cycle) गर्ने तरिका (कतिपय संवेदनशील प्रयोगकर्तामा flicker देखिन सक्ने)", "हार्डडिस्क फर्म्याट गर्ने तरिका", "Wi-Fi पासवर्ड", "SQL join"],
    "answerIndex": 0,
    "explanation": "PWM ले duty cycle बदलेर brightness मिलाउँछ; DC dimming ले निरन्तर current नियन्त्रण गर्छ।"
  },
  {
    "id": "cs-394",
    "question": "Linux मा `ping` र `traceroute` (वा `mtr`) बीचको मुख्य फरक के हो?",
    "options": ["`ping` ले गन्तव्यसम्म reachability/RTT जाँच्छ; `traceroute` ले बाटोका intermediate hops देखाउँछ", "`traceroute` ले RAM नाप्छ", "`ping` ले SQL चलाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "TTL/ICMP प्रयोग गरी `traceroute` ले प्रत्येक hop को ढिलाइ वा अवरोध देख्न सघाउँछ।"
  },
  {
    "id": "cs-395",
    "question": "Bash मा `source script.sh` वा `. script.sh` चलाउँदा के हुन्छ?",
    "options": ["नयाँ subshell मा नचलाई वर्तमान shell मै script का commands/variables/functions लागू हुन्छन्", "फाइल मेटाउँछ", "कम्प्युटर बन्द गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "Alias, function वा environment परिवर्तन वर्तमान shell मा राख्न `source` / `.` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-396",
    "question": "Graph मा 'Spanning tree' को मूल परिभाषा के हो?",
    "options": ["Connected undirected graph का सबै vertices समेट्ने तर cycle नभएको subgraph (V vertices भए V-1 edges)", "सबै edges weight 0 भएको graph", "Directed cycle मात्र", "Empty graph"],
    "answerIndex": 0,
    "explanation": "Spanning tree ले सबै नोडलाई न्यूनतम आवश्यक edges (V-1) बाट जोड्छ र कुनै cycle राख्दैन।"
  },
  {
    "id": "cs-397",
    "question": "OS मा 'buddy allocation' (buddy system) मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["२ को घात (power-of-two) आकारका memory blocks छुट्याउने र मिल्दा जुम्ल्याहा (buddy) ब्लक मिलाउने", "स्क्रिन रङ बदल्ने", "अडियो रेकर्ड गर्ने", "फाइल नाम फेर्ने"],
    "answerIndex": 0,
    "explanation": "Buddy system ले external fragmentation घटाउन र मुक्त ब्लक छिटो merge गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-398",
    "question": "Mobile SoC मा 'hardware video codec' (जस्तै H.264/HEVC/AV1 encode-decode) किन महत्त्वपूर्ण छ?",
    "options": ["भिडियो प्लेब्याक वा रेकर्डिङ कम ब्याट्री खपत र smooth frame rate मा गर्न", "सिम कार्ड काट्न", "कीबोर्ड सफा गर्न", "BIOS मेटाउन"],
    "answerIndex": 0,
    "explanation": "Dedicated video hardware ले CPU/GPU को भार घटाएर भिडियो हेर्दा वा खिच्दा ब्याट्री जोगाउँछ।"
  },
  {
    "id": "cs-399",
    "question": "ARM64 र x86-64 दुवैमा 'MMU' (Memory Management Unit) को मुख्य भूमिका के हो?",
    "options": ["Virtual-to-physical address translation, TLB/page table walk र memory protection लागू गर्ने", "मनिटर उज्यालो पार्ने", "प्रिन्ट गर्ने", "Wi-Fi खोज्ने"],
    "answerIndex": 0,
    "explanation": "MMU बिना आधुनिक multitasking OS ले प्रक्रियाहरूलाई सुरक्षित र छुट्टै virtual memory दिन सक्दैन।"
  },
  {
    "id": "cs-400",
    "question": "C / C++ मा 'memory alignment' किन महत्त्वपूर्ण हुन्छ?",
    "options": ["स्वाभाविक ठेगाना सीमामा डेटा राख्दा छिटो memory access, SIMD/atomic नियम पालना र fault रोकथाम हुन्छ", "फाइल नाम सानो हुन्छ", "RAM आफैँ बढ्छ", "नेटवर्क छिटो हुन्छ"],
    "answerIndex": 0,
    "explanation": "Alignment नमिले केही architecture मा penalty वा fault आउन सक्छ र atomic/vector operations प्रभावित हुन सक्छन्।"
  },

  {
    "id": "cs-401",
    "question": "Linux मा `lsblk` कमान्डले मुख्यतः के देखाउँछ?",
    "options": ["Block devices (disks, partitions, loop/LVM) को tree संरचना", "खुला TCP connections", "CPU temperature", "Git branches"],
    "answerIndex": 0,
    "explanation": "`lsblk` ले storage devices, partitions र mount points को hierarchical सूची सजिलै देखाउँछ।"
  },
  {
    "id": "cs-402",
    "question": "Bash मा `[[ -f \"$file\" ]]` र `[[ -d \"$file\" ]]` बीच के फरक छ?",
    "options": ["`-d` ले फाइल र `-f` ले फोल्डर जाँच्छ", "`-f` ले regular file र `-d` ले directory जाँच्छ", "दुवैले symlink मात्र जाँच्छन्", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "`-f` ले नियमित फाइल (regular file) छ कि छैन र `-d` ले directory छ कि छैन जाँच गर्छ।"
  },
  {
    "id": "cs-403",
    "question": "Heap sort एल्गोरिदमको worst-case time complexity कति हुन्छ?",
    "options": ["O(n^2)", "O(n log n)", "O(1)", "O(log n)"],
    "answerIndex": 1,
    "explanation": "Binary heap बनाएर हरेक पटक root निकाल्दा सधैँ O(n log n) समय लाग्छ।"
  },
  {
    "id": "cs-404",
    "question": "OS मा 'critical section' भन्नाले के बुझिन्छ?",
    "options": ["साझा स्रोत/डेटामा पहुँच हुने कोड खण्ड जहाँ race रोक्न समन्वय चाहिन्छ", "Bootloader खण्ड", "Disk partition", "Browser tab"],
    "answerIndex": 0,
    "explanation": "एकै समयमा धेरै threads/processes critical section मा पसे डेटा असंगत हुन सक्छ।"
  },
  {
    "id": "cs-405",
    "question": "Linux kernel मा 'workqueue' सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Process context मा चल्ने deferred (ढिला गर्न मिल्ने) kernel कार्यहरू गर्न", "मनिटर रङ बदल्न", "SQL लेख्न", "फाइल मेटाउन"],
    "answerIndex": 0,
    "explanation": "ISR बाट पठाइएका काम workqueue मा kernel worker threads मार्फत sleep गर्न मिल्ने अवस्थामा चल्न सक्छन्।"
  },
  {
    "id": "cs-406",
    "question": "Mobile chipset मा 'eSIM' को एक प्रमुख व्यावहारिक फाइदा के हो?",
    "options": ["भौतिक plastic SIM नराखी profile digitally download/switch गर्न सकिने", "ब्याट्री आफैँ चार्ज हुने", "स्क्रिन नफुट्ने", "RAM थपिने"],
    "answerIndex": 0,
    "explanation": "eSIM ले चिपमै carrier profiles सुरक्षित राखेर छिटो प्रोफाइल बदल्न वा dual-active/dual-standby सजिलो बनाउँछ।"
  },
  {
    "id": "cs-407",
    "question": "x86-64 मा 'CPUID' instruction मुख्यतः के पत्ता लगाउन प्रयोग हुन्छ?",
    "options": ["Processor को vendor, features र extensions (जस्तै AVX, AES-NI, virtualization)", "फाइलको नाम", "IP ठेगाना", "ब्याट्री वारेन्टी"],
    "answerIndex": 0,
    "explanation": "`CPUID` ले सफ्टवेयरलाई वर्तमान CPU ले कुन instruction extensions र क्षमता समर्थन गर्छ भन्ने बताउँछ।"
  },
  {
    "id": "cs-408",
    "question": "C भाषामा `++i` (pre-increment) र `i++` (post-increment) बीचको फरक के हो?",
    "options": ["`++i` ले पहिले मान बढाई नयाँ मान दिन्छ; `i++` ले पहिले पुरानो मान दिई पछि बढाउँछ", "दुवै सधैँ 0 दिन्छन्", "`i++` ले घटाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Expression भित्र प्रयोग गर्दा pre-increment र post-increment को मूल्याङ्कन मान फरक पर्छ।"
  },
  {
    "id": "cs-409",
    "question": "C++ मा `std::string_view` (C++17) को एक मुख्य फाइदा के हो?",
    "options": ["अवस्थित string/char sequence को non-owning view दिएर अनावश्यक copy रोक्ने", "फाइल कम्प्रेस गर्ने", "नेटवर्क काट्ने", "RAM खाली गर्ने"],
    "answerIndex": 0,
    "explanation": "Read-only string हेर्न वा पास गर्दा `std::string_view` ले heap copy नगरी छिटो काम गर्न सघाउँछ।"
  },
  {
    "id": "cs-410",
    "question": "Java मा `Object` class को `wait()`, `notify()` र `notifyAll()` कहाँ प्रयोग हुन्छन्?",
    "options": ["Thread coordination भित्र (सामान्यतः `synchronized` block/monitor भित्र)", "CSS animation मा", "SQL query मा", "HTML form मा"],
    "answerIndex": 0,
    "explanation": "शर्त पूरा नहुँदा thread प्रतीक्षा गर्न (`wait`) र अवस्था बदलिँदा अरूलाई जगाउन (`notify`/`notifyAll`) प्रयोग हुन्छ।"
  },
  {
    "id": "cs-411",
    "question": "Python मा `list.sort()` र `sorted(iterable)` बीचको एक मुख्य फरक के हो?",
    "options": ["`sorted()` ले नयाँ sorted list फर्काउँछ; `list.sort()` ले मूल list इन-प्लेस बदल्छ", "`list.sort()` ले tuple दिन्छ", "`sorted()` ले फाइल मेटाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`list.sort()` ले मूल सूची परिमार्जन गर्छ (र `None` फर्काउँछ) जबकि `sorted()` ले नयाँ सूची बनाउँछ।"
  },
  {
    "id": "cs-412",
    "question": "Assembly मा 'zero-extension' (`MOVZX`) र 'sign-extension' (`MOVSX`) बीच के फरक छ?",
    "options": ["`MOVZX` ले माथिल्ला bits मा 0 भर्छ; `MOVSX` ले sign bit दोहोऱ्याएर नकारात्मक/सकारात्मक चिन्ह कायम राख्छ", "`MOVSX` ले सधैँ 0 राख्छ", "दुवैले घटाउ मात्र गर्छन्", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Unsigned सानो integer विस्तार गर्न zero-extend र signed मान विस्तार गर्न sign-extend प्रयोग हुन्छ।"
  },
  {
    "id": "cs-413",
    "question": "Laptop मा 'hall effect sensor' सामान्यतः के पत्ता लगाउन प्रयोग हुन्छ?",
    "options": ["Lid (ढकनी) बन्द वा खुलेको अवस्था (sleep/wake ट्रिगर गर्न)", "SSD को तापक्रम", "Wi-Fi signal", "RAM को गति"],
    "answerIndex": 0,
    "explanation": "Magnet नजिक आए/गए hall sensor ले ढकनी बन्द भएको पत्ता लगाई sleep/display नियन्त्रण गर्न सक्छ।"
  },
  {
    "id": "cs-414",
    "question": "Linux मा `chmod 1777 /tmp` मा सुरुको `1` (sticky bit) ले shared directory मा के गर्छ?",
    "options": ["फाइल/directory भित्र अरूले लेख्न पाए पनि फाइलको owner, directory owner वा root बाहेक अरूले मेटाउन/rename गर्न पाउँदैनन्", "सबै फाइल read-only हुन्छन्", "Directory स्वतः खाली हुन्छ", "Password हट्छ"],
    "answerIndex": 0,
    "explanation": "`/tmp` जस्ता साझा फोल्डरमा अरूका फाइल सुरक्षित राख्न sticky bit प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-415",
    "question": "Bash मा `shift` कमान्डले के गर्छ?",
    "options": ["Positional parameters (`$2`, `$3`...) लाई बायाँ सार्छ (`$1` हट्छ र `$#` घट्छ)", "स्क्रिन उल्टाउँछ", "फाइल मेटाउँछ", "IP बदल्छ"],
    "answerIndex": 0,
    "explanation": "Command-line arguments क्रमशः पढ्दा `shift` ले पालैपालो अगाडिका argument सार्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-416",
    "question": "Graph मा 'Bellman–Ford' एल्गोरिदमले negative cycle पत्ता लगाउन कति iterations पछि जाँच गर्छ?",
    "options": ["`V - 1` iterations पछि थप relaxation भए negative cycle छ भन्ने मानिन्छ", "१ iteration पछि मात्र", "१००० iterations पछि", "कहिले जाँच्दैन"],
    "answerIndex": 0,
    "explanation": "Negative cycle नभएको graph मा shortest simple path मा बढीमा `V - 1` edges हुन्छन्; `V`-औँ मा पनि घटे cycle हुन्छ।"
  },
  {
    "id": "cs-417",
    "question": "OS मा 'spooling' (Simultaneous Peripheral Operations On-Line) को एक चिनिने उदाहरण के हो?",
    "options": ["Print spooler (प्रिन्टर व्यस्त हुँदा jobs लाई disk/queue मा राख्ने)", "CPU cache", "DNS server", "Subnet mask"],
    "answerIndex": 0,
    "explanation": "ढिलो I/O उपकरण (जस्तै printer) को प्रतीक्षामा प्रक्रिया रोक्न नपरोस् भन्न spooling प्रयोग हुन्छ।"
  },
  {
    "id": "cs-418",
    "question": "Mobile chipset मा 'NPU / Tensor core' ले floating-point भन्दा कम precision (जस्तै FP16/BF16/INT8) किन समर्थन गर्छ?",
    "options": ["छिटो throughput, कम memory bandwidth र कम power खपतमा AI workloads चलाउन", "स्क्रिन सफा गर्न", "चार्जर तताउन", "फाइल नाम फेर्न"],
    "answerIndex": 0,
    "explanation": "Reduced precision ले silicon area/power बचाउँदै AI inference मा गति बढाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-419",
    "question": "ARM64 मा 'Link Register' (`LR` / `x30`) सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Subroutine/function call (`BL`) गर्दा फर्कने ठेगाना (return address) राख्न", "RAM साइज नाप्न", "स्क्रिन उज्यालो पार्न", "फाइल डिलिट गर्न"],
    "answerIndex": 0,
    "explanation": "`BL` (branch with link) ले return address `x30` मा राख्छ र `RET` ले सोही ठेगानामा फर्कन्छ।"
  },
  {
    "id": "cs-420",
    "question": "C भाषामा `switch` मा `break` नराखे के हुन सक्छ?",
    "options": ["Fall-through भई तलका `case` blocks पनि क्रमशः चल्न सक्छन्", "Compile सधैँ रोकिन्छ", "0 फर्किन्छ", "RAM बढ्छ"],
    "answerIndex": 0,
    "explanation": "जानाजानी fall-through नचाहिए हरेक case अन्त्यमा `break` राख्नुपर्छ।"
  },
  {
    "id": "cs-421",
    "question": "C++ मा `override` specifier ले के जाँच गर्छ?",
    "options": ["Derived class को method ले base class को virtual function लाई वास्तवमै override गरिरहेको छ कि छैन (compile-time जाँच)", "Loop को गति", "फाइल नाम", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "Signature वा `const` नमिल्दा `override` ले compile समयमै त्रुटि देखाएर bug रोक्छ।"
  },
  {
    "id": "cs-422",
    "question": "Java मा `String` को `==` र `.equals()` बीचको मुख्य फरक के हो?",
    "options": ["`==` ले reference (एउटै object) जाँच्छ; `.equals()` ले character सामग्री समान छ कि जाँच्छ", "दुवैले सामग्री मात्र जाँच्छन्", "`.equals()` ले RAM नाप्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "फरक-फरक `String` object मा उही अक्षर भए पनि `==` false र `.equals()` true हुन सक्छ।"
  },
  {
    "id": "cs-423",
    "question": "Python मा `dict.get(key, default)` प्रयोग गर्नुको एक फाइदा के हो?",
    "options": ["`key` नभए `KeyError` नफ्याँकी `default` मान फर्काउँछ", "Dictionary मेटाउँछ", "Keys sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "`d[key]` मा key नभए `KeyError` आउँछ तर `d.get(key, None)` सुरक्षित रूपमा fallback दिन्छ।"
  },
  {
    "id": "cs-424",
    "question": "Assembly मा 'CMP' (Compare) instruction ले सामान्यतः कसरी काम गर्छ?",
    "options": ["दुई operands घटाएर (परिणाम नराखी) flags register अद्यावधिक गर्छ", "मनिटर सफा गर्छ", "फाइल जोड्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 0,
    "explanation": "`CMP` ले flags सेट गरेपछि `JE`, `JNE`, `JL`, `JG` जस्ता conditional jumps ले निर्णय लिन्छन्।"
  },
  {
    "id": "cs-425",
    "question": "Laptop मा 'UEFI' (Unified Extensible Firmware Interface) ले पुरानो Legacy BIOS को तुलनामा के सुविधा दिन्छ?",
    "options": ["GPT partitioning, Secure Boot, ठूलो disk समर्थन र छिटो boot initialization", "केवल floppy boot", "RAM नचाहिने", "मनिटर नचाहिने"],
    "answerIndex": 0,
    "explanation": "UEFI ले आधुनिक firmware सुरक्षा (Secure Boot) र 2TB भन्दा ठूला ड्राइभमा GPT सजिलै समर्थन गर्छ।"
  },
  {
    "id": "cs-426",
    "question": "Linux मा `grep -v \"pattern\"` मा `-v` flag ले के गर्छ?",
    "options": ["`pattern` नमिलेका लाइनहरू (invert match) देखाउँछ", "Verbose version मात्र देखाउँछ", "फाइल मेटाउँछ", "RAM नाप्छ"],
    "answerIndex": 0,
    "explanation": "Logs बाट कुनै खास noise/debug लाइन छान्न `grep -v` उपयोगी हुन्छ।"
  },
  {
    "id": "cs-427",
    "question": "Bash मा `[[ -n \"$var\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$var` को string लम्बाइ गैर-शून्य (non-empty) छ कि छैन", "फाइल writable छ कि छैन", "Port खुला छ कि छैन", "User root हो कि होइन"],
    "answerIndex": 0,
    "explanation": "`-n` ले string खाली नभएको अवस्था (length > 0) true मान्छ।"
  },
  {
    "id": "cs-428",
    "question": "Sliding window मा variable-length window प्रयोग गर्दा सामान्यतः कुन ढाँचा देखिन्छ?",
    "options": ["`right` बढाउँदै जाने र शर्त नमिले/नाघे `left` सार्दै सञ्झ्याल सानो पार्ने", "सधैँ आकार १ राख्ने", "Array उल्टाउने", "Sort गर्ने"],
    "answerIndex": 0,
    "explanation": "Two pointers (`left`, `right`) बाट valid window कायम राख्दै अधिकतम/न्यूनतम लम्बाइ O(n) मा निकाल्न सकिन्छ।"
  },
  {
    "id": "cs-429",
    "question": "OS मा 'thrashing' रोक्न वा घटाउन कुन उपाय अपनाइन्छ?",
    "options": ["प्रक्रियाहरूको working set अटाउने गरी multiprogramming स्तर/मेमोरी व्यवस्थापन मिलाउने", "सबै cache बन्द गर्ने", "Swap हटाउने", "CPU सुताउने"],
    "answerIndex": 0,
    "explanation": "धेरै processes एकैपटक चलाउँदा working set नअटाए thrashing बढ्छ; प्रक्रिया स्तर वा मेमोरी सन्तुलनले मद्दत गर्छ।"
  },
  {
    "id": "cs-430",
    "question": "Mobile chipset मा 'thermal throttling' कहिले छिटो सुरु हुन सक्छ?",
    "options": ["लामो समय gaming/4K recording/benchmark गर्दा वा तातो वातावरणमा उच्च sustained load हुँदा", "फोन lock हुँदा", "Airplane mode मा", "Battery १००% हुँदा"],
    "answerIndex": 0,
    "explanation": "निरन्तर उच्च power खपत हुँदा SoC को तापक्रम सीमा पुगे clock घटाइन्छ।"
  },
  {
    "id": "cs-431",
    "question": "x86-64 मा 'stack growth' सामान्यतः कुन दिशामा हुन्छ?",
    "options": ["उच्च ठेगानाबाट न्यून ठेगानातर्फ (towards lower addresses)", "न्यून ठेगानाबाट उच्चतर्फ", "RAM बाट disk तर्फ", "मनिटरतर्फ"],
    "answerIndex": 0,
    "explanation": "x86/x86-64 मा `PUSH` गर्दा `RSP` घट्छ (सामान्यतः 8 bytes ले) र `POP` गर्दा बढ्छ।"
  },
  {
    "id": "cs-432",
    "question": "C भाषामा header guard (`#ifndef ... #define ... #endif`) किन लेखिन्छ?",
    "options": ["एउटै header फाइल धेरै पटक include हुँदा duplicate declarations/definitions रोक्न", "कोड छिटो चलाउन", "RAM थप्न", "फाइल मेटाउन"],
    "answerIndex": 0,
    "explanation": "Header guard ले एउटै translation unit मा दोहोरो समावेशबाट हुने compile त्रुटि रोक्छ।"
  },
  {
    "id": "cs-433",
    "question": "C++ मा `std::move(x)` ले वास्तवमा के गर्छ?",
    "options": ["`x` लाई rvalue reference मा cast गर्छ (जसले move constructor/assignment सक्रिय गर्न सघाउँछ)", "`x` को memory तुरुन्त free गर्छ", "फाइल डिलिट गर्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 0,
    "explanation": "`std::move` आफैँमा data सार्ने काम गर्दैन; यो rvalue reference रूपान्तरण हो जसले move semantics सक्षम बनाउँछ।"
  },
  {
    "id": "cs-434",
    "question": "Java मा `List` र `Set` बीचको एक आधारभूत फरक के हो?",
    "options": ["`List` ले ordered sequence र सामान्यतः duplicates राख्छ; `Set` ले unique elements राख्छ", "`Set` मा element हुँदैन", "`List` सधैँ immutable हुन्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`Set` मा एउटै तत्व दोहोरिँदैन जबकि `List` मा index अनुसार क्रम र दोहोराउ रहन सक्छ।"
  },
  {
    "id": "cs-435",
    "question": "Python मा `f\"{name}: {score}\"` (f-string) को एक फाइदा के हो?",
    "options": ["String भित्रै variables/expressions छिटो र पढ्न सजिलो रूपमा format गर्न सकिने", "डेटाबेस बनाउने", "फाइल मेटाउने", "RAM नाप्ने"],
    "answerIndex": 0,
    "explanation": "F-strings ले स्पष्ट र छिटो string interpolation प्रदान गर्छन्।"
  },
  {
    "id": "cs-436",
    "question": "Assembly मा 'pseudo-instruction' (वा assembler directive जस्तै `.data`, `.text`, `.global`) के हो?",
    "options": ["Assembler लाई खण्ड, symbol वा डेटा कसरी मिलाउने भन्ने निर्देशन (सधैँ एकल machine opcode नहुन सक्छ)", "हार्डडिस्क ड्राइभर", "SQL command", "HTML tag"],
    "answerIndex": 0,
    "explanation": "Assembler directives ले sections, alignment र symbols को संरचना तय गर्छन्।"
  },
  {
    "id": "cs-437",
    "question": "Laptop मा 'M.2' slot सामान्यतः कुन उपकरणका लागि प्रयोग हुन्छ?",
    "options": ["Compact NVMe/SATA SSD वा Wi-Fi/Bluetooth card जस्ता expansion cards", "मनिटर प्यानल", "ब्याट्री सेल", "कीबोर्ड स्विच"],
    "answerIndex": 0,
    "explanation": "M.2 form factor ले पातलो ल्यापटपमा छिटो NVMe storage र wireless module जोड्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-438",
    "question": "Linux मा `ip addr` (वा `ip a`) कमान्डले के देखाउँछ?",
    "options": ["Network interfaces र तिनका IPv4/IPv6 ठेगाना तथा अवस्था", "चलिरहेका Python scripts", "Disk SMART health", "Git commits"],
    "answerIndex": 0,
    "explanation": "`ip a` ले `lo`, `eth0`/`enp...`, `wlan0` जस्ता interfaces को IP र link अवस्था देखाउँछ।"
  },
  {
    "id": "cs-439",
    "question": "Bash मा `tee file.txt` कमान्डले के गर्छ?",
    "options": ["Standard input लाई `file.txt` मा लेख्दै standard output मा पनि पठाउँछ", "फाइल मेटाउँछ", "नेटवर्क काट्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "Pipeline बीचमै log फाइलमा सेभ गर्दै terminal/अर्को कमान्डमा आउटपुट पठाउन `tee` उपयोगी हुन्छ।"
  },
  {
    "id": "cs-440",
    "question": "Binary tree मा 'height' (उचाइ) सामान्यतः कसरी परिभाषित गरिन्छ?",
    "options": ["Root देखि सबैभन्दा टाढाको leaf सम्मको edges (वा nodes) को अधिकतम सङ्ख्या", "कुल leaves सङ्ख्या", "कुल nodes सङ्ख्या", "Root को मान"],
    "answerIndex": 0,
    "explanation": "परिभाषाअनुसार edge-count (root-only को 0) वा node-count (root-only को 1) प्रयोग हुन सक्छ।"
  },
  {
    "id": "cs-441",
    "question": "OS मा 'context switch' हुँदा कुन कार्य हुन्छ?",
    "options": ["CPU मा चलिरहेको प्रक्रिया/thread को अवस्था सेभ गरी अर्को ready प्रक्रिया/thread को अवस्था लोड गर्ने", "RAM झिक्ने", "Disk फर्म्याट गर्ने", "मनिटर अफ गर्ने"],
    "answerIndex": 0,
    "explanation": "Multitasking सम्भव बनाउन OS ले context switch मार्फत प्रक्रियाहरूबीच CPU बाँड्छ।"
  },
  {
    "id": "cs-442",
    "question": "Mobile chipset मा 'DSP / audio offload' को मुख्य फाइदा के हो?",
    "options": ["लामो समय music/voice playback वा call मा मुख्य CPU नब्युँझाई ब्याट्री जोगाउने", "स्क्रिन चम्काउने", "फाइल डिलिट गर्ने", "SIM काट्ने"],
    "answerIndex": 0,
    "explanation": "Audio decoding/processing कम-पावर खण्डमा अफलोड गर्दा ब्याट्री खपत घट्छ।"
  },
  {
    "id": "cs-443",
    "question": "ARM64 मा 'condition flags' (`N`, `Z`, `C`, `V`) के जनाउँछन्?",
    "options": ["Negative, Zero, Carry र Overflow अवस्था", "North, Zone, Cache, Volt", "Node, Zip, Core, Vector", "Null, Zero, Code, Virtual"],
    "answerIndex": 0,
    "explanation": "`CMP`/`SUBS`/`ADDS` जस्ता flags-setting instructions पछि `N`, `Z`, `C`, `V` ले conditional branches तय गर्छन्।"
  },
  {
    "id": "cs-444",
    "question": "C भाषामा `void *` (generic pointer) को एक प्रमुख विशेषता के हो?",
    "options": ["कुनै निश्चित type नतोकी जुनसुकै data pointer राख्न सकिने (dereference अघि उचित type cast चाहिने)", "सधैँ integer मात्र राख्ने", "फाइल मात्र खोल्ने", "Loop चलाउने"],
    "answerIndex": 0,
    "explanation": "`malloc` वा generic callbacks मा `void *` व्यापक प्रयोग हुन्छ तर सीधा dereference गरिँदैन।"
  },
  {
    "id": "cs-445",
    "question": "C++ मा `std::vector::push_back` र `emplace_back` बीचको सामान्य फरक के हो?",
    "options": ["`emplace_back` ले vector भित्रै सिधै arguments बाट element construct गर्न सक्छ", "`emplace_back` ले तत्व मेटाउँछ", "`push_back` ले disk मा लेख्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`emplace_back` ले अस्थायी वस्तु बनाई सार्ने/कपी गर्ने चरण जोगाउन सक्छ।"
  },
  {
    "id": "cs-446",
    "question": "Java मा `package` र `import` को मुख्य उद्देश्य के हो?",
    "options": ["Classes व्यवस्थित गर्न, नाम द्वन्द्व रोक्न र अन्य प्याकेजका classes प्रयोग गर्न", "RAM थप्न", "स्क्रिन उल्टाउन", "Wi-Fi काट्न"],
    "answerIndex": 0,
    "explanation": "`package` ले namespace/directory समूह बनाउँछ र `import` ले छोटो नामबाट वर्ग प्रयोग गर्न दिन्छ।"
  },
  {
    "id": "cs-447",
    "question": "Python मा `range(start, stop, step)` ले कुन मानहरू समेट्छ?",
    "options": ["`start` बाट सुरु भई `step` अनुसार बढ्दै/घट्दै `stop` (exclusive) अघिसम्म", "`stop` समेत समावेश गरी सधैँ", "केवल negative numbers", "केवल strings"],
    "answerIndex": 0,
    "explanation": "जस्तै `range(0, 5, 2)` ले `0, 2, 4` दिन्छ (`5` समावेश हुँदैन)।"
  },
  {
    "id": "cs-448",
    "question": "Assembly मा 'instruction set architecture (ISA)' र 'microarchitecture' बीच के फरक छ?",
    "options": ["ISA सफ्टवेयरले देख्ने instruction/register नियम हो; microarchitecture त्यसको भौतिक कार्यान्वयन (pipeline, cache, execution units) हो", "दुवै एउटै हुन्", "ISA केवल RAM हो", "Microarchitecture केवल Python हो"],
    "answerIndex": 0,
    "explanation": "एउटै ISA (जस्तै x86-64 वा ARM64) मा फरक-फरक microarchitectures (फरक cache/pipeline/cores) हुन सक्छन्।"
  },
  {
    "id": "cs-449",
    "question": "Laptop मा 'keyboard rollover / anti-ghosting' केसँग सम्बन्धित छ?",
    "options": ["एकै समयमा धेरै keys थिच्दा पनि सही key presses दर्ता हुने/नहराउने क्षमता", "मनिटर रङ", "ब्याट्री क्षमता", "SSD गति"],
    "answerIndex": 0,
    "explanation": "छिटो टाइप गर्दा वा gaming मा एकसाथ धेरै keys थिच्दा ghosting/missed keys कम गर्न matrix/controller डिजाइन गरिन्छ।"
  },
  {
    "id": "cs-450",
    "question": "Linux मा `systemctl enable <service>` र `systemctl start <service>` बीच के फरक छ?",
    "options": ["`enable` ले boot हुँदा स्वतः सुरु हुने symlink बनाउँछ; `start` ले अहिले तुरुन्त सेवा सुरु गर्छ", "`start` ले फाइल मेटाउँछ", "`enable` ले RAM थप्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "अहिले चलाउन `start` र पछि boot मा स्वतः चलाउन `enable` प्रयोग गरिन्छ (दुवै सँगै `--now` बाट पनि गर्न सकिन्छ)।"
  },
  {
    "id": "cs-451",
    "question": "Bash मा `wc -l file.txt` कमान्डले के गणना गर्छ?",
    "options": ["`file.txt` मा रहेका newline (`\n`) लाइनहरूको सङ्ख्या", "शब्दहरूको रङ", "फाइलको आकार MB मा", "PID सङ्ख्या"],
    "answerIndex": 0,
    "explanation": "`wc -l` (word count, lines) ले लाइन गन्ती छिटो निकाल्छ।"
  },
  {
    "id": "cs-452",
    "question": "Deque (Double-Ended Queue) मा कुन अपरेसनहरू सम्भव हुन्छन्?",
    "options": ["दुवै छेउ (front र back) बाट insert र delete", "एक छेउबाट मात्र push/pop", "केवल sorting", "केवल hashing"],
    "answerIndex": 0,
    "explanation": "Deque ले अगाडि र पछाडि दुवैतिरबाट ओ(1) औसतमा तत्व राख्न/निकाल्न दिन्छ।"
  },
  {
    "id": "cs-453",
    "question": "OS मा 'virtual memory' को एक प्रमुख फाइदा के हो?",
    "options": ["भौतिक RAM भन्दा ठूलो address space र प्रक्रियाहरूबीच memory isolation/protection दिने", "CPU कोर थप्ने", "कीबोर्ड हटाउने", "मनिटर उज्यालो पार्ने"],
    "answerIndex": 0,
    "explanation": "प्रत्येक प्रक्रियालाई आफ्नै virtual address space दिँदा सुरक्षा र ठूला प्रोग्राम चलाउन सजिलो हुन्छ।"
  },
  {
    "id": "cs-454",
    "question": "Mobile chipset मा 'ISP' र 'camera sensor' बीचको मुख्य भूमिका के हो?",
    "options": ["Sensor ले प्रकाशलाई electrical/raw signal मा बदल्छ; ISP ले noise/color/HDR/video प्रशोधन गर्छ", "ISP ले लेन्स घुमाउँछ", "Sensor ले 5G पठाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Sensor बाट आएको raw Bayer/sensor data ISP मा प्रशोधन भई फोटो वा भिडियो बन्छ।"
  },
  {
    "id": "cs-455",
    "question": "x86-64 मा 'ret' (return) instruction ले सामान्यतः के गर्छ?",
    "options": ["Stack बाट return address पप गरी instruction pointer (`RIP`) मा राखेर caller तर्फ फर्कन्छ", "हार्डडिस्क मेटाउँछ", "Wi-Fi काट्छ", "मनिटर बन्द गर्छ"],
    "answerIndex": 0,
    "explanation": "`CALL` ले stack मा पुस गरेको return ठेगाना `RET` ले निकालेर नियन्त्रण फिर्ता गर्छ।"
  },
  {
    "id": "cs-456",
    "question": "C भाषामा `char str[] = \"abc\";` मा array को आकार (byte मा) कति हुन्छ?",
    "options": ["4 bytes (`'a'`, `'b'`, `'c'` र null terminator `'\\0'` सहित)", "3 bytes मात्र", "8 bytes सधैँ", "1 byte"],
    "answerIndex": 0,
    "explanation": "C string literal मा अन्त्यमा null character `'\\0'` समेत रहने भएकाले `sizeof(str)` सामान्यतः 4 हुन्छ।"
  },
  {
    "id": "cs-457",
    "question": "C++ मा `std::unique_lock` र `std::lock_guard` बीचको एक फरक के हो?",
    "options": ["`std::unique_lock` मा lock ढिला लिन/छोड्न वा `std::condition_variable` सँग काम गर्न लचकता हुन्छ", "`lock_guard` ले disk मा लेख्छ", "`unique_lock` मा mutex चाहिँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`lock_guard` सरल RAII lock हो; `unique_lock` ले manual lock/unlock र condition variables समर्थन गर्छ।"
  },
  {
    "id": "cs-458",
    "question": "Java मा `interface` मा `static` method किन उपयोगी हुन्छ?",
    "options": ["सो interface सँग सम्बन्धित helper/utility विधि interface मै राख्न", "Class डिलिट गर्न", "RAM थप्न", "स्क्रिन उल्टाउन"],
    "answerIndex": 0,
    "explanation": "Implementing class को instance बिना नै `InterfaceName.method()` बाट उपयोगिता विधि कल गर्न सकिन्छ।"
  },
  {
    "id": "cs-459",
    "question": "Python मा `tuple` को तत्व बदल्न खोज्दा के हुन्छ?",
    "options": ["`TypeError` आउँछ (किनकि tuple immutable हो)", "तत्व 0 हुन्छ", "सूची उल्टिन्छ", "केही हुँदैन"],
    "answerIndex": 0,
    "explanation": "Tuple सृजना भएपछि त्यसका तत्व assignment (`t[0] = x`) बाट बदल्न मिल्दैन।"
  },
  {
    "id": "cs-460",
    "question": "Assembly मा 'register indirect addressing' भन्नाले के बुझिन्छ?",
    "options": ["Register भित्र रहेको मानलाई memory ठेगाना मानेर सो ठेगानाको डेटा पढ्ने/लेख्ने", "मनिटरको रङ हेर्ने", "फाइल नाम फेर्ने", "ब्याट्री नाप्ने"],
    "answerIndex": 0,
    "explanation": "जस्तै `[RAX]` वा `[X0]` ले `RAX`/`X0` मा भएको ठेगानाको memory location जनाउँछ।"
  },
  {
    "id": "cs-461",
    "question": "Laptop मा 'sRGB', 'DCI-P3' वा 'NTSC' सामान्यतः के नाप्न प्रयोग हुन्छन्?",
    "options": ["Display प्यानलले देखाउन सक्ने रंग दायरा (color gamut)", "ब्याट्री चार्ज गति", "SSD read/write MB/s", "CPU clock GHz"],
    "answerIndex": 0,
    "explanation": "Color gamut कभरेजले फोटो/भिडियो/डिजाइन काममा रंग कति यथार्थपरक देखिन सक्छ भन्ने बुझाउँछ।"
  },
  {
    "id": "cs-462",
    "question": "Linux मा `chown user:group file.txt` कमान्डले के गर्छ?",
    "options": ["`file.txt` को मालिक (owner) र समूह (group) बदल्छ", "फाइल मेटाउँछ", "फाइल zip गर्छ", "नेटवर्क ping गर्छ"],
    "answerIndex": 0,
    "explanation": "`chown` ले फाइल वा directory को ownership र group ownership अद्यावधिक गर्छ।"
  },
  {
    "id": "cs-463",
    "question": "Bash मा `$#` विशेष variable ले के जनाउँछ?",
    "options": ["Script वा function मा पठाइएका positional arguments को सङ्ख्या", "पछिल्लो PID", "RAM आकार", "लाइन सङ्ख्या"],
    "answerIndex": 0,
    "explanation": "`$#` ले कतिवटा arguments दिइएका छन् भन्ने गन्ती देखाउँछ।"
  },
  {
    "id": "cs-464",
    "question": "Graph मा 'Connected component' भन्नाले के बुझिन्छ?",
    "options": ["Undirected graph को अधिकतम subgraph जहाँ जुनसुकै दुई vertices बीच बाटो हुन्छ", "सबै edge 0 भएको graph", "Tree मात्र", "Cycle मात्र"],
    "answerIndex": 0,
    "explanation": "Disjoint connected components मिलेर पूरा undirected graph बन्छ।"
  },
  {
    "id": "cs-465",
    "question": "OS मा 'page replacement' किन आवश्यक पर्छ?",
    "options": ["भौतिक RAM frames भरिएर नयाँ page लोड गर्नुपर्ने हुँदा कुनै पुरानो page खाली गर्न", "मनिटर सफा गर्न", "कीबोर्ड बन्द गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "सीमित physical memory मा धेरै pages चाहिँदा कुन page हटाउने (LRU, FIFO, Clock आदि) भन्ने नीति चाहिन्छ।"
  },
  {
    "id": "cs-466",
    "question": "Mobile chipset मा '5G modem' र 'application processor (AP)' सँगै एउटै die मा हुँदा सामान्यतः के फाइदा हुन्छ?",
    "options": ["Integrated SoC ले बोर्ड स्पेस बचाउने र कम power/latency मा काम गर्न सघाउने", "स्क्रिन नफुट्ने", "ब्याट्री आफैँ बढ्ने", "फाइल मेटाउने"],
    "answerIndex": 0,
    "explanation": "Integrated SoC डिजाइनले मोबाइल भित्र ठाउँ र power दक्षता सुधार गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-467",
    "question": "ARM64 मा 'System Register' (जस्तै `SCTLR_EL1`, `TTBR0_EL1`) मुख्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["MMU, caches, exception/system नियन्त्रण र page table base ठेगाना व्यवस्थापन", "अडियो बजाउन", "माउस हलाउन", "फाइल लेख्न"],
    "answerIndex": 0,
    "explanation": "OS kernel ले privilege तहमा system registers मार्फत MMU र hardware नियन्त्रण गर्छ।"
  },
  {
    "id": "cs-468",
    "question": "C भाषामा `enum` को पहिलो सदस्यको मान (नतोकेमा) सामान्यतः के हुन्छ?",
    "options": ["`0` (र पछिल्ला सदस्य क्रमशः `1, 2, ...` हुँदै जान्छन्)", "`1` सधैँ", "`-1` सधैँ", "Undefined सधैँ"],
    "answerIndex": 0,
    "explanation": "C मा explicit मान नदिइएमा पहिलो enumerator `0` बाट सुरु भई क्रमशः 1 ले बढ्छ।"
  },
  {
    "id": "cs-469",
    "question": "C++ मा `std::pair` र `std::tuple` केका लागि प्रयोग हुन्छन्?",
    "options": ["दुई (`pair`) वा धेरै (`tuple`) फरक/समान प्रकारका मान एकै एकाइमा राख्न", "हार्डडिस्क फर्म्याट गर्न", "नेटवर्क काट्न", "स्क्रिन अफ गर्न"],
    "answerIndex": 0,
    "explanation": "Function बाट धेरै मान फर्काउन वा जोडी/समूहमा राख्न `pair` र `tuple` उपयोगी हुन्छन्।"
  },
  {
    "id": "cs-470",
    "question": "Java मा `finally` block कहिले चल्छ?",
    "options": ["`try` वा `catch` पूरा भएपछि (सामान्यतः exception आए पनि नआए पनि)", "Exception नआए मात्र", "Program सुरु हुनुअघि", "कहिले चल्दैन"],
    "answerIndex": 0,
    "explanation": "Cleanup कार्य सुनिश्चित गर्न `finally` block उपयोगी हुन्छ।"
  },
  {
    "id": "cs-471",
    "question": "Python मा `try ... except Exception as e:` मा `as e` ले के दिन्छ?",
    "options": ["उत्पन्न भएको exception object को सन्दर्भ (त्रुटिको विवरण/सन्देश हेर्न)", "फाइलको नाम", "IP ठेगाना", "RAM आकार"],
    "answerIndex": 0,
    "explanation": "`as e` बाट `e` प्रयोग गरी logging वा debugging मा त्रुटि विवरण हेर्न सकिन्छ।"
  },
  {
    "id": "cs-472",
    "question": "Assembly मा 'endianness' को प्रभाव कहिले स्पष्ट देखिन्छ?",
    "options": ["Multi-byte integer लाई byte-by-byte memory वा network/file layout मा हेर्दा/लेख्दा", "१-byte char पढ्दा मात्र", "मनिटर अफ हुँदा", "माउस नहलाउँदा"],
    "answerIndex": 0,
    "explanation": "जस्तै 32-bit `0x12345678` लाई memory bytes मा हेर्दा little-endian र big-endian को क्रम फरक देखिन्छ।"
  },
  {
    "id": "cs-473",
    "question": "Laptop मा 'battery cycle count' भन्नाले के बुझिन्छ?",
    "options": ["ब्याट्रीको कुल क्षमताको १००% बराबर चार्ज/डिस्चार्ज चक्र (एकैपटक वा टुक्रा-टुक्रा मिलाएर)", "CPU कोर सङ्ख्या", "SSD को आकार", "Wi-Fi च्यानल"],
    "answerIndex": 0,
    "explanation": "जस्तै ५०% प्रयोग गरी चार्ज र फेरि ५०% प्रयोग गरी चार्ज गर्दा लगभग १ cycle मानिन्छ।"
  },
  {
    "id": "cs-474",
    "question": "Linux मा `grep -c \"error\" app.log` कमान्डले के देखाउँछ?",
    "options": ["`app.log` मा `\"error\"` मिलेका लाइनहरूको सङ्ख्या", "Error भएका लाइन डिलिट गर्छ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 0,
    "explanation": "`-c` (count) ले मिल्ने लाइन गन्ती मात्र प्रिन्ट गर्छ।"
  },
  {
    "id": "cs-475",
    "question": "Bash मा `[[ -e \"$path\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$path` मा कुनै फाइल, directory वा link छ कि छैन (अस्तित्व)", "फाइल executable छ कि छैन", "IP ping हुन्छ कि हुँदैन", "PID छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`-e` (exists) ले सो path अस्तित्वमा छ कि छैन भनेर जाँच गर्छ।"
  },
  {
    "id": "cs-476",
    "question": "Recursion मा 'call stack' किन चाहिन्छ?",
    "options": ["प्रत्येक सक्रिय function call को स्थानीय अवस्था र फर्कने ठेगाना क्रमशः राख्न", "मनिटर चम्काउन", "फाइल मेटाउन", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "Nested/recursive calls सकिएपछि पछिल्लो call बाट अघिल्लोमा फर्कन stack frame संरचना चाहिन्छ।"
  },
  {
    "id": "cs-477",
    "question": "OS मा 'zombie process' हटाउन सामान्यतः के गर्नुपर्छ?",
    "options": ["Parent process ले `wait()`/`waitpid()` बाट exit status पढ्ने वा parent समाप्त भए init/systemd ले reap गर्ने", "फाइल मेटाउने", "मनिटर अफ गर्ने", "RAM झिक्ने"],
    "answerIndex": 0,
    "explanation": "Zombie पहिले नै मरिसकेको हुन्छ; parent ले status उठाएपछि process table बाट हट्छ।"
  },
  {
    "id": "cs-478",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["On-device AI/ML कार्यहरू CPU/GPU भन्दा कम power र छिटो गतिमा चलाउने", "सिम कार्ड काट्ने", "ब्याट्री तताउने", "स्क्रिन उल्टाउने"],
    "answerIndex": 0,
    "explanation": "Specialized tensor/matrix units ले AI workloads मा दक्षता बढाउँछन्।"
  },
  {
    "id": "cs-479",
    "question": "x86-64 मा 'base pointer' (`RBP`) सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Stack frame को स्थिर आधार देखाउन (local variables र parameters offset बाट पहुँच गर्न)", "मनिटरको रङ बदल्न", "फाइल मेटाउन", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "`RSP` परिवर्तन भए पनि `RBP` बाट stack frame भित्रका variables र arguments ठ्याक्कै पत्ता लगाउन सकिन्छ।"
  },
  {
    "id": "cs-480",
    "question": "C भाषामा `sizeof(int)` को मान सधैँ 4 bytes नै हुन्छ कि architecture/compiler अनुसार फरक पर्न सक्छ?",
    "options": ["Architecture र compiler/data model अनुसार फरक पर्न सक्छ (यद्यपि आधुनिक 32/64-bit प्रणालीमा प्रायः 4 bytes हुन्छ)", "सधैँ 1 byte हुन्छ", "सधैँ 16 bytes हुन्छ", "सधैँ 0 हुन्छ"],
    "answerIndex": 0,
    "explanation": "C मानकले न्यूनतम आकार/सम्बन्ध तोक्छ, त्यसैले पोर्टेबिलिटीका लागि `sizeof` र `<stdint.h>` (`int32_t` आदि) प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-481",
    "question": "C++ मा `std::unordered_map` मा custom key प्रयोग गर्दा सामान्यतः के चाहिन्छ?",
    "options": ["Hash function र equality comparison (`==`) उपलब्ध हुनुपर्छ", "Disk partition", "HTML tag", "Audio driver"],
    "answerIndex": 0,
    "explanation": "Bucket पत्ता लगाउन hash र collision भित्र key मिलान गर्न equality operator चाहिन्छ।"
  },
  {
    "id": "cs-482",
    "question": "Java मा `StringBuilder.append()` ले सामान्यतः के गर्छ?",
    "options": ["अवस्थित mutable buffer को अन्त्यमा नयाँ text जोड्छ", "नयाँ file बनाउँछ", "नेटवर्क काट्छ", "RAM मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "`StringBuilder` भित्री character/byte array मा सिधै जोड्दै जान्छ।"
  },
  {
    "id": "cs-483",
    "question": "Python मा `dict` मा `'key' in d` जाँच्दा के हुन्छ?",
    "options": ["`key` dictionary को keys भित्र छ कि छैन भनेर True/False दिन्छ", "Key मेटाउँछ", "Value sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "Dictionary को membership परीक्षण (`in`) ले keys मा खोज्छ।"
  },
  {
    "id": "cs-484",
    "question": "Assembly मा 'conditional jump' (जस्तै `JZ`/`JE` वा `B.NE`) कहिले लिइन्छ?",
    "options": ["अघिल्लो तुलना/गणनाबाट सेट भएका condition flags शर्त मिल्दा मात्र", "सधैँ हरेक पटक", "कहिले पनि होइन", "मनिटर बन्द हुँदा"],
    "answerIndex": 0,
    "explanation": "Conditional branch ले `if`/`else` वा loop exit शर्तअनुसार नियन्त्रण सार्छ।"
  },
  {
    "id": "cs-485",
    "question": "Laptop मा 'cooling fan dust buildup' ले के समस्या निम्त्याउन सक्छ?",
    "options": ["हावा प्रवाह रोकिई तापक्रम बढ्ने र thermal throttling वा fan noise बढ्ने", "RAM आफैँ बढ्ने", "SSD खाली हुने", "Wi-Fi पासवर्ड मेटिने"],
    "answerIndex": 0,
    "explanation": "Heatsink र fan मा धुलो जमे ताप बाहिर निस्कन गाह्रो भई sustained प्रदर्शन घट्न सक्छ।"
  },
  {
    "id": "cs-486",
    "question": "Linux मा `tail -f /var/log/syslog` कमान्डले के गर्छ?",
    "options": ["Log फाइलका अन्तिम लाइनहरू देखाउँदै नयाँ थपिने लाइनहरू real-time मा पछ्याउँछ", "फाइल मेटाउँछ", "फाइल zip गर्छ", "CPU रोक्छ"],
    "answerIndex": 0,
    "explanation": "`-f` (follow) ले live log अनुगमन गर्न धेरै उपयोगी हुन्छ।"
  },
  {
    "id": "cs-487",
    "question": "Bash मा `[[ -r \"$file\" ]]` र `[[ -w \"$file\" ]]` ले के जाँच गर्छन्?",
    "options": ["वर्तमान प्रयोगकर्तालाई `$file` पढ्ने (`-r`) र लेख्ने (`-w`) अनुमति छ कि छैन", "फाइलको आकार MB मा", "फाइलको रङ", "PID सङ्ख्या"],
    "answerIndex": 0,
    "explanation": "Script चलाउनुअघि फाइल read/write गर्न मिल्छ कि छैन जाँच्न यी परीक्षण प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-488",
    "question": "Binary tree मा 'balanced' tree भन्नाले सामान्यतः के बुझिन्छ?",
    "options": ["Subtrees को उचाइमा ठूलो असन्तुलन नहुने गरी tree को उचाइ O(log n) तिर राखिएको अवस्था", "सबै nodes एउटै मान भएको", "Edges नभएको", "Leaves मात्र भएको"],
    "answerIndex": 0,
    "explanation": "सन्तुलित tree ले खोज, insertion र deletion को समय छिटो राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-489",
    "question": "OS मा 'paging' र 'swapping' बीचको एक सामान्य फरक के हो?",
    "options": ["Paging ले निश्चित आकारका pages/frames मा virtual-physical memory व्यवस्थापन गर्छ; swapping ले प्रक्रिया वा pages बाह्य swap/backing store मा सार्छ", "Swapping मा RAM चाहिँदैन", "Paging केवल नेटवर्क हो", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Modern OS मा demand paging र page-level swap/paging-out सँगसँगै प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-490",
    "question": "Mobile chipset मा 'GPU' र 'Display' बीचको एक मुख्य भूमिका के हो?",
    "options": ["GPU ले UI/games/graphics frames render गर्छ र display controller/panel ले स्क्रीनमा देखाउँछ", "Display ले CPU compile गर्छ", "GPU ले SIM पठाउँछ", "कुनै सम्बन्ध छैन"],
    "answerIndex": 0,
    "explanation": "Rendered frames framebuffer/display pipeline मार्फत panel मा refresh हुन्छन्।"
  },
  {
    "id": "cs-491",
    "question": "ARM64 मा 'load pair' / 'store pair' (`LDP` / `STP`) instructions किन उपयोगी हुन्छन्?",
    "options": ["दुईवटा registers एकसाथ load/store गरी stack frame र memory transfer छिटो बनाउन", "मनिटर सफा गर्न", "फाइल मेटाउन", "Wi-Fi काट्न"],
    "answerIndex": 0,
    "explanation": "Function prologue/epilogue मा `x29`/`x30` वा pairs सुरक्षित गर्दा `LDP`/`STP` ले code र cycles जोगाउन सक्छ।"
  },
  {
    "id": "cs-492",
    "question": "C भाषामा `fopen(\"data.txt\", \"r\")` असफल भए के फर्काउँछ?",
    "options": ["`NULL` pointer", "`0` integer", "`-1` सधैँ", "नयाँ फाइल बनाउँछ"],
    "answerIndex": 0,
    "explanation": "फाइल नभए वा अनुमति नपुगे `fopen` ले `NULL` फर्काउँछ, त्यसैले सधैँ जाँच गर्नुपर्छ।"
  },
  {
    "id": "cs-493",
    "question": "C++ मा `std::unique_ptr` को स्वामित्व अर्को `unique_ptr` मा सार्न के प्रयोग गरिन्छ?",
    "options": ["`std::move(ptr)`", "`delete ptr` मात्र", "`ptr + 1`", "`free(ptr)`"],
    "answerIndex": 0,
    "explanation": "`unique_ptr` copy गर्न मिल्दैन; `std::move` बाट स्वामित्व हस्तान्तरण गरिन्छ।"
  },
  {
    "id": "cs-494",
    "question": "Java मा `ArrayList.size()` र `capacity` बीचको व्यावहारिक अवस्था के हो?",
    "options": ["`size()` ले हाल राखिएका elements सङ्ख्या दिन्छ; भित्री array भरिए स्वतः resize हुन्छ", "दुवै सधैँ 0 हुन्छन्", "`size()` disk आकार हो", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`ArrayList` ले dynamic array प्रयोग गर्छ र तत्व थपिँदै जाँदा आवश्यकताअनुसार क्षमता बढाउँछ।"
  },
  {
    "id": "cs-495",
    "question": "Python मा `set` मा तत्व थप्न कुन विधि सामान्यतः प्रयोग हुन्छ?",
    "options": ["`.add(elem)`", "`.push(elem)`", "`.append_key()`", "`.put()`"],
    "answerIndex": 0,
    "explanation": "Set मा नयाँ तत्व राख्न `.add(elem)` प्रयोग गरिन्छ (र पहिले नै भए दोहोरिँदैन)।"
  },
  {
    "id": "cs-496",
    "question": "Assembly मा 'instruction fetch' र 'instruction decode' बीच के फरक छ?",
    "options": ["Fetch ले memory/cache बाट instruction ल्याउँछ; decode ले त्यसको opcode र operands को अर्थ बुझ्छ", "Decode ले RAM बढाउँछ", "Fetch ले फाइल मेटाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Pipeline मा fetched instruction लाई decode गरी कुन execution unit चलाउने तय गरिन्छ।"
  },
  {
    "id": "cs-497",
    "question": "Laptop मा 'USB-C Alt Mode' (जस्तै DisplayPort Alt Mode) ले के सम्भव बनाउँछ?",
    "options": ["USB-C cable का wires मार्फत native video/display signal पठाउने", "RAM थप्ने", "कीबोर्ड हटाउने", "SSD मेटाउने"],
    "answerIndex": 0,
    "explanation": "Alt Mode ले USB-C port बाट बाह्य monitor मा display signal पठाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-498",
    "question": "Linux मा `head -n 20 file.txt` कमान्डले के देखाउँछ?",
    "options": ["`file.txt` का सुरुका २० लाइनहरू", "अन्तिम २० लाइनहरू", "२० MB डेटा", "२० वटा processes"],
    "answerIndex": 0,
    "explanation": "`head -n 20` ले सुरुका लाइन र `tail -n 20` ले अन्त्यका लाइन देखाउँछन्।"
  },
  {
    "id": "cs-499",
    "question": "Bash मा `[[ -s \"$file\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$file` अवस्थित छ र यसको आकार 0 bytes भन्दा ठूलो छ कि छैन", "फाइल hidden छ कि छैन", "फाइल encrypted छ कि छैन", "नेटवर्क खुला छ कि छैन"],
    "answerIndex": 0,
    "explanation": "खाली (0-byte) फाइल होइन भन्ने निश्चित गर्न `-s` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-500",
    "question": "Algorithm विश्लेषणमा 'space complexity' भन्नाले के बुझिन्छ?",
    "options": ["इनपुट आकार n सँगै एल्गोरिदमले प्रयोग गर्ने अतिरिक्त/कुल memory वृद्धि दर", "प्रोग्राम चल्ने घडी समय", "मनिटरको आकार", "इन्टरनेट गति"],
    "answerIndex": 0,
    "explanation": "Input बाहेकको अतिरिक्त ठाउँलाई auxiliary space र कुल मेमोरीलाई space complexity सन्दर्भमा बुझिन्छ।"
  },

  {
    "id": "cs-501",
    "question": "Linux मा `mount` कमान्डको मुख्य उद्देश्य के हो?",
    "options": ["Filesystem लाई directory tree को mount point मा जोड्ने", "RAM खाली गर्ने", "CPU clock बढाउने", "Password बदल्ने"],
    "answerIndex": 0,
    "explanation": "`mount` ले partition वा virtual filesystem लाई directory path मा जोडेर प्रणालीबाट पहुँचयोग्य बनाउँछ।"
  },
  {
    "id": "cs-502",
    "question": "Bash मा `$(($a + $b))` भित्र के गरिन्छ?",
    "options": ["नेटवर्क ping", "Integer arithmetic मूल्याङ्कन", "फाइल मेटाउने", "Git branch बनाउने"],
    "answerIndex": 1,
    "explanation": "`$((...))` ले arithmetic expansion गरी गणितीय गणनाको नतिजा दिन्छ।"
  },
  {
    "id": "cs-503",
    "question": "Selection sort एल्गोरिदमको time complexity सामान्यतः कति हुन्छ?",
    "options": ["O(1)", "O(n^2)", "O(log n)", "O(n!)"],
    "answerIndex": 1,
    "explanation": "हरेक पासमा बाँकी भागबाट न्यूनतम तत्व खोज्दा best, average र worst तीनै अवस्थामा O(n^2) तुलना हुन्छन्।"
  },
  {
    "id": "cs-504",
    "question": "OS मा 'busy waiting' भन्नाले के बुझिन्छ?",
    "options": ["प्रक्रिया lock/शर्त नमिलेसम्म sleep नगरी निरन्तर loop चलाएर CPU खपत गर्नु", "RAM आफैँ खाली हुनु", "Disk फर्म्याट हुनु", "Wi-Fi जोडिनु"],
    "answerIndex": 0,
    "explanation": "Busy waiting मा प्रक्रियाले sleep नगरी polling/spinning गरिरहन्छ, जसले अरू कामको CPU समय लिन सक्छ।"
  },
  {
    "id": "cs-505",
    "question": "Linux kernel मा 'kprobe' वा 'tracepoint' सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["Kernel भित्रका घटना/functions मा observability र profiling/tracing गर्न", "स्क्रिन उल्टाउन", "SIM काट्न", "फाइल zip गर्न"],
    "answerIndex": 0,
    "explanation": "Kernel व्यवहार र latency बुझ्न tracepoints, kprobes र eBPF tracing व्यापक प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-506",
    "question": "Mobile chipset मा 'fast charging' प्रविधिमा सामान्यतः के समन्वय हुन्छ?",
    "options": ["Charger र फोन/PMIC बीच voltage/current र तापक्रम नियन्त्रण", "स्क्रिनको ग्लास बनाउने", "फाइल मेटाउने", "कीबोर्ड सफा गर्ने"],
    "answerIndex": 0,
    "explanation": "Battery को ताप र aging सीमित राख्दै छिटो ऊर्जा दिन protocol handshake र thermal/PMIC नियन्त्रण गरिन्छ।"
  },
  {
    "id": "cs-507",
    "question": "x86-64 मा 'ASLR' (Address Space Layout Randomization) को मुख्य सुरक्षा उद्देश्य के हो?",
    "options": ["Stack, heap र libraries को ठेगाना अनियमित बनाई memory exploitation कठिन पार्ने", "CPU गति बढाउने", "RAM साइज घटाउने", "रङ फेर्ने"],
    "answerIndex": 0,
    "explanation": "ठेगाना स्थिर नहुँदा buffer overflow शोषणमा fixed jump/gadget ठेगाना अनुमान गर्न गाह्रो हुन्छ।"
  },
  {
    "id": "cs-508",
    "question": "C भाषामा `strcmp(s1, s2)` ले समान strings हुँदा के फर्काउँछ?",
    "options": ["`0`", "`1` सधैँ", "`-1` सधैँ", "`NULL`"],
    "answerIndex": 0,
    "explanation": "`strcmp` ले `s1` र `s2` बराबर भए `0` तथा lexicographical क्रमअनुसार ऋणात्मक वा धनात्मक मान दिन्छ।"
  },
  {
    "id": "cs-509",
    "question": "C++ मा `std::vector::clear()` कल गर्दा के हुन्छ?",
    "options": ["Elements हटेर `size()` शून्य हुन्छ (तर `capacity()` सामान्यतः उही रहन सक्छ)", "Vector को pointer मेटाउँछ", "Disk फर्म्याट गर्छ", "Wi-Fi काट्छ"],
    "answerIndex": 0,
    "explanation": "`clear()` ले सबै तत्व नष्ट/हटाउँछ तर allocated capacity सामान्यतः कायम रहन्छ (`shrink_to_fit()` छुट्टै हो)।"
  },
  {
    "id": "cs-510",
    "question": "Java मा `null` reference मा instance method कल गर्दा कुन exception आउँछ?",
    "options": ["`NullPointerException`", "`ArithmeticException`", "`ClassCastException`", "`OutOfMemoryError`"],
    "answerIndex": 0,
    "explanation": "`null` object बाट field वा instance method पहुँच गर्न खोज्दा `NullPointerException` फ्याँकिन्छ।"
  },
  {
    "id": "cs-511",
    "question": "Python मा `s[::-1]` slicing ले string वा list मा के गर्छ?",
    "options": ["तत्वहरू उल्टो (reversed) क्रममा नयाँ copy बनाउँछ", "पहिलो तत्व मेटाउँछ", "तत्वहरू sort गर्छ", "संख्या जोड्छ"],
    "answerIndex": 0,
    "explanation": "`step = -1` राख्दा अन्त्यदेखि सुरुसम्म उल्टो क्रममा slice बन्छ।"
  },
  {
    "id": "cs-512",
    "question": "Assembly मा 'ADD' instruction ले सामान्यतः के गर्छ?",
    "options": ["दुई operands जोडेर नतिजा destination मा राख्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 0,
    "explanation": "`ADD` ले arithmetic योग गर्छ र आवश्यकताअनुसार carry/zero/overflow flags मिलाउँछ।"
  },
  {
    "id": "cs-513",
    "question": "Laptop मा 'trackpad palm rejection' किन उपयोगी हुन्छ?",
    "options": ["टाइप गर्दा हत्केला/palm छुँदा अनपेक्षित cursor jump वा click रोक्न", "ब्याट्री चार्ज गर्न", "SSD खाली गर्न", "स्क्रिन उल्टाउन"],
    "answerIndex": 0,
    "explanation": "Touch/palm नमुना र typing अवस्था छुट्याएर palm rejection ले लेखाइमा बाधा कम गर्छ।"
  },
  {
    "id": "cs-514",
    "question": "Linux मा `chmod 2755 dir` मा `2` (setgid) ले directory मा के गर्छ?",
    "options": ["त्यो directory भित्र बन्ने नयाँ files/subdirectories ले directory को group स्वतः पाउँछन्", "फाइल read-only हुन्छ", "Directory स्वतः खाली हुन्छ", "Password मेटिन्छ"],
    "answerIndex": 0,
    "explanation": "Shared team directory मा नयाँ फाइलको group एकरूप राख्न directory मा setgid (`2`) उपयोगी हुन्छ।"
  },
  {
    "id": "cs-515",
    "question": "Bash मा `[[ \"$a\" == \"$b\" ]]` तुलनाले के जाँच गर्छ?",
    "options": ["दुई strings बराबर छन् कि छैनन्", "दुई PID बराबर छन् कि छैनन्", "RAM बराबर छ कि छैन", "फाइल executable छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`[[ ... ]]` भित्र `==` ले string equality (वा pattern matching, quote नगरेमा) जाँच गर्छ।"
  },
  {
    "id": "cs-516",
    "question": "Graph मा 'Dijkstra' एल्गोरिदमको आधारभूत समय जटिलता (min-heap सहित) सामान्यतः कति लेखिन्छ?",
    "options": ["O((V + E) log V)", "O(1)", "O(V!)", "O(2^E)"],
    "answerIndex": 0,
    "explanation": "Vertices र edges मा priority queue अपरेसन हुँदा binary heap बाट O((V + E) log V) समय लाग्छ।"
  },
  {
    "id": "cs-517",
    "question": "OS मा 'long-term scheduler' (job scheduler) को मुख्य भूमिका के हो?",
    "options": ["धेरै jobs/programs मध्ये कुनलाई ready queue / memory मा प्रवेश दिने भन्ने छनोट गर्ने", "Microsecond मा LED बाल्ने", "मनिटर सफा गर्ने", "फाइल zip गर्ने"],
    "answerIndex": 0,
    "explanation": "Long-term scheduler ले multiprogramming को degree सन्तुलन राख्न सघाउँछ।"
  },
  {
    "id": "cs-518",
    "question": "Mobile chipset मा 'UFS' को तुलनामा 'eMMC' सामान्यतः कस्तो मानिन्छ?",
    "options": ["पुरानो र तुलनात्मक रूपमा कम गति/half-duplex storage मानक", "नयाँ PCIe NVMe SSD", "CPU cache", "GPU core"],
    "answerIndex": 0,
    "explanation": "आधुनिक mid/high-end फोनमा UFS ले eMMC भन्दा छिटो read/write र multitasking दिन्छ।"
  },
  {
    "id": "cs-519",
    "question": "ARM64 मा `W0` र `X0` registers बीचको सम्बन्ध के हो?",
    "options": ["`W0` 32-bit register हो र `X0` सोही register को पूरा 64-bit रूप हो", "`W0` disk हो र `X0` keyboard हो", "दुवै 128-bit हुन्", "कुनै सम्बन्ध छैन"],
    "answerIndex": 0,
    "explanation": "ARM64 मा `Xn` 64-bit र `Wn` त्यसको तल्लो 32-bit भाग जनाउँछ।"
  },
  {
    "id": "cs-520",
    "question": "C भाषामा `break` र `continue` loop भित्र कसरी फरक पर्छन्?",
    "options": ["`break` ले पूरै loop बाहिर निकाल्छ; `continue` ले वर्तमान iteration छोडी अर्को iteration मा जान्छ", "`continue` ले प्रोग्राम बन्द गर्छ", "दुवै एउटै हुन्", "`break` ले मान 0 बनाउँछ"],
    "answerIndex": 0,
    "explanation": "`continue` ले बाँकी loop body स्किप गर्छ र `break` ले loop समाप्त गर्छ।"
  },
  {
    "id": "cs-521",
    "question": "C++ मा `std::map::find(key)` ले key नभए के फर्काउँछ?",
    "options": ["`map.end()` iterator", "`-1` सधैँ", "`nullptr`", "नयाँ element बनाउँछ"],
    "answerIndex": 0,
    "explanation": "`std::map::find()` ले भेटिए सो element को iterator र नभए `end()` फर्काउँछ (जबकि `map[key]` ले नभए default insert गर्न सक्छ)।"
  },
  {
    "id": "cs-522",
    "question": "Java मा `List` को तत्व index बाट निकाल्न कुन विधि प्रयोग हुन्छ?",
    "options": ["`.get(index)`", "`.fetch(index)`", "`.pop_at(index)`", "`.read(index)`"],
    "answerIndex": 0,
    "explanation": "`java.util.List` मा `get(index)` ले तोकिएको 0-based स्थानको तत्व दिन्छ।"
  },
  {
    "id": "cs-523",
    "question": "Python मा `len(obj)` ले सामान्यतः के गर्छ?",
    "options": ["Collection/sequence (जस्तै list, string, dict, set) को तत्व सङ्ख्या फर्काउँछ", "फाइल मेटाउँछ", "RAM खाली गर्छ", "नेटवर्क ping गर्छ"],
    "answerIndex": 0,
    "explanation": "`len()` ले `__len__()` विधिमार्फत container को लम्बाइ/सङ्ख्या दिन्छ।"
  },
  {
    "id": "cs-524",
    "question": "Assembly मा 'SUB' instruction ले सामान्यतः के गर्छ?",
    "options": ["घटाउ (subtraction) गरी नतिजा र अवस्था flags अद्यावधिक गर्छ", "भाग गर्छ", "फाइल zip गर्छ", "स्क्रिन उल्टाउँछ"],
    "answerIndex": 0,
    "explanation": "`SUB` ले पहिलो operand बाट दोस्रो घटाएर नतिजा राख्छ र borrow/zero/overflow flags मिलाउँछ।"
  },
  {
    "id": "cs-525",
    "question": "Laptop मा 'NVMe M.2 2280' मा '2280' ले के जनाउँछ?",
    "options": ["SSD module को भौतिक चौडाइ (22mm) र लम्बाइ (80mm)", "ब्याट्री voltage", "Wi-Fi frequency GHz", "CPU cache KB"],
    "answerIndex": 0,
    "explanation": "M.2 आकार कोडका सुरुका दुई अङ्क चौडाइ (mm) र पछिल्ला लम्बाइ (mm) जनाउँछन्।"
  },
  {
    "id": "cs-526",
    "question": "Linux मा `ss -tulnp` कमान्ड मुख्यतः के हेर्न प्रयोग हुन्छ?",
    "options": ["Listening र active sockets (TCP/UDP), ports र सम्बन्धित processes", "Disk partitions", "Git commits", "Battery health"],
    "answerIndex": 0,
    "explanation": "`ss` (socket statistics) ले कुन port कुन process ले सुनिरहेको छ भन्ने छिटो देखाउँछ।"
  },
  {
    "id": "cs-527",
    "question": "Bash मा `dirname /a/b/c.txt` र `basename /a/b/c.txt` ले के दिन्छन्?",
    "options": ["`dirname` ले `/a/b` र `basename` ले `c.txt` दिन्छ", "दुवैले `c.txt` दिन्छन्", "दुवैले `/a/b` दिन्छन्", "फाइल मेटाउँछन्"],
    "answerIndex": 0,
    "explanation": "`dirname` ले parent directory path र `basename` ले अन्तिम नाम घटक दिन्छ।"
  },
  {
    "id": "cs-528",
    "question": "Trie मा 'insert' र 'prefix search' को समय जटिलता सामान्यतः शब्द लम्बाइ `L` मा कस्तो हुन्छ?",
    "options": ["O(L)", "O(n!)", "O(2^L)", "O(n^3)"],
    "answerIndex": 0,
    "explanation": "शब्द वा prefix का प्रत्येक अक्षरमा चरणबद्ध जाँदा समय O(L) मा निर्भर रहन्छ।"
  },
  {
    "id": "cs-529",
    "question": "OS मा 'multithreading' को एक व्यावहारिक फाइदा के हो?",
    "options": ["एकै process भित्र I/O प्रतीक्षा हुँदा पनि अरू thread चलाउन वा multi-core समानान्तरता उपयोग गर्न सकिने", "RAM शून्य हुने", "कीबोर्ड नचाहिने", "डिस्क फर्म्याट हुने"],
    "answerIndex": 0,
    "explanation": "Threads ले memory साझा गर्ने भएकाले सञ्चार छिटो हुन्छ र responsive/parallel काम गर्न सजिलो हुन्छ।"
  },
  {
    "id": "cs-530",
    "question": "Mobile chipset मा 'hardware ray tracing / variable rate shading (VRS)' कुन खण्डसँग बढी जोडिएको हुन्छ?",
    "options": ["GPU (graphics rendering)", "SIM card slot", "Audio jack", "Battery cell"],
    "answerIndex": 0,
    "explanation": "आधुनिक mobile GPUs मा lighting र shading दक्षता बढाउन यस्ता graphics सुविधा थपिँदै गएका छन्।"
  },
  {
    "id": "cs-531",
    "question": "x86-64 मा 'DEP / NX bit' (No-Execute) को मुख्य सुरक्षा उद्देश्य के हो?",
    "options": ["Data/stack/heap जस्ता डेटा memory क्षेत्रलाई instruction का रूपमा execute हुन नदिने", "स्क्रिन चम्काउने", "RAM बढाउने", "फाइल नाम फेर्ने"],
    "answerIndex": 0,
    "explanation": "Stack/heap मा injected shellcode चलाउन NX/DEP bit ले रोक्न मद्दत गर्छ।"
  },
  {
    "id": "cs-532",
    "question": "C भाषामा `sizeof(arr)` जहाँ `int arr[10];` (4-byte `int`) छ, सामान्यतः के हुन्छ?",
    "options": ["40 bytes", "10 bytes", "4 bytes", "1 byte"],
    "answerIndex": 0,
    "explanation": "Array को कुल byte आकार `10 * sizeof(int)` अर्थात् `10 * 4 = 40` हुन्छ।"
  },
  {
    "id": "cs-533",
    "question": "C++ मा `std::vector::empty()` ले के फर्काउँछ?",
    "options": ["Vector खाली (`size() == 0`) भए `true`, नत्र `false`", "Vector मेटाउँछ", "तत्व sort गर्छ", "Capacity फर्काउँछ"],
    "answerIndex": 0,
    "explanation": "`empty()` ले container खाली छ कि छैन भनेर Boolean दिन्छ।"
  },
  {
    "id": "cs-534",
    "question": "Java मा `System.out.println()` मा `out` सामान्यतः कुन प्रकारको stream हो?",
    "options": ["Standard output (`PrintStream`)", "Database connection", "HTTP request", "Thread pool"],
    "answerIndex": 0,
    "explanation": "`System.out` ले मानक console/standard output मा प्रिन्ट गर्न `PrintStream` उपलब्ध गराउँछ।"
  },
  {
    "id": "cs-535",
    "question": "Python मा `map(func, iterable)` ले के फर्काउँछ?",
    "options": ["`func` प्रत्येक तत्वमा लागू गर्ने lazy `map` iterator", "Sorted list", "Dictionary", "Integer"],
    "answerIndex": 0,
    "explanation": "`map()` ले मागिएअनुसार प्रत्येक element मा `func` लगाएर नतिजा दिन्छ।"
  },
  {
    "id": "cs-536",
    "question": "Assembly मा 'callee-saved' (non-volatile) register को नियम के हो?",
    "options": ["Called function ले सो register प्रयोग गरे फर्कनुअघि अघिल्लो मान जस्ताको तस्तै फिर्ता गर्नुपर्छ", "जहिले पनि 0 हुनुपर्छ", "फाइलमा लेखिन्छ", "कहिले बदलिँदैन"],
    "answerIndex": 0,
    "explanation": "Callee-saved registers को मान caller ले सुरक्षित मान्ने भएकाले function भित्र चलाए restore गर्नुपर्छ।"
  },
  {
    "id": "cs-537",
    "question": "Laptop मा 'hibernation (suspend-to-disk)' र 'sleep (suspend-to-RAM)' बीचको मुख्य फरक के हो?",
    "options": ["Hibernation ले RAM अवस्था disk/storage मा सेभ गरी power पूरै बन्द गर्न सक्छ; sleep ले RAM मा power राखी छिटो wake दिन्छ", "Sleep मा disk मेटाउँछ", "Hibernation मा RAM चाहिँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "ब्याट्री सकिए पनि hibernation मा saved state disk मा सुरक्षित रहन्छ।"
  },
  {
    "id": "cs-538",
    "question": "Linux मा `free -h` कमान्डले मुख्यतः के देखाउँछ?",
    "options": ["प्रणालीको RAM र swap memory को कुल, प्रयोग र उपलब्ध अवस्था", "खुला ports", "Disk SMART", "Git log"],
    "answerIndex": 0,
    "explanation": "`free -h` ले memory, buff/cache र available RAM सजिलै बुझिने एकाइमा देखाउँछ।"
  },
  {
    "id": "cs-539",
    "question": "Bash मा `[[ -x \"$script\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$script` executable (चलाउन मिल्ने अनुमति भएको) छ कि छैन", "फाइल खाली छ कि छैन", "फाइल hidden छ कि छैन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-x` ले execute permission जाँच गर्छ।"
  },
  {
    "id": "cs-540",
    "question": "Graph मा 'Complete graph' (`K_n`) भन्नाले के बुझिन्छ?",
    "options": ["`n` vertices बीचका हरेक सम्भावित जोडीमा edge भएको simple graph", "Edges नभएको graph", "Tree मात्र", "Bipartite मात्र"],
    "answerIndex": 0,
    "explanation": "Undirected simple complete graph मा कुल `n*(n-1)/2` edges हुन्छन्।"
  },
  {
    "id": "cs-541",
    "question": "OS मा 'LRU page replacement' मा कुन page हटाइन्छ?",
    "options": ["सबैभन्दा लामो समयअघि प्रयोग भएको (least recently used) page", "सबैभन्दा ठूलो page", "सधैँ 0 नम्बरको page", "नयाँ लोड भएको page"],
    "answerIndex": 0,
    "explanation": "Temporal locality अनुसार हालै प्रयोग नभएका pages चाँडै पुनः चाहिने सम्भावना कम मानिन्छ।"
  },
  {
    "id": "cs-542",
    "question": "Mobile chipset मा '5G SA (Standalone)' र 'NSA (Non-Standalone)' बीचको एक फरक के हो?",
    "options": ["SA मा 5G core/RAN छुट्टै चल्छ; NSA मा 4G LTE anchor/core सँग मिलेर काम गर्छ", "NSA मा wifi हुँदैन", "SA मा सिम चाहिँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "5G SA ले 5G core network मा सीधा काम गर्न सक्छ।"
  },
  {
    "id": "cs-543",
    "question": "ARM64 मा `RET` instruction ले सामान्यतः कुन register बाट फर्कने ठेगाना लिन्छ?",
    "options": ["`LR` (`x30`) (वा निर्दिष्ट register)", "`SP`", "`W0`", "`XZR`"],
    "answerIndex": 0,
    "explanation": "Subroutine बाट फर्कन `RET` ले `x30` (Link Register) मा रहेको return address मा branch गर्छ।"
  },
  {
    "id": "cs-544",
    "question": "C भाषामा `printf(\"%d\\n\", x);` मा `%d` format specifier ले के जनाउँछ?",
    "options": ["Signed decimal integer", "Floating-point", "Character string", "Hexadecimal pointer"],
    "answerIndex": 0,
    "explanation": "`%d` ले signed `int` मान दशमलव रूपमा प्रिन्ट गर्छ।"
  },
  {
    "id": "cs-545",
    "question": "C++ मा `std::set` मा तत्वहरू सामान्यतः कसरी रहन्छन्?",
    "options": ["Unique र sorted (comparator अनुसार) क्रममा", "Duplicate सहित unsorted", "Key-value pairs मा", "Disk मा मात्र"],
    "answerIndex": 0,
    "explanation": "`std::set` ले अद्वितीय तत्वहरू क्रमबद्ध राख्छ।"
  },
  {
    "id": "cs-546",
    "question": "Java मा `private` access modifier ले के अर्थ राख्छ?",
    "options": ["सो सदस्य सोही class भित्र मात्र सिधै पहुँचयोग्य हुन्छ", "सबै packages बाट पहुँचयोग्य", "सबै subclasses मा अनिवार्य", "कहिले पहुँच नहुने"],
    "answerIndex": 0,
    "explanation": "`private` ले आन्तरिक विवरण लुकाएर encapsulation बलियो बनाउँछ।"
  },
  {
    "id": "cs-547",
    "question": "Python मा `filter(pred, iterable)` ले के गर्छ?",
    "options": ["`pred(item)` सत्य हुने तत्वहरू मात्र छान्ने iterator दिन्छ", "सबै तत्व डबल गर्छ", "सूची उल्टाउँछ", "फाइल मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "`filter()` ले शर्त (predicate) मिल्ने elements मात्र छान्छ।"
  },
  {
    "id": "cs-548",
    "question": "Assembly मा 'zero register' (जस्तै ARM64 को `XZR`/`WZR`) को एक फाइदा के हो?",
    "options": ["पढ्दा सधैँ 0 दिने र लेख्दा नतिजा फाल्न/discard गर्न सकिने (compare/move आदिमा सजिलो)", "RAM बढाउने", "स्क्रिन उल्टाउने", "फाइल zip गर्ने"],
    "answerIndex": 0,
    "explanation": "Zero register ले शून्य मान वा नतिजा नचाहिने अपरेसन (जस्तै `CMP` alias) सरल बनाउँछ।"
  },
  {
    "id": "cs-549",
    "question": "Laptop मा 'backlit keyboard' को व्यावहारिक फाइदा के हो?",
    "options": ["कम प्रकाश वा अँध्यारोमा keys सजिलै देख्न सघाउने", "ब्याट्री आफैँ चार्ज गर्ने", "SSD छिटो बनाउने", "RAM बढाउने"],
    "answerIndex": 0,
    "explanation": "अँध्यारो वा मधुरो कोठामा टाइप गर्दा accuracy र सजिलोपन बढाउँछ।"
  },
  {
    "id": "cs-550",
    "question": "Linux मा `cat /etc/os-release` कमान्डले के देखाउँछ?",
    "options": ["Linux distribution र संस्करणको पहिचान विवरण", "RAM को घडी गति", "खुला ports", "Git commits"],
    "answerIndex": 0,
    "explanation": "`/etc/os-release` मा distribution नाम, version र ID जस्ता जानकारी रहन्छन्।"
  },
  {
    "id": "cs-551",
    "question": "Bash मा `[[ \"$a\" != \"$b\" ]]` ले के जाँच गर्छ?",
    "options": ["दुई strings असमान छन् कि छैनन्", "फाइल अस्तित्व", "IP ping", "PID सङ्ख्या"],
    "answerIndex": 0,
    "explanation": "`!=` ले string असमानता जाँच गर्छ।"
  },
  {
    "id": "cs-552",
    "question": "Graph मा 'Degree' (undirected graph मा) भन्नाले के बुझिन्छ?",
    "options": ["कुनै vertex सँग जोडिएका edges को सङ्ख्या", "कुल vertices सङ्ख्या", "Shortest path", "Cycle को रङ"],
    "answerIndex": 0,
    "explanation": "कुनै नोडमा कतिवटा edges जोडिएका छन् भन्ने नै त्यसको degree हो।"
  },
  {
    "id": "cs-553",
    "question": "OS मा 'FIFO page replacement' मा कहिलेकाहीँ 'Belady's anomaly' भन्नाले के बुझिन्छ?",
    "options": ["केही workloads मा frames सङ्ख्या बढाउँदा पनि page faults बढ्न सक्ने अनपेक्षित अवस्था", "RAM स्वतः घट्ने अवस्था", "CPU बन्द हुने अवस्था", "Disk मेटाउने अवस्था"],
    "answerIndex": 0,
    "explanation": "FIFO जस्ता stack-नहुने नीतिमा frames थप्दा पनि कहिलेकाहीँ faults बढ्न सक्छन् (जबकि LRU मा यस्तो हुँदैन)।"
  },
  {
    "id": "cs-554",
    "question": "Mobile chipset मा 'Wi-Fi / Bluetooth co-existence' किन महत्त्वपूर्ण हुन्छ?",
    "options": ["2.4 GHz आसपास एकै समयमा Wi-Fi र Bluetooth चल्दा interference कम गर्न", "स्क्रिन उल्टाउन", "ब्याट्री तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 0,
    "explanation": "समान frequency band मा signal जुध्न नदिन co-existence scheduling/filtering गरिन्छ।"
  },
  {
    "id": "cs-555",
    "question": "x86-64 मा 'LEA' (Load Effective Address) instruction को एक चलाखीपूर्ण प्रयोग के हो?",
    "options": ["Memory नपढी address गणना (जस्तै `base + index*scale + disp`) बाट छिटो arithmetic/address हिसाब गर्न", "फाइल मेटाउन", "Wi-Fi काट्न", "मनिटर बन्द गर्न"],
    "answerIndex": 0,
    "explanation": "`LEA` ले ठेगाना गणना गर्छ, जसलाई compiler ले कहिलेकाहीँ छिटो गणितीय जोड़/गुणनमा पनि प्रयोग गर्छ।"
  },
  {
    "id": "cs-556",
    "question": "C भाषामा `free(ptr)` गरेपछि `ptr = NULL;` लेख्नुको एक फाइदा के हो?",
    "options": ["Dangling pointer बाट पछि अन्जानमा प्रयोग हुने जोखिम घटाउँछ", "RAM आफैँ दोब्बर हुन्छ", "फाइल zip हुन्छ", "Loop छिटो चल्छ"],
    "answerIndex": 0,
    "explanation": "`ptr` लाई `NULL` सेट गर्दा मुक्त भइसकेको ठेगाना पछि झुक्किएर प्रयोग भए चाँडै पहिचान/रोक्न सजिलो हुन्छ।"
  },
  {
    "id": "cs-557",
    "question": "C++ मा `std::string::size()` र `length()` बीचको व्यवहार के हो?",
    "options": ["दुवैले string मा रहेका character/byte elements को सङ्ख्या फर्काउँछन्", "`length()` ले disk नाप्छ", "`size()` ले RAM खाली गर्छ", "फरक मान दिन्छन्"],
    "answerIndex": 0,
    "explanation": "`std::string` मा `size()` र `length()` उही काम गर्छन्।"
  },
  {
    "id": "cs-558",
    "question": "Java मा `Array` को लम्बाइ (`arr.length`) र `String` को लम्बाइ (`str.length()`) बीच के फरक छ?",
    "options": ["Array मा `length` field/property हुन्छ; `String` मा `length()` method हुन्छ", "दुवै field हुन्", "दुवै method हुन्", "कुनै लम्बाइ हुँदैन"],
    "answerIndex": 0,
    "explanation": "Java array मा `.length` र `String` मा `.length()` कल गरिन्छ।"
  },
  {
    "id": "cs-559",
    "question": "Python मा `for x in items: break` मा `break` चलेपछि `else:` block चल्छ कि चल्दैन?",
    "options": ["चल्दैन (`for ... else` मा loop पूरा स्वाभाविक रूपमा सकिए मात्र `else` चल्छ)", "सधैँ चल्छ", "Syntax error आउँछ", "RAM खाली हुन्छ"],
    "answerIndex": 0,
    "explanation": "Python को `for/while ... else` मा `break` बाट निस्किए `else` भाग स्किप हुन्छ।"
  },
  {
    "id": "cs-560",
    "question": "Assembly मा 'caller-saved' (volatile) register को अर्थ के हो?",
    "options": ["Called function ले स्वतन्त्र रूपमा प्रयोग/बदल्न सक्ने भएकाले caller ले चाहिने भए अघि नै सुरक्षित राख्नुपर्छ", "कहिले बदलिँदैन", "फाइलमा सेभ हुन्छ", "सधैँ 1 हुन्छ"],
    "answerIndex": 0,
    "explanation": "Caller-saved registers function call पछि बदलिएको हुन सक्ने भएकाले call अघि आवश्यक मान सुरक्षित गर्नुपर्छ।"
  },
  {
    "id": "cs-561",
    "question": "Laptop मा 'anti-glare / matte' र 'glossy' display बीचको मुख्य फरक के हो?",
    "options": ["Matte ले प्रकाश परावर्तन/चमक घटाउँछ; glossy ले प्रायः vibrancy/contrast चम्किलो देखाउँछ तर reflection बढी हुन सक्छ", "Glossy मा रङ हुँदैन", "Matte मा स्क्रीन हुँदैन", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "उज्यालो कोठा वा झ्यालनजिक काम गर्दा anti-glare सतहले reflection कम गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-562",
    "question": "Linux मा `grep -n \"TODO\" file.py` मा `-n` flag ले के गर्छ?",
    "options": ["मिलेका प्रत्येक लाइनको line number अगाडि देखाउँछ", "लाइन गन्छ मात्र", "फाइल मेटाउँछ", "RAM नाप्छ"],
    "answerIndex": 0,
    "explanation": "`grep -n` ले त्रुटि वा `TODO` कुन लाइनमा छ भन्ने छिटो पत्ता लगाउन सघाउँछ।"
  },
  {
    "id": "cs-563",
    "question": "Bash मा `[[ -z \"$var\" ]]` को ठीक उल्टो (non-empty) परीक्षण के हो?",
    "options": ["`[[ -n \"$var\" ]]`", "`[[ -z ! \"$var\" ]]`", "`[[ -f \"$var\" ]]`", "`[[ -d \"$var\" ]]`"],
    "answerIndex": 0,
    "explanation": "`-z` ले खाली (length 0) र `-n` ले गैर-खाली (length > 0) जाँच गर्छ।"
  },
  {
    "id": "cs-564",
    "question": "Binary search tree मा leaf node (कुनै child नभएको node) मेटाउँदा के हुन्छ?",
    "options": ["सिधै हटाइन्छ (BST गुण प्रभावित हुँदैन)", "पूरै tree मेटाउनुपर्छ", "Root बदलिन्छ सधैँ", "O(n!) समय लाग्छ"],
    "answerIndex": 0,
    "explanation": "Leaf node मा children नहुने भएकाले हटाउँदा बाँकी BST क्रम जस्ताको तस्तै रहन्छ।"
  },
  {
    "id": "cs-565",
    "question": "OS मा 'medium-term scheduler' (swapping) को मुख्य काम के हो?",
    "options": ["मेमोरी/लोड व्यवस्थापनका लागि प्रक्रियाहरूलाई अस्थायी रूपमा swap/memory बाहिर-भित्र सार्ने", "रङ फेर्ने", "प्रिन्ट गर्ने", "Wi-Fi पासवर्ड राख्ने"],
    "answerIndex": 0,
    "explanation": "Medium-term scheduler ले multiprogramming स्तर समायोजन गर्न swapping मा भूमिका खेल्छ।"
  },
  {
    "id": "cs-566",
    "question": "Mobile chipset मा 'NPU' को सट्टा 'CPU' मा मात्र AI चलाउँदा सामान्यतः के हुन सक्छ?",
    "options": ["बढी power खपत, ताप र ढिलो inference हुन सक्छ", "ब्याट्री स्वतः चार्ज हुन्छ", "स्क्रिन सानो हुन्छ", "RAM बढ्छ"],
    "answerIndex": 0,
    "explanation": "General-purpose CPU ले tensor math मा specialized NPU जति power efficiency दिन सक्दैन।"
  },
  {
    "id": "cs-567",
    "question": "ARM64 मा `ADD X0, X1, X2` instruction ले के गर्छ?",
    "options": ["`X1` र `X2` को मान जोडेर नतिजा `X0` मा राख्छ", "`X1` बाट `X2` घटाउँछ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 0,
    "explanation": "ARM64 तीन-operand syntax मा `ADD dst, src1, src2` ले `src1 + src2` को मान `dst` मा राख्छ।"
  },
  {
    "id": "cs-568",
    "question": "C भाषामा `int *p;` ले के जनाउँछ?",
    "options": ["`int` प्रकारको डेटा देखाउने pointer variable", "Integer array of size 100", "फाइल stream", "Character string"],
    "answerIndex": 0,
    "explanation": "`int *p` ले `p` मा `int` को memory ठेगाना राख्न सकिने जनाउँछ।"
  },
  {
    "id": "cs-569",
    "question": "C++ मा `std::vector::pop_back()` ले के गर्छ?",
    "options": ["Vector को अन्तिम तत्व हटाउँछ (`size()` १ ले घट्छ)", "पहिलो तत्व हटाउँछ", "सबै तत्व sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "`pop_back()` ले अन्त्यको तत्व हटाउँछ (खाली vector मा कल गर्नु undefined behavior हो)।"
  },
  {
    "id": "cs-570",
    "question": "Java मा `String.format(\"%s: %d\", name, age)` को मुख्य काम के हो?",
    "options": ["Format specifier अनुसार formatted string बनाउने", "फाइल मेटाउने", "नेटवर्क काट्ने", "RAM थप्ने"],
    "answerIndex": 0,
    "explanation": "`String.format` ले placeholders अनुसार व्यवस्थित string तयार गर्छ।"
  },
  {
    "id": "cs-571",
    "question": "Python मा `isinstance(x, int)` ले के जाँच गर्छ?",
    "options": ["`x` वस्तु `int` (वा त्यसको subclass) प्रकारको हो कि होइन", "`x` को लम्बाइ कति छ", "`x` फाइल हो कि होइन", "`x` खाली छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`isinstance()` ले runtime type परीक्षण गर्न सुरक्षित र स्पष्ट तरिका दिन्छ।"
  },
  {
    "id": "cs-572",
    "question": "Assembly मा 'NOP' को opcode सामान्यतः किन रमाइलो/उपयोगी हुन्छ?",
    "options": ["कुनै अवस्था नबदली एक कदम/स्थान लिन (जस्तै alignment वा timing/NOP sled/patching मा)", "RAM डिलिट गर्न", "स्क्रिन उल्टाउन", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "`NOP` (No Operation) ले registers/memory नबदली execution अगाडि बढाउँछ।"
  },
  {
    "id": "cs-573",
    "question": "Laptop मा 'webcam privacy shutter' को व्यावहारिक फाइदा के हो?",
    "options": ["क्यामेरा प्रयोग नहुँदा भौतिक रूपमा लेन्स छोपेर गोपनीयता सुरक्षा बढाउने", "ब्याट्री छिटो चार्ज गर्ने", "SSD छिटो बनाउने", "कीबोर्ड सफा गर्ने"],
    "answerIndex": 0,
    "explanation": "भौतिक shutter ले सफ्टवेयर/ड्राइभर त्रुटि वा अनधिकृत पहुँच भए पनि छवि खिच्न भौतिक रूपमा रोक्छ।"
  },
  {
    "id": "cs-574",
    "question": "Linux मा `which python3` कमान्डले के देखाउँछ?",
    "options": ["`PATH` अनुसार `python3` executable कुन path मा भेटिन्छ", "Python को संस्करण मात्र", "RAM को आकार", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "`which` ले `PATH` directories मा खोजेर पहिलो मिल्ने executable को path देखाउँछ।"
  },
  {
    "id": "cs-575",
    "question": "Bash मा `[[ -L \"$link\" ]]` (वा `-h`) परीक्षणले के जाँच गर्छ?",
    "options": ["`$link` symbolic link (symlink) हो कि होइन", "फाइल खाली छ कि छैन", "Directory हो कि होइन", "Port खुला छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`-L` ले path symbolic link हो कि होइन जाँच गर्छ।"
  },
  {
    "id": "cs-576",
    "question": "Graph मा 'Tree' को एक आधारभूत गुण के हो?",
    "options": ["Connected undirected graph जसमा कुनै cycle हुँदैन", "सबै edges weight 0 भएको", "Self-loop अनिवार्य भएको", "Bipartite नहुने"],
    "answerIndex": 0,
    "explanation": "`V` vertices भएको tree मा ठ्याक्कै `V - 1` edges हुन्छन् र कुनै cycle हुँदैन।"
  },
  {
    "id": "cs-577",
    "question": "OS मा 'deadlock' हुँदा प्रक्रियाहरू किन अगाडि बढ्न सक्दैनन्?",
    "options": ["प्रत्येक प्रक्रिया अरूले समातेको स्रोत पर्खिरहेकाले चक्र बन्द भई रोकिन्छन्", "CPU बन्द भएकाले", "RAM पूर्ण खाली भएकाले", "मनिटर अफ भएकाले"],
    "answerIndex": 0,
    "explanation": "Circular wait सहित चारै Coffman सर्त पूरा हुँदा प्रक्रियाहरू अनिश्चित प्रतीक्षामा अड्किन्छन्।"
  },
  {
    "id": "cs-578",
    "question": "Mobile chipset मा 'LPAA / audio DSP' ले call/music मा के फाइदा दिन्छ?",
    "options": ["मुख्य CPU लाई कम व्यस्त राखी ब्याट्री बचाउन मद्दत गर्छ", "स्क्रिन ठूला बनाउँछ", "सिम काट्छ", "फाइल मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "Audio DSP ले कम power मा continuous audio decoding/processing सम्हाल्न सक्छ।"
  },
  {
    "id": "cs-579",
    "question": "x86-64 मा `CMP A, B` पछि `JE` (Jump if Equal) कहिले लिइन्छ?",
    "options": ["`A == B` हुँदा (घटाउको नतिजा 0 भई Zero Flag `ZF = 1` हुँदा)", "`A > B` हुँदा मात्र", "`A < B` हुँदा मात्र", "कहिले हुँदैन"],
    "answerIndex": 0,
    "explanation": "`CMP` ले `A - B` को आधारमा flags मिलाउँछ; बराबर भए शून्य भई `ZF=1` हुँदा `JE` चल्छ।"
  },
  {
    "id": "cs-580",
    "question": "C भाषामा `struct` सदस्य पहुँच गर्न pointer भए कुन operator प्रयोग गरिन्छ?",
    "options": ["`->` (arrow operator)", "`.` मात्र", "`::`", "`&` मात्र"],
    "answerIndex": 0,
    "explanation": "`ptr->member` ले `(*ptr).member` लाई छोटो र स्पष्ट रूपमा जनाउँछ।"
  },
  {
    "id": "cs-581",
    "question": "C++ मा `std::vector::front()` र `back()` ले के दिन्छन्?",
    "options": ["क्रमशः पहिलो र अन्तिम element को reference", "Size र capacity", "सुरु र अन्त्यको index", "फाइलको नाम"],
    "answerIndex": 0,
    "explanation": "Non-empty vector मा `front()` ले पहिलो र `back()` ले अन्तिम तत्व दिन्छ।"
  },
  {
    "id": "cs-582",
    "question": "Java मा `Exception` र `Error` दुवै कुन वर्गका subclasses हुन्?",
    "options": ["`Throwable`", "`String`", "`Thread`", "`System`"],
    "answerIndex": 0,
    "explanation": "Java को exception hierarchy मा `Throwable` मूल वर्ग हो र यसका दुई मुख्य शाखा `Error` र `Exception` हुन्।"
  },
  {
    "id": "cs-583",
    "question": "Python मा `dict.keys()`, `dict.values()` र `dict.items()` ले के दिन्छन्?",
    "options": ["क्रमशः keys, values र `(key, value)` जोडीहरूको dynamic view objects", "सधैँ sorted list", "फाइल paths", "Integer sums"],
    "answerIndex": 0,
    "explanation": "Dictionary को keys, values वा pairs मा iterate गर्न यी view methods प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-584",
    "question": "Assembly मा 'opcode' भन्नाले के बुझिन्छ?",
    "options": ["कुन अपरेसन (जस्तै add, sub, mov, jmp) गर्ने भन्ने जनाउने instruction भाग", "मनिटरको रङ", "फाइलको आकार", "Wi-Fi को पासवर्ड"],
    "answerIndex": 0,
    "explanation": "Operation code (opcode) ले CPU लाई कुन कार्य गर्ने भन्ने बताउँछ।"
  },
  {
    "id": "cs-585",
    "question": "Laptop मा 'docking station / USB-C hub' को एक मुख्य फाइदा के हो?",
    "options": ["एकै cable बाट external monitor, keyboard/mouse, storage, LAN र charging जोड्न सजिलो", "RAM आफैँ बढ्ने", "CPU कोर थपिने", "स्क्रीन नफुट्ने"],
    "answerIndex": 0,
    "explanation": "डेस्कमा ल्यापटप जोड्दा र निकाल्दा धेरै cables छुट्टाछुट्टै जोड्ने झन्झट dock/hub ले कम गर्छ।"
  },
  {
    "id": "cs-586",
    "question": "Linux मा `grep -r \"error\" /etc/` कमान्डमा `-r` ले के गर्छ?",
    "options": ["`/etc/` भित्रका subdirectories सम्म recursively खोज्छ", "लाइन उल्टाउँछ", "फाइल मेटाउँछ", "RAM नाप्छ"],
    "answerIndex": 0,
    "explanation": "`-r` ले भित्री फोल्डरका फाइलहरूमा पनि खोजी गर्छ।"
  },
  {
    "id": "cs-587",
    "question": "Bash मा `[[ -O \"$file\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["वर्तमान effective user ID नै `$file` को owner हो कि होइन", "फाइल readable छ कि छैन", "Directory हो कि होइन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-O` ले फाइलको स्वामित्व वर्तमान प्रयोगकर्तासँग छ कि छैन जाँच गर्छ।"
  },
  {
    "id": "cs-588",
    "question": "Stack मा `push` र `pop` अपरेसनको सामान्य समय जटिलता कति हुन्छ?",
    "options": ["O(1)", "O(n^2)", "O(n log n)", "O(n!)"],
    "answerIndex": 0,
    "explanation": "Stack को शीर्ष (top) मा मात्र काम हुने भएकाले push र pop सामान्यतः O(1) समयमा हुन्छन्।"
  },
  {
    "id": "cs-589",
    "question": "OS मा 'paging' ले external fragmentation कसरी कम गर्न मद्दत गर्छ?",
    "options": ["भौतिक RAM लाई fixed-size frames मा बाँडेर जुनसुकै frame मा page राख्न सकिने बनाएकाले", "सबै डेटा disk मा राखेर", "Cache बन्द गरेर", "CPU रोकेर"],
    "answerIndex": 0,
    "explanation": "Contiguous ठूला खण्ड खोज्नुपर्ने बाध्यता नहुँदा fixed-size paging मा external fragmentation कम हुन्छ।"
  },
  {
    "id": "cs-590",
    "question": "Mobile chipset मा '5G / Wi-Fi / Bluetooth' र 'GNSS (GPS/NavIC/BeiDou/Galileo)' केमा सहयोग गर्छन्?",
    "options": ["स्थान (location/navigation) र wireless connectivity मा", "ब्याट्री चार्ज गर्न", "स्क्रिन सफा गर्न", "फाइल zip गर्न"],
    "answerIndex": 0,
    "explanation": "GNSS ले satellite navigation र Wi-Fi/cell/BT ले network/device connectivity दिन्छन्।"
  },
  {
    "id": "cs-591",
    "question": "ARM64 मा `B` (branch) र `BL` (branch with link) बीचको मुख्य फरक के हो?",
    "options": ["`BL` ले फर्कने ठेगाना `LR` (`x30`) मा राखेर subroutine मा जान्छ; `B` ले ठेगाना नराखी branch गर्छ", "`B` ले disk मेटाउँछ", "`BL` ले RAM खाली गर्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Subroutine call पछि फर्कन `BL` र साधारण jump/loop का लागि `B` प्रयोग हुन्छ।"
  },
  {
    "id": "cs-592",
    "question": "C भाषामा `int a = 5, b = 2; double c = (double)a / b;` को मान कति हुन्छ?",
    "options": ["`2.5`", "`2.0`", "`5.0`", "`0.4`"],
    "answerIndex": 0,
    "explanation": "`a` लाई `double` cast गरेपछि floating-point division भई `5.0 / 2 = 2.5` हुन्छ (दुवै `int` भए integer division `2` हुन्थ्यो)।"
  },
  {
    "id": "cs-593",
    "question": "C++ मा `std::vector::at(i)` र `vec[i]` बीचको एक फरक के हो?",
    "options": ["`at(i)` ले bounds जाँच गरी out-of-range भए `std::out_of_range` फ्याँक्छ; `vec[i]` ले bounds जाँच गर्दैन", "`vec[i]` ले disk मा लेख्छ", "`at(i)` ले element मेटाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Bounds-checked पहुँच चाहिँदा `at()` र छिटो unchecked पहुँचमा `[]` प्रयोग गर्न सकिन्छ।"
  },
  {
    "id": "cs-594",
    "question": "Java मा `interface` को field (नलेखिए पनि) सामान्यतः कस्तो हुन्छ?",
    "options": ["`public static final` (constant)", "`private volatile`", "`transient`", "बदल्न मिल्ने variable"],
    "answerIndex": 0,
    "explanation": "Java interface मा घोषित constants implicitly `public static final` हुन्छन्।"
  },
  {
    "id": "cs-595",
    "question": "Python मा `list.append(x)` र `list.extend(iterable)` बीच के फरक छ?",
    "options": ["`append(x)` ले `x` लाई एकल element का रूपमा जोड्छ; `extend(iterable)` ले iterable का elements फुकाएर जोड्छ", "`extend` ले तत्व मेटाउँछ", "`append` ले सूची sort गर्छ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`[1].append([2, 3])` ले `[1, [2, 3]]` र `[1].extend([2, 3])` ले `[1, 2, 3]` बनाउँछ।"
  },
  {
    "id": "cs-596",
    "question": "Assembly मा 'memory operand' भन्नाले के बुझिन्छ?",
    "options": ["CPU register भित्र नभई RAM/memory ठेगानाबाट पढिने वा लेखिने operand", "मनिटरको रङ", "फाइलको नाम", "इमेल ठेगाना"],
    "answerIndex": 0,
    "explanation": "Instruction ले memory मा रहेको मान लिन वा सेभ गर्न memory operand प्रयोग गर्छ।"
  },
  {
    "id": "cs-597",
    "question": "Laptop मा 'SSD wear leveling' किन महत्त्वपूर्ण हुन्छ?",
    "options": ["NAND flash cells मा write/erase cycles समान रूपमा बाँडेर SSD को आयु लम्ब्याउन", "ब्याट्री चार्ज गर्न", "स्क्रिन चम्काउन", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "Flash memory का cells मा सीमित program/erase cycles हुने भएकाले wear leveling ले एउटै block छिटो खिइन दिँदैन।"
  },
  {
    "id": "cs-598",
    "question": "Linux मा `uptime` कमान्डले मुख्यतः के देखाउँछ?",
    "options": ["प्रणाली कति समयदेखि चलिरहेको छ, प्रयोगकर्ता र 1/5/15-मिनेट load average", "खुला TCP ports", "Disk partitions", "Git commits"],
    "answerIndex": 0,
    "explanation": "`uptime` बाट server/system कति बेरदेखि चलेको छ र load average कस्तो छ भन्ने सजिलै थाहा हुन्छ।"
  },
  {
    "id": "cs-599",
    "question": "Bash मा `[[ -G \"$file\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$file` को group ID वर्तमान effective group ID सँग मिल्छ कि मिल्दैन", "फाइल hidden छ कि छैन", "Directory खाली छ कि छैन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-G` ले फाइलको group ownership वर्तमान group सँग मेल खान्छ कि छैन जाँच गर्छ।"
  },
  {
    "id": "cs-600",
    "question": "Queue मा `enqueue` र `dequeue` अपरेसनको सामान्य समय जटिलता कति हुन्छ?",
    "options": ["O(1)", "O(n^2)", "O(n log n)", "O(2^n)"],
    "answerIndex": 0,
    "explanation": "Circular array वा linked list मा front र rear pointers राख्दा enqueue र dequeue दुवै O(1) मा गर्न सकिन्छ।"
  },

  {
    "id": "cs-601",
    "question": "Linux मा `umount` कमान्डले मुख्यतः के गर्छ?",
    "options": ["नयाँ partition बनाउँछ", "RAM बढाउँछ", "Mounted filesystem लाई directory tree बाट detach गर्छ", "CPU clock घटाउँछ"],
    "answerIndex": 2,
    "explanation": "`umount` ले mount point बाट filesystem सुरक्षित रूपमा छुट्ट्याउँछ (busy भए बाँकी processes रोक्नुपर्छ)।"
  },
  {
    "id": "cs-602",
    "question": "Bash मा `[[ -d \"$dir\" ]]` परीक्षण सत्य हुन के आवश्यक छ?",
    "options": ["`$dir` अवस्थित directory (वा directory तर्फको valid symlink) हुनु", "फाइल खाली हुनु", "Port खुला हुनु", "Root user हुनु"],
    "answerIndex": 0,
    "explanation": "`-d` ले लक्षित path directory हो कि होइन जाँच गर्छ।"
  },
  {
    "id": "cs-603",
    "question": "Insertion sort एल्गोरिदमको best-case time complexity (पहिले नै sorted array मा) कति हुन्छ?",
    "options": ["O(n^2)", "O(log n)", "O(n!)", "O(n)"],
    "answerIndex": 3,
    "explanation": "Array पहिले नै sorted हुँदा प्रत्येक तत्वमा एकपटक मात्र तुलना भई O(n) समय लाग्छ।"
  },
  {
    "id": "cs-604",
    "question": "OS मा 'deadlock prevention' को एक तरिका के हो?",
    "options": ["सबै locks अनियमित लिने", "Locks लिने कडा क्रम (lock ordering) तोकेर circular wait रोक्ने", "RAM हटाउने", "Cache बन्द गर्ने"],
    "answerIndex": 1,
    "explanation": "निश्चित क्रममा मात्र locks माग्ने नियम राख्दा circular wait बन्न पाउँदैन।"
  },
  {
    "id": "cs-605",
    "question": "Linux kernel मा 'eBPF' (Extended Berkeley Packet Filter) किन लोकप्रिय छ?",
    "options": ["कुनै core नथपी", "फाइल zip गर्न", "Kernel भित्र सुरक्षित रूपमा sandboxed programs चलाएर networking/tracing/security गर्न", "स्क्रिन उल्टाउन"],
    "answerIndex": 2,
    "explanation": "Verifier ले जाँचेपछि eBPF programs kernel घटनामा कम overhead मा छिटो चल्न सक्छन्।"
  },
  {
    "id": "cs-606",
    "question": "Mobile chipset मा '5G / Wi-Fi / BT antenna tuning' किन महत्त्वपूर्ण हुन्छ?",
    "options": ["SIM काट्न", "ब्याट्री तताउन", "फाइल मेटाउन", "विभिन्न frequency bands र हात/खल्ती/केस प्रभावमा signal दक्षता जोगाउन"],
    "answerIndex": 3,
    "explanation": "Antenna impedance tuning ले RF signal प्रदर्शन र power दक्षता कायम राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-607",
    "question": "x86-64 मा 'Stack Canary / Stack Cookie' केका लागि प्रयोग हुन्छ?",
    "options": ["Stack buffer overflow हुँदा फर्कने ठेगाना (return address) बिग्रिएको छ कि छैन पत्ता लगाउन", "RAM साइज बढाउन", "स्क्रिन चम्काउन", "IP बदल्न"],
    "answerIndex": 0,
    "explanation": "Function सुरुमा stack मा राखिने canary मान फर्कनुअघि फेरिए overflow को संकेत मिल्छ।"
  },
  {
    "id": "cs-608",
    "question": "C भाषामा `strlen(s)` ले string को लम्बाइ गणना गर्दा के गन्दैन?",
    "options": ["अक्षरहरू", "Terminating null character `'\\0'`", "Spaces", "Digits"],
    "answerIndex": 1,
    "explanation": "`strlen` ले `'\\0'` अघि सम्मका bytes/chars गन्छ; `'\\0'` लाई लम्बाइमा जोड्दैन।"
  },
  {
    "id": "cs-609",
    "question": "C++ मा `std::unique_ptr` को मुख्य फाइदा के हो?",
    "options": ["Scope सकिँदा स्वतः `delete` गरी memory leak रोक्ने", "Global variable बनाउने", "Disk फर्म्याट गर्ने", "Wi-Fi जोड्ने"],
    "answerIndex": 0,
    "explanation": "RAII अनुसार `std::unique_ptr` destruction हुँदा स्वामित्वमा रहेको heap वस्तु स्वतः मुक्त हुन्छ।"
  },
  {
    "id": "cs-610",
    "question": "Java मा `Arrays.sort(arr)` मा primitive `int[]` र object `Integer[]` बीचको एक फरक के हो?",
    "options": ["Primitive मा `Integer` हुँदैन", "`int[]` मा dual-pivot quicksort र objects मा TimSort (stable) प्रयोग हुन्छ", "दुवै एउटै हुन्", "कुनै sort हुँदैन"],
    "answerIndex": 1,
    "explanation": "Java को `Arrays.sort` ले primitive arrays र object arrays का लागि उपयुक्त sorting strategies प्रयोग गर्छ।"
  },
  {
    "id": "cs-611",
    "question": "Python मा `def f(x, items=[]):` जस्तो mutable default argument किन जोखिमपूर्ण मानिन्छ?",
    "options": ["Syntax error आउँछ", "Default list function परिभाषा बेला एकैपटक बन्ने भएकाले कलहरूबीच साझा/बदलिएर अनपेक्षित नतिजा दिन सक्छ", "Loop चल्दैन", "RAM खाली हुन्छ"],
    "answerIndex": 1,
    "explanation": "Mutable default को सट्टा `None` राखेर भित्र नयाँ list बनाउनु सामान्यतः सुरक्षित हुन्छ।"
  },
  {
    "id": "cs-612",
    "question": "Assembly मा 'AND' bitwise instruction ले के गर्छ?",
    "options": ["दुवै bits `1` भए मात्र `1` दिन्छ (masking मा उपयोगी)", "कुनै एक `1` भए `1` दिन्छ", "Bits उल्टाउँछ", "भाग गर्छ"],
    "answerIndex": 0,
    "explanation": "Bitwise `AND` ले चाहेको bit छ कि छैन जाँच्न वा masking गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-613",
    "question": "Laptop मा 'SSD TRIM' (वा unmap) कमान्ड किन महत्त्वपूर्ण छ?",
    "options": ["मनिटर रङ बदल्न", "अब प्रयोग नहुने blocks को जानकारी SSD controller लाई दिएर garbage collection र लेखाइ गति जोगाउन", "ब्याट्री घटाउन", "कीबोर्ड बन्द गर्न"],
    "answerIndex": 1,
    "explanation": "TRIM ले मेटिएका डेटा ब्लकहरू कुन हुन् भन्ने SSD लाई जनाएर आन्तरिक सफाई दक्ष बनाउँछ।"
  },
  {
    "id": "cs-614",
    "question": "Linux मा `grep -w \"cat\" file.txt` मा `-w` flag ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "पूरै शब्द (`word boundary`) का रूपमा मात्र `cat` मिल्ने लाइन खोज्छ (`scatter` जस्ता भित्रको भाग होइन)", "लाइन गन्छ मात्र", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`-w` ले शब्दको सिमाना (word boundary) जाँचेर आंशिक शब्द मिलान घटाउँछ।"
  },
  {
    "id": "cs-615",
    "question": "Bash मा `exit 0` र `exit 1` बीचको सामान्य अर्थ के हो?",
    "options": ["`0` ले सामान्य सफलता र `1` (गैर-शून्य) ले त्रुटि/असफलता जनाउँछ", "दुवैले कम्प्युटर बन्द गर्छन्", "`1` ले सफलता जनाउँछ", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "POSIX/Unix मा `0` exit status सफलता र गैर-शून्य मान त्रुटि/अवस्था जनाउन प्रयोग हुन्छ।"
  },
  {
    "id": "cs-616",
    "question": "Graph मा 'Adjacency list' र 'Adjacency matrix' बीच sparse graph मा कुन मेमोरीमा हल्का हुन्छ?",
    "options": ["Adjacency matrix सधैँ सानो हुन्छ", "Adjacency list (किनकि यसले `O(V + E)` ठाउँ लिन्छ, जबकि matrix ले `O(V^2)` लिन्छ)", "दुवै सधैँ बराबर हुन्छन्", "कुनै ठाउँ लाग्दैन"],
    "answerIndex": 1,
    "explanation": "Edges थोरै भएको sparse graph मा `V^2` matrix भन्दा `V + E` adjacency list ले कम मेमोरी र छिटो traversal दिन्छ।"
  },
  {
    "id": "cs-617",
    "question": "OS मा 'short-term scheduler' (CPU scheduler) को मुख्य काम के हो?",
    "options": ["फाइल डिलिट गर्ने", "Ready queue मा रहेका प्रक्रियामध्ये कुनलाई अर्को CPU समय दिने भन्ने छिटो छनोट गर्ने", "Wi-Fi खोज्ने", "मनिटर सफा गर्ने"],
    "answerIndex": 1,
    "explanation": "Short-term scheduler बारम्बार चल्ने भएकाले छिटो निर्णय गर्ने एल्गोरिदम चाहिन्छ।"
  },
  {
    "id": "cs-618",
    "question": "Mobile chipset मा 'NPU' र 'ISP' सँगै हुँदा computational photography (जस्तै night/portrait mode) मा के फाइदा हुन्छ?",
    "options": ["सिम कार्ड काटिन्छ", "ISP बाट आएको छवि डेटा र NPU को scene/subject/segmentation बुझाइ मिलेर छिटो र कम power मा प्रशोधन हुन्छ", "ब्याट्री आफैँ बढ्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "Camera pipeline मा ISP र NPU को सहकार्यले portrait blur, night shot र HDR छिटो बनाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-619",
    "question": "ARM64 मा 'CBZ' (Compare and Branch on Zero) instruction ले के गर्छ?",
    "options": ["फाइल zip गर्छ", "Register को मान `0` भए तोकिएको label/offset मा branch गर्छ", "RAM खाली गर्छ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "`CBZ` र `CBNZ` ले शून्य वा गैर-शून्य जाँच गर्दै छिटो branch गर्न सजिलो बनाउँछन्।"
  },
  {
    "id": "cs-620",
    "question": "C भाषामा `#include <stdio.h>` को `<>` (angle brackets) ले सामान्यतः के जनाउँछ?",
    "options": ["System / standard include directories मा header खोज्ने", "वर्तमान फोल्डर मात्र", "SQL table", "CSS file"],
    "answerIndex": 0,
    "explanation": "`<...>` प्रणालीका मानक headers र `\"...\"` प्रायः स्थानीय/परियोजना headers खोज्न प्रयोग हुन्छ।"
  },
  {
    "id": "cs-621",
    "question": "C++ मा `std::vector` मा `reserve(n)` कल गर्दा के हुन्छ?",
    "options": ["`size()` `n` बन्छ", "कम्तीमा `n` तत्व अटाउने capacity अग्रिम छुट्याउँछ (`size()` बदलिँदैन)", "सबै तत्व मेटाउँछ", "Disk फर्म्याट गर्छ"],
    "answerIndex": 1,
    "explanation": "`reserve(n)` ले बारम्बार reallocation हुन नदिई क्षमता बढाउँछ तर elements थप्दैन।"
  },
  {
    "id": "cs-622",
    "question": "Java मा `String` immutable हुनुको एक फाइदा के हो?",
    "options": ["Hash-based keys (`HashMap`) मा hash मान स्थिर रहनु र thread-safe साझा प्रयोग सहज हुनु", "RAM नचाहिने", "Loop नचल्ने", "Disk मा चल्ने"],
    "answerIndex": 0,
    "explanation": "सामग्री नबदलिने भएकाले `hashCode()` स्थिर रहन्छ र साझा reference सुरक्षित मानिन्छ।"
  },
  {
    "id": "cs-623",
    "question": "Python मा `enumerate(['a', 'b'], start=1)` ले सुरुको index के बाट दिन्छ?",
    "options": ["`0`", "`1`", "`-1`", "`10`"],
    "answerIndex": 1,
    "explanation": "`start=1` दिँदा `(1, 'a')` र `(2, 'b')` बाट गन्ती सुरु हुन्छ।"
  },
  {
    "id": "cs-624",
    "question": "Assembly मा 'OR' bitwise instruction ले सामान्यतः के गर्छ?",
    "options": ["कुनै एक वा दुवै bit `1` भए `1` दिन्छ (bit set गर्न उपयोगी)", "दुवै `1` भए मात्र `1` दिन्छ", "Bits शून्य बनाउँछ", "गुणन गर्छ"],
    "answerIndex": 0,
    "explanation": "Bitwise `OR` ले flag/bit सेट गर्न र संयोजन गर्न प्रयोग हुन्छ।"
  },
  {
    "id": "cs-625",
    "question": "Laptop मा 'battery calibration' वा battery health जाँच्दा के बुझिन्छ?",
    "options": ["Wi-Fi को गति", "ब्याट्रीको actual full-charge capacity र wear/health अवस्था मूल्याङ्कन", "SSD को रङ", "CPU को कोर सङ्ख्या"],
    "answerIndex": 1,
    "explanation": "समयसँगै Li-ion ब्याट्रीको अधिकतम क्षमता घट्दै जाँदा health/wear प्रतिशत देखिन्छ।"
  },
  {
    "id": "cs-626",
    "question": "Linux मा `lscpu` कमान्डले मुख्यतः के देखाउँछ?",
    "options": ["फाइलको नाम", "CPU architecture, cores/threads, cache र virtualization/flags जानकारी", "SQL tables", "Git commits"],
    "answerIndex": 1,
    "explanation": "`lscpu` ले processor architecture (x86_64/aarch64), socket/core/thread संख्या र L1/L2/L3 cache देखाउँछ।"
  },
  {
    "id": "cs-627",
    "question": "Bash मा `[[ -a \"$path\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$path` अस्तित्वमा छ कि छैन (`-e` जस्तै)", "फाइल executable छ कि छैन", "IP ping हुन्छ कि हुँदैन", "PID छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`-a` (वा `-e`) ले path अवस्थित छ कि छैन भनेर जाँच गर्छ।"
  },
  {
    "id": "cs-628",
    "question": "Binary search tree मा 'pre-order traversal' (Root, Left, Right) किन उपयोगी हुन सक्छ?",
    "options": ["तत्वहरू ascending sort गर्न", "Tree को संरचना serialize/copy गर्न वा prefix expression हेर्न", "Shortest path निकाल्न", "Hash table बनाउन"],
    "answerIndex": 1,
    "explanation": "Root पहिले आउने भएकाले tree पुनर्सिर्जना वा prefix क्रममा काम गर्न pre-order उपयोगी हुन्छ।"
  },
  {
    "id": "cs-629",
    "question": "OS मा 'thrashing' हुँदा CPU उपयोग (utilization) किन घट्न सक्छ?",
    "options": ["RAM सफा भएकाले", "प्रक्रियाहरू वास्तविक कामभन्दा बढी page fault र disk paging प्रतीक्षामा अड्किने भएकाले", "मनिटर अफ भएकाले", "Wi-Fi जोडिएकाले"],
    "answerIndex": 1,
    "explanation": "Page fault हुँदा I/O प्रतीक्षामा धेरै समय जाँदा CPU idle/blocked रहन सक्छ।"
  },
  {
    "id": "cs-630",
    "question": "Mobile chipset मा 'hardware-accelerated cryptography / AES' किन उपयोगी हुन्छ?",
    "options": ["सिम कार्ड काट्न", "Storage encryption, Wi-Fi/TLS र secure data मा छिटो र कम power मा encryption गर्न", "स्क्रिन उल्टाउन", "ब्याट्री तताउन"],
    "answerIndex": 1,
    "explanation": "Dedicated crypto instructions/engines ले full-disk वा network encryption मा प्रदर्शन र ब्याट्री बचाउँछन्।"
  },
  {
    "id": "cs-631",
    "question": "x86-64 मा 'General-Purpose Registers' (जस्तै `RAX`, `RBX`, `RCX`, `RDX`) कति bit का हुन्छन्?",
    "options": ["64-bit", "16-bit मात्र", "8-bit मात्र", "4-bit"],
    "answerIndex": 0,
    "explanation": "x86-64 का यी registers 64-bit का हुन्छन् र तिनका 32-bit (`EAX`), 16-bit (`AX`), 8-bit (`AL`/`AH`) भाग पनि प्रयोग गर्न सकिन्छ।"
  },
  {
    "id": "cs-632",
    "question": "C भाषामा `int *p = NULL;` लेख्नुको एक फाइदा के हो?",
    "options": ["फाइल मेटाउँछ", "Uninitialized garbage pointer रहन नदिई स्पष्ट रूपमा null अवस्था जनाउँछ", "RAM बढाउँछ", "Loop छिटो चलाउँछ"],
    "answerIndex": 1,
    "explanation": "Pointer लाई `NULL` मा initialize गर्दा अन्जानमा अज्ञात ठेगाना प्रयोग हुने सम्भावना घट्छ।"
  },
  {
    "id": "cs-633",
    "question": "C++ मा `std::map` मा key फेर्न मिल्छ कि मिल्दैन?",
    "options": ["सिधै मिल्दैन (sorted tree क्रम जोगाउन key `const` हुन्छ; बदल्न erase + insert गरिन्छ)", "सधैँ सिधै मिल्छ", "Disk मा मात्र मिल्छ", "कहिले मिल्दैन"],
    "answerIndex": 0,
    "explanation": "Map को tree क्रम बिग्रिन नदिन key बदल्न मिल्दैन; हटाई नयाँ key बाट राख्नुपर्छ।"
  },
  {
    "id": "cs-634",
    "question": "Java मा `try` block भित्र return भए पनि `finally` block सामान्यतः के गर्छ?",
    "options": ["चल्छ (JVM को असाधारण/अवस्थाबाहेक)", "कहिले चल्दैन", "Syntax error दिन्छ", "RAM मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "`finally` ले cleanup कार्य सम्पन्न गरेर नियन्त्रण फर्काउन मद्दत गर्छ।"
  },
  {
    "id": "cs-635",
    "question": "Python मा `s.strip()` ले string मा के गर्छ?",
    "options": ["सुरु र अन्त्यका leading/trailing whitespace (वा तोकिएका characters) हटाउँछ", "सबै अक्षर ठूलो बनाउँछ", "सूची उल्टाउँछ", "फाइल मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "`strip()` ले string को किनाराका spaces/newlines हटाएर नयाँ string दिन्छ।"
  },
  {
    "id": "cs-636",
    "question": "Assembly मा 'XOR reg, reg' (जस्तै `XOR EAX, EAX`) प्रायः केका लागि चलाइन्छ?",
    "options": ["फाइल zip गर्न", "मनिटर अफ गर्न", "Register को मान छिटो `0` मा सेट गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 2,
    "explanation": "समान operand मा `XOR` गर्दा हरेक bit `0` भई register छिटो शून्य हुन्छ।"
  },
  {
    "id": "cs-637",
    "question": "Laptop मा 'DDR dual-channel' मोडले single-channel भन्दा के फाइदा दिन सक्छ?",
    "options": ["ब्याट्री आफैँ चार्ज हुन्छ", "मेमोरी bus चौडाइ/ब्यान्डविथ बढाएर integrated GPU र memory-bound काममा प्रदर्शन सुधार्न सक्छ", "स्क्रिन नफुट्ने", "SSD फर्म्याट हुने"],
    "answerIndex": 1,
    "explanation": "Dual-channel memory ले दुई छुट्टाछुट्टै channels बाट एकसाथ डेटा स्थानान्तरण गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-638",
    "question": "Linux मा `dmesg -T` मा `-T` flag ले के देखाउँछ?",
    "options": ["फाइलको नाम", "मानव-पठनीय (human-readable) timestamps", "SQL rows", "Git branches"],
    "answerIndex": 1,
    "explanation": "`dmesg -T` ले kernel ring buffer सन्देशहरूसँग बुझ्न सजिलो समय विवरण देखाउँछ।"
  },
  {
    "id": "cs-639",
    "question": "Bash मा `[[ -n \"$var\" ]]` र `[[ -z \"$var\" ]]` मध्ये कुनले खाली string मा `true` दिन्छ?",
    "options": ["`[[ -z \"$var\" ]]`", "`[[ -n \"$var\" ]]`", "दुवै", "कुनै होइन"],
    "answerIndex": 0,
    "explanation": "`-z` ले zero-length (खाली) string मा `true` दिन्छ।"
  },
  {
    "id": "cs-640",
    "question": "Binary tree मा 'post-order traversal' (Left, Right, Root) सामान्यतः कुन काममा उपयोगी हुन्छ?",
    "options": ["Ascending sorting मा", "Tree/subtrees तलदेखि माथि मेटाउन वा postfix/expression मूल्याङ्कन गर्न", "Shortest path मा", "Subnetting मा"],
    "answerIndex": 1,
    "explanation": "Children पहिले प्रशोधन भई Root पछि आउने भएकाले post-order deletion/evaluation मा उपयोगी हुन्छ।"
  },
  {
    "id": "cs-641",
    "question": "OS मा 'mutex' र 'semaphore' बीचको एक सामान्य फरक के हो?",
    "options": ["Mutex मा counter सधैँ 10 हुन्छ", "Mutex सामान्यतः mutual exclusion ownership सहितको lock हो; semaphore ले counter बाट धेरै permits दिन सक्छ", "Semaphore केवल disk हो", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "Counting semaphore ले `N` वटा स्रोत बाँड्न सक्छ भने mutex ले एकल exclusive lock जनाउँछ।"
  },
  {
    "id": "cs-642",
    "question": "Mobile chipset मा 'LPAA / always-on context hub' ले के फाइदा दिन्छ?",
    "options": ["स्क्रिन सफा गर्छ", "मुख्य CPU नब्युँझाई कम power मा गति/orientation/wake cues ट्र्याक गर्छ", "SIM काट्छ", "फाइल मेटाउँछ"],
    "answerIndex": 1,
    "explanation": "कम-पावर sensor मार्गले standby/idle बेला ब्याट्री जोगाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-643",
    "question": "ARM64 मा 'PC' (Program Counter) ले सामान्यतः के जनाउँछ?",
    "options": ["RAM आकार", "हाल fetch/execute भइरहेको वा आगामी instruction को ठेगाना", "मनिटर रङ", "फाइल नाम"],
    "answerIndex": 1,
    "explanation": "Program counter ले CPU कहाँबाट अर्को instruction लिने भन्ने ठेगाना ट्र्याक गर्छ।"
  },
  {
    "id": "cs-644",
    "question": "C भाषामा `struct` भित्र सदस्यहरू (members) केका लागि राखिन्छन्?",
    "options": ["सम्बन्धित फरक/समान प्रकारका डेटा क्षेत्रहरूलाई एउटै तार्किक record मा समूहबद्ध गर्न", "Loop चलाउन", "Wi-Fi जोड्न", "फाइल मेटाउन"],
    "answerIndex": 0,
    "explanation": "`struct` ले जस्तै `id`, `name`, `score` लाई एउटै संरचनामा राख्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-645",
    "question": "C++ मा `std::vector` मा तत्व थप्दा capacity नपुगे के हुन सक्छ?",
    "options": ["तुरुन्त crash हुन्छ", "नयाँ ठूलो memory block allocate भई अवस्थित elements कपी/move हुन्छन्", "तत्व मेटाउँछ", "Sort हुन्छ"],
    "answerIndex": 1,
    "explanation": "Reallocation हुँदा पुराना iterators/pointers/references invalid हुन सक्छन्।"
  },
  {
    "id": "cs-646",
    "question": "Java मा `final` class को मुख्य अर्थ के हो?",
    "options": ["त्यस वर्गलाई `extends` गरी subclass बनाउन मिल्दैन", "त्यसमा method हुँदैन", "त्यो static हुन्छ", "त्यो डिलिट हुन्छ"],
    "answerIndex": 0,
    "explanation": "`final` वर्गबाट inheritance रोकिन्छ (जस्तै सुरक्षा वा immutability कायम राख्न)।"
  },
  {
    "id": "cs-647",
    "question": "Python मा `s.split(',')` ले string मा के गर्छ?",
    "options": ["`','` separator अनुसार विभाजन गरी substrings को `list` बनाउँछ", "अक्षरहरू sort गर्छ", "String मेटाउँछ", "Integer दिन्छ"],
    "answerIndex": 0,
    "explanation": "`split(',')` ले comma ले छुट्याइएका भागहरूको सूची फर्काउँछ।"
  },
  {
    "id": "cs-648",
    "question": "Assembly मा 'NOT' bitwise instruction ले के गर्छ?",
    "options": ["Operand का प्रत्येक bit उल्ट्याउँछ (`0 -> 1`, `1 -> 0`)", "दुई संख्या जोड्छ", "फाइल zip गर्छ", "मनिटर अफ गर्छ"],
    "answerIndex": 0,
    "explanation": "Bitwise NOT (one's complement) ले हरेक bit inverted बनाउँछ।"
  },
  {
    "id": "cs-649",
    "question": "Laptop मा 'Wi-Fi 7' (802.11be) को एक चिनिने अवधारणा कुन हो?",
    "options": ["Multi-Link Operation (MLO) र उच्च channel width/throughput सुधार", "Floppy disk drive", "Parallel port", "CRT monitor"],
    "answerIndex": 0,
    "explanation": "Wi-Fi 7 ले MLO मार्फत बहुविध bands/links सँगै उपयोग गरेर latency घटाउन र गति बढाउन सघाउँछ।"
  },
  {
    "id": "cs-650",
    "question": "Linux मा `uname -m` कमान्डले मुख्यतः के देखाउँछ?",
    "options": ["Machine hardware architecture (जस्तै `x86_64` वा `aarch64`)", "प्रयोगकर्ताको पासवर्ड", "Disk को खाली ठाउँ", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "`uname -m` ले प्रणाली कुन hardware/CPU architecture मा चलिरहेको छ भन्ने देखाउँछ।"
  },
  {
    "id": "cs-651",
    "question": "Bash मा `[[ -s \"$file\" ]]` परीक्षण सत्य हुन के आवश्यक छ?",
    "options": ["फाइल hidden हुनु", "`$file` अवस्थित हुनु र यसको आकार 0 bytes भन्दा ठूलो हुनु", "फाइल executable हुनु", "IP ping हुनु"],
    "answerIndex": 1,
    "explanation": "`-s` ले गैर-खाली (size > 0) फाइल जाँच गर्छ।"
  },
  {
    "id": "cs-652",
    "question": "Graph मा 'Topological sort' हुँदा कुन क्रम पालन गरिन्छ?",
    "options": ["Reverse alphabet", "निर्देशित edge `(u -> v)` मा निर्भरता `u` सधैँ `v` भन्दा पहिले आउने क्रम", "सधैँ weight घट्दो क्रम", "अनियमित क्रम"],
    "answerIndex": 1,
    "explanation": "DAG मा prerequisites (`u`) पूरा भएपछि मात्र निर्भर काम (`v`) आउने क्रम topological sort हो।"
  },
  {
    "id": "cs-653",
    "question": "OS मा 'page fault' आउँदा सामान्यतः कसले सम्हाल्छ?",
    "options": ["कीबोर्ड ड्राइभर", "OS kernel (page fault handler)", "मनिटर प्यानल", "ब्याट्री सेल"],
    "answerIndex": 1,
    "explanation": "MMU ले page fault trap उठाएपछि OS kernel ले disk/swap बाट page लोड गरी page table मिलाउँछ।"
  },
  {
    "id": "cs-654",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "AI/ML inference मा कम power र छिटो matrix/tensor गणना दिने", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "Dedicated AI hardware ले छिटो र कम ब्याट्री खपतमा neural network inference गर्न सघाउँछ।"
  },
  {
    "id": "cs-655",
    "question": "x86-64 मा 'CALL' instruction ले सामान्यतः के गर्छ?",
    "options": ["RAM खाली गर्छ", "Return address stack मा राखेर लक्षित function/subroutine ठेगानामा jump गर्छ", "फाइल मेटाउँछ", "Wi-Fi काट्छ"],
    "answerIndex": 1,
    "explanation": "`CALL` ले फर्कनुपर्ने ठेगाना stack मा सुरक्षित गरी subroutine मा नियन्त्रण सार्छ।"
  },
  {
    "id": "cs-656",
    "question": "C भाषामा `malloc` बाट छुट्याइएको memory प्रयोग सकिएपछि के गर्नुपर्छ?",
    "options": ["छोडिदिने", "`free(ptr)` कल गरेर memory मुक्त गर्ने", "Disk फर्म्याट गर्ने", "मनिटर अफ गर्ने"],
    "answerIndex": 1,
    "explanation": "`free()` नगरे memory leak भई लामो समय चल्ने प्रोग्राममा मेमोरी घट्न सक्छ।"
  },
  {
    "id": "cs-657",
    "question": "C++ मा `std::array<int, 5>` को आकार कहाँ निर्धारण हुन्छ?",
    "options": ["Runtime मा मात्र", "Compile समयमा (fixed-size)", "Disk मा", "Network मा"],
    "answerIndex": 1,
    "explanation": "`std::array` को आकार template parameter मा compile समयमै तय हुन्छ।"
  },
  {
    "id": "cs-658",
    "question": "Java मा `interface` मा घोषित विधिहरू (abstract) सामान्यतः कस्ता हुन्छन्?",
    "options": ["`public abstract`", "`private static`", "`final` सधैँ", "`native` सधैँ"],
    "answerIndex": 0,
    "explanation": "Interface भित्रका abstract methods पूर्वनिर्धारित रूपमा `public abstract` हुन्छन्।"
  },
  {
    "id": "cs-659",
    "question": "Python मा `','.join(['a', 'b', 'c'])` ले के फर्काउँछ?",
    "options": ["`['a', 'b', 'c']`", "`\"a,b,c\"`", "`3`", "`None`"],
    "answerIndex": 1,
    "explanation": "`sep.join(iterable)` ले separator जोडेर एउटै string बनाउँछ।"
  },
  {
    "id": "cs-660",
    "question": "Assembly मा 'immediate value' सामान्यतः कहाँ रहन्छ?",
    "options": ["Instruction भित्रै encoded स्थिर मानका रूपमा", "हार्डडिस्कमा", "इमेलमा", "मनिटरमा"],
    "answerIndex": 0,
    "explanation": "Immediate constants सिधै instruction मा रहने भएकाले छुट्टै memory lookup चाहिँदैन।"
  },
  {
    "id": "cs-661",
    "question": "Laptop मा 'SSD' र 'RAM' बीचको एक आधारभूत फरक के हो?",
    "options": ["RAM मा डेटा रहन्छ; SSD मेटाउँछ", "दुवै एउटै हुन्", "SSD non-volatile storage हो; RAM volatile working memory हो", "RAM disk मा हुन्छ"],
    "answerIndex": 2,
    "explanation": "Power बन्द भएपछि RAM को अस्थायी डेटा जान्छ तर SSD मा डेटा रहिरहन्छ।"
  },
  {
    "id": "cs-662",
    "question": "Linux मा `tail -n 50 app.log` कमान्डले के देखाउँछ?",
    "options": ["सुरुका ५० लाइन", "`app.log` का अन्तिम ५० लाइन", "५० MB", "५० processes"],
    "answerIndex": 1,
    "explanation": "`tail -n 50` ले फाइलको अन्त्यतिरका ५० लाइन देखाउँछ।"
  },
  {
    "id": "cs-663",
    "question": "Bash मा `[[ -x \"$f\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$f` executable छ कि छैन", "फाइल खाली छ कि छैन", "Directory हो कि होइन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-x` ले execute permission जाँच गर्छ।"
  },
  {
    "id": "cs-664",
    "question": "Binary heap मा `peek` / `find-min` (min-heap मा) को समय जटिलता कति हुन्छ?",
    "options": ["O(n^2)", "O(n log n)", "O(n!)", "O(1)"],
    "answerIndex": 3,
    "explanation": "Min-heap मा सबैभन्दा सानो तत्व root (0-th index) मै रहने भएकाले O(1) समयमा हेर्न सकिन्छ।"
  },
  {
    "id": "cs-665",
    "question": "OS मा 'critical section' मा एकैपटक एक thread मात्र छिर्न के प्रयोग गरिन्छ?",
    "options": ["HTML tag", "Mutex / lock / semaphore जस्ता synchronization", "SQL join", "CSS border"],
    "answerIndex": 1,
    "explanation": "Mutual exclusion लागू गर्दा साझा डेटा race condition बाट जोगिन्छ।"
  },
  {
    "id": "cs-666",
    "question": "Mobile chipset मा '5G modem' को मुख्य काम के हो?",
    "options": ["स्क्रिन चम्काउने", "Cellular network सँग wireless communication र signal processing गर्ने", "ब्याट्री चार्ज गर्ने", "फाइल मेटाउने"],
    "answerIndex": 1,
    "explanation": "Modem ले cellular base stations सँग डेटा र voice संचार सम्हाल्छ।"
  },
  {
    "id": "cs-667",
    "question": "ARM64 मा 'load' (`LDR`) र 'store' (`STR`) instructions केका लागि प्रयोग हुन्छन्?",
    "options": ["Memory र registers बीच डेटा स्थानान्तरण गर्न", "फाइल मेटाउन", "Wi-Fi जोड्न", "मनिटर बन्द गर्न"],
    "answerIndex": 0,
    "explanation": "`LDR` ले memory बाट register मा लोड गर्छ र `STR` ले register बाट memory मा लेख्छ।"
  },
  {
    "id": "cs-668",
    "question": "C भाषामा `int a = 10; int *p = &a;` मा `*p` को मान के हुन्छ?",
    "options": ["`0`", "`10`", "`-1`", "Undefined"],
    "answerIndex": 1,
    "explanation": "`&a` ले `a` को ठेगाना दिन्छ र dereference `*p` ले `a` को मान `10` दिन्छ।"
  },
  {
    "id": "cs-669",
    "question": "C++ मा `std::vector::size()` र `capacity()` बीच के सम्बन्ध सामान्यतः देखिन्छ?",
    "options": ["`capacity() >= size()` (क्षमता सधैँ वर्तमान आकारभन्दा बढी वा बराबर हुन्छ)", "`size() > capacity()` सधैँ", "दुवै सधैँ 0 हुन्छन्", "कुनै सम्बन्ध छैन"],
    "answerIndex": 0,
    "explanation": "Vector ले आफ्नो वर्तमान `size()` अटाउन कम्तीमा त्यति नै `capacity()` राख्छ।"
  },
  {
    "id": "cs-670",
    "question": "Java मा `HashMap` मा key-value जोड्न कुन विधि प्रयोग हुन्छ?",
    "options": ["`.add(k, v)`", "`.put(k, v)`", "`.insert(k, v)`", "`.push(k, v)`"],
    "answerIndex": 1,
    "explanation": "`Map` / `HashMap` मा key-value राख्न `put(key, value)` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-671",
    "question": "Python मा `try ... except` नराखी unhandled exception आए के हुन्छ?",
    "options": ["प्रोग्राम छिटो चल्छ", "फाइल सेभ हुन्छ", "Traceback सहित प्रोग्राम असामान्य रूपमा रोकिन्छ", "RAM बढ्छ"],
    "answerIndex": 2,
    "explanation": "ह्यान्डल नगरिएको exception ले traceback देखाई प्रोग्राम समाप्त गर्छ।"
  },
  {
    "id": "cs-672",
    "question": "Assembly मा 'jump' (`JMP`) instruction ले के गर्छ?",
    "options": ["RAM मेटाउँछ", "स्क्रिन उल्टाउँछ", "तोकिएको ठेगाना/label मा सिधा नियन्त्रण सार्छ", "Wi-Fi काट्छ"],
    "answerIndex": 2,
    "explanation": "Unconditional jump ले अर्को instruction मा जान्छ।"
  },
  {
    "id": "cs-673",
    "question": "Laptop मा 'cooling pad / proper ventilation' किन उपयोगी हुन्छ?",
    "options": ["सिम कार्ड काट्न", "ब्याट्री फुलाउन", "हावा प्रवाह र ताप निकास सुधार गरी thermal throttling कम गर्न सघाउँछ", "SSD डिलिट गर्न"],
    "answerIndex": 2,
    "explanation": "सही airflow र सफा vents ले तापक्रम नियन्त्रण गर्न मद्दत गर्छन्।"
  },
  {
    "id": "cs-674",
    "question": "Linux मा `head -n 10 file.txt` कमान्डले के देखाउँछ?",
    "options": ["अन्तिम १० लाइन", "`file.txt` का सुरुका १० लाइनहरू", "१० MB", "१० files"],
    "answerIndex": 1,
    "explanation": "`head -n 10` ले फाइलको सुरुका १० लाइन प्रिन्ट गर्छ।"
  },
  {
    "id": "cs-675",
    "question": "Bash मा `[[ -r \"$f\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$f` पढ्न मिल्ने (readable) छ कि छैन", "फाइल मेटाउन मिल्छ कि छैन", "Directory हो कि होइन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-r` ले read अनुमति जाँच गर्छ।"
  },
  {
    "id": "cs-676",
    "question": "Graph मा 'Cycle' भन्नाले के बुझिन्छ?",
    "options": ["Edges नभएको graph", "सुरु र अन्त्य एउटै vertex हुने बन्द बाटो (कम्तीमा एक edge सहित)", "Tree मात्र", "Bipartite मात्र"],
    "answerIndex": 1,
    "explanation": "उही vertex मा फर्कने simple/directed बन्द बाटो cycle हो।"
  },
  {
    "id": "cs-677",
    "question": "OS मा 'context switch' को एक लागत (overhead) के हो?",
    "options": ["RAM सधैँ खाली हुने", "Registers/PCB सेभ-लोड गर्ने समय र cache/TLB locality मा पर्न सक्ने असर", "Disk फर्म्याट हुने", "Wi-Fi जोड्ने"],
    "answerIndex": 1,
    "explanation": "अत्यधिक context switches हुँदा CPU को केही समय व्यवस्थापनमै खर्च हुन्छ।"
  },
  {
    "id": "cs-678",
    "question": "Mobile chipset मा 'ISP' मुख्यतः केसँग सम्बन्धित छ?",
    "options": ["SIM PIN", "Camera/image/video signal प्रशोधन", "ब्याट्री तौल", "कीबोर्ड लाइट"],
    "answerIndex": 1,
    "explanation": "Image Signal Processor ले क्यामेरा डेटा प्रशोधन गर्छ।"
  },
  {
    "id": "cs-679",
    "question": "x86-64 मा 'Instruction Pointer' (`RIP`) ले के देखाउँछ?",
    "options": ["RAM आकार", "आगामी execute हुने instruction को ठेगाना", "मनिटर रङ", "फाइल नाम"],
    "answerIndex": 1,
    "explanation": "`RIP` ले 64-bit x86 मा अर्को instruction ठेगाना राख्छ।"
  },
  {
    "id": "cs-680",
    "question": "C भाषामा `for (int i = 0; i < 5; i++)` loop कति पटक चल्छ?",
    "options": ["4 पटक", "5 पटक (`i = 0, 1, 2, 3, 4`)", "6 पटक", "अनन्त"],
    "answerIndex": 1,
    "explanation": "`0` देखि `4` सम्म `i < 5` सत्य हुँदा loop 5 पटक चल्छ।"
  },
  {
    "id": "cs-681",
    "question": "C++ मा `std::set::count(x)` ले के फर्काउँछ?",
    "options": ["सधैँ 10", "`x` भए `1` र नभए `0` (किनकि set मा duplicates हुँदैनन्)", "तत्व मेटाउँछ", "Sort गर्छ"],
    "answerIndex": 1,
    "explanation": "Unique elements मात्र रहने `std::set` मा `count(x)` `0` वा `1` हुन्छ।"
  },
  {
    "id": "cs-682",
    "question": "Java मा `abstract` class को सिधा object (`new AbstractClass()`) बनाउन मिल्छ कि मिल्दैन?",
    "options": ["सधैँ मिल्छ", "मिल्दैन (subclass बनाएर मात्र instantiate गर्न सकिन्छ)", "Disk मा मात्र मिल्छ", "कहिले मिल्दैन"],
    "answerIndex": 1,
    "explanation": "Abstract class अधूरो/अमूर्त हुन सक्ने भएकाले सिधा `new` गर्न मिल्दैन।"
  },
  {
    "id": "cs-683",
    "question": "Python मा `min(nums)` र `max(nums)` ले के दिन्छन्?",
    "options": ["सूचीको लम्बाइ", "क्रमशः सबैभन्दा सानो र सबैभन्दा ठूलो तत्व", "सूची उल्टाउँछ", "फाइल मेटाउँछ"],
    "answerIndex": 1,
    "explanation": "`min()` र `max()` ले iterable का न्यूनतम र अधिकतम मान दिन्छन्।"
  },
  {
    "id": "cs-684",
    "question": "Assembly मा 'XOR' bitwise instruction को एक रमाइलो गुण के हो?",
    "options": ["फाइल zip गर्छ", "मनिटर अफ गर्छ", "समान bits मा `0` र फरक bits मा `1` दिन्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 2,
    "explanation": "Exclusive OR ले दुई bits फरक हुँदा `1` र उस्तै हुँदा `0` दिन्छ।"
  },
  {
    "id": "cs-685",
    "question": "Laptop मा 'battery saver / power mode' किन प्रयोग गरिन्छ?",
    "options": ["RAM मेटाउन", "ब्याट्री आयु बढाउन background गतिविधि, brightness वा power सीमा समायोजन गर्न", "स्क्रिन उल्टाउन", "SSD डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "Power mode ले प्रदर्शन र ब्याट्री खपतबीच सन्तुलन मिलाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-686",
    "question": "Linux मा `pwd` कमान्डले के देखाउँछ?",
    "options": ["प्रयोगकर्ताको पासवर्ड", "Present Working Directory (हाल रहेको पूर्ण directory path)", "RAM आकार", "IP ठेगाना"],
    "answerIndex": 1,
    "explanation": "`pwd` ले वर्तमान कार्यरत directory को पूर्ण path प्रिन्ट गर्छ।"
  },
  {
    "id": "cs-687",
    "question": "Bash मा `[[ -w \"$f\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$f` लेख्न मिल्ने (writable) छ कि छैन", "फाइल hidden छ कि छैन", "Directory हो कि होइन", "IP ping हुन्छ कि हुँदैन"],
    "answerIndex": 0,
    "explanation": "`-w` ले write permission जाँच गर्छ।"
  },
  {
    "id": "cs-688",
    "question": "Linked list मा बीचमा element insert गर्न (pointer/node उपलब्ध हुँदा) array को तुलनामा के सजिलो हुन सक्छ?",
    "options": ["सधैँ `O(n^2)` लाग्छ", "बाँकी तत्व सार्न नपराई node pointer मात्र जोड्न सकिने (तर खोज्न/पुग्न traversal चाहिन्छ)", "RAM चाहिँदैन", "Sort हुन्छ"],
    "answerIndex": 1,
    "explanation": "Array मा shift गर्नुपर्ने ठाउँमा linked list मा link अद्यावधिक गर्न सकिन्छ, तर position पुग्न सुरुदेखि जानुपर्ने हुन सक्छ।"
  },
  {
    "id": "cs-689",
    "question": "OS मा 'deadlock' हुँदा कुन अवस्था देखिन्छ?",
    "options": ["CPU शून्य चल्छ", "प्रक्रियाहरू एकअर्काले समातेको स्रोत पर्खिएर अगाडि बढ्न नसक्ने चक्रमा पर्छन्", "RAM खाली हुन्छ", "Disk फर्म्याट हुन्छ"],
    "answerIndex": 1,
    "explanation": "Circular wait सहित चार Coffman सर्त हुँदा deadlock बन्छ।"
  },
  {
    "id": "cs-690",
    "question": "Mobile chipset मा 'GPU' मुख्यतः केमा प्रयोग हुन्छ?",
    "options": ["SIM काट्न", "UI rendering, gaming, 3D graphics र parallel compute मा", "ब्याट्री तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "GPU ले समानान्तर रूपमा graphics र compute कार्य गर्छ।"
  },
  {
    "id": "cs-691",
    "question": "ARM64 मा 'CBNZ' instruction ले के गर्छ?",
    "options": ["फाइल zip गर्छ", "RAM खाली गर्छ", "Register को मान गैर-शून्य (`!= 0`) भए toकिएको ठेगानामा branch गर्छ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 2,
    "explanation": "Compare and Branch on Non-Zero ले गैर-शून्य मान भेट्दा branch लिन्छ।"
  },
  {
    "id": "cs-692",
    "question": "C भाषामा `sizeof(char)` को मान परिभाषाअनुसार कति हुन्छ?",
    "options": ["`1` byte", "`4` bytes", "`8` bytes", "`0` byte"],
    "answerIndex": 0,
    "explanation": "C मानकअनुसार `sizeof(char)` सधैँ `1` (एक addressable byte एकाइ) हुन्छ।"
  },
  {
    "id": "cs-693",
    "question": "C++ मा `std::vector::front()` ले के फर्काउँछ?",
    "options": ["अन्तिम तत्व", "पहिलो तत्वको reference", "Size", "Capacity"],
    "answerIndex": 1,
    "explanation": "`front()` ले vector को पहिलो तत्वमा पहुँच दिन्छ।"
  },
  {
    "id": "cs-694",
    "question": "Java मा `ArrayList` मा element थप्न कुन विधि सामान्यतः प्रयोग हुन्छ?",
    "options": ["`.push(e)`", "`.add(e)`", "`.put(e)`", "`.insert_back(e)`"],
    "answerIndex": 1,
    "explanation": "`ArrayList.add(element)` ले अन्त्यमा (वा निर्दिष्ट index मा) तत्व थप्छ।"
  },
  {
    "id": "cs-695",
    "question": "Python मा `len(\"hello\")` को मान कति हुन्छ?",
    "options": ["`4`", "`5`", "`6`", "`0`"],
    "answerIndex": 1,
    "explanation": "`\"hello\"` मा 5 वटा अक्षर छन्।"
  },
  {
    "id": "cs-696",
    "question": "Assembly मा 'register' र 'immediate' बीचको फरक के हो?",
    "options": ["Register CPU भित्रको भण्डारण स्थान हो; immediate instruction भित्रै दिइएको स्थिर मान हो", "दुवै disk मा हुन्छन्", "Immediate बदलिने variable हो", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "Register मा मान राख्न/निकाल्न सकिन्छ भने immediate instruction मा लेखिएको अचर मान हो।"
  },
  {
    "id": "cs-697",
    "question": "Laptop मा 'thunderbolt / USB4' port ले के फाइदा दिन्छ?",
    "options": ["RAM थप्ने", "उच्च-गति डेटा, display र charging एउटै port बाट जोड्न सघाउने", "कीबोर्ड हटाउने", "SSD डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "USB4/Thunderbolt ले बहुमुखी उच्च-गति जडान दिन्छ।"
  },
  {
    "id": "cs-698",
    "question": "Linux मा `grep -i \"warn\" syslog` मा `-i` ले के गर्छ?",
    "options": ["लाइन मेटाउँछ", "Case-insensitive (ठूलो/सानो अक्षर नछुट्ट्याई) खोज्छ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`-i` ले `WARN`, `Warn`, `warn` सबै मिलाउँछ।"
  },
  {
    "id": "cs-699",
    "question": "Bash मा `[[ -e \"$p\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$p` path अवस्थित छ कि छैन", "फाइल executable छ कि छैन", "IP ping हुन्छ कि हुँदैन", "PID छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`-e` ले path अस्तित्व जाँच गर्छ।"
  },
  {
    "id": "cs-700",
    "question": "Algorithm विश्लेषणमा 'Worst-case time complexity' भन्नाले के बुझिन्छ?",
    "options": ["सधैँ O(1) समय", "दिइएको आकार `n` का सबै सम्भावित इनपुटमध्ये सबैभन्दा बढी समय लाग्ने अवस्थाको वृद्धि दर", "मनिटरको आकार", "इन्टरनेट गति"],
    "answerIndex": 1,
    "explanation": "Worst-case विश्लेषणले सबैभन्दा प्रतिकूल इनपुटमा एल्गोरिदम कति सुस्त हुन सक्छ भन्ने सीमा देखाउँछ।"
  },

  {
    "id": "cs-701",
    "question": "Linux मा `ls -la` कमान्डमा `-a` flag ले के देखाउँछ?",
    "options": ["डट (`.`) बाट सुरु हुने hidden files सहित सबै फाइलहरू", "केवल directories", "फाइलको आकार मात्र", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "`-a` (all) ले `.gitignore` वा `.bashrc` जस्ता dot files सहित सूची देखाउँछ।"
  },
  {
    "id": "cs-702",
    "question": "Bash मा `set -e` विकल्प script मा राख्दा सामान्यतः के हुन्छ?",
    "options": ["सबै फाइल मेटाउँछ", "कुनै pipeline/command ले non-zero exit status फर्काए script तुरुन्त रोकिन्छ", "RAM थप्छ", "स्क्रिन चम्काउँछ"],
    "answerIndex": 1,
    "explanation": "`set -e` (errexit) ले त्रुटि आएपछि बाँकी असुरक्षित आदेशहरू चल्न नदिई छिटो रोक्न सघाउँछ।"
  },
  {
    "id": "cs-703",
    "question": "Merge sort एल्गोरिदमको worst-case time complexity कति हुन्छ?",
    "options": ["O(n^2)", "O(1)", "O(n!)", "O(n log n)"],
    "answerIndex": 3,
    "explanation": "Array लाई आधा-आधा बाँडेर merge गर्दा सधैँ O(n log n) समय लाग्छ।"
  },
  {
    "id": "cs-704",
    "question": "OS मा 'race condition' कहिले उत्पन्न हुन सक्छ?",
    "options": ["दुई वा बढी threads/processes ले समन्वय बिना साझा डेटा एकसाथ पढ्दा/लेख्दा", "प्रोग्राम compile हुँदा", "मनिटर बन्द हुँदा", "Disk खाली हुँदा"],
    "answerIndex": 0,
    "explanation": "Execution timing अनुसार अन्तिम नतिजा फरक पर्न सक्ने अवस्थालाई race condition भनिन्छ।"
  },
  {
    "id": "cs-705",
    "question": "Linux kernel मा 'page cache' को मुख्य भूमिका के हो?",
    "options": ["SIM PIN सुरक्षित राख्ने", "Disk/storage बाट पढिएका वा लेखिने file pages लाई RAM मा राखी I/O छिटो बनाउने", "मनिटर उल्टाउने", "Wi-Fi खोज्ने"],
    "answerIndex": 1,
    "explanation": "बारम्बार चाहिने फाइल डेटा RAM page cache मा रहँदा disk access कम भई गति बढ्छ।"
  },
  {
    "id": "cs-706",
    "question": "Mobile chipset मा '5G / LTE handover' भन्नाले के बुझिन्छ?",
    "options": ["ब्याट्री मेटाउने", "SIM काट्ने", "स्क्रिन फुटाउने", "हिँड्दा/सरेको बेला चालु call वा data session लाई अर्को cell/tower मा निरन्तरता दिने प्रक्रिया"],
    "answerIndex": 3,
    "explanation": "Handover ले सम्पर्क नछुटाइ अर्को base station मा जडान सार्न मद्दत गर्छ।"
  },
  {
    "id": "cs-707",
    "question": "x86-64 मा 'SIMD' (Single Instruction, Multiple Data — जस्तै SSE/AVX) को मुख्य फाइदा के हो?",
    "options": ["एउटै instruction बाट vector/packed डेटाका धेरै तत्वमा एकसाथ समानान्तर गणना गर्ने", "RAM घटाउने", "स्क्रिन अफ गर्ने", "फाइल मेटाउने"],
    "answerIndex": 0,
    "explanation": "SIMD registers ले media, image र numerical loops मा थोरै instructions बाट धेरै काम गर्न सघाउँछन्।"
  },
  {
    "id": "cs-708",
    "question": "C भाषामा `do ... while (cond);` loop को एक विशेषता के हो?",
    "options": ["शर्त सुरुमै असत्य भए पनि loop body कम्तीमा एकपटक चल्छ", "कहिले चल्दैन", "सधैँ 0 पटक चल्छ", "Syntax error हुन्छ"],
    "answerIndex": 0,
    "explanation": "`do-while` मा condition अन्त्यमा जाँचिने भएकाले पहिलो पटक body चल्छ।"
  },
  {
    "id": "cs-709",
    "question": "C++ मा `std::vector::assign(count, val)` ले के गर्छ?",
    "options": ["Vector को सामग्री प्रतिस्थापन गरी `count` वटा `val` तत्व राख्छ", "Vector मेटाउँछ", "Sort गर्छ", "Disk मा लेख्छ"],
    "answerIndex": 0,
    "explanation": "`assign()` ले पुराना elements हटाएर नयाँ मानहरू भर्छ।"
  },
  {
    "id": "cs-710",
    "question": "Java मा `try-with-resources` statement किन उपयोगी हुन्छ?",
    "options": ["Loop छिटो बनाउन", "`AutoCloseable` स्रोतहरू (जस्तै streams/files) block सकिँदा स्वतः बन्द गर्न", "RAM बढाउन", "रङ फेर्न"],
    "answerIndex": 1,
    "explanation": "`try-with-resources` ले exception आए पनि नआए पनि स्रोत स्वतः `close()` गरेर leak घटाउँछ।"
  },
  {
    "id": "cs-711",
    "question": "Python मा `dict` मा `'a' in {'a': 1, 'b': 2}` को मान के हुन्छ?",
    "options": ["`False`", "`True`", "`1`", "`None`"],
    "answerIndex": 1,
    "explanation": "`'a'` key dictionary मा मौजूद भएकाले `True` फर्काउँछ।"
  },
  {
    "id": "cs-712",
    "question": "Assembly मा 'stack frame' सामान्यतः केका लागि बनाइन्छ?",
    "options": ["Function कल हुँदा local variables, saved registers र parameters व्यवस्थित राख्न", "मनिटर सफा गर्न", "फाइल zip गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "प्रत्येक सक्रिय function कलको आफ्नै stack frame रहँदा nested/recursive calls सहज हुन्छन्।"
  },
  {
    "id": "cs-713",
    "question": "Laptop मा 'battery health / maximum capacity' किन समयसँगै घट्दै जान्छ?",
    "options": ["स्क्रिन चम्काएकाले", "चार्ज/डिस्चार्ज चक्र, ताप र रासायनिक aging ले internal resistance बढ्दै जाने भएकाले", "RAM सफा भएकाले", "Wi-Fi बन्द भएकाले"],
    "answerIndex": 1,
    "explanation": "Lithium-ion cells मा समय र तापसँगै क्षमता बिस्तारै घट्दै जान्छ।"
  },
  {
    "id": "cs-714",
    "question": "Linux मा `tar -czf archive.tar.gz dir/` मा `z` flag ले के जनाउँछ?",
    "options": ["फाइल मेटाउने", "Gzip बाट compression गर्ने", "Permission बदल्ने", "RAM नाप्ने"],
    "answerIndex": 1,
    "explanation": "`c` (create), `z` (gzip compress), `f` (file) मिलेर `.tar.gz` अभिलेख बन्छ।"
  },
  {
    "id": "cs-715",
    "question": "Bash मा `&&` operator दुई commands बीच राख्दा के हुन्छ?",
    "options": ["पहिलो command सफल (`exit 0`) भए मात्र दोस्रो command चल्छ", "सधैँ दुवै चल्छन्", "पहिलो असफल भए मात्र दोस्रो चल्छ", "कुनै चल्दैन"],
    "answerIndex": 0,
    "explanation": "`cmd1 && cmd2` ले अघिल्लो चरण सफल भएपछि मात्र अर्को चरण चलाउँछ।"
  },
  {
    "id": "cs-716",
    "question": "Binary search गर्न array मा कुन पूर्वशर्त सामान्यतः चाहिन्छ?",
    "options": ["Array उल्टो हुनुपर्छ", "Array sorted (क्रमबद्ध) हुनुपर्छ", "सधैँ 100 तत्व हुनुपर्छ", "Duplicates हुनै हुँदैन"],
    "answerIndex": 1,
    "explanation": "बीचको तत्व हेरेर आधा भाग फाल्न array sorted हुनुपर्छ।"
  },
  {
    "id": "cs-717",
    "question": "OS मा 'process control block (PCB)' मा के राखिन्छ?",
    "options": ["फाइल एक्सटेन्सन", "PID, प्रक्रिया अवस्था (state), program counter, registers, memory/I/O जानकारी", "मनिटरको रङ", "Wi-Fi पासवर्ड"],
    "answerIndex": 1,
    "explanation": "Kernel ले हरेक प्रक्रियाको अवस्था ट्र्याक र context switch गर्न PCB प्रयोग गर्छ।"
  },
  {
    "id": "cs-718",
    "question": "Mobile chipset मा 'NPU' को एक व्यावहारिक फाइदा के हो?",
    "options": ["सिम कार्ड काट्ने", "Voice transcription, translation र photo/video AI कम ब्याट्रीमा छिटो चलाउने", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "On-device NPU ले cloud प्रतीक्षा नगरी कम power मा AI कार्य गर्न सघाउँछ।"
  },
  {
    "id": "cs-719",
    "question": "ARM64 मा 'MOV X0, X1' instruction ले के गर्छ?",
    "options": ["फाइल zip गर्छ", "`X1` को मान प्रतिलिपि गरेर `X0` मा राख्छ", "RAM खाली गर्छ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "`MOV dst, src` ले `src` बाट `dst` मा मान सार्छ/कपी गर्छ।"
  },
  {
    "id": "cs-720",
    "question": "C भाषामा `const int x = 5;` घोषणा गरेपछि `x = 10;` लेख्न खोज्दा के हुन्छ?",
    "options": ["Compile error आउँछ", "Runtime मा 10 हुन्छ", "0 बन्छ", "फाइल सेभ हुन्छ"],
    "answerIndex": 0,
    "explanation": "`const` भनी तोकिएको वस्तुलाई सीधा assignment बाट बदल्न compiler ले दिँदैन।"
  },
  {
    "id": "cs-721",
    "question": "C++ मा `std::vector::shrink_to_fit()` ले के अनुरोध गर्छ?",
    "options": ["तत्वहरू sort गर्न", "अनावश्यक अतिरिक्त capacity घटाएर `size()` बराबरतिर ल्याउन", "सबै तत्व मेटाउन", "Disk फर्म्याट गर्न"],
    "answerIndex": 1,
    "explanation": "`shrink_to_fit()` ले बढी रहेको क्षमता घटाउन implementation लाई अनुरोध गर्छ।"
  },
  {
    "id": "cs-722",
    "question": "Java मा `static` method को एक विशेषता के हो?",
    "options": ["Object नबनाई `ClassName.methodName()` बाट सिधै कल गर्न सकिन्छ", "सधैँ override हुन्छ", "Abstract हुन सक्छ", "RAM मेटाउँछ"],
    "answerIndex": 0,
    "explanation": "Static विधि instance मा नभई वर्ग (class) मा आबद्ध हुन्छ।"
  },
  {
    "id": "cs-723",
    "question": "Python मा `[x * x for x in range(4)]` ले के बनाउँछ?",
    "options": ["`[0, 1, 4, 9]` सूची", "`{0, 1, 4, 9}` set", "`(0, 1, 2, 3)`", "String"],
    "answerIndex": 0,
    "explanation": "List comprehension ले `0, 1, 2, 3` को वर्ग भएको list बनाउँछ।"
  },
  {
    "id": "cs-724",
    "question": "Assembly मा 'flag register' (जस्तै x86 को `RFLAGS`) ले के राख्छ?",
    "options": ["Arithmetic/comparison नतिजा र CPU अवस्था जनाउने status/control bits", "फाइल नाम", "IP ठेगाना", "ब्याट्री प्रतिशत"],
    "answerIndex": 0,
    "explanation": "Zero, Carry, Sign, Overflow जस्ता flags ले conditional jumps र गणितीय निर्णयमा मद्दत गर्छन्।"
  },
  {
    "id": "cs-725",
    "question": "Laptop मा 'NVMe' protocol को तुलनामा पुरानो 'SATA' SSD सामान्यतः कस्तो हुन्छ?",
    "options": ["Wi-Fi chip", "PCIe bus मार्फत चल्ने NVMe ले SATA को interface सीमाभन्दा उच्च throughput र कम latency दिन सक्छ", "RAM module", "Display cable"],
    "answerIndex": 1,
    "explanation": "SATA interface को गति सीमा NVMe PCIe lanes को तुलनामा कम हुन्छ।"
  },
  {
    "id": "cs-726",
    "question": "Linux मा `mkdir -p a/b/c` मा `-p` flag ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "आवश्यक भए बीचका parent directories (`a`, `a/b`) पनि स्वतः बनाउँछ र पहिले नै भए त्रुटि दिँदैन", "Permission 777 बनाउँछ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`mkdir -p` ले गहिरो nested folder संरचना एकै कमान्डमा बनाउन सजिलो बनाउँछ।"
  },
  {
    "id": "cs-727",
    "question": "Bash मा `||` operator दुई commands बीच राख्दा के हुन्छ?",
    "options": ["पहिलो command असफल (`non-zero` exit) भए मात्र दोस्रो command चल्छ", "सधैँ दुवै चल्छन्", "पहिलो सफल भए मात्र दोस्रो चल्छ", "कुनै चल्दैन"],
    "answerIndex": 0,
    "explanation": "`cmd1 || cmd2` ले पहिलो विफल भए fallback/विकल्प आदेश चलाउन उपयोगी हुन्छ।"
  },
  {
    "id": "cs-728",
    "question": "Graph मा 'Shortest path' खोज्न unweighted graph मा कुन traversal उपयुक्त हुन्छ?",
    "options": ["DFS मात्र", "BFS (Breadth-First Search)", "Post-order मात्र", "Bubble sort"],
    "answerIndex": 1,
    "explanation": "Unweighted graph मा BFS ले तहअनुसार (level-by-level) जाँदा न्यूनतम edges भएको बाटो पहिले भेट्छ।"
  },
  {
    "id": "cs-729",
    "question": "OS मा 'fork()' (Unix/Linux) कल गर्दा के हुन्छ?",
    "options": ["Disk मेटाउँछ", "हालको प्रक्रियाको लगभग उस्तै child process सिर्जना हुन्छ", "RAM घटाउँछ", "मनिटर अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "`fork()` ले child प्रक्रिया बनाउँछ र parent/child दुवैमा फरक return value (`0` child मा, child PID parent मा) दिन्छ।"
  },
  {
    "id": "cs-730",
    "question": "Mobile chipset मा 'thermal throttling' बाट जोगिन gaming/recording मा के सहयोगी हुन सक्छ?",
    "options": ["सिम कार्ड काट्ने", "उचित ventilation, अत्यधिक तापमा नखेल्ने, र heavy graphics/frame settings सन्तुलन गर्ने", "ब्याट्री तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "तातो कम राख्दा SoC को power limit चाँडै नछोई स्थिर प्रदर्शन राख्न मद्दत मिल्छ।"
  },
  {
    "id": "cs-731",
    "question": "x86-64 मा 'stack pointer' (`RSP`) सामान्यतः के जनाउँछ?",
    "options": ["Stack को वर्तमान शीर्ष (top) को memory ठेगाना", "मनिटरको रङ", "फाइलको नाम", "IP ठेगाना"],
    "answerIndex": 0,
    "explanation": "`PUSH`/`POP` र `CALL`/`RET` सँगै `RSP` अद्यावधिक हुँदै stack को शीर्ष देखाउँछ।"
  },
  {
    "id": "cs-732",
    "question": "C भाषामा `int a = 3, b = 4; int c = a + b * 2;` मा operator precedence अनुसार `c` कति हुन्छ?",
    "options": ["`14`", "`11` (`4 * 2 = 8`, अनि `3 + 8 = 11`)", "`24`", "`7`"],
    "answerIndex": 1,
    "explanation": "गुणन (`*`) को precedence जोड़ (`+`) भन्दा उच्च हुने भएकाले पहिले `4 * 2` हुन्छ।"
  },
  {
    "id": "cs-733",
    "question": "C++ मा `std::map::erase(key)` ले के गर्छ?",
    "options": ["`key` सँग मिल्ने element (भएमा) map बाट हटाउँछ", "सबै map sort गर्छ", "RAM बढाउँछ", "Disk फर्म्याट गर्छ"],
    "answerIndex": 0,
    "explanation": "`erase(key)` ले तोकिएको key भएको node map बाट हटाउँछ।"
  },
  {
    "id": "cs-734",
    "question": "Java मा `extends` keyword सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["कुनै class बाट अर्को class मा inheritance लिन (वा interface विस्तार गर्न)", "फाइल मेटाउन", "RAM थप्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "`class Dog extends Animal` ले `Dog` लाई `Animal` को subclass बनाउँछ।"
  },
  {
    "id": "cs-735",
    "question": "Python मा `set` ले duplicates कसरी व्यवहार गर्छ?",
    "options": ["Duplicates राख्छ", "स्वतः अद्वितीय (unique) तत्व मात्र राख्छ", "Error दिन्छ सधैँ", "Sort गर्दैन कहिल्यै"],
    "answerIndex": 1,
    "explanation": "Set मा एउटै तत्व धेरै पटक थपे पनि एउटै प्रति रहन्छ।"
  },
  {
    "id": "cs-736",
    "question": "Assembly मा 'addressing mode' भन्नाले के बुझिन्छ?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटर सफा गर्ने तरिका", "Instruction ले operand को ठेगाना वा मान कसरी निर्धारण गर्छ भन्ने तरिका", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Immediate, register, direct वा register-indirect/indexed जस्ता मोडहरूले operand पत्ता लगाउने तरिका तय गर्छन्।"
  },
  {
    "id": "cs-737",
    "question": "Laptop मा 'HDMI' र 'DisplayPort' सामान्यतः केका लागि प्रयोग हुन्छन्?",
    "options": ["ब्याट्री चार्ज गर्न", "External monitor वा TV मा audio/video signal पठाउन", "RAM बढाउन", "SSD फर्म्याट गर्न"],
    "answerIndex": 1,
    "explanation": "दुवै मानक डिजिटल display interfaces हुन् जसले बाह्य डिस्प्ले जोड्न मद्दत गर्छन्।"
  },
  {
    "id": "cs-738",
    "question": "Linux मा `rm -rf dir/` मा `-r` र `-f` को सामान्य अर्थ के हो?",
    "options": ["फाइल कपी गर्ने", "`-r` ले recursive (भित्री सब-फोल्डर/फाइलसहित) र `-f` ले force (प्रायः prompt नमागी) मेटाउँछ", "RAM नाप्ने", "IP देखाउने"],
    "answerIndex": 1,
    "explanation": "`rm -rf` शक्तिशाली भएकाले path/variable जाँचेर मात्र चलाउनुपर्छ।"
  },
  {
    "id": "cs-739",
    "question": "Bash मा `read -p \"Name: \" name` मा `-p` flag ले के गर्छ?",
    "options": ["Prompt सन्देश (`Name: `) देखाएर प्रयोगकर्ताबाट इनपुट पढ्छ", "फाइल मेटाउँछ", "PID देखाउँछ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "`-p` ले इनपुट लिनुअघि prompt देखाउन सजिलो बनाउँछ।"
  },
  {
    "id": "cs-740",
    "question": "Dynamic programming (DP) मा 'memoization' सामान्यतः के हो?",
    "options": ["Array sort गर्ने तरिका", "Top-down recursion मा पहिले निकालिसकिएका subproblem नतिजा cache/table मा सेभ गरी पुनः गणना जोगाउने तरिका", "Disk partition तरिका", "DNS lookup"],
    "answerIndex": 1,
    "explanation": "Overlapping subproblems दोहोरिँदा memoization ले अनावश्यक recursion शाखा काट्छ।"
  },
  {
    "id": "cs-741",
    "question": "OS मा 'starvation' भन्नाले के बुझिन्छ?",
    "options": ["RAM भरिनु", "कुनै प्रक्रिया/thread लामो समयसम्म आवश्यक स्रोत वा CPU समय नपाएर प्रतीक्षामै रहनु", "Disk छिटो हुनु", "स्क्रिन उज्यालो हुनु"],
    "answerIndex": 1,
    "explanation": "Priority वा scheduling नीतिले कुनै प्रक्रियालाई निरन्तर पछाडि पार्दा starvation हुन सक्छ (aging ले घटाउन मद्दत गर्छ)।"
  },
  {
    "id": "cs-742",
    "question": "Mobile chipset मा '5G / Wi-Fi / BT' मा 'latency' कम हुँदा के अनुभव हुन सक्छ?",
    "options": ["स्क्रिन सानो हुन्छ", "Interactive apps, cloud/gaming वा real-time response छिटो महसुस हुन्छ", "ब्याट्री फुट्छ", "फाइल डिलिट हुन्छ"],
    "answerIndex": 1,
    "explanation": "Round-trip ढिलाइ कम हुँदा प्रतिक्रिया छिटो हुन्छ।"
  },
  {
    "id": "cs-743",
    "question": "ARM64 मा `SUB W0, W1, W2` instruction ले के गर्छ?",
    "options": ["`W1` र `W2` जोड्छ", "`W1` बाट `W2` घटाएर नतिजा `W0` मा राख्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "32-bit `SUB` ले `W1 - W2` को नतिजा `W0` मा राख्छ।"
  },
  {
    "id": "cs-744",
    "question": "C भाषामा `while (cond)` मा `cond` सुरुमै false भए loop कति पटक चल्छ?",
    "options": ["`0` पटक (एकपटक पनि चल्दैन)", "`1` पटक", "अनन्त", "`-1` पटक"],
    "answerIndex": 0,
    "explanation": "`while` entry-controlled loop भएकाले सुरुमै शर्त असत्य भए body चल्दैन।"
  },
  {
    "id": "cs-745",
    "question": "C++ मा `std::vector::back()` ले के दिन्छ?",
    "options": ["पहिलो तत्व", "अन्तिम तत्वको reference", "Size", "Capacity"],
    "answerIndex": 1,
    "explanation": "`back()` ले vector को अन्तिम element मा पहुँच दिन्छ।"
  },
  {
    "id": "cs-746",
    "question": "Java मा `implements` keyword सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["कुनै `interface` का विधिहरू class मा लागू गर्न", "फाइल मेटाउन", "RAM थप्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "`class Circle implements Shape` ले `Shape` interface लागू गर्छ।"
  },
  {
    "id": "cs-747",
    "question": "Python मा `enumerate(items)` ले प्रत्येक चरणमा के दिन्छ?",
    "options": ["केवल index", "(index, element) को tuple", "केवल element", "Sorted सूची"],
    "answerIndex": 1,
    "explanation": "`for idx, val in enumerate(items):` बाट index र मान दुवै सजिलै पाइन्छ।"
  },
  {
    "id": "cs-748",
    "question": "Assembly मा 'pipeline hazard' भन्नाले के बुझिन्छ?",
    "options": ["फाइल zip हुने अवस्था", "मनिटर बन्द हुने अवस्था", "Pipelined execution मा data, control वा structural निर्भरताले अर्को instruction सहज रूपमा अघि बढ्न नसक्ने अवस्था", "Wi-Fi जोडिने अवस्था"],
    "answerIndex": 2,
    "explanation": "Data hazard, control/branch hazard र structural hazard ले stall वा forwarding/prediction आवश्यक पार्छन्।"
  },
  {
    "id": "cs-749",
    "question": "Laptop मा 'OLED burn-in / image retention' जोखिम कम गर्न के उपयोगी हुन्छ?",
    "options": ["ब्याट्री झिक्ने", "Auto/reasonable brightness, screen timeout/dimming र static तत्व लामो समय स्थिर नराख्ने", "SSD फर्म्याट गर्ने", "Wi-Fi बन्द गर्ने"],
    "answerIndex": 1,
    "explanation": "OLED pixels self-emissive भएकाले static उच्च-brightness तत्व लामो समय राख्दा uneven wear हुन सक्छ।"
  },
  {
    "id": "cs-750",
    "question": "Linux मा `cp -r src/ dest/` मा `-r` flag किन चाहिन्छ?",
    "options": ["फाइल मेटाउन", "Directory र त्यसभित्रका सबै फाइल/subdirectories recursively प्रतिलिपि गर्न", "RAM नाप्न", "IP देखाउन"],
    "answerIndex": 1,
    "explanation": "Folder कपी गर्न `cp` सँग `-r` (वा `-a` archive mode) प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-751",
    "question": "Bash मा `$(command)` (command substitution) ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`command` को standard output लाई string का रूपमा प्रतिस्थापन गर्छ", "RAM खाली गर्छ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "जस्तै `today=$(date +%F)` ले `date` को आउटपुट variable मा राख्छ।"
  },
  {
    "id": "cs-752",
    "question": "Priority queue सामान्यतः कुन डेटा संरचनाबाट प्रभावकारी रूपमा बनाइन्छ?",
    "options": ["Binary heap (min-heap वा max-heap)", "Stack मात्र", "Circular queue मात्र", "Doubly linked list मात्र"],
    "answerIndex": 0,
    "explanation": "Binary heap ले `O(log n)` मा insert र top निकाल्ने सुविधा दिन्छ।"
  },
  {
    "id": "cs-753",
    "question": "OS मा 'semaphore' मा `wait()` (वा `P`) अपरेसनले सामान्यतः के गर्छ?",
    "options": ["Counter 100 बनाउँछ", "Counter उपलब्ध भए घटाउँछ; 0 भए स्रोत नखुलेसम्म प्रतीक्षा (block/spin) गर्छ", "Disk मेटाउँछ", "Wi-Fi जोड्छ"],
    "answerIndex": 1,
    "explanation": "Semaphore को counter ले उपलब्ध स्रोत/permits सङ्ख्या जनाउँछ।"
  },
  {
    "id": "cs-754",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो on-device AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor operations मा CPU/GPU भन्दा बढी power efficiency दिन सक्छ।"
  },
  {
    "id": "cs-755",
    "question": "x86-64 मा 'PUSH reg' गर्दा `RSP` (64-bit stack) सामान्यतः कति bytes ले घट्छ?",
    "options": ["`4` bytes", "`8` bytes", "`1` byte", "`64` bytes"],
    "answerIndex": 1,
    "explanation": "64-bit x86-64 मा `PUSH` ले 8-byte मान stack मा राख्न `RSP` लाई 8 ले घटाउँछ।"
  },
  {
    "id": "cs-756",
    "question": "C भाषामा `int a = 10; a += 5;` को अर्थ के हो?",
    "options": ["`a = a + 5` (अर्थात् `15`)", "`a = 5`", "`a = a * 5`", "`a = 0`"],
    "answerIndex": 0,
    "explanation": "Compound assignment `+=` ले वर्तमान मानमा 5 थपेर `a` मा राख्छ।"
  },
  {
    "id": "cs-757",
    "question": "C++ मा `std::vector::clear()` पछि `vec.empty()` सामान्यतः के हुन्छ?",
    "options": ["`false`", "`true`", "`-1`", "Undefined"],
    "answerIndex": 1,
    "explanation": "`clear()` ले सबै elements हटाउने भएकाले `empty()` ले `true` दिन्छ।"
  },
  {
    "id": "cs-758",
    "question": "Java मा `String.length()` ले के फर्काउँछ?",
    "options": ["String मा रहेका `char` units को सङ्ख्या", "Byte file size", "Hash code", "Boolean"],
    "answerIndex": 0,
    "explanation": "`String.length()` ले string को UTF-16 code units/chars को सङ्ख्या दिन्छ।"
  },
  {
    "id": "cs-759",
    "question": "Python मा `d.pop(key, default)` ले के गर्छ?",
    "options": ["Dictionary sort गर्छ", "`key` भए सो मान हटाएर फर्काउँछ; नभए `default` फर्काउँछ", "सबै keys मेटाउँछ", "RAM खाली गर्छ"],
    "answerIndex": 1,
    "explanation": "`pop()` ले key को जोडी हटाएर मान दिन्छ।"
  },
  {
    "id": "cs-760",
    "question": "Assembly मा 'label' र 'instruction' बीचको भिन्नता के हो?",
    "options": ["Instruction CPU ले गर्ने वास्तविक काम हो; label कोड/डेटा ठेगाना जनाउने प्रतीकात्मक नाम हो", "दुवै एउटै हुन्", "Label RAM हो", "Instruction फाइल हो"],
    "answerIndex": 0,
    "explanation": "Assembler ले label लाई address/offset मा बदल्छ र instruction लाई machine code मा अनुवाद गर्छ।"
  },
  {
    "id": "cs-761",
    "question": "Laptop मा 'bios/uefi password' र 'drive encryption (जस्तै BitLocker/LUKS)' बीचको भिन्नता के हो?",
    "options": ["दुवै एउटै हुन्", "Drive encryption नगरी BIOS password मात्र भए ड्राइभ निकालेर अर्को प्रणालीमा जोड्दा डेटा पढिन सक्ने जोखिम रहन सक्छ", "BIOS password ले RAM बढाउँछ", "Drive encryption ले स्क्रिन उल्टाउँछ"],
    "answerIndex": 1,
    "explanation": "डेटा गोपनीयताका लागि strong full-disk/file encryption सँगसँगै firmware/OS सुरक्षा महत्वपूर्ण हुन्छ।"
  },
  {
    "id": "cs-762",
    "question": "Linux मा `mv old.txt new.txt` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`old.txt` लाई `new.txt` मा rename वा सार्छ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`mv` ले एउटै filesystem भित्र फाइल/folder को नाम बदल्न वा अर्को directory मा सार्न काम गर्छ।"
  },
  {
    "id": "cs-763",
    "question": "Bash मा `$?` विशेष variable ले के जनाउँछ?",
    "options": ["पछिल्लो चलेको command को exit status", "RAM आकार", "लाइन सङ्ख्या", "PID सङ्ख्या"],
    "answerIndex": 0,
    "explanation": "`$?` ले अघिल्लो आदेश सफल (`0`) भयो कि असफल (`non-zero`) भन्ने देखाउँछ।"
  },
  {
    "id": "cs-764",
    "question": "Graph मा 'Bipartite graph' भन्नाले के बुझिन्छ?",
    "options": ["Edges नभएको graph", "Vertices लाई दुई disjoint समूहमा यसरी बाँड्न सकिने graph जहाँ हरेक edge ले दुई फरक समूहका vertices जोड्छ", "Tree मात्र", "Complete graph मात्र"],
    "answerIndex": 1,
    "explanation": "Bipartite graph लाई 2-color गर्न सकिन्छ र यसमा odd-length cycle हुँदैन।"
  },
  {
    "id": "cs-765",
    "question": "OS मा 'kernel space' र 'user space' छुट्याउनुको मुख्य फाइदा के हो?",
    "options": ["स्क्रिन चम्काउने", "User प्रोग्रामको गल्ती/दुर्भावनाबाट core kernel र हार्डवेयर स्रोत सुरक्षित राख्ने", "RAM घटाउने", "Wi-Fi काट्ने"],
    "answerIndex": 1,
    "explanation": "Privilege separation बाट user processes ले syscalls मार्फत मात्र नियन्त्रित रूपमा kernel सेवा पाउँछन्।"
  },
  {
    "id": "cs-766",
    "question": "Mobile chipset मा '5G / Wi-Fi / BT' मा 'dual SIM dual standby (DSDS)' भन्नाले के बुझिन्छ?",
    "options": ["एकै सिम", "दुई SIM कार्ड एकै समयमा standby मा रहेर कल/डेटा/SMS का लागि उपलब्ध रहने तरिका", "स्क्रिन नफुट्ने", "ब्याट्री आफैँ बढ्ने"],
    "answerIndex": 1,
    "explanation": "DSDS ले दुईवटा SIM profiles सँगै standby मा राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-767",
    "question": "ARM64 मा 'stack pointer' (`SP`) सामान्यतः कति-byte aligned राखिन्छ?",
    "options": ["16-byte aligned (AArch64 नियमअनुसार)", "1-byte मात्र", "3-byte मात्र", "256-byte सधैँ"],
    "answerIndex": 0,
    "explanation": "AArch64 मा `SP` 16-byte boundary मा aligned राख्ने नियम हुन्छ।"
  },
  {
    "id": "cs-768",
    "question": "C भाषामा `int a = 7, b = 3; int r = a % b;` मा `%` (modulo) ले के दिन्छ?",
    "options": ["`2`", "`1` (`7 / 3 = 2` भागफल, बाँकी `1`)", "`3`", "`0`"],
    "answerIndex": 1,
    "explanation": "7 लाई 3 ले भाग गर्दा भागफल 2 र शेष (remainder) `1` हुन्छ।"
  },
  {
    "id": "cs-769",
    "question": "C++ मा `std::set` मा element थप्न कुन विधि सामान्यतः प्रयोग हुन्छ?",
    "options": ["`.insert(val)`", "`.push_back(val)`", "`.put(val)`", "`.append(val)`"],
    "answerIndex": 0,
    "explanation": "`std::set` मा तत्व राख्न `.insert(value)` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-770",
    "question": "Java मा `final` variable को अर्थ के हो?",
    "options": ["एकपटक मान assigned भएपछि पुनः reassign गर्न मिल्दैन", "सधैँ 0 हुन्छ", "Static हुनुपर्छ", "डिलिट हुन्छ"],
    "answerIndex": 0,
    "explanation": "`final` reference/variable पुनः अर्को मानमा assign गर्न मिल्दैन।"
  },
  {
    "id": "cs-771",
    "question": "Python मा `list.pop()` (argument नदिएमा) कुन तत्व हटाउँछ?",
    "options": ["पहिलो तत्व", "अन्तिम तत्व (र सो तत्व फर्काउँछ)", "सबै तत्व", "कुनै होइन"],
    "answerIndex": 1,
    "explanation": "`pop()` ले सूचीको अन्त्यको तत्व निकालेर फर्काउँछ।"
  },
  {
    "id": "cs-772",
    "question": "Assembly मा 'branch target' भन्नाले के बुझिन्छ?",
    "options": ["फाइल zip गर्ने स्थान", "मनिटरको रङ", "Jump/branch instruction लिइँदा नियन्त्रण सर्ने गन्तव्य instruction ठेगाना", "Wi-Fi पासवर्ड"],
    "answerIndex": 2,
    "explanation": "Branch target ले CPU कहाँबाट अर्को instruction fetch गर्ने भन्ने देखाउँछ।"
  },
  {
    "id": "cs-773",
    "question": "Laptop मा 'NVRAM / CMOS / UEFI settings reset' कहिले उपयोगी हुन सक्छ?",
    "options": ["ब्याट्री चार्ज गर्न", "Firmware/boot/hardware कन्फिगरेसन गडबड हुँदा पूर्वनिर्धारित अवस्थामा फर्काउन", "SSD डिलिट गर्न", "स्क्रिन चम्काउन"],
    "answerIndex": 1,
    "explanation": "Firmware सेटिङ त्रुटि भए UEFI/NVRAM defaults मा फर्काउँदा समस्या समाधान हुन सक्छ।"
  },
  {
    "id": "cs-774",
    "question": "Linux मा `grep -l \"ERROR\" *.log` मा `-l` flag ले के गर्छ?",
    "options": ["लाइन मेटाउँछ", "कम्तीमा एक पटक `\"ERROR\"` मिलेका फाइलहरूको नाम मात्र देखाउँछ", "लाइन गन्छ मात्र", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`-l` (files-with-matches) ले मिल्ने लाइनको सट्टा फाइलको नाम सूची दिन्छ।"
  },
  {
    "id": "cs-775",
    "question": "Bash मा `$@` र `$*` बीचको एक प्रमुख भिन्नता के हो?",
    "options": ["कुनै भिन्नता छैन", "Double quotes (`\"$@\"`) भित्र प्रत्येक argument छुट्टै शब्दका रूपमा रहन्छ; `\"$*\"` ले पहिलो IFS character जोडेर एउटै शब्द बनाउँछ", "`$*` ले RAM नाप्छ", "`$@` ले फाइल मेटाउँछ"],
    "answerIndex": 1,
    "explanation": "Spaces भएका arguments सुरक्षित रूपमा पठाउन `\"$@\"` धेरै उपयोगी हुन्छ।"
  },
  {
    "id": "cs-776",
    "question": "Binary tree मा 'leaf node' भन्नाले के बुझिन्छ?",
    "options": ["Root node", "कुनै पनि child node नभएको node", "सबैभन्दा ठूलो मान भएको node", "दुई children अनिवार्य भएको node"],
    "answerIndex": 1,
    "explanation": "बायाँ र दायाँ दुवै child नभएका (वा कुनै child नभएका) अन्त्यका नोडहरूलाई leaf भनिन्छ।"
  },
  {
    "id": "cs-777",
    "question": "OS मा 'virtual memory' मा 'TLB' (Translation Lookaside Buffer) किन राखिएको हुन्छ?",
    "options": ["फाइल zip गर्न", "हालसालै प्रयोग भएका virtual-to-physical page translations cache गरेर address translation छिटो बनाउन", "स्क्रिन उल्टाउन", "Wi-Fi जोड्न"],
    "answerIndex": 1,
    "explanation": "TLB hit हुँदा पूरा multi-level page table walk नगरी छिटो physical ठेगाना पाइन्छ।"
  },
  {
    "id": "cs-778",
    "question": "Mobile chipset मा '5G / LTE' मा 'uplink' र 'downlink' बीच के फरक छ?",
    "options": ["SIM काट्ने", "Uplink ले फोनबाट tower तर्फ डेटा पठाउँछ; downlink ले tower बाट फोनतर्फ डेटा ल्याउँछ", "ब्याट्री तताउने", "स्क्रिन सानो बनाउने"],
    "answerIndex": 1,
    "explanation": "Upload/transmit दिशा uplink र download/receive दिशा downlink हो।"
  },
  {
    "id": "cs-779",
    "question": "x86-64 मा 'TEST reg, reg' instruction ले सामान्यतः के गर्छ?",
    "options": ["RAM खाली गर्छ", "Bitwise `AND` गरेर (operand नबदली) Zero/Sign/Parity flags सेट गर्छ (जस्तै `0` छ कि छैन जाँच्न `TEST RAX, RAX`)", "फाइल मेटाउँछ", "Wi-Fi काट्छ"],
    "answerIndex": 1,
    "explanation": "`TEST` ले मान नबदली bit/zero जाँच्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-780",
    "question": "C भाषामा `int a = 5; int b = a++;` मा `a` र `b` को मान क्रमशः के हुन्छन्?",
    "options": ["`a = 5, b = 6`", "`a = 6, b = 5`", "`a = 6, b = 6`", "`a = 5, b = 5`"],
    "answerIndex": 1,
    "explanation": "Post-increment `a++` ले पहिले पुरानो मान `5` `b` मा दिन्छ र पछि `a` लाई `6` बनाउँछ।"
  },
  {
    "id": "cs-781",
    "question": "C++ मा `std::vector` मा तत्व थप्न कुन विधि सामान्यतः प्रयोग हुन्छ?",
    "options": ["`.push_back(val)`", "`.add(val)`", "`.put(val)`", "`.enq(val)`"],
    "answerIndex": 0,
    "explanation": "`std::vector` को अन्त्यमा तत्व थप्न `push_back` (वा `emplace_back`) प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-782",
    "question": "Java मा `interface` मा एउटा class ले कतिवटा interfaces `implements` गर्न सक्छ?",
    "options": ["केवल १ मात्र", "एक वा बढी (comma छुट्याएर multiple interfaces लागू गर्न सकिन्छ)", "० मात्र", "कुनै होइन"],
    "answerIndex": 1,
    "explanation": "Java मा class inheritance एकल हुन्छ तर interface implementation बहुविध हुन सक्छ।"
  },
  {
    "id": "cs-783",
    "question": "Python मा `tuple` र `set` बीचको एक फरक के हो?",
    "options": ["Set मा element हुँदैन", "Tuple ordered sequence हो (duplicates राख्न सक्छ); set unordered collection हो (duplicates राख्दैन)", "Tuple mutable हो", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "Tuple क्रम र डुप्लिकेट राख्छ भने set ले अद्वितीय तत्वहरूको समूह राख्छ।"
  },
  {
    "id": "cs-784",
    "question": "Assembly मा 'instruction' र 'directive' बीच के फरक छ?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Instruction CPU ले चलाउने machine operation हो; directive assembler लाई निर्देशन दिने कथन हो", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Assembler directives ले खण्ड, alignment, macros वा symbols तय गर्छन्।"
  },
  {
    "id": "cs-785",
    "question": "Laptop मा 'battery cycle' कम राख्न र ब्याट्री आयु जोगाउन के सहयोगी हुन सक्छ?",
    "options": ["RAM मेटाउन", "अत्यधिक तापबाट जोगाउने र लामो समय डेस्कमा राख्दा charge limit/health व्यवस्थापन अपनाउने", "स्क्रिन उल्टाउन", "SSD डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "उच्च ताप र निरन्तर १००% उच्च भोल्टेज/तापक्रमले ब्याट्री aging छिटो गराउन सक्छ।"
  },
  {
    "id": "cs-786",
    "question": "Linux मा `uname -a` कमान्डले के देखाउँछ?",
    "options": ["प्रयोगकर्ताको पासवर्ड", "Kernel name, hostname, kernel release/version, architecture आदि समग्र प्रणाली जानकारी", "Disk को खाली ठाउँ", "IP ठेगाना"],
    "answerIndex": 1,
    "explanation": "`uname -a` ले all प्रमुख kernel/machine विवरण एकै ठाउँमा देखाउँछ।"
  },
  {
    "id": "cs-787",
    "question": "Bash मा `[[ -d \"$p\" ]]` र `[[ -f \"$p\" ]]` बीच के फरक छ?",
    "options": ["`-f` ले regular file र `-d` ले directory जाँच्छ", "`-d` ले फाइल र `-f` ले फोल्डर जाँच्छ", "दुवैले link जाँच्छन्", "कुनै फरक छैन"],
    "answerIndex": 0,
    "explanation": "`-f` regular file र `-d` directory परीक्षण गर्न प्रयोग हुन्छ।"
  },
  {
    "id": "cs-788",
    "question": "Graph मा 'DAG' (Directed Acyclic Graph) को मुख्य विशेषता के हो?",
    "options": ["सबै edge weight ऋणात्मक हुनुपर्छ", "निर्देशित graph जसमा कुनै directed cycle हुँदैन", "Undirected हुनुपर्छ", "Complete हुनुपर्छ"],
    "answerIndex": 1,
    "explanation": "DAG मा दिशा भएका edges हुन्छन् तर कुनै चक्र (cycle) बन्द हुँदैन।"
  },
  {
    "id": "cs-789",
    "question": "OS मा 'deadlock' का चार Coffman सर्तमध्ये एक कुन हो?",
    "options": ["Mutual exclusion (वा Hold and wait / No preemption / Circular wait)", "Paging", "Spooling", "Caching"],
    "answerIndex": 0,
    "explanation": "Mutual exclusion, hold and wait, no preemption र circular wait सँगै हुँदा deadlock सम्भव हुन्छ।"
  },
  {
    "id": "cs-790",
    "question": "Mobile chipset मा 'ISP' र 'camera' मा 'HDR' (High Dynamic Range) ले के गर्न मद्दत गर्छ?",
    "options": ["सिम कार्ड काट्न", "धेरै उज्यालो (highlights) र धेरै अँध्यारो (shadows) दुवै भागको विवरण राम्रो सन्तुलनमा राख्न", "ब्याट्री तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "HDR ले फरक exposure/frame संयोजन गरी contrast र shadow/highlight विवरण सुधार गर्छ।"
  },
  {
    "id": "cs-791",
    "question": "ARM64 मा `ADD W0, W1, W2` ले कति-bit गणित गर्छ?",
    "options": ["64-bit", "32-bit (`W` registers)", "8-bit", "128-bit"],
    "answerIndex": 1,
    "explanation": "`W` registers 32-bit हुने भएकाले `ADD W0, W1, W2` ले 32-bit जोड़ गर्छ।"
  },
  {
    "id": "cs-792",
    "question": "C भाषामा `int *p;` मा `*` operator (declaration मा) के जनाउँछ?",
    "options": ["`p` एक pointer variable हो", "गुणन", "Bitwise AND", "Address-of"],
    "answerIndex": 0,
    "explanation": "Declaration मा `*` ले variable pointer हो भन्ने जनाउँछ; expression मा `*p` ले dereference गर्छ।"
  },
  {
    "id": "cs-793",
    "question": "C++ मा `std::vector::size()` ले के फर्काउँछ?",
    "options": ["Capacity", "हाल vector मा रहेका elements को सङ्ख्या", "पहिलो तत्व", "अन्तिम तत्व"],
    "answerIndex": 1,
    "explanation": "`size()` ले वर्तमान तत्व गन्ती दिन्छ।"
  },
  {
    "id": "cs-794",
    "question": "Java मा `ArrayList.get(0)` ले कुन तत्व दिन्छ?",
    "options": ["अन्तिम तत्व", "पहिलो (0-index) तत्व", "Size", "Boolean"],
    "answerIndex": 1,
    "explanation": "0-based indexing अनुसार index `0` को तत्व पहिलो हुन्छ।"
  },
  {
    "id": "cs-795",
    "question": "Python मा `bool([])`, `bool({})`, `bool(\"\")` र `bool(0)` सामान्यतः के मूल्याङ्कन हुन्छन्?",
    "options": ["`True`", "`False` (खाली collections/string र शून्य मान falsy हुन्छन्)", "`None`", "`1`"],
    "answerIndex": 1,
    "explanation": "Python मा खाली सूची, dict, set, string र `0`/`0.0`/`None` falsy मानिन्छन्।"
  },
  {
    "id": "cs-796",
    "question": "Assembly मा 'register' र 'memory' बीचको एक सामान्य फरक के हो?",
    "options": ["Register CPU भित्र छिटो पहुँच हुने भण्डारण हो; memory बाह्य/मुख्य RAM मा हुन्छ", "दुवै एउटै हुन्", "Memory CPU भित्र मात्र हुन्छ", "Register disk मा हुन्छ"],
    "answerIndex": 0,
    "explanation": "Registers कम सङ्ख्यामा तर धेरै छिटो हुन्छन् भने RAM ठूलो तर तुलनात्मक रूपमा ढिलो हुन्छ।"
  },
  {
    "id": "cs-797",
    "question": "Laptop मा 'touchpad / trackpad' मा two-finger scroll ले के गर्छ?",
    "options": ["RAM थप्छ", "दुई औँलाले पृष्ठ/सूची माथि-तल वा बायाँ-दायाँ scroll गर्न सजिलो बनाउँछ", "कीबोर्ड मेटाउँछ", "SSD फर्म्याट गर्छ"],
    "answerIndex": 1,
    "explanation": "Multi-touch gestures ले scrolling, zoom र navigation छिटो बनाउँछन्।"
  },
  {
    "id": "cs-798",
    "question": "Linux मा `tail -f` कमान्ड केका लागि लोकप्रिय छ?",
    "options": ["फाइल मेटाउन", "चलिरहेको log फाइलमा नयाँ थपिने लाइनहरू लगातार हेर्न", "फाइल zip गर्न", "CPU रोक्न"],
    "answerIndex": 1,
    "explanation": "`tail -f` ले सेवा वा एप चलिरहँदा आउने नयाँ logs तुरुन्त हेर्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-799",
    "question": "Bash मा `[[ -z \"$s\" ]]` परीक्षणले के जाँच गर्छ?",
    "options": ["`$s` string खाली (zero length) छ कि छैन", "फाइल executable छ कि छैन", "IP ping हुन्छ कि हुँदैन", "PID छ कि छैन"],
    "answerIndex": 0,
    "explanation": "`-z` ले string को लम्बाइ 0 छ कि छैन जाँच गर्छ।"
  },
  {
    "id": "cs-800",
    "question": "Algorithm विश्लेषणमा 'Best-case time complexity' भन्नाले के बुझिन्छ?",
    "options": ["सधैँ O(n^2) समय", "दिइएको आकार `n` का इनपुटमध्ये सबैभन्दा कम समय लाग्ने अनुकूल अवस्थाको वृद्धि दर", "मनिटरको आकार", "इन्टरनेट गति"],
    "answerIndex": 1,
    "explanation": "Best-case ले सबैभन्दा अनुकूल इनपुटमा एल्गोरिदम कति छिटो चल्न सक्छ भन्ने देखाउँछ।"
  },

  {
    "id": "cs-801",
    "question": "Linux मा `lsblk -f` कमान्डले थप कुन जानकारी देखाउँछ?",
    "options": ["Filesystem type, UUID, LABEL र mountpoint", "चलिरहेका Docker containers", "CPU temperature", "Git stash सूची"],
    "answerIndex": 0,
    "explanation": "`lsblk -f` ले block devices सँगै कुन filesystem (`ext4`, `xfs`, `vfat` आदि) र UUID/mountpoint छ भन्ने देखाउँछ।"
  },
  {
    "id": "cs-802",
    "question": "Bash मा `set -u` विकल्प script मा राख्दा के हुन्छ?",
    "options": ["फाइलहरू zip गर्छ", "Unset (अपरिभाषित) variable प्रयोग गर्दा त्रुटि देखाई script रोक्न मद्दत गर्छ", "RAM बढाउँछ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "`set -u` (nounset) ले typo भएको variable नामले खाली मान दिएर हुने गल्ती चाँडै समात्न सघाउँछ।"
  },
  {
    "id": "cs-803",
    "question": "Quick sort एल्गोरिदमको worst-case time complexity (जस्तै सधैँ असन्तुलित pivot पर्दा) कति हुन्छ?",
    "options": ["O(1)", "O(n^2)", "O(log n)", "O(n!)"],
    "answerIndex": 1,
    "explanation": "हरेक विभाजनमा एकतिर 0 र अर्कोतिर `n-1` तत्व परे quick sort को worst-case समय `O(n^2)` हुन्छ।"
  },
  {
    "id": "cs-804",
    "question": "OS मा 'deadlock' हुन नदिन 'No preemption' सर्त तोड्दा के गर्न सकिन्छ?",
    "options": ["मनिटर बन्द गर्ने", "आवश्यक स्रोत नपाए पहिले लिएका स्रोत फिर्ता लिन/छोड्न (preempt) सक्ने व्यवस्था गर्ने", "RAM झिक्ने", "Wi-Fi काट्ने"],
    "answerIndex": 1,
    "explanation": "स्रोत preempt गर्न मिल्ने भए hold-and-wait चक्र तोड्न सजिलो हुन्छ।"
  },
  {
    "id": "cs-805",
    "question": "Linux kernel मा 'out-of-memory killer (OOM killer)' कहिले सक्रिय हुन सक्छ?",
    "options": ["सिम कार्ड राख्दा", "स्क्रिन उल्टाउँदा", "प्रणालीमा memory र swap दुवै अत्यन्त कम भई allocation धान्न नसकिने अवस्थामा", "फाइल नाम फेर्दा"],
    "answerIndex": 2,
    "explanation": "समग्र प्रणाली freeze हुन नदिन OOM killer ले score अनुसार कुनै process समाप्त गरेर memory मुक्त गर्छ।"
  },
  {
    "id": "cs-806",
    "question": "Mobile chipset मा '5G / LTE' मा 'MIMO' (Multiple-Input Multiple-Output) को मुख्य फाइदा के हो?",
    "options": ["ब्याट्री घटाउने", "SIM काट्ने", "स्क्रिन फुटाउने", "धेरै antennas बाट spatial streams/diversity उपयोग गरी throughput वा signal स्थायित्व बढाउने"],
    "answerIndex": 3,
    "explanation": "MIMO ले उपलब्ध radio channel मा डेटा दर र विश्वसनीयता सुधार गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-807",
    "question": "x86-64 मा 'Instruction Cache (L1i)' र 'Data Cache (L1d)' छुट्याउनुको एक व्यावहारिक फाइदा के हो?",
    "options": ["Instruction fetch र data load/store एकसाथ समानान्तर रूपमा छिटो गर्न सकिने", "RAM नचाहिने", "स्क्रिन चम्काउने", "फाइल zip गर्ने"],
    "answerIndex": 0,
    "explanation": "एउटै bus/cache मा fetch र data access जुध्न नदिँदा pipeline थ्रुपुट राम्रो रहन्छ।"
  },
  {
    "id": "cs-808",
    "question": "C भाषामा `int *p = arr;` र `*(p + 2)` बीचको सम्बन्ध के हो?",
    "options": ["`*(p + 2)` ले `arr[2]` को मान जनाउँछ (pointer arithmetic अनुसार element आकारले गुणन हुन्छ)", "`*(p + 2)` ले सधैँ 2 bytes थप्छ", "Compile error आउँछ", "`arr[0]` दिन्छ"],
    "answerIndex": 0,
    "explanation": "Pointer arithmetic मा `+ 2` ले 2 elements अगाडिको ठेगाना जनाउँछ (`2 * sizeof(*p)` bytes)।"
  },
  {
    "id": "cs-809",
    "question": "C++ मा `std::map` मा `count(key)` ले के फर्काउँछ?",
    "options": ["`1` (भएमा) वा `0` (नभएमा), किनकि `std::map` मा keys अद्वितीय हुन्छन्", "सधैँ आकार", "तत्व मेटाउँछ", "Sort गर्छ"],
    "answerIndex": 0,
    "explanation": "`std::map` मा एउटै key एकभन्दा बढी पटक रहँदैन।"
  },
  {
    "id": "cs-810",
    "question": "Java मा `throw` र `throws` keywords बीचको मुख्य फरक के हो?",
    "options": ["दुवै एउटै हुन्", "`throw` ले actual exception object फ्याँक्छ; `throws` ले method signature मा सम्भावित checked exceptions घोषणा गर्छ", "`throws` ले RAM खाली गर्छ", "`throw` ले loop रोक्छ"],
    "answerIndex": 1,
    "explanation": "Method भित्र exception उठाउन `throw new ...` र caller लाई जनाउन `throws` प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-811",
    "question": "Python मा `list.remove(x)` ले के गर्छ?",
    "options": ["सबै elements हटाउँछ", "सूचीमा भेटिएको पहिलो `x` तत्व हटाउँछ (नभए `ValueError` दिन्छ)", "अन्तिम तत्व मात्र हटाउँछ", "तत्व sort गर्छ"],
    "answerIndex": 1,
    "explanation": "`remove(x)` ले पहिलो मिल्ने मान मात्र हटाउँछ; नभए `ValueError` उठ्छ।"
  },
  {
    "id": "cs-812",
    "question": "Assembly मा 'stack' LIFO (Last-In, First-Out) क्रममा चल्नुको अर्थ के हो?",
    "options": ["सबैभन्दा पछि राखिएको (`PUSH`) तत्व सबैभन्दा पहिले निकालिन्छ (`POP`)", "सबैभन्दा पहिले राखिएको पहिले निकालिन्छ", "सधैँ sorted क्रममा निस्कन्छ", "अनियमित निस्कन्छ"],
    "answerIndex": 0,
    "explanation": "LIFO ढाँचा nested calls र local stack frames व्यवस्थापनका लागि स्वाभाविक हुन्छ।"
  },
  {
    "id": "cs-813",
    "question": "Laptop मा 'battery charge limit / conservation mode' (जस्तै 60%–80% मा सीमित गर्ने) किन उपयोगी हुन सक्छ?",
    "options": ["स्क्रिन उज्यालो पार्न", "लामो समय प्लग-इन राखेर चलाउँदा उच्च भोल्टेज तनाव कम गरी ब्याट्री आयु जोगाउन", "SSD डिलिट गर्न", "RAM बढाउन"],
    "answerIndex": 1,
    "explanation": "उच्च charge state र तापमा लामो समय रहँदा ब्याट्री aging छिटो हुन सक्ने भएकाले charge limit उपयोगी हुन्छ।"
  },
  {
    "id": "cs-814",
    "question": "Linux मा `tar -xzf archive.tar.gz` मा `x` flag ले के गर्छ?",
    "options": ["नयाँ archive बनाउँछ", "Archive बाट फाइलहरू extract (निकाल्ने) गर्छ", "फाइल मेटाउँछ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`x` (extract), `z` (gzip), `f` (file) मिलेर `.tar.gz` फाइल खोल्छ।"
  },
  {
    "id": "cs-815",
    "question": "Bash मा `grep -E \"err|warn\" log.txt` मा `-E` flag ले के जनाउँछ?",
    "options": ["Extended regular expressions (जस्तै `|` alternation, `+`, `?` आदि सजिलोसँग प्रयोग गर्न)", "फाइल मेटाउँछ", "लाइन गन्छ मात्र", "RAM नाप्छ"],
    "answerIndex": 0,
    "explanation": "`-E` (`egrep` सरह) ले extended regex ढाँचाहरू सहज रूपमा प्रयोग गर्न दिन्छ।"
  },
  {
    "id": "cs-816",
    "question": "Binary search मा `mid = low + (high - low) / 2` लेख्नुको एक फाइदा के हो?",
    "options": ["सधैँ 0 दिन्छ", "`low + high` गर्दा ठूला `int` मानमा हुन सक्ने integer overflow जोखिम घटाउँछ", "Array sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 1,
    "explanation": "`low + (high - low) / 2` ले मध्य index सुरक्षित रूपमा निकाल्छ।"
  },
  {
    "id": "cs-817",
    "question": "OS मा 'process states' (जस्तै New, Ready, Running, Waiting/Blocked, Terminated) किन परिभाषित गरिन्छन्?",
    "options": ["मनिटर रङ बदल्न", "प्रक्रियाको जीवनचक्र र CPU/I/O स्रोतको अवस्था व्यवस्थित रूपमा ट्र्याक गर्न", "Wi-Fi खोज्न", "फाइल zip गर्न"],
    "answerIndex": 1,
    "explanation": "प्रक्रिया कुन चरणमा छ भन्ने थाहा भएपछि scheduler र resource manager ले सही निर्णय लिन सक्छन्।"
  },
  {
    "id": "cs-818",
    "question": "Mobile chipset मा 'NPU' को एक व्यावहारिक फाइदा के हो?",
    "options": ["सिम काट्ने", "Real-time camera, audio र AI/ML workloads कम ब्याट्रीमा छिटो प्रशोधन गर्ने", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "Dedicated AI units ले कम शक्ति खपतमा neural network inference छिटो गर्न मद्दत गर्छन्।"
  },
  {
    "id": "cs-819",
    "question": "ARM64 मा `CMP X0, X1` ले वास्तवमा कुन अपरेसनसँग मिल्दोजुल्दो काम गर्छ?",
    "options": ["`X0 + X1`", "`X0 - X1` घटाएर नतिजा नराखी condition flags (`N, Z, C, V`) सेट गर्ने", "फाइल मेटाउने", "स्क्रिन अफ गर्ने"],
    "answerIndex": 1,
    "explanation": "`CMP` ले `X0` र `X1` तुलना गरी flags मिलाउँछ, जसलाई `B.EQ`, `B.NE`, `B.LT`, `B.GT` आदिले जाँच गर्छन्।"
  },
  {
    "id": "cs-820",
    "question": "C भाषामा `int arr[3] = {10, 20, 30};` मा `arr[1]` को मान के हुन्छ?",
    "options": ["`20`", "`10`", "`30`", "`0`"],
    "answerIndex": 0,
    "explanation": "0-based index अनुसार `arr[0] = 10`, `arr[1] = 20`, `arr[2] = 30` हुन्छ।"
  },
  {
    "id": "cs-821",
    "question": "C++ मा `std::vector` मा `push_back` गर्दा औसत समय जटिलता सामान्यतः कति हुन्छ?",
    "options": ["O(n^2)", "Amortized O(1)", "O(log n)", "O(n!)"],
    "answerIndex": 1,
    "explanation": "कहिलेकाहीँ reallocation मा `O(n)` लागे पनि capacity गुणन (जस्तै 2x) हुँदा amortized समय `O(1)` हुन्छ।"
  },
  {
    "id": "cs-822",
    "question": "Java मा `super` keyword सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["फाइल मेटाउन", "Immediate superclass को constructor, method वा field सन्दर्भ गर्न", "RAM थप्न", "Wi-Fi जोड्न"],
    "answerIndex": 1,
    "explanation": "`super.method()` वा `super(...)` बाट parent class को विधि वा constructor पहुँच गर्न सकिन्छ।"
  },
  {
    "id": "cs-823",
    "question": "Python मा `{k: v * 2 for k, v in d.items()}` ले के बनाउँछ?",
    "options": ["नयाँ `dict` (dictionary comprehension)", "`list`", "`set`", "`tuple`"],
    "answerIndex": 0,
    "explanation": "`{key: value ...}` ढाँचाले नयाँ dictionary बनाउँछ।"
  },
  {
    "id": "cs-824",
    "question": "Assembly मा 'zero flag' (`ZF`) सामान्यतः कहिले `1` (set) हुन्छ?",
    "options": ["Arithmetic वा logic अपरेसनको नतिजा शून्य (`0`) हुँदा", "नतिजा ऋणात्मक हुँदा", "फाइल खुल्दा", "मनिटर अफ हुँदा"],
    "answerIndex": 0,
    "explanation": "जस्तै `SUB` वा `CMP` मा दुई समान मान घटाउँदा नतिजा 0 भई `ZF=1` हुन सक्छ।"
  },
  {
    "id": "cs-825",
    "question": "Laptop मा 'NVMe SSD' मा 'PCIe Gen 4 x4' र 'PCIe Gen 3 x4' बीचको मुख्य फरक के हो?",
    "options": ["Wi-Fi chip", "Lane प्रति transfer rate बढी हुने भएकाले Gen 4 x4 मा सैद्धान्तिक/व्यावहारिक sequential bandwidth उच्च हुन्छ", "RAM आकार", "Display panel"],
    "answerIndex": 1,
    "explanation": "PCIe पुस्ता बढ्दा प्रति lane data transfer दर बढ्छ (तर host/motherboard र SSD दुवैले समर्थन गर्नुपर्छ)।"
  },
  {
    "id": "cs-826",
    "question": "Linux मा `cp old.txt backup.txt` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`old.txt` को छुट्टै प्रतिलिपि `backup.txt` मा बनाउँछ", "फाइल सार्छ मात्र", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`cp` ले मूल फाइल कायम राखी प्रतिलिपि तयार गर्छ।"
  },
  {
    "id": "cs-827",
    "question": "Bash मा `for i in 1 2 3; do echo \"$i\"; done` loop कति पटक चल्छ?",
    "options": ["3 पटक (`1`, `2`, `3`)", "2 पटक", "4 पटक", "अनन्त"],
    "answerIndex": 0,
    "explanation": "सूचीका तीन तत्व `1`, `2`, `3` का लागि loop तीन पटक चल्छ।"
  },
  {
    "id": "cs-828",
    "question": "Dynamic programming (DP) मा 'tabulation' (bottom-up) सामान्यतः कसरी गरिन्छ?",
    "options": ["अनियमित खोजबाट", "साना subproblems बाट सुरु गरी table/array भर्दै ठूला समस्याको समाधानतिर बढेर", "Disk फर्म्याट गरेर", "DNS बाट"],
    "answerIndex": 1,
    "explanation": "Iterative bottom-up DP ले recursion call stack को अतिरिक्त भार नलिई table बाट उत्तर निकाल्छ।"
  },
  {
    "id": "cs-829",
    "question": "OS मा 'mutual exclusion' भन्नाले के बुझिन्छ?",
    "options": ["RAM खाली राख्ने", "एकै समयमा एकभन्दा बढी प्रक्रिया/thread साझा स्रोत वा critical section भित्र पस्न नपाउने नियम", "मनिटर बन्द गर्ने", "Wi-Fi जोड्ने"],
    "answerIndex": 1,
    "explanation": "Mutual exclusion ले साझा डेटामा एकैपटक हुने लेखाइ/परिवर्तनबाट हुने corruption रोक्छ।"
  },
  {
    "id": "cs-830",
    "question": "Mobile chipset मा '5G / Wi-Fi' मा 'channel width' (जस्तै 20MHz vs 80MHz/160MHz) फराकिलो हुँदा सामान्यतः के हुन्छ?",
    "options": ["सिम कार्ड काटिन्छ", "अनुकूल अवस्थामा उच्च peak throughput मिल्न सक्छ (तर interference/दूरी प्रभाव फरक पर्न सक्छ)", "ब्याट्री आफैँ बढ्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "फराकिलो channel ले बढी डेटा बोक्न सक्छ तर भिडभाड वा टाढाको दूरीमा संवेदनशीलता बढ्न सक्छ।"
  },
  {
    "id": "cs-831",
    "question": "x86-64 मा 'System V AMD64 ABI' मा पहिलो केही integer/pointer function arguments सामान्यतः कुन registers बाट पास गरिन्छन्?",
    "options": ["`RDI`, `RSI`, `RDX`, `RCX`, `R8`, `R9`", "`EAX` मात्र", "`CR0`", "`DR0`"],
    "answerIndex": 0,
    "explanation": "Linux/macOS/BSD को System V x86-64 ABI अनुसार पहिलो 6 integer/pointer arguments क्रमशः `RDI, RSI, RDX, RCX, R8, R9` मा जान्छन्।"
  },
  {
    "id": "cs-832",
    "question": "C भाषामा `int a = 4, b = 4; int eq = (a == b);` मा `eq` को मान के हुन्छ?",
    "options": ["`0`", "`1` (सत्य तुलनामा `1` र असत्यमा `0`)", "`-1`", "Undefined"],
    "answerIndex": 1,
    "explanation": "C मा relational/equality operators (`==`, `<`, `>`) ले सत्य भए `1` र असत्य भए `0` दिन्छन्।"
  },
  {
    "id": "cs-833",
    "question": "C++ मा `std::vector::insert(pos, val)` ले के गर्छ?",
    "options": ["तोकिएको iterator स्थान `pos` अघि नयाँ तत्व घुसाउँछ", "अन्तिम तत्व मात्र मेटाउँछ", "Sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 0,
    "explanation": "`insert` ले `pos` अघि तत्व राखेर पछिल्ला elements सार्छ।"
  },
  {
    "id": "cs-834",
    "question": "Java मा `String` को `.isEmpty()` विधिले के जाँच गर्छ?",
    "options": ["String को लम्बाइ `0` छ कि छैन (`length() == 0`)", "String मा space छ कि छैन", "String संख्या हो कि होइन", "RAM खाली छ कि छैन"],
    "answerIndex": 0,
    "explanation": "खाली string `\"\"` हुँदा `isEmpty()` ले `true` दिन्छ।"
  },
  {
    "id": "cs-835",
    "question": "Python मा `def add(a, b): return a + b` मा `return` नलेखे के फर्किन्छ?",
    "options": ["`0`", "`None`", "`False`", "Syntax error"],
    "answerIndex": 1,
    "explanation": "Python मा `return` कथन नभएको function ले पूर्वनिर्धारित रूपमा `None` फर्काउँछ।"
  },
  {
    "id": "cs-836",
    "question": "Assembly मा 'sign flag' (`SF`) सामान्यतः के जनाउँछ?",
    "options": ["फाइल zip भएको", "मनिटर अन भएको", "Arithmetic नतिजाको most-significant (sign) bit `1` (ऋणात्मक signed नतिजाको सङ्केत) छ कि छैन", "Wi-Fi जोडिएको"],
    "answerIndex": 2,
    "explanation": "Two's complement मा MSB `1` भए नकारात्मक signed मान जनाउँछ।"
  },
  {
    "id": "cs-837",
    "question": "Laptop मा 'IPS' र 'VA' panel बीचको एक सामान्य भिन्नता के हो?",
    "options": ["ब्याट्री चार्ज गर्ने", "VA मा प्रायः उच्च native contrast अनुपात र IPS मा प्रायः फराकिलो viewing angle तथा स्थिर रङ देखिन्छ", "RAM बढाउने", "SSD फर्म्याट गर्ने"],
    "answerIndex": 1,
    "explanation": "डार्क कोठामा contrast का लागि VA र कोणबाट हेर्दा रङ स्थिरताका लागि IPS प्रायः चर्चा गरिन्छ।"
  },
  {
    "id": "cs-838",
    "question": "Linux मा `cat file.txt` कमान्डको मुख्य काम के हो?",
    "options": ["फाइल मेटाउँछ", "फाइलको सामग्री पढेर standard output मा देखाउँछ वा फाइलहरू जोड्छ", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`cat` (concatenate) ले सानो फाइल सामग्री हेर्न वा pipeline मा पठाउन प्रयोग हुन्छ।"
  },
  {
    "id": "cs-839",
    "question": "Bash मा `[[ -f \"$f\" ]] && echo \"exists\"` मा `echo` कहिले चल्छ?",
    "options": ["`$f` regular file भए मात्र", "सधैँ", "फाइल नभए मात्र", "कहिले होइन"],
    "answerIndex": 0,
    "explanation": "`&&` ले अघिल्लो परीक्षण सत्य (`exit 0`) भएपछि मात्र पछिल्लो कमान्ड चलाउँछ।"
  },
  {
    "id": "cs-840",
    "question": "Graph मा 'Weighted graph' भन्नाले के बुझिन्छ?",
    "options": ["Edges नभएको graph", "प्रत्येक edge सँग दूरी, लागत वा क्षमता जस्ता संख्यात्मक weight जोडिएको graph", "Tree मात्र", "Bipartite मात्र"],
    "answerIndex": 1,
    "explanation": "Weighted graph मा shortest path वा MST जस्ता समस्यामा edge weight महत्वपूर्ण हुन्छ।"
  },
  {
    "id": "cs-841",
    "question": "OS मा 'deadlock avoidance' (जस्तै Banker's algorithm) ले मुख्यतः के गर्छ?",
    "options": ["RAM खाली गर्छ", "स्रोत बाँड्दा प्रणाली असुरक्षित (unsafe) अवस्थामा नपुगोस् भनी अग्रिम जाँच गर्छ", "Disk मेटाउँछ", "Wi-Fi जोड्छ"],
    "answerIndex": 1,
    "explanation": "अग्रिम जानकारी र safe state जाँचमार्फत deadlock बन्न सक्ने असुरक्षित बाँडफाँट टारिन्छ।"
  },
  {
    "id": "cs-842",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "Specialized AI hardware ले power दक्षता र गति बढाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-843",
    "question": "ARM64 मा 'BL label' instruction ले के गर्छ?",
    "options": ["राम्रो रङ देखाउँछ", "फर्कने ठेगाना `LR` (`x30`) मा सेभ गरी `label` ठेगानामा branch गर्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "Branch with Link (`BL`) ले subroutine कल गर्दा return ठेगाना `x30` मा राख्छ।"
  },
  {
    "id": "cs-844",
    "question": "C भाषामा `int a = 1, b = 2; int c = (a < b) ? 10 : 20;` (ternary operator) मा `c` कति हुन्छ?",
    "options": ["`10` (`a < b` सत्य भएकाले पहिलो मान `10`)", "`20`", "`1`", "`0`"],
    "answerIndex": 0,
    "explanation": "`cond ? expr_true : expr_false` ले शर्त सत्य भए `expr_true` दिन्छ।"
  },
  {
    "id": "cs-845",
    "question": "C++ मा `std::vector::empty()` र `size() == 0` बीच के समानता छ?",
    "options": ["फरक मान दिन्छन्", "दुवैले vector खाली छ कि छैन भन्ने उही अवस्था जनाउँछन्", "`empty()` ले तत्व मेटाउँछ", "`size() == 0` ले disk नाप्छ"],
    "answerIndex": 1,
    "explanation": "Elements नभए दुवैले खाली अवस्था जनाउँछन् (`empty()` पढ्न स्पष्ट हुन्छ)।"
  },
  {
    "id": "cs-846",
    "question": "Java मा `charAt(0)` विधिले string को कुन अक्षर दिन्छ?",
    "options": ["अन्तिम अक्षर", "पहिलो (index `0`) character", "पूरा string", "Integer length"],
    "answerIndex": 1,
    "explanation": "`String.charAt(index)` ले 0-based index को `char` दिन्छ।"
  },
  {
    "id": "cs-847",
    "question": "Python मा `abs(-15)` ले के फर्काउँछ?",
    "options": ["`-15`", "`15` (निरपेक्ष / absolute मान)", "`0`", "`False`"],
    "answerIndex": 1,
    "explanation": "`abs()` ले संख्याको चिन्ह हटाई निरपेक्ष मान दिन्छ।"
  },
  {
    "id": "cs-848",
    "question": "Assembly मा 'carry flag' (`CF`) सामान्यतः कुन अवस्थामा सेट हुन्छ?",
    "options": ["फाइल zip हुँदा", "मनिटर बन्द हुँदा", "Unsigned addition मा carry-out वा unsigned subtraction मा borrow आउँदा", "Wi-Fi जोडिँदा"],
    "answerIndex": 2,
    "explanation": "`CF` ले unsigned arithmetic overflow/borrow र multi-word arithmetic मा महत्वपूर्ण भूमिका खेल्छ।"
  },
  {
    "id": "cs-849",
    "question": "Laptop मा 'USB-C charging' मा wattage कम भए के हुन सक्छ?",
    "options": ["RAM थपिन्छ", "उच्च लोडमा ब्याट्री बिस्तारै घट्ने वा ढिलो चार्ज हुने हुन सक्छ", "SSD डिलिट हुन्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "ल्यापटपको मागभन्दा कम wattage को चार्जर हुँदा power budget अपुग पर्न सक्छ।"
  },
  {
    "id": "cs-850",
    "question": "Linux मा `rm file.txt` कमान्डले के गर्छ?",
    "options": ["फाइल कपी गर्छ", "`file.txt` लाई हटाउँछ/unlink गर्छ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`rm` ले regular file को directory entry हटाएर reference घटाउँछ।"
  },
  {
    "id": "cs-851",
    "question": "Bash मा `echo \"Hello\" > out.txt` मा `>` redirection ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`out.txt` मा लेख्छ (फाइल पहिले नै भए overwrite गर्छ)", "अन्त्यमा append मात्र गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 1,
    "explanation": "`>` ले फाइल नयाँ बनाउँछ वा भएको सामग्री प्रतिस्थापन गर्छ; append गर्न `>>` प्रयोग हुन्छ।"
  },
  {
    "id": "cs-852",
    "question": "Hash table मा 'collision' भन्नाले के बुझिन्छ?",
    "options": ["दुई फरक keys को hash मान एउटै bucket/slot मा पर्नु", "RAM खाली हुनु", "Disk भरिनु", "Sort हुनु"],
    "answerIndex": 0,
    "explanation": "Collision सम्हाल्न chaining (linked list/bucket) वा open addressing जस्ता तरिका प्रयोग हुन्छन्।"
  },
  {
    "id": "cs-853",
    "question": "OS मा 'thread' र 'process' बीचको एक आधारभूत फरक के हो?",
    "options": ["Thread मा CPU हुँदैन", "एउटै process भित्रका threads ले address space र resources साझा गर्छन्; छुट्टाछुट्टै processes को छुट्टै address space हुन्छ", "Process मा RAM हुँदैन", "कुनै फरक छैन"],
    "answerIndex": 1,
    "explanation": "Threads साझा memory प्रयोग गर्ने भएकाले context switch र डेटा साझेदारी तुलनात्मक रूपमा छिटो हुन्छ।"
  },
  {
    "id": "cs-854",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML inference चलाउने", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-855",
    "question": "x86-64 मा 'MOV dst, src' instruction ले के गर्छ?",
    "options": ["RAM खाली गर्छ", "`src` को मान (register, immediate वा memory) `dst` मा सार्छ/कपी गर्छ", "फाइल मेटाउँछ", "Wi-Fi काट्छ"],
    "answerIndex": 1,
    "explanation": "`MOV` x86 assembly को सबैभन्दा आधारभूत डेटा स्थानान्तरण instruction हो।"
  },
  {
    "id": "cs-856",
    "question": "C भाषामा `int x = 0; if (x) { ... } else { ... }` मा कुन शाखा चल्छ?",
    "options": ["`else` शाखा (`0` false मानिन्छ)", "`if` शाखा", "दुवै", "Compile error"],
    "answerIndex": 0,
    "explanation": "C मा `0` असत्य (`false`) र गैर-शून्य (`!= 0`) सत्य (`true`) मानिन्छ।"
  },
  {
    "id": "cs-857",
    "question": "C++ मा `std::vector::pop_back()` कल गर्दा `size()` कसरी बदलिन्छ?",
    "options": ["`1` ले बढ्छ", "`1` ले घट्छ", "सधैँ `0` हुन्छ", "बदलिँदैन"],
    "answerIndex": 1,
    "explanation": "अन्तिम element हटेपछि `size()` एकले घट्छ।"
  },
  {
    "id": "cs-858",
    "question": "Java मा `new int[5]` बनाउँदा array का तत्वहरूको सुरुवाती मान सामान्यतः के हुन्छ?",
    "options": ["`0`", "`null`", "`-1`", "Undefined"],
    "answerIndex": 0,
    "explanation": "Java मा `int[]` array का elements सुरुमा `0` मा initialized हुन्छन्।"
  },
  {
    "id": "cs-859",
    "question": "Python मा `round(3.14159, 2)` ले के फर्काउँछ?",
    "options": ["`3.14`", "`3.1`", "`3`", "`3.15`"],
    "answerIndex": 0,
    "explanation": "दशमलवपछि 2 स्थानसम्म round गर्दा `3.14` आउँछ।"
  },
  {
    "id": "cs-860",
    "question": "Assembly मा 'overflow flag' (`OF`) सामान्यतः के जनाउँछ?",
    "options": ["फाइल zip भएको", "मनिटर अन भएको", "Signed arithmetic नतिजा दिइएको bit चौडाइको signed दायराभन्दा बाहिर निस्केको अवस्था", "Wi-Fi जोडिएको"],
    "answerIndex": 2,
    "explanation": "दुई सकारात्मक जोड्दा ऋणात्मक वा दुई ऋणात्मक जोड्दा सकारात्मक देखिने signed overflow मा `OF` सेट हुन्छ।"
  },
  {
    "id": "cs-861",
    "question": "Laptop मा 'backlight brightness' घटाउँदा सामान्यतः के प्रभाव देखिन्छ?",
    "options": ["RAM थपिन्छ", "Display को power खपत घटेर ब्याट्री समय बढ्न मद्दत पुग्छ", "SSD डिलिट हुन्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "Display backlight ल्यापटपको प्रमुख power उपभोक्तामध्ये एक भएकाले brightness कम गर्दा ब्याट्री जोगिन्छ।"
  },
  {
    "id": "cs-862",
    "question": "Linux मा `echo \"line\" >> notes.txt` मा `>>` ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`notes.txt` को अन्त्यमा (append) नयाँ लाइन थप्छ", "सुरुका लाइन मेटाउँछ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`>>` ले अघिल्लो सामग्री नहटाइ अन्त्यमा थप्छ।"
  },
  {
    "id": "cs-863",
    "question": "Bash मा `[[ -s \"$f\" ]] && [[ -r \"$f\" ]]` कहिले सत्य हुन्छ?",
    "options": ["`$f` गैर-खाली (size > 0) र readable दुवै भए मात्र", "फाइल खाली भए मात्र", "Directory भए मात्र", "कहिले होइन"],
    "answerIndex": 0,
    "explanation": "`&&` ले दुवै सर्त पूरा भए मात्र सत्य मान्छ।"
  },
  {
    "id": "cs-864",
    "question": "Graph मा 'BFS' (Breadth-First Search) ले सामान्यतः कुन auxiliary डेटा संरचना प्रयोग गर्छ?",
    "options": ["Queue (FIFO)", "Stack मात्र", "Min-heap मात्र", "Trie"],
    "answerIndex": 0,
    "explanation": "BFS ले नजिकका छिमेकी/तह पालैपालो अन्वेषण गर्न FIFO queue प्रयोग गर्छ।"
  },
  {
    "id": "cs-865",
    "question": "OS मा 'virtual memory' ले दुई छुट्टाछुट्टै प्रक्रियालाई एउटै virtual ठेगाना (जस्तै `0x400000`) कसरी दिन सक्छ?",
    "options": ["RAM साटेर", "प्रत्येक प्रक्रियाको आफ्नै page table ले सोही virtual ठेगानालाई फरक physical frames मा map गर्न सक्ने भएकाले", "मनिटर बन्द गरेर", "Wi-Fi काटेर"],
    "answerIndex": 1,
    "explanation": "Page table isolation ले प्रक्रियाहरूबीच memory हस्तक्षेप रोक्छ।"
  },
  {
    "id": "cs-866",
    "question": "Mobile chipset मा '5G / Wi-Fi' मा 'latency' र 'jitter' कम हुँदा के सजिलो हुन्छ?",
    "options": ["सिम कार्ड काट्न", "Voice/video calls, live streaming र interactive sessions स्थिर र सहज हुन", "ब्याट्री तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "स्थिर ढिलाइ (low jitter) र छिटो प्रतिक्रिया (low latency) ले real-time संचार राम्रो बनाउँछ।"
  },
  {
    "id": "cs-867",
    "question": "ARM64 मा `STUR` / `LDUR` वा `STR` / `LDR` ले सामान्यतः के गर्छ?",
    "options": ["राम्रो रङ देखाउँछ", "Memory र registers बीच डेटा store/load गर्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "ARM64 load/store instructions ले register र memory बीच डेटा ओसारपसार गर्छन्।"
  },
  {
    "id": "cs-868",
    "question": "C भाषामा `int a = 5; int b = ++a;` मा `a` र `b` को मान क्रमशः के हुन्छन्?",
    "options": ["`a = 5, b = 6`", "`a = 6, b = 6`", "`a = 6, b = 5`", "`a = 5, b = 5`"],
    "answerIndex": 1,
    "explanation": "Pre-increment `++a` ले पहिले `a` लाई `6` बनाउँछ र `b` मा पनि `6` मान दिन्छ।"
  },
  {
    "id": "cs-869",
    "question": "C++ मा `std::vector::at(index)` ले index बाहिर गए के गर्छ?",
    "options": ["`0` फर्काउँछ", "`std::out_of_range` exception फ्याँक्छ", "RAM खाली गर्छ", "Sort गर्छ"],
    "answerIndex": 1,
    "explanation": "`at()` ले range जाँच्ने भएकाले अमान्य index मा `std::out_of_range` दिन्छ।"
  },
  {
    "id": "cs-870",
    "question": "Java मा `String.toLowerCase()` र `.toUpperCase()` ले के गर्छन्?",
    "options": ["फाइल मेटाउँछन्", "क्रमशः सानो (lowercase) वा ठूलो (uppercase) अक्षरमा रूपान्तरण गर्छन्", "लम्बाइ नाप्छन्", "RAM खाली गर्छन्"],
    "answerIndex": 1,
    "explanation": "Case conversion का लागि यी methods प्रयोग गरिन्छन्।"
  },
  {
    "id": "cs-871",
    "question": "Python मा `sum([1, 2, 3, 4])` को मान कति हुन्छ?",
    "options": ["`10`", "`24`", "`4`", "`0`"],
    "answerIndex": 0,
    "explanation": "`1 + 2 + 3 + 4 = 10` हुन्छ।"
  },
  {
    "id": "cs-872",
    "question": "Assembly मा 'program counter' (`PC` / `RIP`) सामान्यतः कहिले अद्यावधिक हुन्छ?",
    "options": ["फाइल zip हुँदा", "मनिटर अफ हुँदा", "प्रत्येक instruction fetch पछि वा jump/branch/call/return लिइँदा", "Wi-Fi जोडिँदा"],
    "answerIndex": 2,
    "explanation": "PC/RIP ले CPU कुन instruction मा पुग्यो भन्ने ट्र्याक राख्छ।"
  },
  {
    "id": "cs-873",
    "question": "Laptop मा 'external monitor' जोड्दा 'extend display' र 'duplicate display' बीच के फरक छ?",
    "options": ["RAM थपिन्छ", "Extend मा दोस्रो स्क्रिन छुट्टै कार्यक्षेत्र बन्छ; duplicate मा दुवै स्क्रिनमा उही दृश्य देखिन्छ", "SSD डिलिट हुन्छ", "ब्याट्री स्वतः चार्ज हुन्छ"],
    "answerIndex": 1,
    "explanation": "Multi-monitor काममा extend ले छुट्टै विन्डोज राख्न मद्दत गर्छ।"
  },
  {
    "id": "cs-874",
    "question": "Linux मा `wc -w notes.txt` कमान्डले के गणना गर्छ?",
    "options": ["लाइन सङ्ख्या", "शब्दहरू (words) को सङ्ख्या", "Byte आकार", "PID सङ्ख्या"],
    "answerIndex": 1,
    "explanation": "`wc -w` (word count, words) ले whitespace ले छुट्याइएका शब्द गन्छ।"
  },
  {
    "id": "cs-875",
    "question": "Bash मा `[[ -d \"$d\" ]] || mkdir -p \"$d\"` ले के गर्छ?",
    "options": ["सधैँ फोल्डर मेटाउँछ", "`$d` directory नभए (`||`) मात्र `mkdir -p \"$d\"` चलाएर बनाउँछ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`||` ले अघिल्लो परीक्षण असफल भएपछि मात्र विकल्प कमान्ड चलाउँछ।"
  },
  {
    "id": "cs-876",
    "question": "Graph मा 'DFS' (Depth-First Search) ले सामान्यतः कुन ढाँचा पछ्याउँछ?",
    "options": ["Queue मात्र", "कुनै एक शाखामा सम्भव भएसम्म गहिराइसम्म पसी फर्केर अर्को शाखा अन्वेषण गर्ने (recursion वा stack)", "Hash table मात्र", "Sorting मात्र"],
    "answerIndex": 1,
    "explanation": "DFS ले गहिराइतिर अघि बढ्दै backtracking मार्फत नोडहरू अन्वेषण गर्छ।"
  },
  {
    "id": "cs-877",
    "question": "OS मा 'critical section' मा synchronization नगर्दा कुन समस्या आउन सक्छ?",
    "options": ["मनिटर चम्किन्छ", "Race condition र साझा डेटा असंगति (inconsistency)", "Disk बढ्छ", "Wi-Fi जोड्छ"],
    "answerIndex": 1,
    "explanation": "समन्वय बिना साझा डेटामा लेखाइ/पढाइ हुँदा नतिजा timing मा निर्भर भई बिग्रन सक्छ।"
  },
  {
    "id": "cs-878",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-879",
    "question": "x86-64 मा 'POP reg' गर्दा `RSP` (64-bit stack) सामान्यतः कति bytes ले बढ्छ?",
    "options": ["`4` bytes", "`8` bytes", "`1` byte", "`32` bytes"],
    "answerIndex": 1,
    "explanation": "64-bit x86-64 मा stack तलतिर बढ्ने भएकाले `POP` गर्दा `RSP` 8 bytes ले माथि/बढ्छ।"
  },
  {
    "id": "cs-880",
    "question": "C भाषामा `int a = 10, b = 3; int q = a / b;` मा integer division अनुसार `q` के हुन्छ?",
    "options": ["`3.33`", "`3` (दशमलव भाग काटिन्छ)", "`1`", "`0`"],
    "answerIndex": 1,
    "explanation": "दुवै operands `int` हुँदा `10 / 3` ले truncated integer `3` दिन्छ।"
  },
  {
    "id": "cs-881",
    "question": "C++ मा `std::vector::front()` र `back()` खाली vector मा कल गरे के हुन्छ?",
    "options": ["`0` फर्काउँछ", "Undefined behavior हुन्छ (खाली छ कि छैन जाँच्नुपर्छ)", "RAM बढ्छ", "Sort हुन्छ"],
    "answerIndex": 1,
    "explanation": "Empty container मा `front()` वा `back()` कल गर्नु सुरक्षित होइन।"
  },
  {
    "id": "cs-882",
    "question": "Java मा `boolean` variable का सम्भावित मान के हुन्?",
    "options": ["`0` र `1`", "`true` र `false`", "`yes` र `no`", "`null` मात्र"],
    "answerIndex": 1,
    "explanation": "Java primitive `boolean` ले `true` वा `false` मान लिन्छ।"
  },
  {
    "id": "cs-883",
    "question": "Python मा `sorted([3, 1, 2])` ले के फर्काउँछ?",
    "options": ["`[1, 2, 3]`", "`[3, 2, 1]`", "`None`", "`(1, 2, 3)`"],
    "answerIndex": 0,
    "explanation": "`sorted()` ले आरोही (ascending) क्रममा नयाँ sorted list दिन्छ।"
  },
  {
    "id": "cs-884",
    "question": "Assembly मा 'immediate' operand र 'register' operand बीचको फरक के हो?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Immediate instruction मा लेखिएको स्थिर मान हो; register CPU भित्रको भण्डारण स्थान हो", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Immediate अचर मान हो भने register मा मान राख्न र बदल्न सकिन्छ।"
  },
  {
    "id": "cs-885",
    "question": "Laptop मा 'SSD' मा पर्याप्त खाली ठाउँ राख्नुको एक व्यावहारिक फाइदा के हो?",
    "options": ["RAM थपिन्छ", "Wear leveling र garbage collection/over-provisioning ले सहज काम गर्न सघाउँछ", "स्क्रिन उल्टिन्छ", "ब्याट्री आफैँ चार्ज हुन्छ"],
    "answerIndex": 1,
    "explanation": "SSD लगभग १००% भरिए लेखाइ गति र आन्तरिक व्यवस्थापनमा दबाब पर्न सक्छ।"
  },
  {
    "id": "cs-886",
    "question": "Linux मा `cd ~` वा `cd` कमान्डले सामान्यतः कहाँ लैजान्छ?",
    "options": ["Root `/`", "वर्तमान प्रयोगकर्ताको home directory मा", "Tmp फोल्डरमा", "Boot फोल्डरमा"],
    "answerIndex": 1,
    "explanation": "`cd` वा `cd ~` ले प्रयोगकर्ताको home directory (`$HOME`) मा सार्छ।"
  },
  {
    "id": "cs-887",
    "question": "Bash मा `[[ -n \"$s\" ]]` परीक्षण सत्य हुन के चाहिन्छ?",
    "options": ["`$s` को लम्बाइ 0 भन्दा ठूलो (गैर-खाली) हुनु", "फाइल executable हुनु", "IP ping हुनु", "PID हुनु"],
    "answerIndex": 0,
    "explanation": "`-n` ले गैर-खाली string जाँच गर्छ।"
  },
  {
    "id": "cs-888",
    "question": "Binary search tree (BST) मा कुनै node को मान root भन्दा सानो भए सामान्यतः कता राखिन्छ?",
    "options": ["दायाँ subtree मा", "बायाँ (left) subtree मा", "सधैँ leaf मा", "बाहिर"],
    "answerIndex": 1,
    "explanation": "मानक BST नियमअनुसार साना मान बायाँ र ठूला मान दायाँ subtree मा राखिन्छन्।"
  },
  {
    "id": "cs-889",
    "question": "OS मा 'deadlock' हुँदा प्रक्रियाहरू किन अघि बढ्न सक्दैनन्?",
    "options": ["CPU बन्द भएकाले", "प्रक्रियाहरू एकअर्काले समातेको स्रोत पर्खिएर circular wait मा परेकाले", "RAM खाली भएकाले", "मनिटर अफ भएकाले"],
    "answerIndex": 1,
    "explanation": "Circular wait हुँदा कुनै पनि प्रक्रिया आवश्यक स्रोत पाउन नसकी प्रतीक्षामै रहन्छ।"
  },
  {
    "id": "cs-890",
    "question": "Mobile chipset मा 'GPU' को मुख्य भूमिका के हो?",
    "options": ["SIM काट्न", "Graphics, UI animations, gaming र parallel compute प्रशोधन", "ब्याट्री तताउन", "फाइल डिलिट गर्न"],
    "answerIndex": 1,
    "explanation": "GPU ले धेरै समानान्तर cores बाट दृश्य र compute कार्य गर्छ।"
  },
  {
    "id": "cs-891",
    "question": "ARM64 मा `RET` instruction ले सामान्यतः कुन register बाट फर्कने ठेगाना लिन्छ?",
    "options": ["`SP`", "`LR` (`x30`)", "`W0`", "`XZR`"],
    "answerIndex": 1,
    "explanation": "`RET` ले `x30` (Link Register) मा रहेको return address मा branch गर्छ।"
  },
  {
    "id": "cs-892",
    "question": "C भाषामा `int a = 2, b = 3; int c = a * b + 1;` मा `c` को मान कति हुन्छ?",
    "options": ["`7` (`2 * 3 = 6`, अनि `6 + 1 = 7`)", "`8`", "`6`", "`5`"],
    "answerIndex": 0,
    "explanation": "गुणन (`*`) पहिले भई `6` र त्यसपछि `+ 1` गर्दा `7` हुन्छ।"
  },
  {
    "id": "cs-893",
    "question": "C++ मा `std::vector::push_back(x)` ले कहाँ तत्व थप्छ?",
    "options": ["सुरुमा", "अन्त्यमा (back)", "बीचमा सधैँ", "पहिलो मेटाएर"],
    "answerIndex": 1,
    "explanation": "`push_back()` ले vector को अन्त्यमा element जोड्छ।"
  },
  {
    "id": "cs-894",
    "question": "Java मा `ArrayList` मा कति तत्व छन् भनेर हेर्न कुन विधि प्रयोग हुन्छ?",
    "options": ["`.length()`", "`.size()`", "`.count()`", "`.capacity()`"],
    "answerIndex": 1,
    "explanation": "Java `List` / `ArrayList` मा तत्व सङ्ख्या `.size()` बाट पाइन्छ।"
  },
  {
    "id": "cs-895",
    "question": "Python मा `list(range(3))` ले के बनाउँछ?",
    "options": ["`[1, 2, 3]`", "`[0, 1, 2]`", "`[0, 1, 2, 3]`", "`[3]`"],
    "answerIndex": 1,
    "explanation": "`range(3)` ले `0` देखि `2` सम्मका तीन integers दिन्छ।"
  },
  {
    "id": "cs-896",
    "question": "Assembly मा 'register' र 'memory' बीचको एक मुख्य भिन्नता के हो?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Register CPU भित्र छिटो पहुँच हुने भण्डारण हो; memory बाह्य/मुख्य RAM मा हुन्छ", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Registers धेरै छिटो तर सीमित सङ्ख्यामा हुन्छन् भने RAM ठूलो हुन्छ।"
  },
  {
    "id": "cs-897",
    "question": "Laptop मा 'battery saver' सक्रिय हुँदा सामान्यतः के हुन सक्छ?",
    "options": ["RAM थपिन्छ", "Background tasks, brightness वा power limit कम गरी ब्याट्री जोगाउन खोजिन्छ", "SSD डिलिट हुन्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "ब्याट्री जोगाउन प्रणालीले अनावश्यक ऊर्जा खपत घटाउने नीति लागू गर्छ।"
  },
  {
    "id": "cs-898",
    "question": "Linux मा `ls -lh` कमान्डमा `-h` flag ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "फाइलको आकार `K`, `M`, `G` जस्ता मानव-पठनीय एकाइमा देखाउँछ", "Hidden फाइल लुकाउँछ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`ls -lh` बाट ठूला फाइलको आकार सजिलै बुझ्न सकिन्छ।"
  },
  {
    "id": "cs-899",
    "question": "Bash मा `[[ -e \"$p\" ]]` परीक्षण सत्य हुन के चाहिन्छ?",
    "options": ["`$p` path अस्तित्वमा हुनु", "फाइल खाली हुनु", "IP ping हुनु", "PID हुनु"],
    "answerIndex": 0,
    "explanation": "`-e` ले path अवस्थित छ कि छैन जाँच गर्छ।"
  },
  {
    "id": "cs-900",
    "question": "Algorithm विश्लेषणमा 'Space complexity' मा 'auxiliary space' भन्नाले के बुझिन्छ?",
    "options": ["मनिटरको आकार", "इनपुट डेटा बाहेक एल्गोरिदम चलाउन प्रयोग हुने अतिरिक्त memory", "इन्टरनेट गति", "CPU clock"],
    "answerIndex": 1,
    "explanation": "Input आकारबाहेक recursion stack वा अतिरिक्त arrays/maps ले लिने ठाउँलाई auxiliary space भनिन्छ।"
  },
  {
    "id": "cs-901",
    "question": "Linux मा `chmod 0644 file.txt` ले फाइलको अनुमति कस्तो बनाउँछ?",
    "options": ["Owner read/write (`rw-`), group read (`r--`), others read (`r--`)", "सबैलाई full access (`rwxrwxrwx`)", "केवल owner लाई execute मात्र", "कुनै अनुमति नहुने (`000`)"],
    "answerIndex": 0,
    "explanation": "`6` (`4+2`) ले read/write र `4` ले read-only जनाउँछ; सामान्य डेटा फाइलका लागि `0644` प्रचलित छ।"
  },
  {
    "id": "cs-902",
    "question": "Bash मा `[[ -d \"$dir\" ]] && [[ -w \"$dir\" ]]` कहिले सत्य हुन्छ?",
    "options": ["फाइल खाली भए मात्र", "`$dir` directory हुनु र वर्तमान प्रयोगकर्तालाई लेख्ने अनुमति (`-w`) हुनु", "Port 80 खुला भए मात्र", "कहिले होइन"],
    "answerIndex": 1,
    "explanation": "`&&` ले दुवै सर्त (`-d` र `-w`) सत्य भए मात्र समग्र परीक्षण सत्य मान्छ।"
  },
  {
    "id": "cs-903",
    "question": "Counting sort एल्गोरिदम सामान्यतः कुन अवस्थामा छिटो काम गर्छ?",
    "options": ["असीमित floating-point strings मा", "Graph shortest path मा", "DNS resolution मा", "सानो/सीमित दायरा `k` का non-negative integers मा `O(n + k)` समयमा"],
    "answerIndex": 3,
    "explanation": "तत्वहरूको आवृत्ति गनेर क्रमबद्ध स्थान निकाल्दा दायरा `k` सानो भए तुलना-आधारित `O(n log n)` भन्दा छिटो हुन सक्छ।"
  },
  {
    "id": "cs-904",
    "question": "OS मा 'priority inversion' समस्या कहिले देखिन्छ?",
    "options": ["RAM सफा हुँदा", "Low-priority प्रक्रियाले lock समातेर राख्दा high-priority प्रक्रिया प्रतीक्षामा पर्नु (र बीचमा medium-priority प्रक्रिया चल्नु)", "स्क्रिन अफ हुँदा", "Wi-Fi जोडिँदा"],
    "answerIndex": 1,
    "explanation": "Priority inheritance जस्ता प्रविधिले lock समात्ने low-priority प्रक्रियाको प्राथमिकता अस्थायी रूपमा बढाएर यो समस्या कम गर्न सकिन्छ।"
  },
  {
    "id": "cs-905",
    "question": "Linux kernel मा 'initramfs' (initial RAM filesystem) सामान्यतः केका लागि प्रयोग हुन्छ?",
    "options": ["SIM काट्न", "स्क्रिन उल्टाउन", "मुख्य root filesystem माउन्ट गर्नुअघि आवश्यक drivers/modules र boot scripts लोड गर्न", "फाइल zip गर्न"],
    "answerIndex": 2,
    "explanation": "Boot को सुरुवाती चरणमा NVMe/LVM/encryption जस्ता आवश्यक घटक उपलब्ध गराउन initramfs प्रयोग गरिन्छ।"
  },
  {
    "id": "cs-906",
    "question": "Mobile chipset मा '5G / LTE' मा 'RTT' (Round-Trip Time) कम हुँदा के सुधार देखिन्छ?",
    "options": ["ब्याट्री घटाउने", "SIM काट्ने", "स्क्रिन फुटाउने", "डेटा प्याकेट पठाई जवाफ फर्किने ढिलाइ कम भई interactive एप/कल छिटो लाग्छ"],
    "answerIndex": 3,
    "explanation": "कम RTT ले request-response चक्र छिटो बनाउँछ।"
  },
  {
    "id": "cs-907",
    "question": "x86-64 मा 'TLB shootdown' (multi-core प्रणालीमा) किन महत्त्वपूर्ण हुन्छ?",
    "options": ["एउटा CPU core ले page table/mapping बदल्दा अन्य cores का stale TLB entries अमान्य/अद्यावधिक गर्न", "RAM घटाउन", "स्क्रिन अफ गर्न", "फाइल मेटाउन"],
    "answerIndex": 0,
    "explanation": "अन्य cores मा पुरानो translation बाँकी रहे गलत physical address वा सुरक्षा त्रुटि हुन सक्छ।"
  },
  {
    "id": "cs-908",
    "question": "C भाषामा `int a = 0; while (a < 3) { a++; }` सकिँदा `a` को मान के हुन्छ?",
    "options": ["`2`", "`3`", "`0`", "`1`"],
    "answerIndex": 1,
    "explanation": "`a = 0, 1, 2` हुँदा body चल्छ र `a = 3` भएपछि `a < 3` असत्य भई loop रोकिन्छ।"
  },
  {
    "id": "cs-909",
    "question": "C++ मा `std::map` मा तत्व थप्न सामान्यतः कुन तरिका प्रयोग गरिन्छ?",
    "options": ["`m[key] = val;` वा `m.insert({key, val});`", "`m.push_back(val);`", "`m.append(val);`", "`m.pop();`"],
    "answerIndex": 0,
    "explanation": "`std::map` key-value जोडी राख्ने associative container हो।"
  },
  {
    "id": "cs-910",
    "question": "Java मा `StringBuilder` को `.toString()` विधिले के फर्काउँछ?",
    "options": ["Integer", "भित्री सामग्रीबाट बनेको immutable `String` object", "Boolean", "Void"],
    "answerIndex": 1,
    "explanation": "`StringBuilder` मा निर्माण गरिएको text लाई सामान्य `String` मा रूपान्तरण गर्न `.toString()` प्रयोग हुन्छ।"
  },
  {
    "id": "cs-911",
    "question": "Python मा `any([False, False, True, False])` को मान के हुन्छ?",
    "options": ["`False`", "`True` (कम्तीमा एक element truthy भएकाले)", "`None`", "`0`"],
    "answerIndex": 1,
    "explanation": "`any()` ले कुनै एक तत्व सत्य भए `True` दिन्छ।"
  },
  {
    "id": "cs-912",
    "question": "Assembly मा 'subroutine prologue' र 'epilogue' सामान्यतः केका लागि लेखिन्छन्?",
    "options": ["Function सुरु गर्दा stack frame/registers तयार गर्न र फर्कनुअघि सफा गरी restore गर्न", "मनिटर सफा गर्न", "फाइल zip गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 0,
    "explanation": "Prologue ले frame मिलाउँछ र epilogue ले stack/registers फिर्ता गरी `RET` का लागि तयार गर्छ।"
  },
  {
    "id": "cs-913",
    "question": "Laptop मा 'IPS glow' वा 'backlight bleed' भन्नाले के बुझिन्छ?",
    "options": ["स्क्रिन उज्यालो पार्ने तरिका", "अँध्यारो दृश्यमा panel किनारा वा कोणबाट हल्का प्रकाश चुहिएको/चम्किएको देखिने अवस्था", "SSD डिलिट हुने अवस्था", "RAM बढ्ने अवस्था"],
    "answerIndex": 1,
    "explanation": "Edge-lit LCD/IPS प्यानलमा assembly वा कोणअनुसार हल्का glow देखिन सक्छ।"
  },
  {
    "id": "cs-914",
    "question": "Linux मा `chmod +x script.sh` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`script.sh` मा execute (`x`) अनुमति थप्छ", "फाइल zip गर्छ", "RAM नाप्छ"],
    "answerIndex": 1,
    "explanation": "`+x` ले script लाई `./script.sh` बाट सिधै चलाउन मिल्ने बनाउँछ।"
  },
  {
    "id": "cs-915",
    "question": "Bash मा `case \"$opt\" in start) ... ;; stop) ... ;; *) ... ;; esac` मा `*)` ले के जनाउँछ?",
    "options": ["Default / अन्य कुनै नमिलेको मानका लागि fallback शाखा", "फाइल मेटाउने", "Loop अन्त्य", "RAM खाली गर्ने"],
    "answerIndex": 0,
    "explanation": "अघिल्ला कुनै pattern सँग मेल नखाए `*)` (wildcard catch-all) चल्छ।"
  },
  {
    "id": "cs-916",
    "question": "Radix sort सामान्यतः कुन डेटामा बढी उपयुक्त मानिन्छ?",
    "options": ["असीमित लम्बाइका अनियमित floating-point संख्यामा", "निश्चित digit/character लम्बाइ भएका integers वा strings मा digit-by-digit क्रमबद्ध गर्न", "Graph shortest path मा", "DNS lookup मा"],
    "answerIndex": 1,
    "explanation": "Least-significant वा most-significant digit अनुसार stable sort गर्दै जाँदा `O(d * (n + k))` ढाँचामा काम गर्न सक्छ।"
  },
  {
    "id": "cs-917",
    "question": "OS मा 'copy-on-write (COW)' को एक प्रमुख फाइदा के हो?",
    "options": ["मनिटर रङ बदल्ने", "`fork()` पछि डेटा नबदलिएसम्म physical pages साझा राख्न सकिने भएकाले सुरुवाती copy लागत र memory बचत हुने", "Wi-Fi खोज्ने", "फाइल zip गर्ने"],
    "answerIndex": 1,
    "explanation": "कुनै पक्षले page मा लेख्न खोज्दा मात्र छुट्टै प्रतिलिपि बनाइँदा `fork()` छिटो हुन्छ।"
  },
  {
    "id": "cs-918",
    "question": "Mobile chipset मा 'NPU' को एक व्यावहारिक फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML inference चलाउने", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-919",
    "question": "ARM64 मा 'LDP X29, X30, [SP], #16' (post-indexed) ले के गर्छ?",
    "options": ["फाइल zip गर्छ", "`SP` ठेगानाबाट `X29` र `X30` लोड गरी त्यसपछि `SP` मा `16` थप्छ", "RAM खाली गर्छ", "स्क्रिन अफ गर्छ"],
    "answerIndex": 1,
    "explanation": "Post-indexed `LDP` ले पहिले memory बाट लोड गर्छ र पछि `SP` अद्यावधिक गर्छ।"
  },
  {
    "id": "cs-920",
    "question": "C भाषामा `int x = 10; if (x > 5 && x < 20)` मा `&&` (logical AND) कहिले सत्य हुन्छ?",
    "options": ["दुवै शर्त (`x > 5` र `x < 20`) सत्य हुँदा मात्र", "कुनै एक सत्य भए", "दुवै असत्य भए", "सधैँ"],
    "answerIndex": 0,
    "explanation": "Logical AND (`&&`) ले बायाँ र दायाँ दुवै शर्त सत्य भए मात्र `1` (true) दिन्छ।"
  },
  {
    "id": "cs-921",
    "question": "C++ मा `std::unordered_map` मा औसत lookup समय जटिलता सामान्यतः कति हुन्छ?",
    "options": ["O(n^2)", "O(1)", "O(n!)", "O(2^n)"],
    "answerIndex": 1,
    "explanation": "राम्रो hash function र कम collision हुँदा hash table lookup औसतमा O(1) समयमा हुन्छ।"
  },
  {
    "id": "cs-922",
    "question": "Java मा `Integer.parseInt(\"42\")` ले के फर्काउँछ?",
    "options": ["`42` (`int` मान)", "`\"42\"` string", "`0`", "Error सधैँ"],
    "answerIndex": 0,
    "explanation": "`Integer.parseInt()` ले numeric string लाई integer मा रूपान्तरण गर्छ।"
  },
  {
    "id": "cs-923",
    "question": "Python मा `all([True, True, True])` को मान के हुन्छ?",
    "options": ["`False`", "`True` (सबै तत्व truthy भएकाले)", "`None`", "`1`"],
    "answerIndex": 1,
    "explanation": "`all()` ले iterable का सबै elements सत्य भए मात्र `True` दिन्छ।"
  },
  {
    "id": "cs-924",
    "question": "Assembly मा 'operand' भन्नाले के बुझिन्छ?",
    "options": ["Instruction ले कुन डेटा वा ठेगानामा काम गर्ने भन्ने जनाउने मान/स्थान", "फाइल नाम", "IP ठेगाना", "ब्याट्री प्रतिशत"],
    "answerIndex": 0,
    "explanation": "जस्तै `ADD EAX, 1` मा `EAX` र `1` operands हुन्।"
  },
  {
    "id": "cs-925",
    "question": "Laptop मा 'NVMe SSD' र 'RAM' बीचको एक फरक के हो?",
    "options": ["Wi-Fi chip", "SSD स्थायी storage हो (प्रायः RAM भन्दा ढिलो); RAM अस्थायी छिटो working memory हो", "Display panel", "Power brick"],
    "answerIndex": 1,
    "explanation": "सक्रिय डेटा र कोड RAM मा रहन्छन् भने फाइल/OS डेटा SSD मा रहन्छन्।"
  },
  {
    "id": "cs-926",
    "question": "Linux मा `du -sh .` कमान्डले के देखाउँछ?",
    "options": ["फाइल मेटाउँछ", "वर्तमान directory (`.`) र त्यसभित्रको कुल disk usage संक्षिप्त रूपमा", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`du -sh .` ले हालको फोल्डरले कति storage लिएको छ देखाउँछ।"
  },
  {
    "id": "cs-927",
    "question": "Bash मा `[[ -z \"$s\" ]] || echo \"non-empty\"` मा `echo` कहिले चल्छ?",
    "options": ["`$s` खाली नभए (`[[ -z \"$s\" ]]` false भएपछि)", "सधैँ", "फाइल खाली भए मात्र", "कहिले होइन"],
    "answerIndex": 0,
    "explanation": "`||` ले अघिल्लो परीक्षण असफल (`false`) भएपछि मात्र पछिल्लो कमान्ड चलाउँछ।"
  },
  {
    "id": "cs-928",
    "question": "Graph मा 'Minimum Spanning Tree (MST)' को मुख्य लक्ष्य के हो?",
    "options": ["सबैभन्दा लामो बाटो खोज्ने", "Connected weighted undirected graph का सबै vertices जोड्ने spanning tree मध्ये कुल edge weight न्यूनतम हुने tree निकाल्ने", "Cycle थप्ने", "Nodes हटाउने"],
    "answerIndex": 1,
    "explanation": "Kruskal वा Prim एल्गोरिदमबाट MST निकाल्न सकिन्छ।"
  },
  {
    "id": "cs-929",
    "question": "OS मा 'aging' प्रविधि किन प्रयोग गरिन्छ?",
    "options": ["RAM सफा गर्न", "लामो समय पर्खिरहेका low-priority प्रक्रियाको प्राथमिकता बिस्तारै बढाएर starvation रोक्न", "मनिटर बन्द गर्न", "Wi-Fi जोड्न"],
    "answerIndex": 1,
    "explanation": "प्रतीक्षा समय बढेसँगै प्राथमिकता बढाउँदा कुनै प्रक्रिया अनिश्चित रूपमा पछाडि पर्दैन।"
  },
  {
    "id": "cs-930",
    "question": "Mobile chipset मा '5G / Wi-Fi' मा 'latency' र 'throughput' बीचको सामान्य भिन्नता के हो?",
    "options": ["सिम कार्ड काटिन्छ", "Throughput डेटा स्थानान्तरण दर (जस्तै Mbps/Gbps) हो; latency डेटा पुग्न/फर्कन लाग्ने ढिलाइ (जस्तै ms) हो", "ब्याट्री आफैँ बढ्छ", "स्क्रिन उल्टिन्छ"],
    "answerIndex": 1,
    "explanation": "ठूलो फाइल डाउनलोडमा throughput र real-time प्रतिक्रियामा latency महत्वपूर्ण हुन्छन्।"
  },
  {
    "id": "cs-931",
    "question": "x86-64 मा 'System V ABI' अनुसार integer function return value सामान्यतः कुन register मा राखिन्छ?",
    "options": ["`RAX` (वा `EAX` 32-bit मा)", "`RSP`", "`RDI`", "`CR3`"],
    "answerIndex": 0,
    "explanation": "Function बाट फर्कने integer/pointer मान `RAX` मा राखेर caller लाई दिइन्छ।"
  },
  {
    "id": "cs-932",
    "question": "C भाषामा `int x = 10; if (x < 5 || x == 10)` मा `||` (logical OR) ले के दिन्छ?",
    "options": ["`0`", "`1` (सत्य, किनकि `x == 10` सत्य छ)", "`-1`", "Undefined"],
    "answerIndex": 1,
    "explanation": "Logical OR (`||`) मा कम्तीमा एक शर्त सत्य भए `1` (true) हुन्छ।"
  },
  {
    "id": "cs-933",
    "question": "C++ मा `std::vector::resize(n)` कल गर्दा के हुन सक्छ?",
    "options": ["Vector को `size()` `n` मा बदलिन्छ (ठूलो भए default-initialized elements थपिन्छन्, सानो भए अन्त्यका elements हट्छन्)", "सबै तत्व sort हुन्छन्", "RAM खाली हुन्छ", "Disk फर्म्याट हुन्छ"],
    "answerIndex": 0,
    "explanation": "`resize(n)` ले तत्व सङ्ख्यालाई ठ्याक्कै `n` मा समायोजन गर्छ।"
  },
  {
    "id": "cs-934",
    "question": "Java मा `String.contains(\"abc\")` ले के फर्काउँछ?",
    "options": ["Integer index", "`true` वा `false` (`\"abc\"` substring छ कि छैन)", "नयाँ string", "Void"],
    "answerIndex": 1,
    "explanation": "`contains()` ले दिइएको character sequence छ कि छैन भनेर Boolean दिन्छ।"
  },
  {
    "id": "cs-935",
    "question": "Python मा `min([8, 3, 12, 5])` को मान के हुन्छ?",
    "options": ["`3`", "`12`", "`8`", "`5`"],
    "answerIndex": 0,
    "explanation": "सूचीको सबैभन्दा सानो मान `3` हो।"
  },
  {
    "id": "cs-936",
    "question": "Assembly मा 'instruction' र 'machine code' बीचको सम्बन्ध के हो?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Assembly mnemonics (जस्तै `MOV`, `ADD`) assembler मार्फत CPU ले बुझ्ने binary/hex machine code मा रूपान्तरण हुन्छन्", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Assembler ले मानव-पठनीय assembly लाई binary machine instructions मा अनुवाद गर्छ।"
  },
  {
    "id": "cs-937",
    "question": "Laptop मा 'battery discharge rate' कम राख्न के सहयोगी हुन सक्छ?",
    "options": ["RAM थप्ने", "आवश्यक नहुँदा उच्च brightness/अनावश्यक heavy workloads घटाउने र power settings मिलाउने", "SSD डिलिट गर्ने", "स्क्रिन उल्टाउने"],
    "answerIndex": 1,
    "explanation": "Display, CPU/GPU र wireless radios को खपत घटाउँदा ब्याट्री लामो समय टिक्न सक्छ।"
  },
  {
    "id": "cs-938",
    "question": "Linux मा `mkdir dir1` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "`dir1` नामक नयाँ directory बनाउँछ", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`mkdir` (make directory) ले नयाँ folder सिर्जना गर्छ।"
  },
  {
    "id": "cs-939",
    "question": "Bash मा `[[ -f \"$f\" ]] && [[ -s \"$f\" ]]` कहिले सत्य हुन्छ?",
    "options": ["`$f` regular file हुनु र आकार 0 bytes भन्दा ठूलो हुनु दुवै सत्य हुँदा", "फाइल खाली हुँदा", "Directory हुँदा", "कहिले होइन"],
    "answerIndex": 0,
    "explanation": "दुवै परीक्षण (`-f` र `-s`) सत्य भए मात्र `true` हुन्छ।"
  },
  {
    "id": "cs-940",
    "question": "Binary tree मा 'complete binary tree' भन्नाले के बुझिन्छ?",
    "options": ["Edges नभएको tree", "अन्तिम तहबाहेक सबै तह पूर्ण रूपमा भरिएका र अन्तिम तहमा nodes सकेसम्म बायाँबाट भरिएका binary tree", "सबै nodes एउटै मान भएको", "Leaf मात्र भएको"],
    "answerIndex": 1,
    "explanation": "Binary heap प्रायः array भित्र complete binary tree का रूपमा राखिन्छ।"
  },
  {
    "id": "cs-941",
    "question": "OS मा 'deadlock' हुँदा प्रक्रियाहरू किन अघि बढ्न सक्दैनन्?",
    "options": ["RAM खाली भएकाले", "प्रक्रियाहरू एकअर्काले समातेको स्रोत पर्खिएर circular wait मा परेकाले", "CPU बन्द भएकाले", "मनिटर अफ भएकाले"],
    "answerIndex": 1,
    "explanation": "Circular wait ले प्रक्रियाहरूलाई अगाडि बढ्न नदिई प्रतीक्षामै अड्काउँछ।"
  },
  {
    "id": "cs-942",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-943",
    "question": "ARM64 मा 'STP X29, X30, [SP, #-16]!' (pre-indexed) ले के गर्छ?",
    "options": ["राम्रो रङ देखाउँछ", "पहिले `SP` मा `-16` (16 bytes घटाई) अद्यावधिक गर्छ र सो ठेगानामा `X29` तथा `X30` store गर्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "Pre-indexed (`!`) ले पहिले pointer अद्यावधिक गर्छ र पछि store गर्छ।"
  },
  {
    "id": "cs-944",
    "question": "C भाषामा `int x = 0; int y = !x;` मा `!` (logical NOT) ले के दिन्छ?",
    "options": ["`1` (`x` शून्य/false भएकाले उल्टो `1` / true हुन्छ)", "`0`", "`-1`", "Undefined"],
    "answerIndex": 0,
    "explanation": "Logical NOT (`!`) ले `0` लाई `1` र गैर-शून्य मानलाई `0` बनाउँछ।"
  },
  {
    "id": "cs-945",
    "question": "C++ मा `std::vector::empty()` ले के फर्काउँछ?",
    "options": ["Size", "Vector खाली भए `true`, नत्र `false`", "पहिलो तत्व", "Capacity"],
    "answerIndex": 1,
    "explanation": "`empty()` ले container मा कुनै element छ कि छैन भनेर Boolean दिन्छ।"
  },
  {
    "id": "cs-946",
    "question": "Java मा `String.equalsIgnoreCase(\"abc\")` ले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "ठूलो/सानो अक्षर (case) नछुट्ट्याई समानता जाँच्छ", "लम्बाइ नाप्छ", "RAM खाली गर्छ"],
    "answerIndex": 1,
    "explanation": "`equalsIgnoreCase` ले जस्तै `\"ABC\"` र `\"abc\"` लाई समान मान्छ।"
  },
  {
    "id": "cs-947",
    "question": "Python मा `max([8, 3, 12, 5])` को मान के हुन्छ?",
    "options": ["`3`", "`12`", "`8`", "`5`"],
    "answerIndex": 1,
    "explanation": "सूचीको सबैभन्दा ठूलो मान `12` हो।"
  },
  {
    "id": "cs-948",
    "question": "Assembly मा 'branch' / 'jump' को मुख्य भूमिका के हो?",
    "options": ["फाइल zip गर्ने", "मनिटर सफा गर्ने", "तार्किक/तुलना शर्त वा प्रत्यक्ष आदेशअनुसार execution प्रवाह अर्को instruction मा सार्ने", "Wi-Fi जोड्ने"],
    "answerIndex": 2,
    "explanation": "Loops, `if/else` र function calls सबै branch/jump नियन्त्रणमै आधारित हुन्छन्।"
  },
  {
    "id": "cs-949",
    "question": "Laptop मा 'RAM upgrade' कहिले बढी फाइदाजनक हुन सक्छ?",
    "options": ["SIM काट्दा", "धेरै browser tabs, VMs, IDE वा ठूला datasets चलाउँदा memory pressure र swapping/paging कम गर्न", "स्क्रिन फुटाउँदा", "ब्याट्री तताउँदा"],
    "answerIndex": 1,
    "explanation": "RAM अपुग हुँदा disk paging/swapping बढ्न सक्छ; RAM पर्याप्त भए multitasking सहज हुन्छ।"
  },
  {
    "id": "cs-950",
    "question": "Linux मा `rmdir empty_dir` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "खाली (`empty`) directory हटाउँछ", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`rmdir` ले भित्र फाइल/subdirectories नभएको खाली folder मात्र हटाउँछ।"
  },
  {
    "id": "cs-951",
    "question": "Bash मा `[[ -r \"$f\" ]] && [[ -w \"$f\" ]]` कहिले सत्य हुन्छ?",
    "options": ["फाइल hidden भए मात्र", "`$f` पढ्न (`-r`) र लेख्न (`-w`) दुवै मिल्ने भए", "Directory भए मात्र", "कहिले होइन"],
    "answerIndex": 1,
    "explanation": "Read र write दुवै अनुमति भए मात्र दुवै सर्त सत्य हुन्छन्।"
  },
  {
    "id": "cs-952",
    "question": "Graph मा 'Cycle' नभएको connected undirected graph लाई के भनिन्छ?",
    "options": ["Tree", "Complete graph", "Bipartite graph", "Disconnected graph"],
    "answerIndex": 0,
    "explanation": "Connected र acyclic undirected graph नै tree हो।"
  },
  {
    "id": "cs-953",
    "question": "OS मा 'virtual memory' मा 'page table' किन चाहिन्छ?",
    "options": ["SIM PIN राख्न", "प्रक्रियाका virtual page numbers लाई physical RAM frame numbers मा map गर्न र अनुमति जाँच्न", "स्क्रिन उल्टाउन", "Wi-Fi खोज्न"],
    "answerIndex": 1,
    "explanation": "Page table ले virtual ठेगानाबाट physical ठेगानामा रूपान्तरण गर्न मद्दत गर्छ।"
  },
  {
    "id": "cs-954",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-955",
    "question": "x86-64 मा 'NOP' instruction को मुख्य स्वभाव के हो?",
    "options": ["RAM खाली गर्छ", "कुनै अवस्था नबदली अर्को instruction मा अघि बढ्छ", "फाइल मेटाउँछ", "Wi-Fi काट्छ"],
    "answerIndex": 1,
    "explanation": "No-operation ले alignment वा खाली स्थान भर्न सजिलो बनाउँछ।"
  },
  {
    "id": "cs-956",
    "question": "C भाषामा `int a = 6, b = 2; int c = a / b;` मा `c` कति हुन्छ?",
    "options": ["`3`", "`12`", "`4`", "`0`"],
    "answerIndex": 0,
    "explanation": "`6 / 2 = 3` हुन्छ।"
  },
  {
    "id": "cs-957",
    "question": "C++ मा `std::vector::size()` र `empty()` मा `size() == 0` भए `empty()` के हुन्छ?",
    "options": ["`false`", "`true`", "`0`", "Undefined"],
    "answerIndex": 1,
    "explanation": "कुनै तत्व नभए `empty()` ले `true` दिन्छ।"
  },
  {
    "id": "cs-958",
    "question": "Java मा `ArrayList.isEmpty()` ले के फर्काउँछ?",
    "options": ["Size integer", "`true` (तत्व नभए) वा `false` (तत्व भए)", "पहिलो तत्व", "Void"],
    "answerIndex": 1,
    "explanation": "`isEmpty()` ले सूची खाली छ कि छैन भनेर Boolean दिन्छ।"
  },
  {
    "id": "cs-959",
    "question": "Python मा `len([10, 20, 30])` को मान कति हुन्छ?",
    "options": ["`3`", "`60`", "`10`", "`0`"],
    "answerIndex": 0,
    "explanation": "सूचीमा 3 वटा elements छन्।"
  },
  {
    "id": "cs-960",
    "question": "Assembly मा 'register' र 'stack' बीचको एक फरक के हो?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Register CPU भित्रको छिटो भण्डारण हो; stack मुख्य RAM को LIFO क्षेत्र हो", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Registers CPU भित्र हुन्छन् भने stack मेमोरीमा `SP` मार्फत व्यवस्थापन गरिन्छ।"
  },
  {
    "id": "cs-961",
    "question": "Laptop मा 'SSD' मा bad blocks/wear व्यवस्थापन गर्न के उपयोगी हुन्छ?",
    "options": ["RAM थप्ने", "Wear leveling, SMART monitoring र नियमित backups राख्ने", "स्क्रिन उल्टाउने", "ब्याट्री फुलाउने"],
    "answerIndex": 1,
    "explanation": "Storage स्वास्थ्य जाँच र backup ले डेटा सुरक्षा बढाउँछ।"
  },
  {
    "id": "cs-962",
    "question": "Linux मा `ls -l` कमान्डमा के विवरण देखिन्छ?",
    "options": ["फाइल मेटाउँछ", "Permissions, links, owner, group, size, timestamp र नाम (long listing)", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`ls -l` ले फाइलको विस्तृत मेटाडेटा एक लाइनमा देखाउँछ।"
  },
  {
    "id": "cs-963",
    "question": "Bash मा `[[ -x \"$s\" ]] && \"$s\"` कहिले चल्छ?",
    "options": ["`$s` executable (`-x`) भए मात्र", "सधैँ", "फाइल खाली भए मात्र", "कहिले होइन"],
    "answerIndex": 0,
    "explanation": "Executable अनुमति भएपछि मात्र `$s` चलाइन्छ।"
  },
  {
    "id": "cs-964",
    "question": "Queue मा कुन क्रम पालना गरिन्छ?",
    "options": ["LIFO", "FIFO (First-In, First-Out — पहिले आउने पहिले निस्कने)", "Random", "Sorted मात्र"],
    "answerIndex": 1,
    "explanation": "Queue मा पछाडि (rear) थपिन्छ र अगाडि (front) बाट निकालिन्छ।"
  },
  {
    "id": "cs-965",
    "question": "OS मा 'deadlock' हुँदा प्रक्रियाहरू किन अघि बढ्न सक्दैनन्?",
    "options": ["RAM खाली भएकाले", "प्रक्रियाहरू एकअर्काले समातेको स्रोत पर्खिएर circular wait मा परेकाले", "CPU बन्द भएकाले", "मनिटर अफ भएकाले"],
    "answerIndex": 1,
    "explanation": "Circular wait ले प्रक्रियाहरूलाई अगाडि बढ्न नदिई प्रतीक्षामै अड्काउँछ।"
  },
  {
    "id": "cs-966",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-967",
    "question": "ARM64 मा 'MOV X0, #0' ले के गर्छ?",
    "options": ["राम्रो रङ देखाउँछ", "`X0` register मा immediate मान `0` राख्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "`MOV` ले immediate constant `0` लाई `X0` मा लोड गर्छ।"
  },
  {
    "id": "cs-968",
    "question": "C भाषामा `int a = 4; a *= 3;` पछि `a` को मान के हुन्छ?",
    "options": ["`12` (`4 * 3`)", "`7`", "`1`", "`0`"],
    "answerIndex": 0,
    "explanation": "`*=` ले वर्तमान मानलाई 3 ले गुणन गरी `a` मा राख्छ।"
  },
  {
    "id": "cs-969",
    "question": "C++ मा `std::vector::push_back(42)` ले के गर्छ?",
    "options": ["सुरुमा राख्छ", "अन्त्यमा `42` तत्व जोड्छ", "सबै मेटाउँछ", "Sort गर्छ"],
    "answerIndex": 1,
    "explanation": "`push_back` ले vector को अन्त्यमा element थप्छ।"
  },
  {
    "id": "cs-970",
    "question": "Java मा `String.startsWith(\"pre\")` ले के फर्काउँछ?",
    "options": ["Integer index", "`true` वा `false` (`\"pre\"` बाट सुरु हुन्छ कि हुँदैन)", "नयाँ string", "Void"],
    "answerIndex": 1,
    "explanation": "`startsWith` ले prefix मिलान जाँच गरी Boolean दिन्छ।"
  },
  {
    "id": "cs-971",
    "question": "Python मा `bool(1)` र `bool(0)` क्रमशः के हुन्छन्?",
    "options": ["`False` र `True`", "`True` र `False`", "`1` र `0`", "`None` र `None`"],
    "answerIndex": 1,
    "explanation": "`1` truthy (`True`) र `0` falsy (`False`) हुन्छ।"
  },
  {
    "id": "cs-972",
    "question": "Assembly मा 'label' को मुख्य फाइदा के हो?",
    "options": ["फाइल zip गर्ने", "मनिटर सफा गर्ने", "कोड/डेटा स्थानलाई पढ्न सजिलो प्रतीकात्मक नाम दिन (jump/data reference सहज बनाउन)", "Wi-Fi जोड्ने"],
    "answerIndex": 2,
    "explanation": "Raw numeric addresses को सट्टा label प्रयोग गर्दा कोड पढ्न र सम्हाल्न सजिलो हुन्छ।"
  },
  {
    "id": "cs-973",
    "question": "Laptop मा 'USB-C port' मा 'charging' र 'data' दुवै चल्ने पोर्टमा के संकेत हुन सक्छ?",
    "options": ["SIM काट्ने", "ब्याट्री/power icon वा Thunderbolt/USB icon सँगै रहन सक्छ", "SSD डिलिट गर्ने", "स्क्रिन उल्टाउने"],
    "answerIndex": 1,
    "explanation": "पोर्टको क्षमता (power delivery, display alt mode, data speed) ल्यापटप स्पेसिफिकेसनमा उल्लेख हुन्छ।"
  },
  {
    "id": "cs-974",
    "question": "Linux मा `cd ..` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "वर्तमान directory को parent directory मा जान्छ", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`..` ले parent directory जनाउँछ।"
  },
  {
    "id": "cs-975",
    "question": "Bash मा `[[ -d \"$d\" ]]` सत्य हुन के चाहिन्छ?",
    "options": ["`$d` directory हुनु", "फाइल खाली हुनु", "IP ping हुनु", "PID हुनु"],
    "answerIndex": 0,
    "explanation": "`-d` ले directory अस्तित्व जाँच गर्छ।"
  },
  {
    "id": "cs-976",
    "question": "Stack मा कुन क्रम पालना गरिन्छ?",
    "options": ["FIFO", "LIFO (Last-In, First-Out — सबैभन्दा पछि राखिएको सबैभन्दा पहिले निस्कने)", "Random", "Sorted मात्र"],
    "answerIndex": 1,
    "explanation": "Stack मा `push` र `pop` दुवै शीर्ष (top) बाट हुन्छन्।"
  },
  {
    "id": "cs-977",
    "question": "OS मा 'critical section' मा एकैपटक एक thread मात्र छिर्न के प्रयोग गरिन्छ?",
    "options": ["HTML tag", "Mutex / lock / semaphore जस्ता synchronization", "SQL join", "CSS border"],
    "answerIndex": 1,
    "explanation": "Mutual exclusion लागू गर्दा साझा डेटा race condition बाट जोगिन्छ।"
  },
  {
    "id": "cs-978",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-979",
    "question": "x86-64 मा 'ADD RAX, RBX' ले के गर्छ?",
    "options": ["RAM खाली गर्छ", "`RAX` र `RBX` को मान जोडेर नतिजा `RAX` मा राख्छ", "फाइल मेटाउँछ", "Wi-Fi काट्छ"],
    "answerIndex": 1,
    "explanation": "x86 two-operand syntax मा `ADD dst, src` ले `dst = dst + src` गर्छ।"
  },
  {
    "id": "cs-980",
    "question": "C भाषामा `int a = 8; a -= 3;` पछि `a` को मान के हुन्छ?",
    "options": ["`5` (`8 - 3`)", "`11`", "`24`", "`0`"],
    "answerIndex": 0,
    "explanation": "`-=` ले वर्तमान मानबाट 3 घटाएर `a` मा राख्छ।"
  },
  {
    "id": "cs-981",
    "question": "C++ मा `std::vector::back()` ले के दिन्छ?",
    "options": ["पहिलो तत्व", "अन्तिम तत्वको reference", "Size", "Capacity"],
    "answerIndex": 1,
    "explanation": "`back()` ले vector को अन्तिम element मा पहुँच दिन्छ।"
  },
  {
    "id": "cs-982",
    "question": "Java मा `String.endsWith(\".txt\")` ले के फर्काउँछ?",
    "options": ["Integer index", "`true` वा `false` (`\".txt\"` मा समाप्त हुन्छ कि हुँदैन)", "नयाँ string", "Void"],
    "answerIndex": 1,
    "explanation": "`endsWith` ले suffix मिलान जाँच गरी Boolean दिन्छ।"
  },
  {
    "id": "cs-983",
    "question": "Python मा `len(\"Nepal\")` को मान कति हुन्छ?",
    "options": ["`5`", "`4`", "`6`", "`0`"],
    "answerIndex": 0,
    "explanation": "`\"Nepal\"` मा 5 वटा अक्षर छन्।"
  },
  {
    "id": "cs-984",
    "question": "Assembly मा 'immediate' र 'memory' operand बीच के फरक छ?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Immediate instruction भित्रै लेखिएको स्थिर मान हो; memory operand मेमोरी ठेगानाबाट पढिने/लेखिने डेटा हो", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Immediate अचर मान हो भने memory operand मेमोरी ठेगानामा आधारित हुन्छ।"
  },
  {
    "id": "cs-985",
    "question": "Laptop मा 'cooling vents' सफा राख्नुको एक फाइदा के हो?",
    "options": ["RAM थपिन्छ", "हावा प्रवाह सहज भई तापक्रम नियन्त्रण र thermal throttling कम गर्न मद्दत पुग्छ", "SSD डिलिट हुन्छ", "ब्याट्री आफैँ चार्ज हुन्छ"],
    "answerIndex": 1,
    "explanation": "धुलो वा अवरोध कम हुँदा ताप निकास सुधार हुन्छ।"
  },
  {
    "id": "cs-986",
    "question": "Linux मा `touch newfile.txt` कमान्डले के गर्छ?",
    "options": ["फाइल मेटाउँछ", "फाइल नभए खाली फाइल बनाउँछ वा भए timestamp अद्यावधिक गर्छ", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`touch` ले खाली फाइल सिर्जना गर्न वा access/modification समय अद्यावधिक गर्न प्रयोग हुन्छ।"
  },
  {
    "id": "cs-987",
    "question": "Bash मा `[[ -n \"$s\" ]]` परीक्षण सत्य हुन के चाहिन्छ?",
    "options": ["`$s` को लम्बाइ 0 भन्दा ठूलो (गैर-खाली) हुनु", "फाइल executable हुनु", "IP ping हुनु", "PID हुनु"],
    "answerIndex": 0,
    "explanation": "`-n` ले गैर-खाली string जाँच गर्छ।"
  },
  {
    "id": "cs-988",
    "question": "Binary search tree मा 'search' को औसत समय जटिलता सामान्यतः कति हुन्छ?",
    "options": ["O(n^2)", "O(log n)", "O(n!)", "O(1) सधैँ"],
    "answerIndex": 1,
    "explanation": "हरेक चरणमा आधा subtree तिर खोज घट्दै जाँदा औसतमा `O(log n)` समय लाग्छ।"
  },
  {
    "id": "cs-989",
    "question": "OS मा 'deadlock' हुँदा प्रक्रियाहरू किन अघि बढ्न सक्दैनन्?",
    "options": ["RAM खाली भएकाले", "प्रक्रियाहरू एकअर्काले समातेको स्रोत पर्खिएर circular wait मा परेकाले", "CPU बन्द भएकाले", "मनिटर अफ भएकाले"],
    "answerIndex": 1,
    "explanation": "Circular wait ले प्रक्रियाहरूलाई अगाडि बढ्न नदिई प्रतीक्षामै अड्काउँछ।"
  },
  {
    "id": "cs-990",
    "question": "Mobile chipset मा 'NPU' को एक प्रमुख फाइदा के हो?",
    "options": ["सिम काट्ने", "कम ब्याट्री खपतमा छिटो AI/ML प्रशोधन", "स्क्रिन तताउने", "फाइल डिलिट गर्ने"],
    "answerIndex": 1,
    "explanation": "NPU ले AI tensor/matrix गणना कम power मा छिटो गर्न सघाउँछ।"
  },
  {
    "id": "cs-991",
    "question": "ARM64 मा `SUB X0, X1, X2` ले के गर्छ?",
    "options": ["राम्रो रङ देखाउँछ", "`X1` बाट `X2` घटाएर नतिजा `X0` मा राख्छ", "फाइल मेटाउँछ", "मनिटर बन्द गर्छ"],
    "answerIndex": 1,
    "explanation": "64-bit `SUB` ले `X1 - X2` को नतिजा `X0` मा राख्छ।"
  },
  {
    "id": "cs-992",
    "question": "C भाषामा `int a = 5, b = 5; int neq = (a != b);` मा `neq` को मान के हुन्छ?",
    "options": ["`0` (`a` र `b` बराबर भएकाले `!=` असत्य `0` हुन्छ)", "`1`", "`-1`", "Undefined"],
    "answerIndex": 0,
    "explanation": "`!=` ले असमान भए `1` र समान भए `0` दिन्छ।"
  },
  {
    "id": "cs-993",
    "question": "C++ मा `std::vector::front()` ले के दिन्छ?",
    "options": ["अन्तिम तत्व", "पहिलो तत्वको reference", "Size", "Capacity"],
    "answerIndex": 1,
    "explanation": "`front()` ले vector को पहिलो element मा पहुँच दिन्छ।"
  },
  {
    "id": "cs-994",
    "question": "Java मा `ArrayList.remove(0)` ले के गर्छ?",
    "options": ["सबै तत्व मेटाउँछ", "Index `0` को तत्व हटाउँछ (र बाँकी तत्व सार्छ)", "तत्व sort गर्छ", "RAM खाली गर्छ"],
    "answerIndex": 1,
    "explanation": "`remove(index)` ले तोकिएको स्थानको element हटाउँछ।"
  },
  {
    "id": "cs-995",
    "question": "Python मा `list(\"abc\")` ले के बनाउँछ?",
    "options": ["`['a', 'b', 'c']`", "`\"abc\"`", "`('a', 'b', 'c')`", "`{'a', 'b', 'c'}`"],
    "answerIndex": 0,
    "explanation": "`list()` ले string का अक्षरहरूलाई सूचीका elements मा रूपान्तरण गर्छ।"
  },
  {
    "id": "cs-996",
    "question": "Assembly मा 'register' र 'immediate' बीचको एक फरक के हो?",
    "options": ["फाइल zip गर्ने तरिका", "मनिटरको रङ", "Register CPU भित्रको भण्डारण स्थान हो; immediate instruction भित्रै लेखिएको स्थिर मान हो", "Wi-Fi जोड्ने तरिका"],
    "answerIndex": 2,
    "explanation": "Register मा मान राख्न/निकाल्न सकिन्छ भने immediate स्थिर मान हो।"
  },
  {
    "id": "cs-997",
    "question": "Laptop मा 'display refresh rate' (जस्तै 60Hz vs 120Hz) ले के जनाउँछ?",
    "options": ["RAM थपिन्छ", "स्क्रिन प्रति सेकेन्ड कति पटक अद्यावधिक/refresh हुन सक्छ", "SSD डिलिट हुन्छ", "ब्याट्री आफैँ चार्ज हुन्छ"],
    "answerIndex": 1,
    "explanation": "उच्च Hz ले scrolling र गति थप सहज देखाउन मद्दत गर्छ।"
  },
  {
    "id": "cs-998",
    "question": "Linux मा `echo $HOME` कमान्डले के देखाउँछ?",
    "options": ["फाइल मेटाउँछ", "वर्तमान प्रयोगकर्ताको home directory path", "RAM नाप्छ", "IP देखाउँछ"],
    "answerIndex": 1,
    "explanation": "`$HOME` environment variable मा प्रयोगकर्ताको home path रहन्छ।"
  },
  {
    "id": "cs-999",
    "question": "Bash मा `[[ -e \"$p\" ]]` परीक्षण सत्य हुन के चाहिन्छ?",
    "options": ["`$p` path अस्तित्वमा हुनु", "फाइल खाली हुनु", "IP ping हुनु", "PID हुनु"],
    "answerIndex": 0,
    "explanation": "`-e` ले path अस्तित्व जाँच गर्छ।"
  },
  {
    "id": "cs-1000",
    "question": "Algorithm विश्लेषणमा 'Time complexity' भन्नाले के बुझिन्छ?",
    "options": ["मनिटरको आकार", "इनपुट आकार `n` बढ्दै जाँदा एल्गोरिदमले गर्ने आधारभूत अपरेसन/कदमको वृद्धि दर", "इन्टरनेट गति", "RAM को रङ"],
    "answerIndex": 1,
    "explanation": "Big-O notation ले `n` ठूलो हुँदा समयको मापन/वृद्धि दर देखाउँछ।"
  }
];
