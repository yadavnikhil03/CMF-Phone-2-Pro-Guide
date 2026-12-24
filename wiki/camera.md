# Google Camera (GCam)

GCam ports are unofficial camera apps. Results vary, so keep your normal camera app as well. **You don't need root.**

## 1. Choose a config and its matching app

A config is a settings file, and it only fits the app version it was made for. The archive has three for this phone:

| Config | App you need | Date |
| :--- | :--- | :--- |
| [CMF2P by Shivansh](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/260528_CMF2P_MGC_9.3.160_v33_Shivansh.xml) | [MGC](https://www.celsoazevedo.com/files/android/google-camera/dev-bsg/) 9.3.160 v33 | May 2026 |
| [Flame-MediaTek v1](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/251010_Flame-MediaTek_v1_LMC_8.4-R18_Unknown.xml) | [LMC](https://www.celsoazevedo.com/files/android/google-camera/dev-hasli/) 8.4 R18 | October 2025 |
| [Infinity by IronHrt](https://github.com/spike0en/nothing_archive/blob/main/gcam/galaga/250614_Infinity_LMC_8.4-R18_IronHrt.xml) | [LMC](https://www.celsoazevedo.com/files/android/google-camera/dev-hasli/) 8.4 R18 | June 2025 |

The newest is a sensible first try, but the archive only has step-by-step import instructions for LMC. If the app offers several versions, choose the **Aweme** one, which the archive recommends for MediaTek phones.

On the config's page, press **Download raw file** to save it.

## 2. Import it (LMC)

1. Install LMC, open it once and allow the permissions it asks for.
2. It creates a folder in internal storage called `LMC` plus the version, for example `LMC8.4`. Move the `.xml` file there.
3. Open LMC again and **double-tap the empty area between the shutter button and the camera switch icon**.
4. Choose the config and tap **Import**.

For the MGC config, follow the instructions of the app's developer.

## Photos look worse after an update?

The archive says configs can get worse after a big system update. Look for a [newer config](https://github.com/spike0en/nothing_archive/tree/main/gcam/galaga).

## Prefer the built-in camera?

Try ready-made presets from [Nothing Playground](https://playground.nothing.tech/presets). Camera bugs are often fixed in [updates](updates.md).

---

Source: [Nothing Archive - Photography](https://nothingarchive.tech/docs/photography).
