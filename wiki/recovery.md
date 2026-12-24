# Recovery and Unbricking

Find the line that matches your phone. Start with the gentlest fix.

| What you see | Try this |
| :--- | :--- |
| Starts, but an app makes it unstable | [Safe mode](#safe-mode) |
| Restarts forever after rooting | [Put back the stock boot image](#bootloop-after-rooting) |
| Restarts forever after flashing, or stuck at the logo | [Flash stock firmware](stock-rom.md) (needs an unlocked bootloader) |
| Won't start and the bootloader is **locked** | [Support and Repair](support-and-repair.md) |
| No screen and not detected in bootloader mode | [Hard brick](#hard-brick-last-resort) |

## Reach bootloader mode

- From a working phone: `adb reboot bootloader`
- From a phone that won't start: hold **Power + Volume Down**, and let go of Power when the logo appears.

Check the connection with `fastboot devices`.

## Safe mode

Safe mode helps you see whether an app you installed causes the problem. The archive links to [this safe mode walkthrough](https://www.hardreset.info/devices/nothing/nothing-phone-2/safe-mode/). It was written for the Nothing Phone (2), so small details may differ.

## Bootloop after rooting

This usually means the patched image didn't match your build.

1. [Download the `-image-boot` file](firmware-download.md) for **exactly** the build on your phone and extract it.
2. Enter bootloader mode and run:

   ```bash
   fastboot flash init_boot init_boot.img
   fastboot reboot
   ```

If that doesn't help, [flash stock firmware](stock-rom.md).

## About recovery mode

- This phone has **no separate `recovery` partition**. Ignore any guide that tells you to run `fastboot flash recovery` on it. For custom ROMs, the archive uses `vendor_boot` instead.
- Open recovery with `adb reboot recovery`, or with `fastboot reboot recovery` from the bootloader.
- **Factory Reset > Format data / factory reset** erases everything on the phone.

## Hard brick (last resort)

Only read on if [flashing stock firmware](stock-rom.md) is impossible.

- If the phone is under warranty or you are unsure, choose the [official service](support-and-repair.md).
- This phone uses a **MediaTek** chip. Guides about Qualcomm **EDL, 9008 or Firehose** are not for it.
- The archive lists [MediaTek drivers and unbrick resources](https://nothingarchive.tech/docs/guides#hard-unbrick), but **no tool made specifically for the CMF Phone 2 Pro**. The *Pacman Flash Tool* is for the Phone (2a) series, so don't use it here.
- The archive warns that those are leaked service tools from third parties. It doesn't guarantee that they are safe.

---

Source: [Nothing Archive - Guides](https://nothingarchive.tech/docs/guides), [Nothing Flasher](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris).
