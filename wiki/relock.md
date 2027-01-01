# Go Back to Stock and Relock

This returns the phone to clean Nothing OS and locks the bootloader again.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes, everything** | An unlocked phone that still starts, and about 4.2 GB of downloads |

> **Danger:** relocking with modified partitions may **brick** the phone. Reinstall clean stock firmware first, every time, even if the phone looks normal.

> **Can I relock with LineageOS or another custom ROM installed?** Don't. A custom ROM means modified partitions, and the archive has no method for relocking this phone on one. Stay unlocked while you use it.

## Step 1: Back up your data

<!-- include: backup-restore.md -->
Do all steps in [Back Up Your Data](backup-restore.md), then come back here.
<!-- /include -->

## Step 2: Remove your screen lock and Google account

Do both in **Settings**. Otherwise the phone may ask for that old account after the reset (Factory Reset Protection), and you could be locked out.

## Step 3: Reinstall clean stock firmware

> When the script asks its questions, answer **`Y`** to *Wipe Data?* and **`N`** to *Disable android verified boot?*. Don't relock if you answered differently.

<!-- include: stock-rom.md 3-7 -->
Do steps 3 to 7 in [Reinstall Nothing OS](stock-rom.md), then come back here.
<!-- /include -->

## Step 4: Lock the bootloader

Only continue if the flash finished **without errors**. Don't set the phone up fully yet, because locking erases it again.

<!-- demo: bootloader-keys -->

1. Put the phone in bootloader mode: turn it off, hold **Power + Volume Down**, and let go of Power when the logo appears.
2. On the computer, run:

   ```bash
   fastboot devices
   fastboot flashing lock
   ```

## Step 5: Confirm on the phone

Move with the **Volume** keys and confirm with **Power**. The phone erases itself and restarts.

<!-- demo: confirm-keys -->

## Done

The **Orange State** warning no longer appears when the phone starts. Set up the phone and [install any newer updates](ota-sideload.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| `fastboot devices` shows nothing | Reinstall the USB driver: [Set Up Your Computer](tools.md) |
| The flash showed an error | **Don't lock.** Fix the flash first: [Reinstall Nothing OS](stock-rom.md#if-it-doesnt-work) |

---

Source: [Nothing Archive - Relocking](https://nothingarchive.tech/docs/guides#relocking-bootloader).
