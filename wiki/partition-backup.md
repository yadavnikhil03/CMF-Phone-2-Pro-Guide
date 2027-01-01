# Back Up Your Partitions

A few hidden partitions hold data that is **unique to your phone**, such as the IMEI, network settings and fingerprint calibration. Without them you can lose mobile signal or the fingerprint sensor. Back them up as soon as you have root, **before** flashing a custom ROM or kernel.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| To store the copy | No | Root and the Termux app |

> **Made a backup with an older version of this guide?** It gave Qualcomm commands (`modemst1`, `modemst2`). The CMF Phone 2 Pro is **MediaTek**, so make a new backup with the commands below.

## Step 1: Get root access in Termux

Install **Termux**, open it, type `su` and press Enter. Allow root access when asked.

## Step 2: Copy the partitions

Paste all of this into Termux:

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

## Step 3: Check the files and store them safely

1. Open the `partitions_backup` folder. It must have **six files, and none may be 0 bytes**.
2. Copy the folder to a computer or other safe storage.

> **Never share these files.** They contain your IMEI.

## Done

You have six `.img` files stored somewhere other than the phone.

---

Source: [Nothing Archive - Backing Up Essential Partitions](https://nothingarchive.tech/docs/guides#backing-up-essential-partitions).
