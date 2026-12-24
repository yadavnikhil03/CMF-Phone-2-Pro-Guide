# Root with Magisk (Short Version)

This is a checklist. For the warnings and other root apps, read the [full rooting guide](rooting.md).

- [ ] The bootloader is [unlocked](unlock.md) and [ADB works](tools.md).
- [ ] I have `init_boot.img` from **exactly** my build: [Download and Extract](firmware-download.md).

1. Copy the image to the phone:

   ```bash
   adb push init_boot.img /sdcard/Download/
   ```

2. Install the latest [Magisk](https://github.com/topjohnwu/Magisk/releases) APK on the phone.
3. In Magisk, tap **Install > Select and Patch a File** and choose `init_boot.img`.
4. Copy the new `magisk_patched-XXXXX.img` to the computer.
5. Flash it, using its real name:

   ```bash
   adb reboot bootloader
   fastboot flash init_boot magisk_patched-XXXXX.img
   fastboot reboot
   ```

6. Open Magisk and check that it is installed.
7. [Back up your important partitions](backup-restore.md#partition-backup-after-root).

**To undo it, or if the phone bootloops,** flash the original image in bootloader mode:

```bash
fastboot flash init_boot init_boot.img
fastboot reboot
```

**Before every system update:** [undo root first](ota-sideload.md#rooted-phones-undo-changes-first).

---

Source: [Nothing Archive - Rooting](https://nothingarchive.tech/docs/guides#rooting).
