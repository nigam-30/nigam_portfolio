export interface ProjectReport {
  label: string;
  filename: string;
  githubUrl: string;
  localUrl: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectTechnicalSection {
  title: string;
  content: string;
  image?: {
    url: string;
    caption: string;
  };
}

export interface Project {
  id: string;
  title: string;
  secondaryLabel?: string;
  category: "HARDWARE / VLSI" | "SYSTEMS & SOFTWARE" | "SYSTEMS & FINTECH" | "DATA & ML";
  shortDescription: string;
  stack: string[];
  specs?: ProjectSpec[];
  overview: string;
  problem: string;
  architecture: string;
  implementation: string;
  results: string;
  technicalSections?: ProjectTechnicalSection[];
  github: string;
  liveDemo?: string;
  reports: ProjectReport[];
}

export const projectsData: Project[] = [
  {
    id: "digital-data-monitoring-unit",
    title: "Digital Data Monitoring Unit",
    secondaryLabel: "RTL-to-GDSII IP",
    category: "HARDWARE / VLSI",
    shortDescription:
      "Built a modular, synthesizable hardware monitoring IP that continuously inspects 8-bit sensor streams in real time to detect threshold violations without CPU polling overhead, progressing across two phases:\n\nPhase 1 — Standalone DEMU Core (data_monitor): Implemented combinational unsigned/signed two's-complement threshold comparison, a deterministic 3-state FSM (idle_state, alarm_state, cooldown_state), sticky alarm latching, and fault-value capture.\nPhase 2 — AMBA APB4 SoC Integration (apb_demu_wrapper): Wrapped the core in a zero-wait-state 32-bit AMBA APB4 slave interface (0x00–0x0C memory-mapped registers) enabling firmware-configurable thresholds, mode switching, fault readback, and auto-clearing alarm acknowledgement.\nEnd-to-End Open-Source RTL-to-GDSII Flow: Verified behavioral waveforms in Icarus Verilog & GTKWave, synthesized gate-level netlists and schematics in Yosys, and ran full physical design (floorplanning, placement, clock tree synthesis, routing, multi-corner STA, Magic DRC, and GDSII stream-out) in OpenLane 2.3.10, OpenROAD, and KLayout targeting SkyWater 130nm (sky130A).\nSilicon Signoff Results (100 MHz / 10 ns clock target, 0 DRC errors):\nPhase 1 (data_monitor): 144 standard cells · 3,778.16 µm² die area · +1.70 ns worst setup slack · 0.360 mW nominal power\nPhase 2 (apb_demu_wrapper): 406 standard cells · 14,400 µm² (120 × 120 µm, 112 IO pins) · +0.98 ns worst setup slack · 0.247 mW nominal power",
    stack: [
      "Verilog HDL",
      "RTL Design",
      "AMBA APB4",
      "SoC IP Integration",
      "Digital Verification",
      "Icarus Verilog",
      "VVP",
      "GTKWave",
      "Yosys",
      "OpenLane 2",
      "OpenROAD",
      "Magic VLSI",
      "KLayout",
      "SkyWater 130nm (sky130A)",
      "RTL-to-GDSII",
      "Static Timing Analysis (STA)",
      "DRC / LVS",
    ],
    specs: [
      { label: "Architecture", value: "8-bit Modular Core" },
      { label: "Bus Protocol", value: "AMBA APB4 Slave (0x00–0x0C)" },
      { label: "Target Process", value: "SkyWater 130nm (sky130A)" },
      { label: "Target Frequency", value: "100 MHz (10 ns)" },
      { label: "Phase 1 Signoff", value: "144 cells · 3,778.16 µm² · +1.70 ns" },
      { label: "Phase 2 Signoff", value: "406 cells · 14,400 µm² · +0.98 ns" },
      { label: "Nominal Power", value: "0.360 mW (P1) / 0.247 mW (P2)" },
      { label: "Physical Signoff", value: "0 DRC errors (Magic / KLayout)" },
    ],
    overview:
      "The Digital Data Monitoring Unit is a modular RTL-based hardware monitoring IP designed to continuously monitor 8-bit sensor streams in real time and detect threshold violations without CPU polling overhead, progressing from a standalone core (data_monitor) to an AMBA APB4 SoC peripheral (apb_demu_wrapper) through full SkyWater 130nm (sky130A) GDSII signoff.",
    problem:
      "Software polling in embedded systems can overlook rapid transient spikes when the CPU is servicing higher-priority interrupts or running heavy loops. Traditional alarms also lack diagnostics, as alerting that an anomaly occurred does not preserve the exact sensor value responsible. This IP addresses this by locking the offending reading into a dedicated fault capture register and asserting an immediate hardware-level alarm.",
    architecture:
      "Phase 1 established an 8-bit RTL core (data_monitor) driven by a deterministic 3-state FSM (idle_state, alarm_state, cooldown_state) featuring combinational unsigned/signed two's-complement threshold comparison, sticky alarm latching, and fault-value capture. Phase 2 wrapped the core in a zero-wait-state 32-bit AMBA APB4 slave interface (apb_demu_wrapper) with memory-mapped registers (0x00–0x0C) enabling firmware-configurable thresholds, mode switching, fault readback, and auto-clearing alarm acknowledgement.",
    implementation:
      "Implemented in modular, synthesizable Verilog HDL. Verified behavioral waveforms in Icarus Verilog (VVP) & GTKWave, synthesized gate-level netlists and schematics in Yosys, and ran full physical design (floorplanning, placement, clock tree synthesis, routing, multi-corner STA, Magic DRC, and GDSII stream-out) in OpenLane 2.3.10, OpenROAD, and KLayout targeting SkyWater 130nm (sky130A).",
    results:
      "Achieved silicon signoff at a 100 MHz (10 ns) clock target with 0 DRC errors across both phases: Phase 1 (data_monitor) reached 144 standard cells, 3,778.16 µm² die area, +1.70 ns worst setup slack, and 0.360 mW nominal power; Phase 2 (apb_demu_wrapper) reached 406 standard cells, 14,400 µm² (120 × 120 µm, 112 IO pins), +0.98 ns worst setup slack, and 0.247 mW nominal power.",
    technicalSections: [
      {
        title: "Elaborated RTL Datapath & Bus Wrapper",
        content:
          "The top-level apb_demu_wrapper interfaces standard APB4 bus signals with the internal monitoring core. Address decoding maps CPU read/write operations to sensor, threshold, status, and control registers.",
        image: {
          url: "/projects/demu/demu-rtl-schematic.png",
          caption: "Elaborated RTL Schematic of apb_demu_wrapper",
        },
      },
      {
        title: "Synthesized Gate-Level FPGA Schematic",
        content:
          "Logic synthesis maps the Moore FSM, comparator trees, and APB4 registers directly onto Spartan-7 look-up tables and carry chains (CARRY4). Total post-synthesis utilization remains under 1% of the device.",
        image: {
          url: "/projects/demu/demu-synthesized-schematic.png",
          caption: "Synthesized Gate-Level Schematic (DEMU Core & APB4 Wrapper)",
        },
      },
      {
        title: "AMBA APB4 Behavioral Simulation Waveform",
        content:
          "Cycle-accurate behavioral simulation in Vivado XSim (0–265 ns) validating bus write transactions to set thresholds, sensor input tracking, alarm generation upon threshold violation, and CPU readback of captured fault values.",
        image: {
          url: "/projects/demu/demu-apb4-waveform.png",
          caption: "Vivado XSim Simulation of APB4 Bus Transactions & Event Triggering",
        },
      },
      {
        title: "Phase 1 Standalone Sensor Monitor Waveform",
        content:
          "Behavioral waveform verifying the 3-state Moore FSM transition from IDLE to ALARM upon threshold breach, holding sticky alarm status until explicit reset/acknowledgement.",
        image: {
          url: "/projects/demu/demu-phase1-waveform.png",
          caption: "Phase 1 Standalone Core Simulation Waveform",
        },
      },
    ],
    github:
      "https://github.com/nigam-30/Digital-Data-Monitoring-Unit",
    reports: [
      {
        label: "Digital Data Monitoring Unit Phase 1 Report",
        filename: "Digital_Data_Monitoring_Unit_Phase_1_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/Digital-Data-Monitoring-Unit/blob/main/Digital_Data_Monitoring_Unit_Phase_1_Report.pdf",
        localUrl: "/reports/Digital_Data_Monitoring_Unit_Phase_1_Report.pdf",
      },
      {
        label: "Digital Data Monitoring Unit Phase 2 Report",
        filename: "Digital_Data_Monitoring_Unit_Phase_2_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/Digital-Data-Monitoring-Unit/blob/main/Digital_Data_Monitoring_Unit_Phase_2_Report.pdf",
        localUrl: "/reports/Digital_Data_Monitoring_Unit_Phase_2_Report.pdf",
      },
    ],
  },
  {
    id: "pipelined-processor",
    title: "8-bit Pipelined RISC Processor",
    secondaryLabel: "RTL-to-GDSII CPU",
    category: "HARDWARE / VLSI",
    shortDescription:
      "Designed, verified, and implemented an 8-bit, 3-stage (IF → ID → EX) pipelined RISC processor in Verilog HDL from RTL to signoff-clean GDSII on SkyWater 130nm (sky130A):\nMicroarchitecture & Programmable ISA: Built an 8-bit datapath (top, pc, instr_mem, if_id_reg, control, reg_file, id_ex_reg, alu) supporting ADD, ADDI, SUB, SLL, PC-relative JMP/BEQZ, and HALT, with a synchronously programmable 16×8-bit instruction memory (imem_we, imem_waddr, imem_wdata).\nHazard Resolution & Low-Power Gating: Implemented EX-to-ID data forwarding (fwd_rs1, fwd_rs2) to eliminate RAW stalls across both operands, IF/ID branch flushing (flush_if_id), and halt clock-enable gating (halt_en) to freeze sequential state after HALT.\nVerification & Formal Signoff: Verified with a self-checking testbench (tb_top.v) featuring concurrent invariant assertions and 100% functional coverage in Icarus Verilog & GTKWave, proved formal equivalence in Yosys LEC (319/319 $equiv nodes), and validated the routed netlist via Sky130 gate-level simulation (0 errors).\nRTL-to-GDSII & PPA Sweep: Ran synthesis, floorplanning, CTS, routing, multi-corner STA, Magic DRC, Netgen LVS, and GDSII stream-out in Yosys, OpenLane 2.3.10, OpenROAD, and KLayout using custom SDC (0 lint warnings) across 83.3, 100, and 125 MHz.\nSilicon Signoff (sky130A, 0 DRC / 0 LVS / 0 Antenna):\n83.3 MHz (PPA_12ns, Closed Across All Corners): 1,607 cells · 36,274.9 µm² die area · +5.599 ns nominal / +1.486 ns worst-case setup slack · +0.112 ns hold slack · 3.196 mW total power\n100 / 125 MHz (PPA_10ns / PPA_8ns): 1,613–1,636 cells · 3.976–5.020 mW power · +3.737 to +2.124 ns nominal setup slack",
    stack: [
      "Verilog HDL",
      "Pipelined RISC Architecture",
      "Data Forwarding & Hazard Control",
      "RTL-to-GDSII",
      "OpenLane 2",
      "OpenROAD",
      "Yosys",
      "Icarus Verilog",
      "GTKWave",
      "KLayout",
      "Sky130 PDK",
      "Static Timing Analysis (STA)",
      "Formal Equivalence Checking (LEC)",
      "Gate-Level Simulation (GLS)",
      "DRC / LVS Signoff",
      "PPA Analysis",
    ],
    specs: [
      { label: "Datapath & Pipeline", value: "8-bit · 3-Stage (IF → ID → EX)" },
      { label: "Target Process", value: "SkyWater 130nm (sky130A)" },
      { label: "PPA Sweep", value: "83.3 / 100 / 125 MHz" },
      { label: "83.3 MHz Signoff", value: "1,607 cells · 36,274.9 µm²" },
      { label: "Timing Slack (12 ns)", value: "+5.599 ns nom / +1.486 ns worst" },
      { label: "Total Power (83.3 MHz)", value: "3.196 mW (+0.112 ns hold)" },
      { label: "Verification & LEC", value: "319/319 $equiv · 0 GLS errors" },
      { label: "Physical Signoff", value: "0 DRC / 0 LVS / 0 Antenna" },
    ],
    overview:
      "Designed, verified, and implemented an 8-bit, 3-stage (IF → ID → EX) pipelined RISC processor in synthesizable Verilog HDL, taking the architecture from RTL to signoff-clean GDSII on SkyWater 130nm (sky130A) with EX-to-ID data forwarding, branch flushing, halt clock-enable gating, formal equivalence checking, and multi-frequency PPA signoff.",
    problem:
      "Pipelined processors suffer from Read-After-Write (RAW) data hazards and control hazards on branches that can corrupt execution state or degrade throughput with unnecessary stalls, while unverified RTL-to-GDSII flows risk functional mismatches, timing violations, and physical DRC/LVS failures.",
    architecture:
      "Built an 8-bit datapath (top, pc, instr_mem, if_id_reg, control, reg_file, id_ex_reg, alu) supporting ADD, ADDI, SUB, SLL, PC-relative JMP/BEQZ, and HALT with a synchronously programmable 16×8-bit instruction memory (imem_we, imem_waddr, imem_wdata). Implemented EX-to-ID data forwarding (fwd_rs1, fwd_rs2) to eliminate RAW stalls across both operands, IF/ID branch flushing (flush_if_id), and halt clock-enable gating (halt_en) to freeze sequential state after HALT.",
    implementation:
      "Verified with a self-checking testbench (tb_top.v) featuring concurrent invariant assertions and 100% functional coverage in Icarus Verilog & GTKWave, proved formal equivalence in Yosys LEC (319/319 $equiv nodes), and validated the routed netlist via Sky130 gate-level simulation (0 errors). Executed synthesis, floorplanning, CTS, routing, multi-corner STA, Magic DRC, Netgen LVS, and GDSII stream-out in Yosys, OpenLane 2.3.10, OpenROAD, and KLayout using custom SDC (0 lint warnings) across 83.3, 100, and 125 MHz.",
    results:
      "Achieved silicon signoff on SkyWater 130nm (sky130A) with 0 DRC, 0 LVS, and 0 Antenna violations. At 83.3 MHz (PPA_12ns, closed across all corners): 1,607 cells, 36,274.9 µm² die area, +5.599 ns nominal / +1.486 ns worst-case setup slack, +0.112 ns hold slack, and 3.196 mW total power. Across 100 / 125 MHz (PPA_10ns / PPA_8ns): 1,613–1,636 cells, 3.976–5.020 mW power, and +3.737 to +2.124 ns nominal setup slack.",
    technicalSections: [
      {
        title: "Vivado XSim Cycle-Accurate Simulation Waveform",
        content:
          "Cycle-by-cycle verification of program execution demonstrating instruction fetch, decode, arithmetic computation (ADD, ADDI, SUB, SLL), stall insertion on RAW dependencies, and automated pipeline flushing on HALT.",
        image: {
          url: "/projects/processor/processor-waveform.png",
          caption: "Vivado XSim Behavioral Simulation Waveform",
        },
      },
      {
        title: "Elaborated RTL Datapath Schematic",
        content:
          "RTL elaboration detailing the program counter logic, instruction memory interface, pipeline staging registers, register file, and ALU interconnects.",
        image: {
          url: "/projects/processor/processor-rtl-schematic-left.png",
          caption: "Elaborated RTL Datapath Schematic",
        },
      },
      {
        title: "Synthesized Gate-Level FPGA Schematic",
        content:
          "Gate-level schematic following logic synthesis, showing mapped Spartan-7 LUTs and carry logic delivering 100 MHz timing closure.",
        image: {
          url: "/projects/processor/processor-synth-schematic.png",
          caption: "Synthesized Gate-Level FPGA Schematic",
        },
      },
    ],
    github: "https://github.com/nigam-30/pipelined_processor",
    reports: [
      {
        label: "8-bit Pipelined RISC Processor Report",
        filename: "8_Bit_Pipelined_RISC_Processor_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/pipelined_processor/blob/main/8_Bit_Pipelined_RISC_Processor_Report.pdf",
        localUrl: "/reports/8_Bit_Pipelined_RISC_Processor_Report.pdf",
      },
    ],
  },
  {
    id: "fileflow",
    title: "FileFlow: Offline Desktop Automation & High-Throughput Deduplication Engine",
    secondaryLabel: "Offline Systems",
    category: "SYSTEMS & SOFTWARE",
    shortDescription:
      "Architected a privacy-first, local-first automation platform designed to tame filesystem clutter without cloud dependencies or recurring subscriptions. Engineered an asynchronous observer using Windows filesystem APIs with thread-safe debouncing to eliminate I/O race conditions during active downloads. Developed a pluggable metadata extraction pipeline parsing document text (pypdf), EXIF camera parameters (Pillow), and dynamic regex capture groups. Implemented a multi-threaded 4-stage deduplication pipeline that prunes >99.9% of non-duplicates in microseconds before executing cryptographic SHA-256 checks and bitwise stream verification. Optimized system efficiency using Page Visibility suspension and Win32 EmptyWorkingSet memory management, achieving sub-35 MB background memory consumption on 4 GB RAM systems.",
    stack: [
      "Python 3.11+",
      "Win32 API",
      "Edge WebView2",
      "FastAPI",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "SHA-256",
      "pypdf",
      "Pillow",
      "SQLite",
    ],
    specs: [
      { label: "Pruning Rate", value: ">99.9% Early Filtered" },
      { label: "Verification Level", value: "Bit-for-Bit Stream Match" },
      { label: "Memory Footprint", value: "20–35 MB (Win32 Trimmed)" },
      { label: "Idle CPU Overhead", value: "0.0–0.1% CPU" },
      { label: "Quiescence Window", value: "1.2s Debounce Latency" },
      { label: "Deduplication", value: "4-Stage Progressive" },
      { label: "Telemetry & Cloud", value: "Zero (100% Offline)" },
      { label: "Application Shell", value: "Decoupled Edge WebView2" },
    ],
    overview:
      "FileFlow is an open-source, privacy-first desktop automation platform and high-throughput deduplication engine engineered specifically for Windows environments. It continuously monitors landing directories (such as Downloads and Desktop), extracts deep file metadata, executes deterministic rule-based sorting, and reclaims redundant storage through a mathematically proven 4-stage progressive deduplication pipeline—all while sustaining an ultra-lightweight 20–35 MB background memory footprint.",
    problem:
      "Modern users accumulate dozens of heterogeneous files daily, creating digital dumping grounds that introduce cognitive fatigue and silent storage exhaustion. Existing commercial solutions either mandate recurring subscriptions, transmit file metadata to cloud servers, or run heavy Electron shells consuming 150–300 MB of RAM at idle. Furthermore, naive filesystem automation triggers file-lock contention during multi-part downloads, and standard duplicate finders risk data loss by relying solely on shallow filename or partial hash comparisons.",
    architecture:
      "Built on a decoupled client-server architecture communicating via an authenticated loopback REST API (FastAPI / Uvicorn on 127.0.0.1:8765) rendered through Microsoft Edge WebView2. Directory monitoring utilizes the Win32 ReadDirectoryChangesW subsystem via watchdog, paired with a thread-safe debounce coordinator (sliding window with file-handle lock validation) to guarantee file write quiescence before processing. A SQLite state database maintains processed-file hashes and 12-hour rotating audit logs to ensure idempotency.",
    implementation:
      "Engineered a pluggable metadata extraction pipeline parsing PDF text streams (pypdf), EXIF camera parameters (Pillow), and dynamic regex capture groups into a normalized token dictionary for automated file routing. Developed a 4-stage deduplication pipeline: Stage 1 groups by exact byte size (O(n), pruning >91%); Stage 2 performs parallel head+tail (16 KB) dual MD5 hashing across a thread pool (pruning 98.6% of survivors); Stage 3 calculates full chunked SHA-256 checksums; and Stage 4 executes pairwise bit-for-bit stream verification to guarantee zero false positives. Enforced OS-level working set management using Win32 EmptyWorkingSet API and webview Page Visibility API suspension.",
    results:
      "Empirical benchmarks across 10,000 heterogeneous files demonstrated >99.9% non-duplicate candidate pruning in microseconds before complete SHA-256 and bitwise passes, achieving zero false positives. In real-world Downloads testing, automated sorting executed within 1.2 seconds of file quiescence without I/O contention. System memory profiling confirmed active foreground usage of 48–62 MB and minimized tray idle consumption of 20–35 MB with 0.0–0.1% CPU usage, representing an ~80% reduction compared to standard Electron wrappers.",
    technicalSections: [
      {
        title: "System Architecture & Subsystem Boundaries",
        content:
          "High-level architectural overview of the FileFlow desktop platform, illustrating the interaction between the Win32 ReadDirectoryChangesW watcher, asynchronous debouncing coordinator, multimodal metadata extraction pipeline, progressive deduplication engine, and the Edge WebView2 presentation layer communicating over local loopback.",
        image: {
          url: "/projects/fileflow/fileflow-architecture.png",
          caption: "High-Level Subsystem Architecture and Data Flow of FileFlow",
        },
      },
      {
        title: "FileFlow Desktop Dashboard & Rule Management",
        content:
          "The FileFlow reactive dashboard styled with Tailwind CSS, displaying active organization rules, monitored folder bindings, system status metrics, execution counters, and quick-action toolbars.",
        image: {
          url: "/projects/fileflow/fileflow-dashboard.png",
          caption: "FileFlow Graphical User Interface (Light Mode) and Active Rule Configurations",
        },
      },
      {
        title: "Automated Directory Organization Before & After",
        content:
          "Demonstration of automated organization: resolving cluttered download landing zones into structured subdirectories (PDFs, DOCX, Images, Archives) based on extracted metadata and deterministic Boolean rule sets within 1.2s of download completion.",
        image: {
          url: "/projects/fileflow/fileflow-organized-directory.png",
          caption: "Structured Directory Layout post FileFlow Rule Execution",
        },
      },
    ],
    github: "https://github.com/nigam-30/fileflow",
    reports: [
      {
        label: "FileFlow Project Report",
        filename: "File_Flow_Project_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/fileflow/blob/main/FileFlow%20Report.pdf",
        localUrl: "/reports/File_Flow_Project_Report.pdf",
      },
    ],
  },
  {
    id: "entropyx",
    title: "EntropyX — Cryptographic Suite & Vault",
    secondaryLabel: "Zero-Knowledge Vault",
    category: "SYSTEMS & SOFTWARE",
    shortDescription:
      "A dual-engine cryptographic suite combining a native C++14 microservice utilizing OS hardware entropy (CryptGenRandom) with a W3C Web Crypto fallback for edge environments. Implements a 2,000,000-bit Bloom filter (k = 7) backed by persistent SHA-256 indices to ensure zero duplicate password issuance, alongside Shannon entropy scoring. Includes a client-side zero-knowledge vault protected by PBKDF2 key derivation (100,000 iterations) and authenticated AES-256-GCM with volatile memory auto-locking.",
    stack: [
      "C++14",
      "CryptGenRandom",
      "React 19",
      "Tailwind CSS",
      "Web Crypto API",
      "AES-256-GCM",
      "PBKDF2",
      "Bloom Filter",
      "Vite",
    ],
    specs: [
      { label: "C++ Engine Speed", value: ">400,000 ops/sec" },
      { label: "Bloom Filter Capacity", value: "2,000,000 bits (k = 7)" },
      { label: "Key Derivation", value: "PBKDF2 (100,000 rounds)" },
      { label: "Vault Encryption", value: "AES-256-GCM Authenticated" },
    ],
    overview:
      "EntropyX is a security suite featuring a native C++14 cryptographic engine and a React 19 frontend with an integrated client-side zero-knowledge credential vault. It delivers hardware-grade CSPRNG entropy, algorithmic duplicate elimination, and tamper-proof credential storage.",
    problem:
      "Software pseudo-random number generators often suffer from modulo bias or predictable seeding. In addition, cloud-hosted credential vaults present high-value central targets for exfiltration, whereas zero-knowledge encryption ensures that cleartext credentials never touch network sockets or disks.",
    architecture:
      "Employs a dual-engine architecture: locally, a multi-threaded C++14 engine samples OS-level hardware entropy via CryptGenRandom with unbiased rejection sampling and Fisher-Yates shuffling (>400k ops/sec); in cloud deployment (Vercel), it transitions to the W3C Web Crypto CSPRNG API.",
    implementation:
      "Engineered a 2,000,000-bit Bloom Filter with 7 independent hash functions backed by SHA-256 indexing to mathematically prevent duplicate issuance. The client vault uses 100,000 PBKDF2 HMAC-SHA256 iterations with a 128-bit salt to derive the master key, encrypting records with AES-256-GCM. An in-memory security manager purges decrypted keys and credentials from RAM whenever the user navigates away.",
    results:
      "Eliminated duplicate password issuance across millions of simulation tests with sub-millisecond edge response times and zero plaintext leakage.",
    github: "https://github.com/nigam-30/entropyx",
    liveDemo: "https://entropyx-password-suite.vercel.app/",
    reports: [
      {
        label: "EntropyX Project Report",
        filename: "Entropyx_Project_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/entropyx/blob/main/Entropyx_Project_Report.pdf",
        localUrl: "/reports/Entropyx_Project_Report.pdf",
      },
    ],
  },
  {
    id: "diskleaf",
    title: "DiskLeaf — Local-First Desktop LaTeX Studio",
    secondaryLabel: "Desktop IDE",
    category: "SYSTEMS & SOFTWARE",
    shortDescription:
      "A lightweight, server-independent LaTeX writer and compiler built with Tauri v2 (Rust), React, TypeScript, CodeMirror 6, KaTeX, and PDF.js, co-developed with Shravan Lingayat. Operates directly on the local filesystem across any drive without internet access, remote timeouts, or build clutter. Features dual-speed preview (<10 ms inline KaTeX + mhchem alongside vector PDF.js/WebView2 with bidirectional SyncTeX), zero-config multi-engine builds (pdflatex, xelatex, lualatex, tectonic, biber, synctex) isolated in .build/, FNV-1a fingerprinted local snapshots, and hardened backend security.",
    stack: [
      "Rust",
      "Tauri v2",
      "React",
      "TypeScript",
      "Zustand",
      "CodeMirror 6",
      "KaTeX",
      "PDF.js",
    ],
    specs: [
      { label: "Inline Math Preview", value: "<10 ms (KaTeX + mhchem)" },
      { label: "Build Engines", value: "pdflatex / xelatex / lualatex / tectonic" },
      { label: "Build Isolation", value: ".build/ Directory" },
      { label: "Local Snapshots", value: "FNV-1a Fingerprinted" },
      { label: "PDF Navigation", value: "Bidirectional SyncTeX" },
      { label: "Security", value: "-no-shell-escape & Path Guards" },
      { label: "State Management", value: "Zustand + Bounded Caches" },
      { label: "Co-Developer", value: "Shravan Lingayat" },
    ],
    overview:
      "DiskLeaf is a private, offline, local-first LaTeX IDE built with Tauri v2 (Rust) and React/TypeScript, co-developed with Shravan Lingayat. Designed as a fast, server-independent alternative to cloud LaTeX editors, it lets users create, import (.zip / .tex), edit, and compile LaTeX projects directly on any local drive without internet access, remote compile timeouts, or workspace clutter.",
    problem:
      "Cloud LaTeX editors require constant internet connectivity, impose compile timeouts and project limits, and store unpublished manuscripts on third-party servers. Meanwhile, traditional local LaTeX setups scatter auxiliary build artifacts across project directories and lack modern IDE ergonomics such as instant math previews and integrated snapshot versioning.",
    architecture:
      "Built on a Tauri v2 Rust backend paired with a React + TypeScript + Zustand frontend. The Rust core handles workspace authorization, canonicalized path guards, isolated multi-engine compilation inside .build/, and hardened ZIP import/export. The frontend integrates CodeMirror 6 for multi-tab editing, KaTeX + mhchem for sub-10 ms inline previews, and WebView2 / PDF.js for crisp vector PDF rendering with bidirectional SyncTeX.",
    implementation:
      "Implemented automatic toolchain detection for pdflatex, xelatex, lualatex, tectonic, biber, and synctex (with one-click Tectonic setup). Added a STEM equation palette and templates, clickable log diagnostics, preflight checks, and FNV-1a fingerprinted local snapshots (.diskleaf/snapshots/) with diff and restore. Enforced -no-shell-escape, canonicalized path validation, and bounded memory caches for sustained responsiveness.",
    results:
      "Delivered a fully offline, cross-engine desktop LaTeX studio with <10 ms inline math/chemistry preview, zero-clutter .build/ isolation, hardened filesystem security, and instant local snapshot diff/restore.",
    github: "https://github.com/nigam-30/Disk-Leaf",
    reports: [
      {
        label: "DiskLeaf Project Report",
        filename: "DiskLeaf_Project_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/Disk-Leaf/blob/main/DiskLeaf_Project_Report.pdf",
        localUrl: "/reports/DiskLeaf_Project_Report.pdf",
      },
    ],
  },
  {
    id: "aeromemory",
    title: "AeroMemory — Dual-Platform, Zero-Bloat Memory Optimizer",
    secondaryLabel: "Windows & Android",
    category: "SYSTEMS & SOFTWARE",
    shortDescription:
      "A lightweight, 100% offline RAM optimization suite built with Rust + Tauri v2 for Windows and Kotlin + WebView for Android. Trims idle desktop RAM from ~4 GB down to ~1.2 GB on 8 GB systems while keeping its own footprint near zero. Features a direct NT Kernel engine (NtSetSystemInformation, EmptyWorkingSet, SetSystemFileCacheSize) with Condvar-parked Auto-Pilot on Windows, and a non-root 1.24 MiB Play Protect-compliant APK with WorkManager scheduling on Android.",
    stack: [
      "Rust",
      "Tauri v2",
      "Win32 / NT Kernel API",
      "Kotlin",
      "Android SDK",
      "WorkManager",
      "WebView2",
      "HTML / CSS / JS",
    ],
    specs: [
      { label: "Desktop RAM Trim", value: "~4 GB → ~1.2 GB (8 GB sys)" },
      { label: "Windows Engine", value: "Direct NT Kernel API" },
      { label: "Android APK Size", value: "1.24 MiB (R8-Shrunk)" },
      { label: "Android Idle RAM", value: "0 MB (WorkManager)" },
      { label: "Global Hotkey", value: "Ctrl + Shift + M" },
      { label: "Telemetry & Network", value: "Zero (100% Offline)" },
      { label: "Signing & Packaging", value: "NSIS + 2048-bit RSA APK" },
      { label: "License", value: "GPL-3.0" },
    ],
    overview:
      "AeroMemory is a dual-platform, 100% offline memory optimization suite targeting resource-constrained Windows desktops and Android devices. Combining a Rust + Tauri v2 Windows application (rust-memory-cleaner) with a native Kotlin + WebView Android app (aeromemory-android), it eliminates background memory bloat while keeping its own runtime footprint near zero.",
    problem:
      "Background processes, browser WebView trees, and OS standby/file caches routinely consume ~4 GB of RAM at idle on 8 GB Windows machines, while many existing 'memory boosters' run heavy Electron UIs, bundle adware/telemetry, or abuse invasive Android Accessibility Services.",
    architecture:
      "On Windows, the Rust backend invokes direct NT Kernel and Win32 APIs (NtSetSystemInformation, EmptyWorkingSet, SetSystemFileCacheSize) alongside a Condvar-parked Auto-Pilot thread and recursive trim_self_tree() across child msedgewebview2.exe processes. On Android, a non-root Kotlin architecture pairs ActivityManager and /proc/meminfo telemetry with battery-aware WorkManager scheduling.",
    implementation:
      "Implemented process exclusion lists, a Ctrl + Shift + M global hotkey, and system tray middle-click quick-clean on Windows. Built the Android client as a Play Protect-compliant 1.24 MiB R8-shrunk APK offering 1-tap App Info force-stop shortcuts without Accessibility Services. Packaged as an NSIS Windows installer (AeroMemory_1.0.1_x64-setup.exe) and a 2048-bit RSA-signed Android APK (aero_memory_android_V1.0.1.apk) under GPL-3.0.",
    results:
      "Reduced idle Windows desktop RAM usage from ~4 GB down to ~1.2 GB on 8 GB systems with negligible self-overhead, and achieved 0 MB idle background RAM on Android via WorkManager with zero network calls or telemetry.",
    github: "https://github.com/nigam-30/aero-memory",
    reports: [
      {
        label: "AeroMemory Project Report",
        filename: "Aero_Memory_Project_Report.pdf",
        githubUrl:
          "https://github.com/nigam-30/aero-memory/blob/main/Aero_Memory_Project_Report.pdf",
        localUrl: "/reports/Aero_Memory_Project_Report.pdf",
      },
    ],
  },
];
