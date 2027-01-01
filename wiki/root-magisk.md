# Root with Magisk (Short Version)

For people who have done this before. First time? Use [Root the Phone](rooting.md), which explains every step.

- [ ] The bootloader is [unlocked](unlock.md) and [ADB works](tools.md).
- [ ] I have `init_boot.img` from **exactly** my build: [Get the file](get-init-boot.md).

1. Copy the image to the phone:

   ```bash
   adb push init_boot.img /sdcard/Download/
   ```

2. Install the latest [Magisk](https://github.com/topjohnwu/Magisk/releases) APK on the phone.
3. In Magisk, tap **Install > Patch firmware / image > Select from storage**, choose `init_boot.img` and tap **OK**. (Magisk 30.7 and older: **Select and Patch a File**.)
4. Copy the new `magisk_patched-XXXXX.img` to the computer.
5. Flash it, using its real name:

   ```bash
   adb reboot bootloader
   fastboot flash init_boot magisk_patched-XXXXX.img
   fastboot reboot
   ```

6. Open Magisk and check that it is installed.
7. [Back up your partitions](partition-backup.md).

**Bootloop, or want to undo it?** [Remove Root or Fix a Bootloop](unroot.md).

**Before every system update:** [Update a Rooted Phone](update-rooted.md).

---

Source: [Nothing Archive - Rooting](https://nothingarchive.tech/docs/guides#rooting).
