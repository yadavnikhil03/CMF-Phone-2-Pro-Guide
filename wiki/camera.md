# Install Google Camera (GCam)

GCam ports are unofficial camera apps. Results vary, so keep your normal camera app as well.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Not needed, and no root | No | A file manager app |

## Step 1: Download a config

A config is a settings file. It only fits the app version it was made for.

Start with **[Flame-MediaTek v1](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/251010_Flame-MediaTek_v1_LMC_8.4-R18_Unknown.xml)** for the app **LMC 8.4 R18**. Open the link and press **Download raw file**.

<details>
<summary>Other configs for this phone</summary>

| Config | App you need | Date |
| :--- | :--- | :--- |
| [CMF2P by Shivansh](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/260528_CMF2P_MGC_9.3.160_v33_Shivansh.xml) | [MGC](https://www.celsoazevedo.com/files/android/google-camera/dev-bsg/) 9.3.160 v33 | May 2026 |
| [Infinity by IronHrt](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/250614_Infinity_LMC_8.4-R18_IronHrt.xml) | [LMC](https://www.celsoazevedo.com/files/android/google-camera/dev-hasli/) 8.4 R18 | June 2025 |

CMF2P is the newest, but the archive only explains how to import configs into LMC. For MGC, follow the instructions of the app's developer.

</details>

## Step 2: Install the camera app

Download and install **[LMC](https://www.celsoazevedo.com/files/android/google-camera/dev-hasli/) 8.4 R18**. If the page offers several versions, choose the **Aweme** one, which the archive recommends for MediaTek phones.

Open it once and allow the permissions it asks for.

## Step 3: Move the config into the LMC folder

The app creates a folder in internal storage called `LMC` plus the version, for example `LMC8.4`. Use your file manager to move the `.xml` file there.

## Step 4: Import the config

1. Open LMC again.
2. **Double-tap the empty area between the shutter button and the camera switch icon.**
3. Choose the config and tap **Import**.

<!-- demo: gcam-import -->

## Done

Take a few photos and compare them with your normal camera app.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| The config isn't in the list | Check that the `.xml` file is directly in the `LMC` folder, and that the app version matches the config |
| Photos got worse after a system update | The archive says this can happen. Look for a [newer config](https://github.com/spike0en/nothing_archive/tree/main/gcam/galaga) |
| You prefer the built-in camera | Try ready-made presets from [Nothing Playground](https://playground.nothing.tech/presets). Camera bugs are often fixed in [updates](updates.md) |

---

Source: [Nothing Archive - Photography](https://nothingarchive.tech/docs/photography).
