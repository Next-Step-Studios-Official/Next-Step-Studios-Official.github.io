---
title: NOVA OS
tagline: An experimental operating system written from scratch, tested in QEMU today.
status: In development
category: Operating system
summary: An experimental x86-64 operating system written from scratch in Rust (Rust, no_std) with x86-64 assembly. It boots through UEFI and Limine, runs ring-3 processes, capability handles, IPC and a native Terminal. It is tested in QEMU with OVMF today and is not yet a general-purpose OS.
order: 2
cover: /images/nova-os/terminal-commands.png
gallery:
  - src: /images/nova-os/terminal-commands.png
    alt: QEMU/OVMF framebuffer capture of the NOVA Terminal showing the system, memory, processes and uptime commands.
    caption: QEMU/OVMF capture of the Terminal's system, memory, processes and uptime commands (ABI 0x0410). Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/terminal-startup.png
    alt: QEMU/OVMF framebuffer capture of the NOVA Terminal startup screen with the nova prompt and caret.
    caption: QEMU/OVMF capture of the Terminal startup screen and the nova> prompt. Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/terminal-help.png
    alt: QEMU/OVMF framebuffer capture of the Terminal help command listing the ten native NOVA commands.
    caption: QEMU/OVMF capture of the help command and its ten native commands. Not physical hardware.
    width: 1024
    height: 768
  - src: /images/nova-os/boot-normal.png
    alt: QEMU/OVMF framebuffer capture of the NOVA OS early boot screen showing UEFI, Limine, x86-64 and the kernel alive message.
    caption: QEMU/OVMF capture of the early boot screen. Not physical hardware.
    width: 1024
    height: 768
updated: 2026-12-17
---

## What NOVA OS is

**NOVA OS** is an independent, experimental operating system written from scratch. It is
an x86-64 system with its own kernel, memory management, scheduler, page tables and
user-space services. It is **pre-1.0** and **not yet a general-purpose operating system**.

NOVA OS is not based on Linux, Unix or Windows, and it does not claim compatibility
with them. It may take design ideas from existing systems, but its code is its own. The
name is a working name and can change; the current mark is temporary.

The source lives in the public repository:
[github.com/Pandagamerteen08/NOVA-OS-Forge](https://github.com/Pandagamerteen08/NOVA-OS-Forge).

## At a glance

| | |
| --- | --- |
| **Project** | NOVA OS (working name) |
| **Status** | In Development |
| **Category** | Operating system |
| **CPU architecture** | x86-64 |
| **Firmware and bootloader** | UEFI · Limine |
| **Kernel language** | Rust, `no_std`, with x86-64 assembly for low-level entry and architecture operations |
| **Kernel shape** | Modular monolithic (provisional) |
| **Test platform today** | QEMU with OVMF firmware |
| **Physical hardware** | Planned; not yet tested |
| **Software licence** | GPL-3.0-or-later |
| **Documentation and artwork** | CC BY 4.0 |
| **Download** | None. There is no public ISO or installer yet. |

## What works today

The code exists, is host-tested where it can be, and is tested in QEMU/OVMF. Nothing has
run on physical hardware yet.

- **Boot:** UEFI starts Limine, Limine loads the kernel, and the kernel reaches its entry
  point. It initialises COM1 serial output and uses the Limine framebuffer for the boot
  screen. The memory map and HHDM responses are validated.
- **Kernel foundations:** the kernel owns its GDT, TSS, IDT and page tables. It has a
  4 KiB physical frame allocator, a locked 1 MiB bootstrap heap with guard pages, and
  protected kernel mappings.
- **Interrupts and timer:** ACPI discovery (RSDP, XSDT, MADT), local and I/O APIC
  setup, a calibrated 100 Hz local APIC timer, and an interrupt registry.
- **Scheduling and processes:** a preemptive single-core scheduler with Ready, Running,
  Blocked and Sleeping states. It loads static ELF64 programs into ring-3 processes with
  private address spaces, W^X permissions and saved FPU/SSE state. Parent exit or fault
  cleans up descendant processes.
- **Syscalls and isolation:** ABI `0x0410` defines 28 syscalls (0–27) with checked user
  pointers and typed error values. A 43-check ring-3 security probe and controlled
  exception and page-fault test entries are part of the QEMU suite.
- **Capabilities and IPC:** each process has 32 generation-tagged capability handles,
  explicit object types and rights, and bounded synchronous IPC with 512-byte payloads,
  one-shot reply handles, timeouts, cancellation and peer-death handling.
- **Read-only storage:** PCI/PCIe ECAM discovery, one QEMU `edu` driver with MSI and
  constrained DMA, and a read-only ATA PIO path. GPT validation, a bounded partition
  view, FAT12/FAT16/FAT32 validation, directories, long filenames, file reads, absolute
  path resolution and a read-only mount with bounded file handles are implemented. On
  ordinary boot only a trusted ring-3 storage service receives a read-only block
  capability; ordinary applications ask it for files over IPC.
- **Input and display:** a PS/2 keyboard driver over i8042 with a bounded event queue and
  Ctrl+Alt+T focus shortcut. The firmware framebuffer is the only display path.
- **NOVA Terminal:** a native full-screen ring-3 application with ten built-in commands:
  `about`, `clear`, `echo`, `help`, `history`, `memory`, `processes`, `system`, `uptime`
  and `version`.
- **Validation:** the QEMU/OVMF suite runs six entries: normal, exception, page-fault,
  block, driver and DMA. CI runs host checks on Windows, Linux and macOS, QEMU checks on
  Windows and Linux, and an advisory FreeBSD tooling check.

## What is not built yet

This is the honest list of what does not exist:

- physical-hardware validation — every physical test is still to do;
- writable storage, formatting, repair, a general kernel filesystem layer, file syscalls
  and a disk-backed ELF loader;
- networking, audio, USB/HID, pointer input, GPU acceleration, a compositor or a desktop;
- an installer, updates or recovery;
- SMP, an IOMMU, KPTI, demand paging, copy-on-write, signals and general threads;
- a POSIX environment or Windows/Linux/macOS application compatibility;
- a stable ABI, a release or a public download.

The read-only storage path is deliberately limited. The QEMU `edu` driver is a test
device, not a general driver model. Ring 0 faults remain fatal.

## Where it runs

NOVA OS is tested in **QEMU with OVMF firmware** today. That is the only tested
platform. QEMU is where the project starts; it is not the permanent limit. Validation on
physical x86-64 hardware is the next platform step and is planned, not done. Other
architectures, such as AArch64, are documented as future work only — they are not
implemented or tested.

There is no ISO to download and no installer. Builds exist on the development machine
and in the repository's validation records only.

## Roadmap

The documented plan moves in dependency order rather than by the most interesting part:

1. Validate the existing kernel and services on physical x86-64 hardware.
2. Finish the Terminal's user interface, including scrollback paging and caret blink.
3. Add disk-backed program loading and a general filesystem boundary.
4. Add writable files, more user-space services, networking, graphics and a desktop in
   later phases.
5. Prepare an installer, updates and recovery, then consider additional architectures and
   compatibility layers. None of these later phases is implemented.

## Screenshots and media

The pictures on this page are genuine **QEMU/OVMF framebuffer captures**, not renders
and not physical-hardware photos. They are from the project's recorded validation
evidence. Original NOVA media is licensed under CC BY 4.0 and credited to
Pandagamerteen08. The NOVA mark shown in the repository is temporary.

## Licence

NOVA OS software is licensed under GPL-3.0-or-later. The documentation and original NOVA
artwork, including the temporary mark, are licensed under CC BY 4.0. Third-party
components keep their own licences. See the repository's
[LICENSES.md](https://github.com/Pandagamerteen08/NOVA-OS-Forge/blob/main/LICENSES.md)
for the full record.

Copyright © 2026 Pandagamerteen08. NOVA OS is a separate project from Next Step Studios;
Next Step Studios is the public-facing name under which Candler Shaw operates.
