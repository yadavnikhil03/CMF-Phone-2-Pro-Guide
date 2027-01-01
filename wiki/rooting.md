# Root the Phone

Rooting means patching one small file, `init_boot.img`, and flashing it. This flow uses **Magisk** and takes you from a normal phone to a rooted one.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes**, unlocking does | Your exact build number |

> **Know this first**
> - Root **voids the warranty**, and some apps may stop working.
> - Later updates need [extra steps](update-rooted.md).

## Step 1: Unlock the bootloader

<!-- include: unlock.md -->
Do all steps in [Unlock the Bootloader](unlock.md), then come back here. It includes setting up the computer and the backup.
<!-- /include -->

## Step 2: Turn USB debugging on again

Unlocking erased the phone, so this setting is off again.

1. Set up the phone, then open **Settings > About phone** and tap **Build number** 7 times.
2. Open **Settings > System > Developer options** and turn on **USB debugging**.
3. Connect the phone, run `adb devices`, and accept the prompt on the phone.

## Step 3: Get `init_boot.img`

<!-- include: get-init-boot.md -->
Do all steps in [Get the init_boot.img File](get-init-boot.md), then come back here.
<!-- /include -->

## Step 4: Copy the file to the phone

Open a terminal in the folder with `init_boot.img` and run:

```bash
adb push init_boot.img /sdcard/Download/
```

## Step 5: Patch it with Magisk

1. On the phone, install the latest [Magisk](https://github.com/topjohnwu/Magisk/releases) APK and open it.
2. Tap **Install**, then **Patch firmware / image**.
3. Tap **Select from storage**, choose `init_boot.img` from the **Download** folder, and tap **OK**.
4. Wait until it says **Done!**

<!-- demo: patch-magisk -->

In Magisk 30.7 and older, the button is called **Select and Patch a File**.

More detail: [Magisk's own install guide](https://topjohnwu.github.io/Magisk/install.html).

<details>
<summary>Use KernelSU or KernelSU Next instead</summary>

Install [KernelSU](https://github.com/tiann/KernelSU) ([guide](https://kernelsu.org/guide/installation.html)) or [KernelSU Next](https://github.com/KernelSU-Next/KernelSU-Next) ([guide](https://kernelsu-next.github.io/webpage/pages/installation.html)), tap **Not installed**, then choose to patch `init_boot.img`.

You don't need a special kernel. The archive says models launched after the Phone (2) support the KernelSU Next patching method. Use only **one** root app.

</details>

## Step 6: Copy the patched file to the computer

Magisk saves it in the **Download** folder as `magisk_patched-XXXXX.img`. Copy it over USB, or run this with its **real name**:

```bash
adb pull /sdcard/Download/magisk_patched-XXXXX.img
```

## Step 7: Flash the patched file

Use its real name here too:

```bash
adb reboot bootloader
fastboot flash init_boot magisk_patched-XXXXX.img
fastboot reboot
```

## Step 8: Check that root works

Open Magisk. If it asks for an additional setup, accept it and let the phone restart. Magisk should then show as installed.

## Step 9: Back up your partitions

Do this now, before you change anything else. It protects your IMEI, signal and fingerprint.

<!-- include: partition-backup.md -->
Do all steps in [Back Up Your Partitions](partition-backup.md).
<!-- /include -->

## Done

Your phone is rooted, and you have a copy of `init_boot.img` and your partitions.

**Before every system update**, follow [Update a Rooted Phone](update-rooted.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| The phone keeps restarting | [Remove Root or Fix a Bootloop](unroot.md) |
| Magisk says it isn't installed | Check that you flashed the **patched** file, and that you flashed it to `init_boot` |
| `adb` or `fastboot` can't find the phone | [Set Up Your Computer](tools.md#if-it-doesnt-work) |
| Apps detect root | See the [integrity guide](https://github.com/yashaswee-exe/AndroidGuides/wiki/Fix-integrity-and-root-detection) linked by the archive |

## Root modules

The archive has a [root module list](https://nothingarchive.tech/docs/projects#root-modules). Check that a module supports your phone. *CMF True Stereo*, for example, is for the CMF Phone 1.

## Videos and short version

Video help linked by the archive: [orailnoor](https://www.youtube.com/watch?v=v0i4rftKNWs), [Droidwin](https://www.youtube.com/watch?v=4T1ZHDUCBsw), [EpicDroid](https://www.youtube.com/watch?v=vXIBfyX7s-k).

Done this before? Use the [Magisk short version](root-magisk.md).

---

Source: [Nothing Archive - Rooting](https://nothingarchive.tech/docs/guides#rooting).
