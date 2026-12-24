# Flash Stock Firmware (Unbrick, Downgrade, Return to Stock)

This reinstalls the whole official system from a computer. Use it when:

- the phone is stuck restarting or won't get past the logo,
- you want an older Nothing OS version,
- you want to go back to stock from a custom ROM, or before relocking.

> **Before you start**
> - The bootloader **must already be unlocked**. If the phone won't start and the bootloader is locked, this method won't work: go to [Support and Repair](support-and-repair.md).
> - A clean flash or a downgrade **erases everything**.
> - Use a good cable, charge the phone, and keep the computer awake and online.

## Step 1: Prepare the folder

Follow [Download and Extract the Firmware](firmware-download.md) until you have **35 `.img` files**, the hash file and `flash_all.bat` (or `flash_all.sh`) in one folder.

## Step 2: Put the phone in bootloader mode

- **Phone starts normally:** connect it and run `adb reboot bootloader`.
- **Phone won't start:** hold **Power + Volume Down**, and let go of Power when the logo appears.

On Windows, open **Device Manager**. You must see **Android Bootloader Interface**. If not, fix the [USB driver](tools.md) first.

## Step 3: Run the script

- **Windows:** double-click `flash_all.bat` and allow administrator access.
- **Linux and macOS:** in the folder, run:

  ```bash
  chmod +x flash_all.sh
  bash flash_all.sh
  ```

It downloads the latest platform-tools by itself.

## Step 4: Answer the questions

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
| Flashing ... failed, continue? | `N`, then read *If an image fails* below |
| Reboot to system? | `Y`, **only if there were no errors** |

The script flashes slot A. During the process the phone switches to another screen called *fastbootd*. That is expected, so leave it connected.

## If an image fails

> **Don't restart into the system after an error.** The archive warns that this can soft-brick or hard-brick the phone.

1. Go back to bootloader mode.
2. Fix the cause: a missing or damaged file, the driver, the cable or the USB port.
3. Run the script again from the beginning.

| Problem | Fix |
| :--- | :--- |
| No fastboot device detected | Try another cable and USB port, then reinstall the [driver](tools.md) |
| platform-tools won't download | Download [platform-tools](https://developer.android.com/tools/releases/platform-tools) yourself and unzip it, so a `platform-tools` folder sits next to the script. On Linux and macOS, follow the folder path the script prints |
| The **logical** images fail | Put [super_empty_galaga.img](https://archive.org/download/nothing-archive/spike0en/fullota/galaga/super_empty_galaga.img) in the folder, renamed to `super_empty.img`, and run the script again. It resets the system layout first |

## No computer?

The archive's flasher also has a [Termux version](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris#flashing-with-termux-no-pc) that runs on a second Android phone, using OTG or a USB-C to USB-C cable.

## Afterwards

Set up the phone and [install any newer updates](ota-sideload.md). To lock the bootloader again, read [Relock the bootloader](unlock.md#relock-the-bootloader) first.

**Still completely dead?** See [Recovery and Unbricking](recovery.md).

Video help linked by the archive (general, not specific to this phone): [Droidwin](https://www.youtube.com/watch?v=YCYEjdC3oHM), [The Nothing Lab](https://www.youtube.com/watch?v=l0P9gosl64s), [QZX Tech](https://www.youtube.com/watch?v=66H2MVElyAY).

---

Source: [Nothing Archive - Flashing Stock ROM](https://nothingarchive.tech/docs/guides#flashing-stock-rom-unbrick--downgrade) and [Nothing Flasher, galaga-tetris](https://github.com/spike0en/nothing_flasher/tree/galaga-tetris).
