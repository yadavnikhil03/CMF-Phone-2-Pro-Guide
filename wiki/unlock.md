# Unlock or Relock the Bootloader

Unlocking is needed for root, custom ROMs and flashing stock firmware by computer. **If you only want updates, don't unlock.**

> **Know this first**
> - Unlocking **erases everything** on the phone.
> - It **voids the warranty**. The archive says you can restore it by reflashing stock and relocking.
> - Your phone loses **device integrity**, so some apps that check for it may stop working.
> - The archive's warning about losing Widevine L1 is for Qualcomm phones. This phone is MediaTek, and the archive doesn't say what happens to Widevine here.

## Before you unlock

1. [Back up your data](backup-restore.md).
2. [Set up your computer](tools.md), including **USB debugging** and **OEM unlocking**.
3. Recommended: remove your screen lock and sign out of your accounts.

## Unlock

1. Connect the phone and check it is listed:

   ```bash
   adb devices
   ```

2. Go to the bootloader and check again:

   ```bash
   adb reboot bootloader
   fastboot devices
   ```

3. Unlock:

   ```bash
   fastboot flashing unlock
   ```

4. On the phone, move with the **Volume** keys and confirm with **Power**.

The phone erases itself and restarts. An **Orange State** warning at every start is now normal.

**Next:** if you will root, [back up your important partitions](backup-restore.md#partition-backup-after-root) right after rooting and before flashing anything else.

## Relock the bootloader

> **Danger:** relocking with modified partitions may **brick** the phone. Flash clean stock firmware first, every time.

**Can I relock with LineageOS or another custom ROM installed?** Don't. A custom ROM means modified partitions, and the archive warns that relocking like that may brick the phone. It has no method for relocking this phone on a custom ROM. Keep the bootloader unlocked while you use one, or return to stock with the steps below and then relock.

1. Back up your data. Relocking **erases everything**.
2. Remove your screen lock and your Google account. Otherwise the phone may ask for that old account after the reset (Factory Reset Protection), and you could be locked out.
3. Do a **clean flash** of [stock firmware](stock-rom.md). Answer `Y` to wiping data and **`N`** to disabling Android Verified Boot.
4. Lock it:

   ```bash
   adb reboot bootloader
   fastboot devices
   fastboot flashing lock
   ```

5. Confirm on the phone with the Volume and Power keys.

## Problems

| Problem | Fix |
| :--- | :--- |
| `fastboot devices` shows nothing | Reinstall the USB driver: [Set up your computer](tools.md) |
| Unlock is refused | Start the phone normally and check that **OEM unlocking** is on in Developer options |
| Apps complain about integrity | See the [guide the archive links to](https://github.com/yashaswee-exe/AndroidGuides/wiki/Fix-integrity-and-root-detection). It needs root |

---

Source: [Nothing Archive - Unlocking](https://nothingarchive.tech/docs/guides#unlocking-bootloader) and [Relocking](https://nothingarchive.tech/docs/guides#relocking-bootloader).
