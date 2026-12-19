---
title: NOVA OS
tagline: An independent x86-64 operating system built from scratch — its own kernel, services, formats and a local-first account model. Pre-1.0 and tested in QEMU.
status: In development
category: Operating system
summary: Independent x86-64 OS built from scratch in Rust and assembly, with its own kernel, services, signed apps and Terminal. Pre-1.0, QEMU-tested only; no public download.
order: 2
cover: /images/nova-os/neutral-session.png
gallery:
  - src: /images/nova-os/neutral-session.png
    alt: QEMU/OVMF framebuffer capture of the NOVA OS pre-desktop neutral session showing uptime, Keyboard ready, Pointer ready and Ctrl+Alt+T and Ctrl+Alt+Q shortcuts.
    caption: QEMU/OVMF capture of the neutral pre-desktop session. There is no desktop shell or taskbar; Terminal opens only on request with Ctrl+Alt+T. Captured from a provisional candidate on 18 December 2026. Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/terminal-commands.png
    alt: QEMU/OVMF framebuffer capture of the NOVA Terminal showing the system, memory, processes and uptime commands.
    caption: QEMU/OVMF capture of the native Terminal showing kernel-reported system, memory, process and uptime information over ABI 0x0410. From a clean testing candidate (source 1af5432). Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/terminal-help.png
    alt: QEMU/OVMF framebuffer capture of the Terminal help command listing the ten native NOVA commands.
    caption: QEMU/OVMF capture of the Terminal help command and its ten built-in commands. The command language is NOVA's own and is not POSIX shell script. Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/terminal-startup.png
    alt: QEMU/OVMF framebuffer capture of the NOVA Terminal startup screen with the nova prompt and caret.
    caption: QEMU/OVMF capture of the Terminal startup screen and the nova&gt; prompt with its help hint. Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/boot-normal.png
    alt: QEMU/OVMF framebuffer capture of the completed NOVA OS startup overlay, showing Storage, Display and Input ready, Network and Audio pending, and All required services ready.
    caption: QEMU/OVMF capture of the completed startup overlay on a clean no-storage boot. It truthfully reports No storage device detected, Network and Audio Pending, and All required services ready. This is a pre-desktop startup screen, not an installer or desktop shell. Not physical hardware.
    width: 1024
    height: 768
updated: 2026-12-19
---

> **Status reviewed 19 December 2026.** NOVA OS is a pre-1.0, experimental operating system in active development. It has only ever been tested in **QEMU with OVMF firmware**; no physical hardware validation has run. There is **no public ISO, installer or release to download**, and the syscall ABI is not stable.

## What NOVA OS is

**NOVA OS** is an independent operating system written from scratch: its own UEFI/Limine boot path, kernel, memory management, scheduler, syscall interface, system services, windowing foundation, executable and package formats, native Terminal and command language. It targets **x86-64** only today.

It is ambitious but early. The current pre-desktop foundation can boot in QEMU, load verified signed applications, open a neutral session, run a software compositor with two simultaneous windows, launch several native utilities, write a FAT32 system volume, play audio, and exercise bounded update staging. It is **not a general-purpose operating system**, does not run POSIX, Windows or macOS software, and is not ready for daily use.

The name **NOVA OS** is a working name and can change. The current NOVA mark in the source repository is temporary. The source is public at [github.com/Pandagamerteen08/NOVA-OS-Forge](https://github.com/Pandagamerteen08/NOVA-OS-Forge); this page is an independent summary, with the repository and its latest dated records taking precedence.

### Why it is being developed

NOVA OS exists to build a complete, understandable personal-computing system from the boot chain upward rather than assembling it from another operating system's kernel and user space. The design puts strong weight on four things:

- **Owning the architecture.** The kernel, ABI, services, app formats and tools are NOVA's own, so their boundaries and trade-offs can be chosen deliberately instead of inherited.
- **Local-first control.** A user must be able to create a local account and use their computer without an online identity provider, forced cloud service or account-first setup.
- **Capability-based structure.** Applications are ring-3 processes with private address spaces and explicit handles; they reach storage, display, input and devices through brokered services and the kernel ABI.
- **A realistic path to useful software.** The long-term goal includes a native application suite, proper developer tooling, a documented command language, and carefully bounded compatibility work for important third-party applications.

### Independence from Linux, Windows and macOS

NOVA OS is **not** a Linux distribution, a Unix-like system with a new theme, or a Windows or macOS derivative. It has its own kernel, boot flow, system-call ABI, native executable formats, system services and native applications. It does not use the Linux kernel, POSIX system calls, Win32 APIs, Cocoa or the macOS kernel. It does not currently run binaries or scripts built for those systems.

It may take general design ideas from existing operating systems, as any system project does, but its implementation and interfaces are its own. It **does not claim compatibility** with Linux, Windows or macOS today. Third-party application compatibility is a long-term goal with explicitly bounded approaches; it is not a current feature.

### Platform, licence and ownership

NOVA OS targets **x86-64** with UEFI firmware and the Limine bootloader. Other architectures, including AArch64, are documented as future work only and are explicitly deferred. The kernel and system software are written primarily in **Rust (`no_std`)**, with x86-64 assembly for low-level entry, interrupts, context switching and architecture operations. NOVA-authored software is licensed **GPL-3.0-or-later**; documentation and original artwork are **CC BY 4.0**. Copyright © 2026 Pandagamerteen08. NOVA OS is a separate project from Next Step Studios, which is the public-facing name under which Candler Shaw operates.

## At a glance

| | |
| --- | --- |
| **Project** | NOVA OS (working name; temporary mark) |
| **Status** | In Development — pre-1.0, experimental, not general purpose |
| **Category** | Operating system |
| **CPU architecture** | x86-64 only |
| **Firmware and bootloader** | UEFI · Limine |
| **Kernel language** | Rust, `no_std`, with x86-64 assembly |
| **Kernel shape** | Modular monolithic (provisional), single active CPU |
| **User space** | Ring-3 services and native Rust applications over ABI `0x0410` |
| **Native formats** | `.nexe`, `.nlib`, `.ndrv`, `.npkg` (version 1 containers) |
| **Test platform today** | QEMU with OVMF firmware and a validated QEMU device profile |
| **Physical hardware** | Planned; not yet tested; no supported-hardware list exists |
| **Active work** | Completing the pre-desktop foundation and its validation |
| **Download** | None. There is no verified public ISO, installer or release. |
| **Software licence** | GPL-3.0-or-later |
| **Documentation and artwork** | CC BY 4.0 |
| **Source repository** | [Pandagamerteen08/NOVA-OS-Forge](https://github.com/Pandagamerteen08/NOVA-OS-Forge) |

## Status vocabulary and evidence

The status labels below describe evidence, not optimism. A design document or roadmap entry is not implementation evidence, and a workspace crate is not proof that a subsystem is wired into the running system.

- <span class="nova-status nova-status--verified">Verified</span> — implemented and exercised by host tests and/or QEMU/OVMF acceptance. Unless stated otherwise, this is emulator evidence, not physical-hardware evidence.
- <span class="nova-status nova-status--partial">Partial validation</span> — implemented in source and at least partly tested, but the full end-to-end path or signed runtime path is not verified yet.
- <span class="nova-status nova-status--active">In development</span> — active work where some pieces are verified and others are still being built.
- <span class="nova-status nova-status--approved">Approved design</span> — architecture or decision records accept the work, but no complete implementation exists.
- <span class="nova-status nova-status--planned">Planned</span> — a direction or later milestone, without an approved implementation yet.
- <span class="nova-status nova-status--deferred">Deferred</span> — explicitly postponed in the approved roadmap.

### Current status of major work

| Area | Status | Evidence and boundary |
| --- | --- | --- |
| UEFI + Limine boot chain, framebuffer and ACPI/APIC foundations | <span class="nova-status nova-status--verified">Verified</span> | QEMU/OVMF boots and all seven candidate QEMU tests pass. Physical hardware has not run. |
| Kernel, memory and interrupt foundations | <span class="nova-status nova-status--verified">Verified</span> | Host tests and QEMU tests cover own GDT/TSS/IDT/page tables, 4 KiB frame allocator, locked heap, APIC timer. |
| Processes and single-core scheduler | <span class="nova-status nova-status--verified">Verified</span> | Ring-3 static ELF64 processes, private address spaces, W^X, preemptive scheduling, contained user faults. No SMP or threads. |
| Capability handles and bounded IPC | <span class="nova-status nova-status--verified">Verified</span> | Generation-tagged handles, rights checks, endpoints, one-shot replies, 512-byte copy-through payloads, timeout/cancel/peer death. |
| Software compositor, window protocol and HID input | <span class="nova-status nova-status--verified">Verified</span> | Two simultaneous windows with focus and key/pointer routing; xHCI HID attach, input and re-attach; PS/2 input. No desktop shell or GPU path. |
| Read-only and writable FAT32 storage service | <span class="nova-status nova-status--verified">Verified</span> | GPT/FAT read path verified; writable FAT32 system volume supports setup, settings, accounts, packages and runtime logs in QEMU. Not a native journaling filesystem. |
| Native NovaFS core and backup archive | <span class="nova-status nova-status--partial">Partial validation</span> | Host-tested copy-on-write core, checksums, atomic root switching and versioned backup archive; used by the bounded installer engine. Not the live boot storage service yet. |
| Version 1 formats and signed embedded `.nexe` loading | <span class="nova-status nova-status--verified">Verified</span> | 176-byte signed container header, SHA-256 and Ed25519 verification; reading of embedded signed apps at boot and verified spawns recorded in QEMU. |
| Disk-backed `.nexe` runtime loader | <span class="nova-status nova-status--approved">Approved design</span> | Approved in project decisions; no runtime loader reads `.nexe` files from disk yet. |
| Native utilities: Terminal, Files, Settings, System Monitor, Package Manager, Help | <span class="nova-status nova-status--verified">Verified</span> | All six launch and close in the signed runtime UI scenario with per-component logs. Scope of each is narrow (see below). |
| Runtime logging and rotation | <span class="nova-status nova-status--verified">Verified</span> | JSONL logs under `/system/runtime-logs/<component>/runtime.log`, 128 KiB cap, `.1`–`.3` rotation, reboot persistence and host mirror. |
| Local OS accounts | <span class="nova-status nova-status--partial">Partial validation</span> | Accounts crate/service, local roles, Argon2id hashes, lockout, elevation and local recovery key exist. First-run account creation was not re-verified on the 19 December signed runtime path. |
| First-run setup | <span class="nova-status nova-status--partial">Partial validation</span> | Setup through apply and reboot, owner account and settings persistence were verified in QEMU on 18 December. The signed 19 December path did not re-verify first-run setup UI or account creation. |
| Installer | <span class="nova-status nova-status--partial">Partial validation</span> | Host-testable engine covers GPT, ESP, bounded NovaFS partitions and read-back. The QEMU-facing installer reaches confirmation only; media write, completion and installed-disk boot are not verified. |
| Updates (A/B metadata and staging) | <span class="nova-status nova-status--partial">Partial validation</span> | Bounded staging state machine with SHA-256 checks, boot-attempt/rollback metadata and fault injection. No real Limine boot-entry or kernel switch. |
| Recovery | <span class="nova-status nova-status--partial">Partial validation</span> | Normal-boot recovery service repairs corrupt boot metadata from `/system/recovery/request` while preserving user data in QEMU. No separate recovery boot mode or recovery environment. |
| Networking | <span class="nova-status nova-status--partial">Partial validation</span> | VirtIO-net link, DHCP lease, ARP and ICMP reply verified in QEMU. UDP and TCP echo checks time out under QEMU user-mode networking; full stack is not validated. |
| Audio output | <span class="nova-status nova-status--verified">Verified</span> | Intel HDA initialised in QEMU; startup chime is off by default; opt-in playback logged `frames=480000`. Audible playback on physical hardware has not been tested. |
| Runtime package install, remove, update and rollback | <span class="nova-status nova-status--approved">Approved design</span> | Host-side staging logic exists in the packages crate, but the runtime package service loads metadata only and rejects payload mutations with `STATUS_NOT_SUPPORTED`. |
| Installer media, separate recovery environment and kernel-switching updates | <span class="nova-status nova-status--approved">Approved design</span> | Approved in the pre-desktop plan and decisions; not implemented end to end. |
| Desktop shell and full desktop environment | <span class="nova-status nova-status--planned">Planned</span> | Software compositor and windows exist, but no taskbar, launcher, workspaces or shell; the desktop architecture interview has not started. |
| General driver model, device manager and `.ndrv` loading | <span class="nova-status nova-status--approved">Approved design</span> | Accepted architecture; current devices are specific built-in QEMU-tested drivers, not a general driver framework. |
| Third-party application compatibility | <span class="nova-status nova-status--deferred">Deferred</span> | Planning document only; no foreign application or file-format support is implemented. |
| General-purpose NOVA programming language | <span class="nova-status nova-status--planned">Planned</span> | Only the Terminal command language exists. No general-purpose NOVA language, compiler, or `.nova` source type is defined. |
| Physical-hardware validation | <span class="nova-status nova-status--planned">Planned</span> | Every physical test remains to be done. The planned development target has not been tested. |
| GPU acceleration, SMP, suspend/hibernate, ARM64 | <span class="nova-status nova-status--deferred">Deferred</span> | Explicitly outside the current milestone; see the hardware table and roadmap below. |

## Architecture

NOVA OS separates mechanisms from policy. The **kernel (ring 0)** owns privileged CPU state, page tables, physical memory, scheduling, the syscall gate and the capability/IPC machinery. **Trusted system services (ring 3)** hold narrow capabilities granted by the service manager and own policy-heavy functions such as storage, display composition, audio, networking, settings, accounts, logging, recovery and package metadata. **Native applications (ring 3)** are unprivileged processes that request service endpoints and submit commands or read-only data requests through the bounded ABI. **Native packages** are signed containers that carry applications, metadata and hashes; at present built-in apps are embedded in the kernel image after signing, not loaded from disk at runtime.

<figure class="nova-figure nova-figure--diagram">
  <div class="nova-diagram-scroll" tabindex="0" role="region" aria-label="Scrollable conceptual diagram: current NOVA OS architecture">
    <img src="/images/nova-os/nova-architecture.svg" alt="Conceptual diagram of the current NOVA OS architecture: six ring-3 applications, trusted ring-3 services, syscall ABI 0x0410, the ring-0 kernel and QEMU hardware." width="1200" height="760" loading="eager" decoding="async">
  </div>
  <figcaption><span class="figure-label">Conceptual diagram</span> Current QEMU-verified pre-desktop architecture. This is original explanatory artwork, not a NOVA OS screenshot. Only implemented and partially validated paths are drawn; planned desktop, GPU, live NovaFS and compatibility layers are not shown. On a narrow screen, scroll inside the frame or <a href="/images/nova-os/nova-architecture.svg">open the full-size diagram</a>.</figcaption>
</figure>

### Kernel and user-space design

The kernel is a **modular monolithic** Rust `no_std` kernel with x86-64 assembly, a provisional shape rather than a final microkernel claim. It owns the GDT, TSS, IDT, page tables, physical frame allocator, a locked **1 MiB bootstrap heap** with guard pages, interrupt controllers and timer, the scheduler, process table, capability tables and IPC. It also contains the low-level drivers and trusted display/input mechanisms needed by the current QEMU profile.

User space runs at **ring 3** with a private address space per process, **W^X** mappings, a **64 MiB user window at `0x6000000000`** and a 16 KiB user stack (32 KiB for the trusted storage service). Programs are static, non-relocating ELF64 images wrapped in signed `.nexe` containers. Native built-in services and applications are built as Rust ring-3 binaries. Ordinary applications cannot read raw block devices, touch device registers or write the framebuffer directly.

**Implemented and verified today:** boot entry, kernel memory and interrupt foundations, preemptive single-core scheduling, private address spaces, syscall pointer validation, ring-3 services, capability handles, bounded IPC, user-fault containment and trusted display/input mechanisms. **Not implemented:** SMP, general threads, POSIX signals, kernel preemption isolation (KPTI), demand paging, copy-on-write process memory, an IOMMU, a general virtual filesystem, and a disk-backed ELF loader. Ring-0 faults remain fatal by design.

### Processes, memory and scheduling

The scheduler is **preemptive on a single active CPU**, with Ready, Running, Blocked and Sleeping states and a bounded process table. `SYS_SPAWN` creates a child from a user-supplied static ELF64 image up to 16 KiB in the current ABI; `SYS_WAIT` and `SYS_WAIT_TRY` reap children. Parent exit or a contained user fault cleans up live descendants. A contained **user** fault is recorded and ends the faulting process; a ring-0 fault is not recoverable.

Physical memory is managed in **4 KiB frames** with a bitmap sized for up to **64 GiB**. The kernel uses its own page tables after boot, maintains protected kernel mappings and applies NX/W^X permissions. Memory information exposed to applications is aggregate kernel data only: no kernel pointers are returned. There is no swap, demand paging, transparent huge pages, NUMA handling or memory encryption. The bootstrap heap is fixed at 1 MiB rather than a growable kernel allocator.

### Capabilities, IPC and security boundaries

Each process has a fixed table of **32 generation-tagged capability handles**. Handles name typed objects with explicit rights; stale generations are rejected. Only endpoints can be transferred over IPC, and transferred rights can only stay the same or shrink, never grow. Endpoint and reply tables are bounded. IPC is synchronous and copy-through, with a maximum **512-byte payload** and up to **four transferred handles**; replies use one-shot reply handles and support timeout, cancellation and peer-death handling. Bounded **shared-memory surface objects** exist specifically for the display path; there is no general shared-memory IPC facility yet.

The security boundary is enforced in the kernel and capability tables, not merely described in documentation. Applications cannot access raw storage or devices; trusted services receive only the capabilities the kernel launch path grants them. The current architecture gives these guarantees, but still lacks several protections people expect from a mature desktop OS: there is no IOMMU enforcement, no KPTI, no per-app user permission prompts or network firewall in the running system, no TPM sealing, no Secure Boot, and no general sandbox policy UI.

<details class="nova-details">
<summary>Technical detail: the syscall surface and what is exposed</summary>
<p>ABI <code>0x0410</code> is under active development and is not stable. It defines numbered calls 0–47, with a common record version of 1 and typed status codes. Calls cover:</p>
<ul>
<li><strong>Basic and process control:</strong> ping, add, version, exit, getpid, yield, spawn, wait, wait-try, getppid.</li>
<li><strong>Display, surfaces and input:</strong> full-screen surface info/present, shared-surface create/info/map/unmap, surface present, key read, input poll and input status.</li>
<li><strong>Read-only kernel information:</strong> system, memory, process and uptime records, plus device listing.</li>
<li><strong>Capabilities, IPC and services:</strong> handle close/info, endpoint create, IPC send/receive/reply/call/cancel, service start.</li>
<li><strong>Storage and power:</strong> block info/read/write/flush, signed <code>.nexe</code> spawn, ACPI power query/shutdown/restart.</li>
<li><strong>Devices and assets:</strong> audio info/write, network info/tx/rx, asset info/read, random.</li>
</ul>
<p>Every user pointer, length, handle generation, object type and right is checked at the boundary. Some calls are deliberately narrow: for example, the audio and network calls expose bounded service interfaces, not raw device access. A call being listed here does not mean the subsystem behind it is complete; see the status table.</p>
</details>

### Native formats and software trust

NOVA defines four version 1 signed container formats. All share a **176-byte header** containing magic, format version, payload kind, flags, minimum and maximum ABI, key ID, manifest and payload lengths, SHA-256 metadata and payload hashes, and an Ed25519 signature. The `.nexe` manifest is capped at 32 KiB and payload at 8 MiB. The `.npkg` archive is deterministic, capped at 64 entries of at most 8 MiB, with sanitised paths and no install scripts.

- **`.nexe`** — a signed wrapper around a strict static, non-relocating ELF64 executable, used for built-in apps and services.
- **`.nlib`** — a signed static library container for development-time linking. NOVA does not have a dynamic shared-library loader.
- **`.ndrv`** — a signed driver package format reserved for the approved trusted device manager; loading `.ndrv` is not implemented yet.
- **`.npkg`** — a signed package archive with metadata and hashes. Runtime install, remove, update and rollback are not supported yet.

<figure class="nova-figure nova-figure--diagram">
  <div class="nova-diagram-scroll" tabindex="0" role="region" aria-label="Scrollable conceptual diagram: native formats and trust chain">
    <img src="/images/nova-os/nova-native-formats.svg" alt="Conceptual diagram of the NOVA OS native format trust chain: build output, nova-devtools, version 1 container with 176-byte header, verification, and the four formats .nexe, .nlib, .ndrv and .npkg." width="1200" height="760" loading="eager" decoding="async">
  </div>
  <figcaption><span class="figure-label">Conceptual diagram</span> How build outputs become signed version 1 containers and what is verified today. Dotted boundaries mark approved paths that are not enforced at runtime yet. This is explanatory artwork, not a screenshot. On a narrow screen, scroll inside the frame or <a href="/images/nova-os/nova-native-formats.svg">open the full-size diagram</a>.</figcaption>
</figure>

**What is actually verified:** the host format crates and `nova-devtools` implement the containers and signing rules. At boot, the kernel verifies embedded signed `.nexe` containers — Ed25519 signature, key purpose, metadata, lengths and payload hash — and the runtime acceptance logs show verified spawns for `startup.nexe`, `terminal.nexe`, `files.nexe`, `settings.nexe`, `system-monitor.nexe`, `package-manager.nexe`, `help.nexe` and `window-test.nexe`. The boot self-test rejects signature tampering, missing signatures, metadata tampering, payload tampering, truncation and invalid key purpose.

**What is not true yet:** the kernel has **no runtime disk-backed `.nexe` loader**; apps are built from signed packaging output and embedded into the kernel image at build time. `setup.nexe` and `installer.nexe` are embedded and signature-validated at build, but their signed runtime spawns and full flows are not verified. The runtime package service only loads metadata and rejects mutations with `STATUS_NOT_SUPPORTED`, even though host-side staging logic exists in the packages crate. Production signing is designed to use an owner-controlled offline root CA; the repository currently contains only a development/test trust record and no production private key.

### Storage and filesystem architecture

Storage follows a service boundary. The kernel provides bounded block read, write and flush syscalls. A trusted ring-3 **storage service** owns GPT parsing, FAT mounts, directory and file handles, path resolution, and the bounded 4 KiB IPC protocol. Applications ask the storage service for volume information, directory listings, file reads and bounded text previews; they never receive raw block-device access. On ordinary boot the trusted service receives the writable block capability, and the service decides which volumes are exposed to clients.

**Verified in QEMU today:** GPT validation, FAT12/FAT16/FAT32 read parsing, directories, long filenames, absolute path resolution and bounded reads. The runtime system volume is writable FAT32; the 18–19 December QEMU work verified writes used for first-run setup, settings, accounts, packages and runtime logs. FAT32 remains the bootstrap volume for now and carries no equivalent of the approved native filesystem's transactional guarantees.

**Native NovaFS (approved direction, partial implementation):** `crates/filesystem/src/novafs.rs` implements a native copy-on-write filesystem core with dual checksummed superblocks, atomic root switching, permissions without a UID-0 bypass, read-only mounting on corruption and subtree usage accounting. A versioned checksummed backup archive exists in `backup.rs`, and the unified namespace policy defines `/system`, `/users/<name>`, `/apps`, `/settings`, `/temp` and `/volumes/<label>`. The installer engine formats and verifies bounded **16 MiB NovaFS volumes** (with a 128 KiB file limit in that model) in host tests. This core is **not yet the normal boot storage service**, and there is no general VFS or live native NovaFS system volume.

**Approved but not implemented for storage:** native NovaFS for system and user data, FAT32 limited to ESP and validated removable media with FAT12/16 read-only, permissions and per-user data separation in the live runtime, optional system/user encryption with a local recovery key shown once, disk-full reserve, transactional backup/restore UI, and a 4 KiB streaming file-transfer protocol. The old project documents that still call storage simply "read-only" are behind the current runtime evidence and do not describe the writable FAT32 path.

### Graphics, windows and input

The graphical foundation is real but deliberately pre-desktop. A trusted ring-3 **display, compositor and window-manager service** (`services/display`, `crates/compositor`, `crates/ui`) sits over the firmware framebuffer. It implements a software 2D compositor, a versioned window protocol with up to **four windows**, damage tracking, double-buffered shared-memory surfaces, click-to-focus, window decorations, resize and close. Applications render into offscreen buffers and commit surfaces; they do not draw to the framebuffer directly.

In the 19 December 2026 runtime acceptance, the window scenario opened two simultaneous windows, committed initial frames, verified focus gained and lost, routed keyboard and pointer events to both windows, and closed cleanly back to the neutral session. The neutral session itself is not a desktop shell: it has no taskbar, launcher, start menu or workspaces, and Terminal opens only on request.

**Not implemented:** GPU acceleration (Vulkan, OpenGL, OpenCL or vendor drivers), multi-display support, a full desktop shell, a final desktop theme, the approved accessibility and localisation layer (screen-reader semantic tree, text/interface scaling beyond current settings, semantic UI layer), notification centre and clipboard service, and a desktop architecture interview. Secure Boot and TPM presence reporting are also not implemented. The approved graphics decision describes these as later work, not current features.

### Input, networking, audio and hardware support

**Input** is verified in QEMU for a PS/2 keyboard and mouse, and for USB HID keyboard and mouse through an xHCI-first stack. The USB acceptance scenario covers attach, key presses, pointer events, disconnect and re-attach. Keyboard shortcuts are handled by the trusted input/display path: **Ctrl+Alt+T** opens Terminal in the neutral session, and **Ctrl+Alt+Q** closes Terminal or requests window close.

**Audio** is provided by a trusted ring-3 audio service over an Intel HDA driver on the QEMU `ich9-intel-hda` device. Startup chime is **off by default**. When `/system/startup-sound` is enabled on a disposable FAT disk, QEMU logged `frames=480000` and a non-zero stereo PCM16 capture on the host WAV backend. Audible playback on physical hardware has not been tested. The approved mixer, per-app volume, capture permission and broader device policy are not complete.

**Networking** is partial. The trusted ring-3 network service works over VirtIO-net in QEMU for link-up, DHCP lease, ARP and ICMP reply, then reports ready. The UDP and TCP echo self-tests time out under QEMU user-mode networking, so the network scenario is explicitly **partial**. The approved design calls for a fuller IPv4/IPv6 stack, DNS, per-interface profiles, mDNS and per-app network permissions; those are not validated yet.

<details class="nova-details">
<summary>Hardware and driver strategy, and what is supported</summary>
<ul>
<li><strong>Strategy:</strong> a broad x86-64 UEFI PC profile with per-device, per-model validation — never a universal-support claim. QEMU/OVMF is the milestone gate. Physical support is claimed only after owner-run tests on a named configuration. The approved minimum profile is 512 MiB RAM, 2 GiB recommended, with one active CPU.</li>
<li><strong>Verified QEMU device classes:</strong> UEFI/OVMF and Limine, firmware framebuffer at 1024×768 XRGB8888, ACPI discovery (RSDP, XSDT, MADT), local/I/O APIC and 100 Hz timer, PCI/PCIe ECAM, PS/2 keyboard and mouse, xHCI USB HID keyboard/mouse with re-attach, ATA PIO read/write/flush, Intel HDA audio output, VirtIO-net link/DHCP/ARP/ICMP, and the QEMU test-only <code>edu</code> device with MSI/DMA.</li>
<li><strong>Approved but not verified:</strong> trusted ring-3 device manager with a general device tree and lifecycle, signed <code>.ndrv</code> driver loading, AHCI SATA and NVMe storage, Intel e1000e/82574 NICs, ACPI battery/AC/thermal reporting, and hot-plug/fault-containment policy. Firmware-assigned PCI BARs are inherited and preserved; BAR reassignment is deferred.</li>
<li><strong>Deferred:</strong> Wi-Fi, Bluetooth, USB mass storage/audio/network, vendor GPU drivers and acceleration, SMP, suspend/hibernate, frequency scaling, TPM sealing, IOMMU enforcement, Secure Boot signing, and any non-x86-64 architecture. GPU direction is vendor-neutral NVIDIA research only; there is no GPU driver code.</li>
<li><strong>Physical target:</strong> the planned development machine is a Lenovo LOQ 15ARP9 with Ryzen 7 7435HS and RTX 4060, but NOVA OS has not run on it. There is no supported physical-hardware list.</li>
</ul>
</details>

## NOVA Terminal and the NOVA command language

The Terminal is a native **ring-3 NOVA application**, not a kernel command interpreter. It uses a `no_std`, allocation-free command core, renders a 128×48 text grid with the Spleen 8×16 font, and submits bounded rectangles through the display path. In the current neutral session it is never opened automatically: **Ctrl+Alt+T** launches it and **Ctrl+Alt+Q** closes it. The older screenshots on this page show it full-screen before the neutral-session change; the current source and runtime record are the reference.

Ten built-in commands exist and are verified in QEMU:

`about` · `clear` · `echo` · `help` · `history` · `memory` · `processes` · `system` · `uptime` · `version`

The command language is NOVA's **own small command language**, not POSIX shell script and not a general-purpose programming language. Its parser is deliberately bounded:

- A command line is whitespace-separated tokens, with a maximum of **256 bytes** per command, **16 tokens** and **64 bytes** per token.
- Single quotes make their contents literal. Double quotes recognise `\"`, `\\` and `\n` escapes. A backslash escapes the next character outside quotes.
- The Terminal keeps a **32-entry** command history and a **256-line** scrollback ring, with line editing and command completion.
- There are **no pipes, redirection, variables, globbing, background jobs, scripting constructs or external command loading**. Errors are reported as bounded text.
- Commands such as `system`, `memory`, `processes` and `uptime` read kernel information; others are local to the Terminal session. `date`, `reboot` and `shutdown` are deferred commands and are not implemented.

The approved direction (decision P-02) is to extend this same NOVA command language later with service-backed commands for applications, services, storage, networking, power, date/time and permissions — still without turning it into a POSIX shell. That extension is **approved design, not implemented**.

### Language tooling and GitHub language recognition

NOVA does **not** currently have a general-purpose programming language, a NOVA compiler, a grammar or source-file extension such as `.nova`. Do not confuse the Terminal command language with one, and do not expect GitHub to report a "NOVA" language yet.

What the repository really contains is a classification policy for the languages the project actually uses. `.gitattributes` records GitHub Linguist overrides for Rust, Assembly, optional C/C++, PowerShell, Batchfile, Shell, Makefile, Linker Script, TOML/JSON/YAML (marked non-detectable or generated where appropriate) and other real file types, and it excludes the vendored Limine C/Makefile sources. `core/test_language_classification.py` enforces those rules, and the language badge (`assets/badges/generated/languages.svg`) is refreshed from GitHub's API. That is repository-wide language statistics, not evidence of a custom NOVA language.

The long-term integration path is documented honestly:

- **Terminal:** the command language exists now and is planned to grow service-backed commands.
- **Official NOVA applications and developer tools:** they may expose commands, scripting hooks or extensions in future, but no app scripting API or extension format is defined or supported today.
- **Documentation and examples:** future language docs would need real syntax, commands, limits and reference examples; today the Terminal help and repository docs are the only reference.
- **GitHub Linguist:** proper NOVA-specific recognition, extensions and classification should be added only after real NOVA source files, a defined language and a tested classification policy exist. Inventing an extension or language-detection configuration now would be fabricated.

## Accounts, privacy and offline use

**NOVA OS must not require users to sign into an online account to use their computer.** A local operating-system account is the baseline. The project explicitly rejects an account-first setup in the style of Windows' increasingly restrictive Microsoft-account flow. There is no online identity provider integration, no mandatory cloud account, no automatic cloud sync, no hidden telemetry upload and no requirement to connect Discord, Google, Microsoft or any other external account to reach a local session.

<figure class="nova-figure nova-figure--diagram">
  <div class="nova-diagram-scroll" tabindex="0" role="region" aria-label="Scrollable conceptual diagram: accounts and privacy boundaries">
    <img src="/images/nova-os/nova-account-boundaries.svg" alt="Conceptual policy diagram showing local OS accounts and local data inside the computer, with optional app accounts, third-party services and optional sync beyond a dashed network boundary." width="1200" height="740" loading="eager" decoding="async">
  </div>
  <figcaption><span class="figure-label">Conceptual diagram</span> The approved account and privacy boundaries. The left side is the baseline; the dashed right side is optional and not provided by NOVA OS today. This is explanatory artwork, not a screenshot or a claim that every enforcement layer exists. On a narrow screen, scroll inside the frame or <a href="/images/nova-os/nova-account-boundaries.svg">open the full-size diagram</a>.</figcaption>
</figure>

The four concepts are deliberately separate:

| Concept | What it means in NOVA OS | Current status |
| --- | --- | --- |
| **Local operating-system account** | The account used to sign in to the computer itself. NOVA's accounts service implements Owner, Admin, Standard and Guest roles, Argon2id PHC password/PIN hashing, lockout, explicit elevation and a local recovery key stored locally (not cloud escrowed). No network is needed to authenticate. | <span class="nova-status nova-status--partial">Partial validation</span> — service and records exist; setup persistence was verified in QEMU on 18 December, but first-run account creation was not re-verified on the signed path on 19 December. |
| **Optional online account for an application** | An account that one individual app may need for its own service. It is optional at OS level, owned by that app or provider, and not required to reach the desktop or use local files. | <span class="nova-status nova-status--approved">Approved design</span> — no app account system is provided by NOVA OS; no provider is integrated. |
| **Optional third-party service** | External services or applications a user might choose to use, such as Discord, Spotify or Steam. Using NOVA OS does not require any of them. | <span class="nova-status nova-status--deferred">Deferred</span> — compatibility is a long-term goal only; no integration exists. |
| **Optional synchronisation** | Any future feature that copies data between devices or a cloud service. It would have to be explicit, separate and user-controlled. | <span class="nova-status nova-status--planned">Planned</span> — not implemented; no automatic cloud sync exists. |

**Do not read this as a promise that every future application works offline.** A browser, a streaming app, a multiplayer game or a collaborative service may require its own network connection or account. NOVA's principle is that the operating system itself must not force an online identity or hidden connection on the user, and that apps needing connectivity should be clear about it.

The approved privacy policy (decisions D-030–D-037, D-102, J-01 and J-02) goes further than the current implementation: telemetry off by default, local diagnostics off by default with bounded retention and no automatic upload, local crash capture with explicit redacted export, per-app permissions denied by default for sensitive access and revocable, network denied by default per app, no unsolicited inbound connections, local audit trail without secret contents, a visible recovery key shown once, and a guest account with temporary data separated from other users. **Only part of that enforcement exists today.** The accounts service and local records exist; a full permission UI, firewall, diagnostics/telemetry service, encryption and audit UI do not.

## Native applications that exist today

All applications below are real ring-3 NOVA applications that launched and closed in the 19 December 2026 signed runtime UI scenario, with per-component logs. They are narrow pre-desktop utilities, not finished desktop products.

| Application | Status | What it actually does now |
| --- | --- | --- |
| **NOVA Terminal** | <span class="nova-status nova-status--verified">Verified</span> | Ten built-in commands; system/memory/process/uptime data from the kernel; line editing, completion, 32-entry history, 256-line scrollback. |
| **NOVA Files** | <span class="nova-status nova-status--verified">Verified</span> | Lists the root directory of the first mounted storage volume through the storage service, shows real file/directory metadata and opens selected files for a bounded text preview. It reports unavailable storage truthfully rather than inventing entries. |
| **NOVA Settings** | <span class="nova-status nova-status--verified">Verified</span> | Changes only four persisted settings: startup sound, display theme, text scale and runtime log verbosity. Changing verbosity to Debug and persisting it across reboot was verified. |
| **NOVA System Monitor** | <span class="nova-status nova-status--verified">Verified</span> | Shows real kernel-provided system, memory, process, uptime and device information. It does not invent CPU percentages or temperatures. |
| **NOVA Package Manager** | <span class="nova-status nova-status--verified">Verified</span> | Connects to the trusted package service and displays installed package metadata/list through a bounded protocol. It cannot install, update or remove packages yet. |
| **NOVA Help** | <span class="nova-status nova-status--verified">Verified</span> | Offline pre-desktop help window showing real shortcuts and current milestone limits (Ctrl+Alt+T, Ctrl+Alt+Q). |
| **First-run setup and installer** | <span class="nova-status nova-status--partial">Partial validation</span> | Separate ring-3 services/executables, not finished desktop apps. See the installer section below for what is and is not verified. |

Other pieces visible in the running system include the **startup overlay** (the completed frame is in the gallery above), the **neutral session** holding the mark, uptime and shortcut help, and the **window test** app used to exercise two-window compositing.

## Planned official NOVA application ecosystem

The following are **proposed product names and concepts** for the planned official NOVA application suite, not existing applications. Under the project decisions, official applications use their own names, a mandatory `NOVA` prefix is not required, and all names remain provisional. Some names overlap with the narrow pre-desktop utilities that exist today; the full products described here do not exist yet.

### System and administration

| Proposed name | Intended function | Integration and current state |
| --- | --- | --- |
| **NOVA Files** | Full file manager: volumes and mounts, directory navigation, copy/move/rename, previews, search, metadata, permissions and removable-media handling. | Proposed full version. A narrow pre-desktop file browser exists (see above). It would continue to use the storage service and handles, never raw block access. |
| **NOVA Task Manager** | Process and service view with process tree, start time, state, memory and resource use, plus safe user actions such as closing or restarting an app where permitted. | Proposed; not implemented. Distinct from System Monitor: Task Manager is action-oriented and focused on processes/services. Needs richer accounting and permissioned control APIs. |
| **NOVA Storage Manager** | Inspect, partition, format, mount, check and manage storage devices with explicit confirmation, health information where hardware supports it, and clear warnings about data loss. | Proposed; not implemented. Needs the trusted device manager, complete storage service and native filesystem. |
| **NOVA Disk Analyzer** | Show where disk space goes by folder and file type, large files, growth and cleanup candidates with previews before deletion. | Proposed; not implemented. Read-only analysis over a restricted storage API; cleanup must be explicit. |
| **NOVA Settings** | Central settings for accounts, appearance, display, input, network, audio, apps, permissions, privacy, updates and recovery. | Proposed full version. The current Settings app has only four settings. Integration is through the typed settings service and per-subsystem services. |
| **NOVA System Monitor** | Live view of real kernel-reported resources and devices: memory, uptime, processes, device availability and counters, with honest unavailable states. | Proposed full version. Current pre-desktop version shows real kernel data without invented CPU or temperature values. |
| **NOVA Performance Center** | Longer-term performance dashboard for startup impact, resource usage and safe tuning, built on measured data rather than guesswork. | Proposed; not implemented. Requires real instrumentation and clear distinctions between observations and changes. |
| **NOVA Network Manager** | Interface list and connection status, DHCP/static configuration, DNS, per-interface profiles, diagnostics and per-app network permissions once supported. | Proposed; not implemented. Needs the completed network service and permission enforcement. |
| **NOVA Audio Center** | Output/input device selection, per-app and master mixer, mute, routing and permissioned capture with an indicator. | Proposed; not implemented. Needs audio service routing, capture validation and permissions. |
| **NOVA Backup and Recovery** | User-facing backups and restores with versioned checksummed archives, restore previews, local backup targets and recovery media creation; local-first and explicit about external or optional destinations. | Proposed; not implemented as an app. Host-tested archive/NovaFS logic exists; there is no full backup app or recovery environment yet. |
| **NOVA App Center** | Signed-package catalogue and manager: inspect publisher, permissions and dependencies, install/update/rollback from trusted sources, and install local packages with clear warnings. | Proposed; not implemented. Depends on runtime package transactions, trust-store management and an update/repository design. |

### Productivity, creation and help

| Proposed name | Intended function | Integration and current state |
| --- | --- | --- |
| **NOVA Text** | A lightweight, fast tabbed text editor inspired by Notepad++, with syntax highlighting, encodings, line endings, search/replace and large-file care. | Proposed; not implemented. Native app over files opened through the storage service; no telemetry. |
| **NOVA Notes** | Local-first Markdown knowledge base inspired by Obsidian's linking model: notes folder, backlinks, tags, graph/list views and search. | Proposed; not implemented. Local files remain the source of truth; no mandatory sync or account. |
| **NOVA Code** | Native code editor and developer workspace inspired by VS Code and RS Code: editing, language services, project tree, integrated Terminal, diagnostics and extensibility where practical. | Proposed; not implemented. A native NOVA application, not a claim that VS Code extensions or Electron will run unchanged. Editor tooling and extension rules are future work. |
| **NOVA Archive Manager** | Browse, create and extract common archive formats, with path sanitisation, previews and safe overwrite prompts. | Proposed; not implemented. Must run behind restricted services and must not allow archive path traversal; format support will depend on reviewed libraries. |
| **NOVA Screenshot and screen recording** | Capture the screen, a window or a region for screenshots and recordings, with visible capture indication and permission checks. | Proposed; not implemented. Must be brokered by the compositor; no hidden capture path. |
| **NOVA Browser** | A modern web browser direction. The approved exploratory direction is Chromium-first behind an abstraction, with sandboxing, permissions and privacy controls treated as core requirements. | Proposed; not implemented. A browser is one of the largest possible NOVA projects and depends on graphics, networking, sandboxing and ongoing security maintenance. |
| **NOVA Media** | Local audio and video playback, library browsing and playlists, with codec licensing handled explicitly. | Proposed; not implemented. Needs audio service, graphics path and codec choices that respect third-party rights. |
| **NOVA Help** | Offline documentation, keyboard shortcut reference, task guides and version-aware troubleshooting. | Proposed full version. The current pre-desktop Help window exists and shows offline shortcuts; the documentation product is not built. |

### Application design principles

The intended applications follow shared rules:

- Be **native NOVA applications wherever practical**, using the system's own services and formats rather than shipping another OS or runtime inside each app.
- Use **Rust as the primary implementation language** wherever practical, with a `no_std` core where that keeps shared logic testable.
- Use C, C++, assembly, TypeScript, JavaScript, Python, HTML or another technology **only when technically justified**, with the dependency and risk recorded.
- Integrate with NOVA's **security, capabilities, IPC, storage, windowing and application lifecycle**; no app gets raw hardware or bypasses permissions for convenience.
- Follow a **consistent NOVA design language** built on shared UI, accessibility and localisation layers as they become available.
- **Avoid unnecessary dependencies**, keep the dependency surface reviewable, and do not bundle a second browser engine or runtime just to draw a text box.
- Respect **local user data and privacy**: local by default, no hidden uploads, explicit network and capture permissions, no dark-pattern account requirements.
- Be **modular and maintainable**, with bounded IPC protocols and testable cores, and support future extensions or plugins only through a defined, permissioned model.
- Do **not** rewrite every existing application merely for the sake of rewriting it. The goal is excellent applications that fit NOVA, not churn.

## Third-party application compatibility

**No third-party application compatibility exists today.** The project's `FUTURE-DIRECTIONS.md` is a planning document only; no foreign application, Windows PE executable, ELF binary, Java program or file format runs on NOVA OS today. There are no official partnerships, endorsements or permission to redistribute proprietary software, and none is implied by naming an application below.

The long-term compatibility strategy separates four different routes:

1. **Native NOVA applications** — written for NOVA and its ABI (for example the planned NOVA Code and NOVA Browser direction). Native is preferred where it gives a better, safer result, but it is not the same as running an existing third-party app.
2. **Official third-party applications through a supported compatibility environment** — running legitimate installs of existing apps with a bounded runtime/ABI layer. Research candidates run roughly from WebAssembly/bounded runtimes, through ELF loading and Java/Python runtimes, to a Windows PE loader with selected user-mode APIs and limited Windows DLL support. None of these loaders is implemented.
3. **Web applications** — running in a future NOVA Browser or a compatible web runtime. That depends on the browser, networking, compositor and sandboxing work; many services also have web versions, but NOVA does not claim they work.
4. **Dedicated ports or deep integrations** — a vendor or project explicitly ports or integrates its app with NOVA. This requires source availability, licensing and work by or with the rights holder; it cannot be assumed.

### Compatibility goals under consideration

| Target | Long-term goal | Prerequisites and honesty about status |
| --- | --- | --- |
| **Discord** | Either the official desktop client through a compatibility environment, or the web client in NOVA Browser, with voice/audio later. A native third-party-like client is not planned as a replacement. | Not supported. Needs networking, audio, WebRTC/media stack, browser or compatibility runtime, notifications and security sandboxing. No partnership exists. |
| **Spotify** | Official desktop client through a compatibility environment, or the web player in NOVA Browser. | Not supported. Needs audio output, media/codec stack, networking, media keys integration and DRM handling where required. No partnership exists. |
| **Minecraft Java Edition** | Support **legitimate Minecraft Java installations**: launch/authentication via the user's own account, a Java runtime, graphics, audio, networking and mod loaders. This is a more useful goal than recreating the game. | Not supported. Needs a Java runtime, OpenGL-capable graphics (a GPU or software GL path is still missing), input, networking, launcher integration and mod-loader compatibility. NOVA has no implementation of these pieces yet. |
| **Minecraft Bedrock Edition** | Run legitimate Bedrock builds through an appropriate compatibility environment where technically and legally possible. | Not supported. Bedrock's platform dependencies, graphics and input requirements are major prerequisites; there is no commitment that it will be achievable. |
| **CurseForge** | Treat CurseForge as an **ecosystem requirement**, not just an app icon: modpack archives, Java runtime selection, mod loaders, file paths/permissions and launcher/app integration. | Not supported. Needs the Minecraft Java prerequisites plus archive handling, a package-management model that respects third-party licences, and careful sandboxing. No partnership or redistribution rights exist. |
| **Steam** | Run the official Steam client through a compatibility environment and launch supported games. | Not supported. Needs graphics acceleration, audio, networking, browser/CEF components, DRM/anti-cheat discussions and storage integration. Many games may never be compatible. |
| **VS Code** | Use the web build through a browser or, later, the desktop build through a compatibility environment. Native NOVA Code is a separate native product. | Not supported. Electron/Chromium dependencies, Node.js runtime, extensions, GPU rendering and sandboxing are substantial work. |
| **RS Code** | Same class of goal as VS Code: web/browser route or compatibility environment for an existing build; a native NOVA Code is not a drop-in clone. | Not supported. No claim of affiliation, compatibility or permission from RS Code. |
| **Other productivity, development, communication and gaming apps** | Evaluate by user need, licence and architectural fit once runtimes and sandboxing exist. | Not supported. No general promise; anti-cheat, kernel drivers, DRM and proprietary codecs may make some apps permanently out of scope or require rights-holder cooperation. |

### What compatibility work realistically requires

The planning document lists prerequisites that must be built first: a robust process model and isolated address spaces, a versioned syscall and loader boundary, a real filesystem/VFS, graphics and input, audio and networking, permission and sandbox enforcement, and a test corpus that proves real apps behave. Supporting Minecraft's legitimate installation, authentication, Java runtime, graphics, audio, networking and mod loaders — and supporting CurseForge modpacks as an ecosystem — is a more concrete and honest goal than promising to recreate Minecraft. NOVA OS will not bypass DRM, anti-cheat or licensing to reach compatibility.

## Installer, first-run setup, updates and recovery

These areas exist in source and have real QEMU evidence, but **none is end-to-end complete**. There is no public installer image or release.

| Component | Status | What is verified, and what is not |
| --- | --- | --- |
| **First-run setup service** | <span class="nova-status nova-status--partial">Partial validation</span> | QEMU run on 18 December verified setup through apply and reboot, including owner account, settings and setup-complete persistence on a writable FAT32 disk. The 19 December signed runtime path did **not** re-verify the first-run setup UI or account creation, because the test fixtures carried the setup-complete marker. |
| **Installer service and engine** | <span class="nova-status nova-status--partial">Partial validation</span> | `crates/installer` models partition planning, GPT, ESP, bounded NovaFS volumes, streaming writes and read-back verification in host tests. The ring-3 installer service and `installer.nexe` are embedded and build-validated, but QEMU testing reaches confirmation only. Media writing, install completion, installed-disk boot and application selection are **not verified**. |
| **Update service** | <span class="nova-status nova-status--partial">Partial validation</span> | A/B metadata and staging state machine only: SHA-256 checks, at most 8 files × 16 KiB, healthy slot-B staging, candidate-failure rollback to slot A, interrupted-staging retry and user-data preservation. **No real Limine boot-entry or kernel switch occurs.** |
| **Recovery service** | <span class="nova-status nova-status--partial">Partial validation</span> | A normal-boot service consumes `/system/recovery/request` and repairs corrupt boot metadata while preserving user data; verified in QEMU. There is **no separate recovery boot mode or recovery environment**. |
| **Runtime logging** | <span class="nova-status nova-status--verified">Verified</span> | Four-boot QEMU scenario: JSONL logs in `/system/runtime-logs/<component>/runtime.log`, 128 KiB cap, rotation keeping `.1`–`.3`, reboot persistence, host mirror; Settings changes verbosity from Info to Debug and persists it. |
| **Installer media / public ISO** | <span class="nova-status nova-status--planned">Planned</span> | No public ISO exists. `build/production/` is reserved for an owner-approved public release and is empty; testing candidates are validation artefacts, not releases. |

**Approved installer architecture:** an installed system is planned around a UEFI boot chain on a FAT32 EFI system partition, signed kernel/app slots with A/B update and rollback, a native NovaFS system/recovery/user-data layout, crash-consistent transactions and checksums, and explicit hardware checks before writing. First-run setup would create local accounts and settings without an online identity, with recovery available on failure. The host engine already exercises a bounded version of this layout using 16 MiB NovaFS volumes with a 128 KiB per-file limit, but that is a milestone model, not a finished installable system. **There is no verified public download.**

## Development, tooling and validation

NOVA OS is developed as a Rust workspace containing the kernel, shared crates, system services, native applications, startup code and host tooling. `nova-devtools` and Python/PowerShell/shell build and verification scripts handle container signing, candidate manifest and ISO builds, checksums and validation records. The repository documents an **AI-assisted engineering policy**; contributions and AI-assisted work are expected to be reviewed and validated against the same evidence standards.

Testing is layered and unusually explicit about the limits of its evidence:

- **Host tests** cover portable crates (memory, scheduler, security, storage, FAT, NovaFS, backup, formats, installer engine, terminal core, UI, audio core, startup policy and more) plus Python tooling checks. The testing-strategy record dated 18 December 2026 lists **1,757 workspace tests across 70 test binaries** and **161 Python tests**; treat those counts as a dated snapshot because the workspace keeps changing.
- **CI** runs host checks on Windows, Linux and macOS, QEMU checks on Windows and Linux, and a blocking FreeBSD 15.2 VM Python tooling check. Custom badges separate aggregate validation, workflow, host, QEMU and FreeBSD states.
- **The seven-test QEMU/OVMF suite** is `normal`, `storage_probe`, `exception`, `page_fault`, `block`, `driver` and `dma`. The current testing candidate manifest records all seven passed at source commit `6552593`.
- **Runtime acceptance** runs eight scenarios: `usb`, `window`, `ui`, `logging`, `recovery`, `audio`, `update` and `network`. The `network` scenario is explicitly partial because the UDP/TCP echo checks time out as described above.

<details class="nova-details">
<summary>Current testing candidate identity and scenario detail</summary>
<p>The 19 December 2026 testing candidate in the NOVA repository is a validation artefact, not a public download:</p>
<ul>
<li><strong>Source:</strong> commit <code>6552593</code>.</li>
<li><strong>ISO size:</strong> 20,203,520 bytes. <strong>SHA-256:</strong> <code>e8203b9e542942220ce0d283691da43299dfb32d8f48f0e9cc60a79f684849db</code>.</li>
<li><strong>QEMU suite:</strong> all seven tests passed (<code>normal</code>, <code>storage_probe</code>, <code>exception</code>, <code>page_fault</code>, <code>block</code>, <code>driver</code>, <code>dma</code>).</li>
<li><strong>Runtime scenarios:</strong> <code>usb</code> (xHCI keyboard and mouse attach, input, disconnect, re-attach); <code>window</code> (two windows, frames, focus, routing, clean close); <code>ui</code> (six apps launch/close, log verbosity change and reboot persistence); <code>logging</code> (four boots, rotation, mirror); <code>recovery</code> (boot metadata repair, user data preserved); <code>audio</code> (HDA ready, chime off by default, opt-in 480000-frame playback); <code>update</code> (metadata/staging, rollback, retry; no kernel switch); <code>network</code> (partial: link, DHCP, ARP, ICMP pass; UDP/TCP echo time out).</li>
<li><strong>Embedded signed executables with verified spawns:</strong> <code>startup.nexe</code>, <code>terminal.nexe</code>, <code>files.nexe</code>, <code>settings.nexe</code>, <code>system-monitor.nexe</code>, <code>package-manager.nexe</code>, <code>help.nexe</code>, <code>window-test.nexe</code>. <code>setup.nexe</code> and <code>installer.nexe</code> are embedded and build-validated but were not spawned on the clean signed path.</li>
<li><strong>Not run:</strong> physical hardware, audible physical playback, first-run setup UI on the signed path, installer media write and installed-disk boot. All QEMU results are emulator evidence only.</li>
</ul>
</details>

Some older NOVA documents and README sections still describe earlier milestones (read-only storage, no compositor or windows, no audio or USB). They are stale against the 19 December 2026 status record, source and runtime acceptance; the latest dated record and actual source are the evidence used on this page.

## Current limitations

The honest list of what NOVA OS does **not** have today:

- **No public download or release.** No public ISO, installer image or release date exists; the production artefact directory is empty.
- **No physical-hardware validation.** Only QEMU/OVMF with validated QEMU devices has run. There is no supported-hardware list.
- **Pre-1.0 and unstable ABI.** ABI `0x0410` and the record formats can change. Native binaries are built for one architecture and current ABI.
- **Not general purpose.** No desktop shell, taskbar, launcher, workspaces, notification centre or full settings ecosystem.
- **Incomplete storage stack.** Live storage is writable FAT32; native NovaFS is not the normal boot filesystem; there is no general VFS, live per-user file permissions, live encryption or complete backup/restore system.
- **No runtime disk-backed executable loader.** Built-in apps are embedded after signing; `.nexe` files cannot be loaded from disk yet.
- **No package transactions.** Runtime package service is metadata-only; install/remove/update/rollback returns `STATUS_NOT_SUPPORTED`.
- **Installer, setup and updates are partial.** No verified media write, install completion, installed-disk boot, signed-path setup verification or kernel-switching update; recovery is a normal-boot service, not a separate environment.
- **Networking is partial.** Link, DHCP, ARP and ICMP work in QEMU; UDP/TCP echo timeouts leave the full stack unvalidated; no Wi-Fi, Bluetooth or user-facing network management.
- **Audio is narrow.** QEMU HDA output and a startup chime path work; no complete mixer, routing, capture or application audio framework; no physical audible test.
- **Graphics is software-only.** Software 2D compositor and up to four windows; no GPU acceleration, Vulkan, OpenGL/OpenCL, multi-display or vendor driver; accessibility/localisation layer not complete.
- **Single core and limited process model.** No SMP, general threads, signals, demand paging, copy-on-write, swap, KPTI or IOMMU; ring-0 faults are fatal.
- **No general driver framework.** Specific built-in drivers for the QEMU profile; `.ndrv` loading and a trusted device manager are approved, not built.
- **No third-party application compatibility.** No POSIX, Win32, macOS, Steam, Minecraft, Discord, Spotify, VS Code or RS Code support; no partnerships or redistribution rights.
- **No general-purpose NOVA programming language.** Only the bounded Terminal command language exists.
- **No mandatory online account, but not every future app will work offline.** Local accounts are the baseline; some future apps may need their own network connections or accounts, and optional sync does not exist.
- **No final security hardening.** No Secure Boot signing, TPM sealing, IOMMU enforcement, KPTI, full per-app permission UI, firewall or telemetry/diagnostics service yet.

## Roadmap

The roadmap is organised by **dependencies and evidence gates**, not calendar dates. A date would be a guess; a gate is something that can be checked. The approved plan's later phases are not permission to mark them started or complete.

### Where the approved master-roadmap phases stand

| Approved phase | Current position |
| --- | --- |
| Phases 0–3: boot, kernel, memory, interrupts and process foundations | Complete in QEMU/OVMF; physical hardware not validated. |
| Phase 4: storage | Partial. GPT/FAT path and writable FAT32 runtime volume work in QEMU; native NovaFS service, VFS and full storage policy are pending. |
| Phase 5: graphics and windows | Partial. Software framebuffer, compositor and window protocol work; no GPU acceleration, accessibility layer or final desktop graphics. |
| Phase 6: desktop environment | Planned. Desktop architecture interview has not started; no desktop shell exists. |
| Phase 7: native applications and services | Partial. Pre-desktop utilities and many services exist; the full application ecosystem is not built. |
| Phase 8: installer, updates and recovery | Partial. Installer engine, A/B metadata staging and normal-boot recovery exist; end-to-end install and kernel-switching update are not verified. |
| Phase 9: additional architectures | Deferred. x86-64 only; AArch64 is documented future work with no implementation. |
| Phase 10: third-party compatibility | Deferred. Planning only; no foreign runtime or application support is implemented. |

### Dependency-ordered roadmap

**1. Complete and validate the current pre-desktop foundation.** Finish what is already in progress: runtime acceptance hardening; signed-path verification of setup and account creation; a runtime disk-backed `.nexe` loader; wiring native NovaFS and a real VFS into the storage service; package transaction support; bounded network transport fixes and fuller validation; hardware-independent security review. This milestone is **in development** and is not complete.

**2. Complete the graphical infrastructure.** Harden the compositor/window protocol, surfaces, focus, input, damage tracking and recovery; build the approved accessibility and localisation layer, clipboard, notification and capture services; expand display/input validation. GPU acceleration is a separate, deferred workstream and is not a prerequisite for a software-rendered desktop. **Partially implemented.**

**3. Develop the desktop environment.** Start with the desktop architecture interview, then design and build the shell, launcher/taskbar and workspace model, window and session lifecycle, login/lock flows, settings integration, notifications and theming. This must sit on approved security and permission boundaries. **Planned; not started.**

**4. Complete installation, first-run setup and recovery.** Verify signed-path first-run setup and local account creation; complete installer media write, read-back, installed-disk boot and hardware checks; implement a real recovery boot mode/environment; implement transactional system updates with Limine boot entries, A/B kernel switch and rollback. **Partially implemented; not end-to-end verified.** No public installer will be presented before this gate passes.

**5. Develop the native application ecosystem.** Finish the current utilities and their service APIs, then build the proposed applications in dependency order — Files, Settings, System Monitor, Help and App Center foundations first; then Backup, Storage Manager, Disk Analyzer, Network Manager, Audio Center, Task Manager and Performance Center; then productivity apps such as Text, Notes, Archive Manager, Screenshot and NOVA Code; browser and media are later, larger efforts. **Designed list and narrow pre-desktop utilities only; full suite not started.**

**6. Expand hardware and driver support.** Validate physical hardware on named configurations, starting with the planned Lenovo development target; build the trusted device manager and signed `.ndrv` loading; add approved storage/network/HDA paths with per-device tests; preserve firmware PCI BARs and collect safe ACPI reports. Wi-Fi, Bluetooth, vendor GPUs, SMP and suspend remain deferred. **Planned; no physical validation yet.**

**7. Develop the developer ecosystem and language tooling.** Extend the Terminal command language with service-backed commands under the approved design; define developer documentation, SDK/runtime rules, debugging and build tools for native apps; create an application scripting/extension model only if approved and permissioned. A general-purpose NOVA programming language, compiler, source extension and GitHub Linguist language definition remain **planned, not started**; no fabricated extension or language statistics will be added.

**8. Establish application packaging and distribution.** Replace metadata-only package service behaviour with signed `.npkg` transactions, dependency resolution, rollback, trust-store and revocation handling, and repository/update policy; build NOVA App Center on top. Keep local/offline installation possible and never add hidden install scripts. **Approved design; runtime not implemented.**

**9. Develop third-party application compatibility.** Once the platform foundation is stable, evaluate the documented order of research: WebAssembly/bounded runtimes, ELF loading, Windows PE with selected user-mode APIs, Java/Python runtimes, limited Windows DLL support. Start with clear, testable targets where licensing and architecture fit; treat Minecraft Java (legitimate installs, Java, graphics, audio, networking, mod loaders) and CurseForge-style modpack ecosystems as concrete long-term goals rather than icons; define a browser/web-app route. **Deferred; planning only.**

**10. Expand hardware validation and supported configurations.** Build a per-model validation matrix with reproducible QEMU and physical test records, installer hardware checks and clear support statements. Claim physical support only after owner-run tests; publish limitations for every model. **Planned; not started.**

## Screenshots, media and attribution

The gallery above includes the five genuine **QEMU/OVMF framebuffer screenshots** currently published by the NOVA OS repository, with the outdated early boot capture replaced by the current completed startup overlay and the neutral session added. They are emulator captures, not renders, mockups or physical-hardware photos. Terminal screenshots come from the clean candidate at source `1af5432`; the neutral session and completed startup overlay were captured from provisional candidates on 17–18 December 2026 and the startup overlay is a pre-desktop stabilisation capture.

The three diagrams on this page (`nova-architecture.svg`, `nova-native-formats.svg`, `nova-account-boundaries.svg`) are **original conceptual artwork created for Next Step Studios**, not NOVA OS screenshots and not implementation evidence. They are labelled as conceptual and deliberately omit unimplemented systems or mark them as approved direction. They are published under the same site terms as the rest of this page.

Original NOVA OS media, documentation and artwork are licensed **CC BY 4.0** and credited to **Pandagamerteen08**. The NOVA mark is temporary. Provenance and hashes for NOVA media are recorded in the repository's [media/README.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/media/README.md), and licences in [LICENSES.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/LICENSES.md).

## Download and source documentation

**There is no verified public NOVA OS download.** No public ISO, installer, binary release or release date exists. Build outputs in the development repository are validation artefacts and must not be presented as a public release.

The authoritative sources are in the public NOVA repository:

- [PROJECT-STATUS.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/PROJECT-STATUS.md) — latest dated status and runtime evidence (19 December 2026).
- [CHANGELOG.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/CHANGELOG.md) and [ROADMAP.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/ROADMAP.md)
- [MASTER-ARCHITECTURE-AND-ROADMAP.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/MASTER-ARCHITECTURE-AND-ROADMAP.md)
- [Project decisions](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/development/NOVA-OS-PROJECT-DECISIONS.md) and the [pre-desktop milestone plan](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/development/PRE-DESKTOP-MILESTONE-PLAN.md)
- [Terminal implementation](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/terminal/TERMINAL-IMPLEMENTATION.md), [graphics architecture](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/graphics/GRAPHICS-ARCHITECTURE.md) and [desktop direction](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/desktop/DESKTOP.md)
- [Storage architecture](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/storage/STORAGE-ARCHITECTURE.md), [security baseline](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/security/SECURITY-BASELINE.md) and [process model](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/processes/PROCESS-MODEL.md)
- [Future directions](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/FUTURE-DIRECTIONS.md), [testing strategy](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/testing/TESTING-STRATEGY.md) and [language classification notes](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/languages/README.md)
- [ISO contents](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/documentation/development/ISO-CONTENTS.md) and [licences](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/LICENSES.md)

## Licence

NOVA-authored software, including the kernel, workspace crates and development scripts, is licensed **GNU GPL version 3 or any later version** (`GPL-3.0-or-later`). NOVA-authored documentation, original artwork and branding are licensed **CC BY 4.0**. Third-party components keep their own licences and notices. See [LICENSES.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/LICENSES.md) for the canonical record. The licences cover only rights contributors are authorised to grant; they do not grant rights to proprietary applications, codecs, firmware, trademarks or other third-party materials.

Copyright © 2026 Pandagamerteen08. NOVA OS is a separate project from Next Step Studios; Next Step Studios is the public-facing name under which Candler Shaw operates.
