# Fix Lost Signal or Fingerprint After Flashing

This puts back the hidden partitions you saved earlier. Only do it if signal or fingerprint broke after flashing.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes**, it includes a factory reset | Your own [partition backup](partition-backup.md) |

> **Only use files from your own phone.** They contain your IMEI and calibration.

## Step 1: Find your partition backup

You need the `partitions_backup` folder on your computer, with `nvram.img`, `nvdata.img`, `nvcfg.img` and `persist.img`.

**No backup?** Stop here and contact [Support and Repair](support-and-repair.md).

## Step 2: Save your data

The last step erases the phone. [Back up your data](backup-restore.md) first.

## Step 3: Put the phone in bootloader mode

Connect the phone and run:

```bash
adb reboot bootloader
fastboot devices
```

You should see a serial number followed by `fastboot`.

## Step 4: Flash the four files

Open a terminal in the `partitions_backup` folder and run:

```bash
fastboot flash nvram nvram.img
fastboot flash nvdata nvdata.img
fastboot flash nvcfg nvcfg.img
fastboot flash persist persist.img
```

## Step 5: Do a factory reset

1. Open recovery:

   ```bash
   fastboot reboot recovery
   ```

2. On the phone, choose **Factory Reset > Format data / factory reset**.
3. Start the system.

## Done

Check that you have mobile signal and can add a fingerprint.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| `fastboot devices` shows nothing | [Set up your computer](tools.md) |
| Signal or fingerprint is still missing | [Support and Repair](support-and-repair.md) |

---

Source: [Nothing Archive - Backing Up Essential Partitions](https://nothingarchive.tech/docs/guides#backing-up-essential-partitions).
