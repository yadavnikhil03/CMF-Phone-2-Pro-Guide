# Phone Won't Start or Keeps Restarting

**What happened just before the problem began?** Choose one. Each link is a complete set of steps.

- [I had just rooted it](unroot.md)
- [I had just flashed something else, or I use a custom ROM](stock-rom.md)
- [It starts, but it crashes or restarts while I use it](safe-mode.md)
- [Nothing. I never unlocked or modified it](support-and-repair.md)
- [The screen stays black and a computer can't find it](#hard-brick-last-resort)

> **Not sure if the bootloader is unlocked?** An unlocked phone shows an **Orange State** warning each time it starts. If yours is locked and won't start, go to [Support and Repair](support-and-repair.md): flashing from a computer won't work.

## How to reach bootloader mode

- **Phone won't start:** hold **Power + Volume Down**, and let go of Power when the logo appears.
- **Phone works:** connect it to the computer and run `adb reboot bootloader`.

Check the connection with `fastboot devices`.

<!-- demo: bootloader-keys -->

## About recovery mode

- This phone has **no separate `recovery` partition**. Ignore any guide that tells you to run `fastboot flash recovery` on it. For custom ROMs, the archive uses `vendor_boot` instead.
- Open recovery with `adb reboot recovery`, or with `fastboot reboot recovery` from the bootloader.
- **Factory Reset > Format data / factory reset** erases everything on the phone.

## Hard brick (last resort)

Only read on if [reinstalling Nothing OS](stock-rom.md) is impossible.

- If the phone is under warranty or you are unsure, choose the [official service](support-and-repair.md).
- This phone uses a **MediaTek** chip. Guides about Qualcomm **EDL, 9008 or Firehose** are not for it.
- The archive lists [MediaTek drivers and unbrick resources](https://nothingarchive.tech/docs/guides#hard-unbrick), but **no tool made specifically for the CMF Phone 2 Pro**. The *Pacman Flash Tool* is for the Phone (2a) series, so don't use it here.
- The archive warns that those are leaked service tools from third parties. It doesn't guarantee that they are safe.

---

Source: [Nothing Archive - Guides](https://nothingarchive.tech/docs/guides), [Nothing Flasher](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris).
