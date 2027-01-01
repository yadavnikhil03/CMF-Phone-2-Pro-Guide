# Questions and Answers

## Updates

### Do I need a computer to update?

No. [Download the file on your phone and use the hidden updater](ota-sideload.md).

### Can installing an official update file brick my phone?

With a locked bootloader, the archive says no. The updater rejects files that aren't signed by Nothing or don't match.

### Why does it reject my file?

Usually it was made for a different starting build. Find yours in [the download table](ota-sideload.md#step-2-download-the-matching-file).

### Is Nothing OS 5 available?

Not for this phone in the archive, as of 25 December 2026. The newest build is Nothing OS 4.1, `B4.1-261028-1604`. Check the [firmware page](https://nothingarchive.tech/docs/firmware#galaga).

### How long will I get updates?

The archive lists 3 years of Android updates plus 3 more years of security updates. The phone was released on 28 April 2025.

### Can I go back to an older version?

Not reliably with an update file. You need to [flash stock firmware](stock-rom.md), which needs an unlocked bootloader and erases the phone.

## Firmware files

### Which files do I need?

Boot, firmware, **every** logical part and the hash file for a full flash. See [Get the Full Firmware Ready](firmware-download.md). For root you need [only the boot file](get-init-boot.md).

### Do I extract `.001`, `.002` and `.003` separately?

No. Keep them together and extract only `.001`.

### Why is there no `recovery.img`?

This phone doesn't have that partition.

### Can I use Nothing Phone (3a) Lite firmware?

No. The archive lists it separately, as `Galaxian`. Yours is `Galaga`.

## Unlocking and root

### Does unlocking erase my data?

Yes, everything. Relocking does too.

### Can I run LineageOS or another custom ROM and relock the bootloader?

Not safely. The archive warns that relocking with modified partitions may brick the phone. Stay unlocked on a custom ROM, or [go back to stock first, then relock](relock.md).

### Does it void the warranty?

Yes. The archive says you can restore it by reflashing stock and relocking.

### `boot` or `init_boot` for root?

`init_boot`.

### Can I update after rooting?

Yes, after you [undo the changes](update-rooted.md). Then root again.

### Is my phone Qualcomm or MediaTek?

MediaTek. Skip Qualcomm steps such as `modemst1` or EDL in other guides.

## Everyday use

### I forgot my Private Space password.

[Reset it with your lock screen password](private-space-reset.md).

### Can I change the Essential Key?

[Yes](essential-button-remap.md), and some apps need no root.

### Is my screen or sensor broken?

Dial `*#*#0#*#*` and [run the tests](dialer-codes.md).

---

Source: [Nothing Archive](https://nothingarchive.tech/).
