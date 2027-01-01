# Something Isn't Working Right

For problems with battery, calls, Wi-Fi, Bluetooth, camera, screen or notifications. Do the steps in order and stop as soon as it works.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Not needed | No | Your build number (step 1) |

> **The phone won't start at all?** Use [Phone Won't Start](recovery.md) instead.

## Step 1: Find your build number

Open **Settings > About phone** and tap the device banner. Note the **Build number**, for example `Galaga_B4.1-260928-1137`.

The six digits in the middle are a date: `260928` means 28 September 2026. **A smaller number is an older build.**

<!-- demo: build-number -->

## Step 2: See if an update already fixed it

These fixes come from Nothing's release notes for this phone. Compare the date in the build with yours.

<!-- picker: What is the problem? -->

| Problem | Fixed in build |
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

- **Your build is older than the one shown:** do step 3.
- **Your build is the same or newer, or your problem isn't listed:** do step 3 if you aren't on the newest build yet. Otherwise go to step 4.

## Step 3: Update the phone

Follow [Update Your Phone](ota-sideload.md). You don't need a computer. Then check whether the problem is gone.

Just updated? Nothing's notes say that a warm phone and faster battery use right after an update are temporary.

## Step 4: Test the hardware

Open the **Phone** app and dial:

```text
*#*#0#*#*
```

Test the part that gives you trouble, for example the screen, touch or a sensor. [Test Your Hardware](dialer-codes.md) explains more tests.

## Step 5: Ask for help

- **A test failed:** it may be a hardware fault. Go to [Support and Repair](support-and-repair.md).
- **All tests passed:** report the bug. Dial `*#*#569#*#*` to open Nothing's Feedback / Log tool, or ask in the [Telegram group](https://t.me/CMFPhone2_Global).

## Done

If the problem is gone, you can stop at any step. You don't need to do the rest.

## Problems while updating

| Problem | Fix |
| :--- | :--- |
| The update hasn't arrived | [Install it yourself](ota-sideload.md), no computer needed |
| `*#*#682#*#*` does nothing | You may have the Nothing Beta Updater app. Open **Settings > System > Update to Beta version** |
| The updater can't see the file, or shows "unknown error" | Tap **Browse** and choose the file yourself |
| The update fails on a rooted phone | [Update a Rooted Phone](update-rooted.md) |

## Problems with a computer or flashing

| Problem | Fix |
| :--- | :--- |
| Computer doesn't see the phone | [Set up your computer](tools.md#if-it-doesnt-work) |
| Firmware won't extract | [Extraction problems](firmware-download.md#if-it-doesnt-work) |
| Flashing stopped with an error | **Don't restart into the system.** [What to do](stock-rom.md#if-it-doesnt-work) |
| Sideload stops at 47% | [Usually normal](custom-rom.md#if-it-doesnt-work) |
| No signal or fingerprint after flashing | [Restore your partition backup](partition-restore.md) |
| Bootloop after rooting | [Remove Root or Fix a Bootloop](unroot.md) |

---

Source: [Nothing Archive - Galaga changelogs](https://nothingarchive.tech/docs/changelogs/galaga) and [Guides](https://nothingarchive.tech/docs/guides).
