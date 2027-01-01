# Back Up Your Data

Unlocking, relocking and clean flashing erase **everything**. Do this first.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Recommended | No | Enough free space for your files |

## Step 1: Save your accounts, chats and contacts

Save your contacts, chats and **two-factor codes**. The archive suggests Google One, or Swift Backup if you are already rooted.

## Step 2: Copy your files to the computer

Copy your photos and folders to the computer over USB. If you have [set up ADB](tools.md), this command copies the whole internal storage:

```bash
adb pull /sdcard/ phone-backup
```

## Step 3: Check the copy

Open a few photos and files **on the computer** before you erase the phone.

## Done

Your files open on the computer, and your chats, contacts and two-factor codes are saved.

## Partition backup (after root)

This is a different backup: it saves the hidden partitions with your IMEI and fingerprint calibration. See [Back Up Your Partitions](partition-backup.md).

## Restore the partitions

No signal or fingerprint after flashing? See [Fix Lost Signal or Fingerprint](partition-restore.md).

---

Source: [Nothing Archive - Backing Up Essential Partitions](https://nothingarchive.tech/docs/guides#backing-up-essential-partitions).
