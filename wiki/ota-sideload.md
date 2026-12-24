# Update Your Phone

Use this when an update hasn't reached you yet, or when the normal update keeps failing.

**You don't need a computer, root or an unlocked bootloader, and your data is not meant to be wiped.** A backup is still wise.

> **Is this safe?** The updater only accepts packages signed by Nothing and checks each file before installing. With a **locked bootloader**, the archive states that an official OTA zip can't brick your phone. Only use files from the archive.

> **Rooted, or changed any partition?** Do [Undo changes before updating](#rooted-phones-undo-changes-first) first.

## Step 1: Find your build number

Open **Settings > System > About phone**, or tap the device banner at the top of Settings. Note the **Build number**, for example `Galaga_B4.1-260928-1137`. Ignore endings such as `IND`, `EEA` or `TUR`.

## Step 2: Download the matching file

An update file only works from the **exact build it was made for**. Find your build in the first column and tap the links **on your phone**, in order.

| Your build now | Install these, in this order |
| :--- | :--- |
| `Galaga_B4.1-261028-1604` | You are already on the newest build in the archive. |
| `Galaga_B4.1-260928-1137` | [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_B4.1-260812-1729` | [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_B4.1-260615-1653` | [B4.1-260928-1137](https://android.googleapis.com/packages/ota-api/package/b4131a8b96d1d9e24fa028cb780395f34e64a738.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_B4.1-260415-1710` | [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_B4.0-260226-1122` | [B4.1-260615-1653](https://android.googleapis.com/packages/ota-api/package/8ed235434062d541f78953fd51881aa990dbec65.zip) → [B4.1-260928-1137](https://android.googleapis.com/packages/ota-api/package/b4131a8b96d1d9e24fa028cb780395f34e64a738.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_B4.0-260108-1654` | [B4.0-260226-1122](https://android.googleapis.com/packages/ota-api/package/06ecf5bcde86565ba344c11e7c1560a373dc596e.zip) → [B4.1-260615-1653](https://android.googleapis.com/packages/ota-api/package/8ed235434062d541f78953fd51881aa990dbec65.zip) → [B4.1-260928-1137](https://android.googleapis.com/packages/ota-api/package/b4131a8b96d1d9e24fa028cb780395f34e64a738.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_B4.0-251218-2326` | [B4.0-260226-1122](https://android.googleapis.com/packages/ota-api/package/cb17d67bcde2eebc68545865da8ce9561c60bf32.zip) → [B4.1-260615-1653](https://android.googleapis.com/packages/ota-api/package/8ed235434062d541f78953fd51881aa990dbec65.zip) → [B4.1-260928-1137](https://android.googleapis.com/packages/ota-api/package/b4131a8b96d1d9e24fa028cb780395f34e64a738.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_V3.2-251218-2326` | [B4.0-260226-1122](https://android.googleapis.com/packages/ota-api/package/cb17d67bcde2eebc68545865da8ce9561c60bf32.zip) → [B4.1-260615-1653](https://android.googleapis.com/packages/ota-api/package/8ed235434062d541f78953fd51881aa990dbec65.zip) → [B4.1-260928-1137](https://android.googleapis.com/packages/ota-api/package/b4131a8b96d1d9e24fa028cb780395f34e64a738.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/4b31c3f232b3a8a7600c310e57c2e5276ea5966b.zip) |
| `Galaga_V3.2-251103-2121` | [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250903-2153` | [V3.2-251103-2121](https://android.googleapis.com/packages/ota-api/package/4d82ecba33cb1ec6127426051c95f5f15a531fce.zip) → [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250715-1813` | [V3.2-251103-2121](https://android.googleapis.com/packages/ota-api/package/5310b4e126619b1073ab522c9ec1fd1b53789417.zip) → [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250616-1258` | [V3.2-250903-2153](https://android.googleapis.com/packages/ota-api/package/5d26a7b7c27081a303bd2633219934ffeaebdc99.zip) → [V3.2-251103-2121](https://android.googleapis.com/packages/ota-api/package/4d82ecba33cb1ec6127426051c95f5f15a531fce.zip) → [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250526-1427` | [V3.2-251103-2121](https://android.googleapis.com/packages/ota-api/package/49b6d63a836a21160bcb1e81329178935e1a73b2.zip) → [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250507-1139` | [V3.2-250903-2153](https://android.googleapis.com/packages/ota-api/package/7e45972eba5847663234b8d40729bab2be7c6855.zip) → [V3.2-251103-2121](https://android.googleapis.com/packages/ota-api/package/4d82ecba33cb1ec6127426051c95f5f15a531fce.zip) → [B4.1-260415-1710](https://android.googleapis.com/packages/ota-api/package/18b9fd4d0a027ba35c7d549ab9efd4256159c208.zip) → [B4.1-260812-1729](https://android.googleapis.com/packages/ota-api/package/261736f1b93527c68dc67c17e7e610f3d4c98553.zip) → [B4.1-261028-1604](https://android.googleapis.com/packages/ota-api/package/d396449572c08239308109be82dc85d9ffa2501b.zip) |
| `Galaga_V3.2-250425-1517` or older | The [Full OTA of V3.2-250507-1139](https://android.googleapis.com/packages/ota-api/package/2800780fa49032a870618ec026097f5a09aa805b.zip) ([mirror](https://archive.org/download/nothing-archive/spike0en/fullota/galaga/Galaga_V3.2-250507-1139.zip)), then follow the row above |

*More than one link? Install the first, restart, check your build number, then install the next.*

This table was built on 25 December 2026. For anything newer, look at the [live firmware page](https://nothingarchive.tech/docs/firmware#galaga). In the **Incremental / Delta OTA** column, the build on the **left** of the arrow must be yours and the link is the build you will get.

![How to read the table: your current build is on the left of the arrow. The example shows a Phone (2)](images/pick-the-right-ota.jpg)

The file has a long random name such as `4b31c3f2...zip`. That is normal. **Don't unzip it.**

## Step 3: Open the hidden updater

Open the **Phone** app and dial:

```text
*#*#682#*#*
```

It opens by itself. You will see one of these two screens:

| Classic updater | Beta updater |
| :---: | :---: |
| <img src="images/updater-classic-start.jpg" alt="NothingOfflineOtaUpdate screen with the Browse button" width="260"> | <img src="images/updater-beta-start.jpg" alt="Nothing Beta OTA Update screen with the Import File button" width="260"> |
| Tap **Browse** | Tap **Import File** |

**Nothing happens when you dial?** The code may not work if the Nothing Beta Updater app is installed. Open **Settings > System > Update to Beta version** instead.

## Step 4: Choose the file and install

Pick the `.zip` from your **Download** folder. Then:

| Classic updater | Beta updater |
| :---: | :---: |
| <img src="images/updater-classic-file-selected.jpg" alt="Classic updater with an OTA file loaded" width="260"> | <img src="images/updater-beta-ready.jpg" alt="Beta updater showing Ready to install and an Update button" width="260"> |
| Tap **Directly apply OTA from select** | Tap **Update** |

*These pictures come from the archive and show a Nothing Phone (2), so your build number will look different.*

Let it finish. Tap **Reboot** when asked, or wait for the phone to restart.

## Step 5: Check that it worked

Look at the build number again. It should be the new one. The phone may feel warm and use more battery during the update. Nothing's own release notes say this returns to normal afterwards.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| File not found, or "unknown error" | Use **Browse** and select the file yourself |
| Browse doesn't help either | Create a folder called `ota` in internal storage, move the `.zip` there, and reopen the updater. It scans that folder |
| Update refuses to install | Check that your current build exactly matches the left side of the arrow. Then download the file again |
| It fails and you are rooted | [Undo your changes first](#rooted-phones-undo-changes-first) |
| It keeps failing | The archive suggests a Full OTA of the target build. For this phone only `V3.2-250507-1139` has an official one, and it can't reliably downgrade. On newer builds, the remaining option is [flashing stock firmware](stock-rom.md), which needs an unlocked bootloader and normally wipes the phone. [Ask support](support-and-repair.md) before going that far |
| You want an **older** version | Updates only go forward. See [Flash Stock Firmware](stock-rom.md) |

## Rooted phones: undo changes first

Updates check every partition. If one was changed, for example by root, the update stops.

1. Get the `-image-boot` file for the build you are on **now**: [Download and Extract](firmware-download.md).
2. Connect the phone to your computer and run:

   ```bash
   adb reboot bootloader
   ```

3. Flash back **only what you changed**. On this MediaTek phone the archive lists `init_boot`, `vbmeta` and `lk`:

   ```bash
   fastboot flash init_boot init_boot.img
   fastboot flash vbmeta vbmeta.img
   fastboot flash --slot=all lk lk.img
   ```

   - Rooted with Magisk or KernelSU only? You changed `init_boot`.
   - `lk.img` is in the `-image-firmware` file, not in `-image-boot`.
   - Flashed a custom recovery? Also run `fastboot flash vendor_boot vendor_boot.img`.

4. Restart and update normally. If that fails, use the steps above:

   ```bash
   fastboot reboot
   ```

5. Want root again? Patch the `init_boot.img` of the **new** build. Your modules stay. See [Rooting](rooting.md).

---

Source: [Nothing Archive - OTA Sideloading](https://nothingarchive.tech/docs/guides#ota-sideloading) and [Firmware](https://nothingarchive.tech/docs/firmware#galaga). Screenshots: Nothing Archive, CC BY-NC 4.0.
