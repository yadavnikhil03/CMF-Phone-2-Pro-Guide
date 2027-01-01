# Update Your Phone

Use this when an update hasn't reached you yet, or when the normal update keeps failing.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Not needed | No, but a backup is still wise | Wi-Fi and a charged battery |

> **Rooted, or changed any partition?** Use [Update a Rooted Phone](update-rooted.md) instead. This flow will fail until you undo the changes.

<details>
<summary>Is this safe?</summary>

The updater only accepts packages signed by Nothing and checks each file before installing. With a **locked bootloader**, the archive states that an official OTA zip can't brick your phone. Only use files from the archive.

</details>

## Step 1: Find your build number

Open **Settings > About phone** (or **Settings > System > About phone**) and tap the device banner. Note the **Build number**, for example `Galaga_B4.1-260928-1137`. Ignore endings such as `IND`, `EEA` or `TUR`.

<!-- demo: build-number -->

## Step 2: Download the matching file

An update file only works from the **exact build it was made for**. Find your build and tap the links **on your phone**, in order.

<!-- picker: Which build is on your phone now? -->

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

**More than one link?** Install the first file with the steps that follow, then come back here for the next one.

The file has a long random name such as `4b31c3f2...zip`. That is normal. **Don't unzip it.**

<details>
<summary>My build isn't listed, or I want to check for something newer</summary>

This table was built on 25 December 2026. For anything newer, look at the [live firmware page](https://nothingarchive.tech/docs/firmware#galaga). In the **Incremental / Delta OTA** column, the build on the **left** of the arrow must be yours and the link is the build you will get.

![How to read the table: your current build is on the left of the arrow. The example shows a Phone (2)](images/pick-the-right-ota.jpg)

</details>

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

<!-- demo: open-updater -->

## Step 4: Choose the file and install

Pick the `.zip` from your **Download** folder. Then:

| Classic updater | Beta updater |
| :---: | :---: |
| <img src="images/updater-classic-file-selected.jpg" alt="Classic updater with an OTA file loaded" width="260"> | <img src="images/updater-beta-ready.jpg" alt="Beta updater showing Ready to install and an Update button" width="260"> |
| Tap **Directly apply OTA from select** | Tap **Update** |

*These pictures come from the archive and show a Nothing Phone (2), so your build number will look different.*

Let it finish. Tap **Reboot** when asked, or wait for the phone to restart.

<!-- demo: install-update -->

## Step 5: Check your build number again

Look at **Settings > About phone** again. It should show the new build.

**Was there another file to install?** Go back to *Download the matching file* and continue with the next one.

## Done

Your phone is on the build you chose. It may feel warm and use more battery at first. Nothing's own release notes say this returns to normal.

See [what changed in each update](updates.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| File not found, or "unknown error" | Use **Browse** and select the file yourself |
| Browse doesn't help either | Create a folder called `ota` in internal storage, move the `.zip` there, and reopen the updater. It scans that folder |
| Update refuses to install | Check that your current build is exactly the one you chose under *Download the matching file*. Then download the file again |
| It fails and you are rooted | [Update a Rooted Phone](update-rooted.md) |
| You want an **older** version | Updates only go forward. See [Reinstall or Downgrade](stock-rom.md) |
| It keeps failing | [Ask support](support-and-repair.md) first. The last option is [reinstalling Nothing OS from a computer](stock-rom.md), which needs an unlocked bootloader and normally wipes the phone. The archive also suggests a Full OTA, but for this phone only `V3.2-250507-1139` has an official one, and it can't reliably downgrade |

---

Source: [Nothing Archive - OTA Sideloading](https://nothingarchive.tech/docs/guides#ota-sideloading) and [Firmware](https://nothingarchive.tech/docs/firmware#galaga). Screenshots: Nothing Archive, CC BY-NC 4.0.
