# Set Up Your Computer

You need this only for unlocking, rooting, flashing and other computer-based steps. A [normal update](ota-sideload.md) needs no computer.

## 1. Install ADB and Fastboot

- **Windows**, in a terminal:

  ```cmd
  winget install --id=Google.PlatformTools -e
  ```

- **macOS or Linux** with Homebrew:

  ```bash
  brew install --cask android-platform-tools
  ```

- **Or by hand:** download [Android Platform Tools](https://developer.android.com/studio/releases/platform-tools), unzip it, and open a terminal in that folder. On Windows, press `Shift` + right-click in the folder and choose *Open Command Prompt/PowerShell here*.

## 2. Install the USB driver (Windows only)

Install the [Google USB driver](https://developer.android.com/studio/run/win-usb). The archive links to help for [USB](https://droidwin.com/android-usb-drivers) and [Fastboot](https://droidwin.com/how-to-install-fastboot-drivers-in-windows-11/) drivers. macOS and Linux need no driver.

## 3. Prepare the phone

1. **Settings > About phone**: tap **Build number** 7 times.
2. **Settings > System > Developer options**: turn on **USB debugging**.
3. Only if you plan to unlock the bootloader: also turn on **OEM unlocking**.

## 4. Test the connection

```bash
adb devices
```

Accept the USB debugging prompt on the phone. You should see a serial number followed by `device`.

To test fastboot:

```bash
adb reboot bootloader
fastboot devices
```

You should see a serial number followed by `fastboot`. On Windows, Device Manager should show **Android Bootloader Interface**. To return to normal, run `fastboot reboot`.

## Not detected?

1. Try another USB cable and another port.
2. If it says `unauthorized`, unlock the phone, reconnect the cable and accept the prompt.
3. On Windows, reinstall the USB driver.

---

Source: [Nothing Archive - Prerequisites and Tools](https://nothingarchive.tech/docs/guides#prerequisites--tools).
