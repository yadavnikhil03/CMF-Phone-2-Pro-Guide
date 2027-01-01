# Unlock the Bootloader

Needed for root, custom ROMs and flashing from a computer. **If you only want updates, don't unlock.**

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes, everything** | A backup, which is part of these steps |

> **Know this first**
> - It **voids the warranty**. The archive says you can restore it by reflashing stock and [relocking](relock.md).
> - Your phone loses **device integrity**, so some apps that check for it may stop working.
> - The archive's warning about losing Widevine L1 is for Qualcomm phones. This phone is MediaTek, and the archive doesn't say what happens to Widevine here.

## Step 1: Set up your computer

<!-- include: tools.md -->
Do all steps in [Set Up Your Computer](tools.md), then come back here.
<!-- /include -->

## Step 2: Back up your data

<!-- include: backup-restore.md -->
Do all steps in [Back Up Your Data](backup-restore.md), then come back here.
<!-- /include -->

## Step 3: Prepare the phone

1. Open **Settings > System > Developer options** and turn on **OEM unlocking**.
2. Recommended: remove your screen lock and sign out of your accounts.

## Step 4: Start the unlock

> This is the point where the phone gets erased. Is your backup finished?

Connect the phone and go to the bootloader:

```bash
adb reboot bootloader
fastboot devices
```

When you see your serial number, run:

```bash
fastboot flashing unlock
```

## Step 5: Confirm on the phone

Move with the **Volume** keys and confirm with **Power**. The phone erases itself and restarts.

<!-- demo: confirm-keys -->

## Done

The phone shows an **Orange State** warning each time it starts. That is normal now.

Next you can [root the phone](rooting.md) or [install a custom ROM](custom-rom.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| `fastboot devices` shows nothing | Reinstall the USB driver: [Set Up Your Computer](tools.md) |
| Unlock is refused | Start the phone normally and check that **OEM unlocking** is on in Developer options |
| Apps complain about integrity | See the [guide the archive links to](https://github.com/yashaswee-exe/AndroidGuides/wiki/Fix-integrity-and-root-detection). It needs root |

## Relock the bootloader

Follow [Go Back to Stock and Relock](relock.md). **Don't relock with a custom ROM or root installed:** it may brick the phone.

---

Source: [Nothing Archive - Unlocking](https://nothingarchive.tech/docs/guides#unlocking-bootloader).
