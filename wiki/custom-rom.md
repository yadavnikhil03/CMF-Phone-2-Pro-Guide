# Install a Custom ROM

This replaces Nothing OS with another system. **Your ROM maintainer's instructions come first.** These are the archive's general steps, with the parts that apply to this phone (**Galaga**).

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes, everything** | A ROM made for Galaga |

> **Already rooted?** [Back up your partitions](partition-backup.md) before you start. They protect your IMEI, signal and fingerprint.

## Step 1: Unlock the bootloader

<!-- include: unlock.md -->
Do all steps in [Unlock the Bootloader](unlock.md), then come back here. It includes setting up the computer and the backup.
<!-- /include -->

## Step 2: Choose a ROM and check its type

Look in the archive's [CMF Phone 2 Pro channel](https://telegram.me/s/CMFPhone2GlobalUpdates?q=%23ROM+%23Galaga). The archive notes that such searches can be empty when nothing is maintained yet.

Open the downloaded zip and look inside:

- **It contains `payload.bin`:** continue with the next step.
- **It contains many `.img` files:** use [Install a Fastboot ROM](custom-rom-fastboot.md) instead.

## Step 3: Download the other files

Put them all in the same folder as the ROM zip:

- The ROM's own **`vendor_boot.img`**.
- **GApps**, if the ROM is labelled *Vanilla*.
- **[super_empty_galaga.img](https://archive.org/download/nothing-archive/spike0en/fullota/galaga/super_empty_galaga.img)**, if you come from stock Nothing OS.

## Step 4: Flash the ROM's recovery

On this phone it is in `vendor_boot`. Open a terminal in the folder and run:

```bash
adb reboot bootloader
fastboot flash vendor_boot vendor_boot.img
fastboot reboot fastboot
```

Did unlocking just erase the phone? Turn [USB debugging](tools.md) on again first.

## Step 5: Clear the stock system (only when coming from stock)

Already on a custom ROM? Skip this step.

Do this only while the phone shows the custom ROM's *fastbootd* screen:

```bash
fastboot wipe-super super_empty_galaga.img
```

> After this command there is no system on the phone. **Don't restart into the system** until the ROM is installed.

## Step 6: Erase the data

1. Go to recovery:

   ```bash
   fastboot reboot recovery
   ```

2. On the phone, choose **Factory Reset > Format data / factory reset**.

## Step 7: Install the ROM

1. On the phone, choose **Apply Update > Apply from ADB**.
2. On the computer, run this with the real name of your ROM file:

   ```bash
   adb sideload rom.zip
   ```

**Stuck at 47%?** Probably not. The computer often stops near 47% and may show `Total xfer: 1.00x` or `failed to read command: Success`. Trust the **phone's** screen and look for `exit status 0`.

<!-- demo: sideload -->

## Step 8: Answer the question about more packages

- **Your ROM is *Vanilla* and you want Google apps:** choose **Yes**, restart recovery and run `adb sideload gapps.zip`.
- **Otherwise:** choose **No**.

## Step 9: Erase the data again and start

Choose **Factory Reset > Format data / factory reset** once more, then **Reboot system now**.

## Done

The phone starts into the new ROM.

**Don't relock the bootloader** while a custom ROM is installed: it may brick the phone. To go back, follow [Reinstall Nothing OS](stock-rom.md) or [Go Back to Stock and Relock](relock.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| Sideload stops at 47% | Usually normal. Look at the phone's screen for `exit status 0` |
| Error 7 (`kInstallDeviceOpenError`) | This can happen when you switch ROMs. The archive's fix is to flash the `super_empty` image, as in *Clear the stock system* |
| Sideload keeps failing | Install any [Fastboot ROM](custom-rom-fastboot.md) for this phone first. Then flash the recovery of the ROM you want and sideload it again |
| No signal or fingerprint | [Fix Lost Signal or Fingerprint](partition-restore.md) |
| The phone won't start | [Reinstall Nothing OS](stock-rom.md) |

## Update a custom ROM later

Use its built-in updater, or **Apply from ADB** in recovery. If the maintainer doesn't say updating without a wipe is supported, do a clean install.

---

Source: [Nothing Archive - Flashing Custom ROM](https://nothingarchive.tech/docs/guides#flashing-custom-rom).
