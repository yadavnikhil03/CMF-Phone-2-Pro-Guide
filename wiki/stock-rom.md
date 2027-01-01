# Reinstall Nothing OS (Unbrick or Downgrade)

This reinstalls the whole official system from a computer. Use it when the phone is stuck restarting, when you want an older version, or to leave a custom ROM.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes**, for a clean install or downgrade | An unlocked bootloader and about 4.2 GB of downloads |

## Step 1: Check that the bootloader is unlocked

An unlocked phone shows an **Orange State** warning each time it starts.

- **You see it:** go to the next step.
- **You don't, and the phone works:** [unlock the bootloader](unlock.md) first. This erases the phone.
- **You don't, and the phone won't start:** stop here. This method won't work, so go to [Support and Repair](support-and-repair.md).

## Step 2: Save your data if you can

If the phone still starts, [back up your data](backup-restore.md). If it doesn't start, skip this step.

## Step 3: Install the tools on your computer

<!-- include: tools.md 1-2 -->
Do steps 1 and 2 in [Set Up Your Computer](tools.md), then come back here.
<!-- /include -->

## Step 4: Get the firmware ready

<!-- include: firmware-download.md -->
Do all steps in [Get the Full Firmware Ready](firmware-download.md), then come back here.
<!-- /include -->

## Step 5: Put the phone in bootloader mode

Charge the phone first and use a good cable.

- **Phone won't start:** hold **Power + Volume Down**, and let go of Power when the logo appears.
- **Phone works:** turn on [USB debugging](tools.md), connect it and run `adb reboot bootloader`. You can also turn it off and use the same keys.

On Windows, open **Device Manager**. You must see **Android Bootloader Interface**. If not, reinstall the USB driver.

<!-- demo: bootloader-keys -->

## Step 6: Run the script

Keep the computer awake and online. The script downloads the latest platform-tools by itself.

**Windows:** double-click `flash_all.bat` and allow administrator access.

**Linux and macOS:** in the folder, run:

```bash
chmod +x flash_all.sh
bash flash_all.sh
```

## Step 7: Answer its questions

These are the Windows script's questions, in order. The Linux and macOS version asks similar ones.

| The script asks | Answer |
| :--- | :--- |
| Is your device bootloader unlocked? | `Y`, if it is |
| Are you in bootloader mode? | `Y` |
| Are your fastboot drivers properly installed? | `Y`, if you saw *Android Bootloader Interface* |
| Begin (Y) or skip hash (N) verification | `Y` |
| **Wipe Data?** | `Y` for a clean flash or **downgrade** (erases everything). `N` only to upgrade and keep data |
| Flash images on both slots? | `N` if unsure |
| **Disable android verified boot?** | **`N`**. With `Y` you can't lock the bootloader later |
| Flashing ... failed, continue? | `N`, then open the help for this step |
| Reboot to system? | `Y`, **only if there were no errors** |

The script flashes slot A. During the process the phone switches to another screen called *fastbootd*. That is expected, so leave it connected.

<!-- demo: flash-script -->

## Done

The phone starts and shows the setup screen. Set it up and [install any newer updates](ota-sideload.md).

Want to lock the bootloader again? Follow [Go Back to Stock and Relock](relock.md).

## If it doesn't work

> **Don't restart into the system after an error.** The archive warns that this can soft-brick or hard-brick the phone. Go back to bootloader mode, fix the cause, and run the script again from the beginning.

| Problem | What to do |
| :--- | :--- |
| An image fails to flash | Check for a missing or damaged file, then try another cable and USB port |
| No fastboot device detected | Try another cable and USB port, then reinstall the [driver](tools.md) |
| platform-tools won't download | Download [platform-tools](https://developer.android.com/tools/releases/platform-tools) yourself and unzip it, so a `platform-tools` folder sits next to the script. On Linux and macOS, follow the folder path the script prints |
| The **logical** images fail | Put [super_empty_galaga.img](https://archive.org/download/nothing-archive/spike0en/fullota/galaga/super_empty_galaga.img) in the folder, renamed to `super_empty.img`, and run the script again. It resets the system layout first |
| No signal or fingerprint afterwards | [Fix Lost Signal or Fingerprint](partition-restore.md) |
| The phone is still completely dead | [Phone Won't Start](recovery.md#hard-brick-last-resort) |

## No computer?

The archive's flasher also has a [Termux version](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris#flashing-with-termux-no-pc) that runs on a second Android phone, using OTG or a USB-C to USB-C cable.

## Videos

Video help linked by the archive (general, not specific to this phone): [Droidwin](https://www.youtube.com/watch?v=YCYEjdC3oHM), [The Nothing Lab](https://www.youtube.com/watch?v=l0P9gosl64s), [QZX Tech](https://www.youtube.com/watch?v=66H2MVElyAY).

---

Source: [Nothing Archive - Flashing Stock ROM](https://nothingarchive.tech/docs/guides#flashing-stock-rom-unbrick--downgrade) and [Nothing Flasher, galaga-tetris](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris).
