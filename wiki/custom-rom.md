# Install a Custom ROM

> - These are the archive's general steps, with the parts that apply to this phone (**Galaga**). **Your ROM maintainer's instructions come first.**
> - You need an [unlocked bootloader](unlock.md). The first install **erases everything**.
> - Make a [data backup and, if rooted, a partition backup](backup-restore.md) first.

Look for ROMs in the archive's [CMF Phone 2 Pro channel](https://telegram.me/s/CMFPhone2GlobalUpdates?q=%23ROM+%23Galaga). The archive notes that such searches can be empty when nothing is maintained yet.

## Which type do you have?

| The zip contains | Type | Go to |
| :--- | :--- | :--- |
| `payload.bin` | Recovery / sideload ROM | [Sideload steps](#sideload-rom-clean-install) |
| Many `.img` files | Fastboot ROM | [Fastboot steps](#fastboot-rom) |

## Sideload ROM: clean install

**You need** the ROM zip, its `vendor_boot.img`, and GApps if the ROM is labelled *Vanilla*. Coming from stock, also download [super_empty_galaga.img](https://archive.org/download/nothing-archive/spike0en/fullota/galaga/super_empty_galaga.img).

1. Enter the bootloader and flash the ROM's recovery, which is in `vendor_boot` on this phone:

   ```bash
   adb reboot bootloader
   fastboot flash vendor_boot vendor_boot.img
   fastboot reboot fastboot
   ```

2. **Only when coming from stock**, and only while the phone shows the custom ROM's *fastbootd* screen:

   ```bash
   fastboot wipe-super super_empty_galaga.img
   ```

   > After this command there is no system on the phone. **Don't restart into the system** until the ROM is installed.

3. Go to recovery:

   ```bash
   fastboot reboot recovery
   ```

4. On the phone: **Factory Reset > Format data / factory reset**.
5. On the phone: **Apply Update > Apply from ADB**. On the computer:

   ```bash
   adb sideload rom.zip
   ```

6. If asked about more packages: for a *Vanilla* ROM choose **Yes**, restart recovery and run `adb sideload gapps.zip`. Otherwise choose **No**.
7. **Format data** once more, then choose **Reboot system now**.

### Is it stuck at 47%?

Probably not. The computer often stops near **47%** and may show `Total xfer: 1.00x` or `failed to read command: Success`. That is normal. Trust the **phone's** screen and look for `exit status 0`.

### Error 7 (kInstallDeviceOpenError)

This can happen when you switch ROMs. The archive's fix is to flash the `super_empty` image, as in step 2.

### Sideload keeps failing

Install any Fastboot ROM for this phone first. Then flash the recovery of the ROM you want and sideload it again.

## Fastboot ROM

Some of these need a specific Nothing OS firmware version first, so read the ROM's notes. In bootloader mode:

```bash
fastboot -w update rom.zip
```

`-w` **erases your data**. To update the same ROM and keep data, leave it out, but only if the maintainer says that is supported.

## Update a custom ROM

Use its built-in updater, or **Apply from ADB** in recovery. If the maintainer doesn't say updating without a wipe is supported, do a clean install.

## Can I relock the bootloader afterwards?

No, not while a custom ROM is installed: it may brick the phone. [Return to stock first](unlock.md#relock-the-bootloader).

## Go back to Nothing OS

[Flash stock firmware](stock-rom.md) with a data wipe.

---

Source: [Nothing Archive - Flashing Custom ROM](https://nothingarchive.tech/docs/guides#flashing-custom-rom).
