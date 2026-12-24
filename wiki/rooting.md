# Root the Phone

Rooting means patching one small file, `init_boot.img`, and flashing it.

> **Know this first**
> - Root **voids the warranty** and needs an [unlocked bootloader](unlock.md), which erases the phone.
> - The image must match your build **exactly**. A wrong one **will cause a bootloop**.
> - Use **`init_boot`**, not `boot`. This phone has both, and the archive says to always prefer `init_boot`.
> - Later updates need [one extra step](ota-sideload.md#rooted-phones-undo-changes-first).

## Choose a root app

Pick **one**:

| App | Install guide |
| :--- | :--- |
| [Magisk](https://github.com/topjohnwu/Magisk/releases) | [Magisk](https://topjohnwu.github.io/Magisk/install.html), or our [Magisk-only page](root-magisk.md) |
| [KernelSU](https://github.com/tiann/KernelSU) | [KernelSU](https://kernelsu.org/guide/installation.html) |
| [KernelSU Next](https://github.com/KernelSU-Next/KernelSU-Next) | [KernelSU Next](https://kernelsu-next.github.io/webpage/pages/installation.html) |

You don't need a special kernel. The archive says models launched after the Phone (2) support the KernelSU Next patching method.

## Steps

1. **Note your build number:** Settings > About phone > tap the device banner. Ignore `IND`, `EEA` or `TUR` at the end.
2. **Get `init_boot.img`:** download only the `-image-boot` file for that exact build and extract it. See [Download and Extract](firmware-download.md).
3. **Copy it to the phone:**

   ```bash
   adb push init_boot.img /sdcard/Download/
   ```

4. **Patch it on the phone:**
   - *Magisk:* **Install > Select and Patch a File**, then choose `init_boot.img`.
   - *KernelSU or KernelSU Next:* tap **Not installed**, then choose to patch `init_boot.img`.
5. **Copy the patched file to the computer.** Magisk names it `magisk_patched-XXXXX.img`. Keep the original `init_boot.img` too, as your way back.
6. **Flash the patched file.** Use its real name:

   ```bash
   adb reboot bootloader
   fastboot flash init_boot magisk_patched-XXXXX.img
   fastboot reboot
   ```

7. Open the root app and check that it shows as installed.
8. **Now** [back up your important partitions](backup-restore.md#partition-backup-after-root).

## Bootloop? Undo root

Hold **Power + Volume Down**, let go of Power at the logo, then flash the original file:

```bash
fastboot flash init_boot init_boot.img
fastboot reboot
```

This is also how you remove root on purpose. If the phone still won't start, see [Recovery](recovery.md).

## After rooting

- **Updating:** [undo your changes first](ota-sideload.md#rooted-phones-undo-changes-first), update, then patch the **new** build's `init_boot.img`.
- **Apps detect root:** see the [integrity guide](https://github.com/yashaswee-exe/AndroidGuides/wiki/Fix-integrity-and-root-detection) linked by the archive.
- **Modules:** the archive has a [root module list](https://nothingarchive.tech/docs/projects#root-modules). Check that a module supports your phone. *CMF True Stereo*, for example, is for the CMF Phone 1.

Video help linked by the archive: [orailnoor](https://www.youtube.com/watch?v=v0i4rftKNWs), [Droidwin](https://www.youtube.com/watch?v=4T1ZHDUCBsw), [EpicDroid](https://www.youtube.com/watch?v=vXIBfyX7s-k).

---

Source: [Nothing Archive - Rooting](https://nothingarchive.tech/docs/guides#rooting).
