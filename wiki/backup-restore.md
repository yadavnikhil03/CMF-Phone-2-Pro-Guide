# Back Up and Restore

## Your personal data

Unlocking, relocking and clean flashing erase **everything**. Before any of them, save your photos, files, chats, contacts and two-factor codes. The archive suggests Google One, copying folders to a computer, or Swift Backup if you are already rooted.

To copy your internal storage to a computer ([set up ADB](tools.md) first):

```bash
adb pull /sdcard/ phone-backup
```

Open a few files on the computer before you erase the phone.

## Partition backup (after root)

A few hidden partitions hold data that is **unique to your phone**, such as the IMEI, network settings and fingerprint calibration. Without them you can lose mobile signal or the fingerprint sensor. Back them up as soon as you have root, **before** flashing a custom ROM or kernel.

> **Correction:** older versions of this guide gave Qualcomm commands (`modemst1`, `modemst2`). The CMF Phone 2 Pro is **MediaTek**. If you made a backup with those commands, make a new one with the commands below.

1. Install **Termux**, open it and type `su`. Allow root access.
2. Paste all of this:

   ```bash
   mkdir -p /sdcard/partitions_backup/
   cd /sdcard/partitions_backup
   dd if=/dev/block/by-name/nvram of=/sdcard/partitions_backup/nvram.img
   dd if=/dev/block/by-name/nvdata of=/sdcard/partitions_backup/nvdata.img
   dd if=/dev/block/by-name/persist of=/sdcard/partitions_backup/persist.img
   dd if=/dev/block/by-name/nvcfg of=/sdcard/partitions_backup/nvcfg.img
   dd if=/dev/block/by-name/protect1 of=/sdcard/partitions_backup/protect1.img
   dd if=/dev/block/by-name/protect2 of=/sdcard/partitions_backup/protect2.img
   ```

3. Check that the `partitions_backup` folder has six files and none is 0 bytes.
4. Copy the folder to a computer or other safe storage.

> **Never share these files.** They contain your IMEI.

## Restore the partitions

Only do this if signal or fingerprint broke, and only with files from **your own phone**. It includes a factory reset.

In bootloader mode, from the backup folder:

```bash
fastboot flash nvram nvram.img
fastboot flash nvdata nvdata.img
fastboot flash nvcfg nvcfg.img
fastboot flash persist persist.img
```

Then restart into recovery, do a factory reset, and start the system.

---

Source: [Nothing Archive - Backing Up Essential Partitions](https://nothingarchive.tech/docs/guides#backing-up-essential-partitions).
