# Troubleshooting

## Start here: 3 steps for most problems

1. **Update.** Many known problems were fixed in an update. See the table below, then [Update Your Phone](ota-sideload.md).
2. **Test.** Think a part is faulty? Dial `*#*#0#*#*` to [test the hardware](dialer-codes.md).
3. **Ask.** Still there? [Contact support](support-and-repair.md). `*#*#569#*#*` opens Nothing's Feedback / Log tool.

## Was my problem fixed in an update?

These come from Nothing's release notes for this phone. If your build is **older** than the one shown, update first.

| Problem | Addressed in build |
| :--- | :--- |
| **Battery, heat and charging** | |
| Slow charging in some cases | `V3.2-250526-1427` |
| Won't charge by cable in some cars | `B4.1-260415-1710` |
| Battery use during WhatsApp video calls | `V3.2-250903-2153` |
| Hot while using the camera in WhatsApp | `V3.2-250903-2153` |
| **Calls, network and Bluetooth** | |
| Noise during calls (very rare) | `V3.2-250616-1258` |
| Wi-Fi switches to a weaker network | `B4.0-260108-1654` |
| Earphone mic stops after reconnecting, on a WhatsApp call while playing PUBG | `B4.0-260108-1654` |
| No call audio when switching headphones | `B4.0-260226-1122` |
| No headphone sound after resetting the sample rate with LHDC or LDAC | `B4.0-260226-1122` |
| Can't change hotspot "Speed and compatibility" | `B4.0-260226-1122` |
| Bluetooth transfers or reliability | `B4.1-260928-1137`, `B4.1-261028-1604` |
| **Screen, lock screen and notifications** | |
| Late notifications in a few apps | `V3.2-250715-1813` |
| Notifications crash unexpectedly | `B4.1-260812-1729` |
| Pattern unlock or lock screen unstable | `V3.2-250616-1258`, `B4.1-260812-1729` |
| Always On Display unstable | `V3.2-250526-1427` |
| Display errors in notifications or Quick Settings | `B4.1-260415-1710` |
| Auto Shazam widget ignores taps on the lock screen | `B4.0-260108-1654` |
| **Camera and gallery** | |
| Night photos too warm or grey | `V3.2-250526-1427` |
| Black screen when importing camera presets | `V3.2-250526-1427` |
| Noisy telephoto photos (very rare) | `V3.2-250616-1258` |
| Purple edges in backlit portraits | `V3.2-250715-1813` |
| Expert mode presets return to the wrong zoom | `B4.0-260226-1122` |
| Videos stutter in Gallery | `V3.2-250526-1427` |
| **Other** | |
| NFC cards sometimes not read | `V3.2-250526-1427`, `V3.2-250715-1813` |

Full list: [Updates and Fixes](updates.md).

## Updates

| Problem | Fix |
| :--- | :--- |
| The update hasn't arrived | [Install it yourself](ota-sideload.md), no computer needed |
| `*#*#682#*#*` does nothing | You may have the Nothing Beta Updater app. Open **Settings > System > Update to Beta version** |
| The updater can't see the file, or shows "unknown error" | Tap **Browse** and choose the file yourself |
| The update fails on a rooted phone | [Undo your changes first](ota-sideload.md#rooted-phones-undo-changes-first) |
| Warm phone or faster battery drain just after updating | Nothing's notes say this is temporary |

## Phone won't start

| Situation | Fix |
| :--- | :--- |
| It began right after rooting | [Put back the stock `init_boot`](recovery.md#bootloop-after-rooting) |
| It began after flashing, and the bootloader is unlocked | [Flash stock firmware](stock-rom.md) |
| You never modified it, or the bootloader is locked | [Support and Repair](support-and-repair.md) |

## Computer and flashing

| Problem | Fix |
| :--- | :--- |
| Computer doesn't see the phone | [Set up your computer](tools.md#not-detected) |
| Firmware won't extract | [Extraction problems](firmware-download.md#something-went-wrong) |
| Flashing stopped with an error | **Don't restart into the system.** [What to do](stock-rom.md#if-an-image-fails) |
| Sideload stops at 47% | [Usually normal](custom-rom.md#is-it-stuck-at-47) |
| No signal or fingerprint after flashing | [Restore your partition backup](backup-restore.md#restore-the-partitions) |

---

Source: [Nothing Archive - Galaga changelogs](https://nothingarchive.tech/docs/changelogs/galaga) and [Guides](https://nothingarchive.tech/docs/guides).
