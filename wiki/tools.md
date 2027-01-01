# Set Up Your Computer

You need this only for unlocking, rooting, flashing and other computer-based steps. A [normal update](ota-sideload.md) needs no computer.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Windows, macOS or Linux | No | A good USB cable |

## Step 1: Install ADB and Fastboot

These are the two small tools that talk to the phone.

**Windows:** open a terminal and run:

```cmd
winget install --id=Google.PlatformTools -e
```

<details>
<summary>macOS, Linux, or installing by hand</summary>

On macOS or Linux with Homebrew:

```bash
brew install --cask android-platform-tools
```

By hand: download [Android Platform Tools](https://developer.android.com/studio/releases/platform-tools), unzip it, and open a terminal in that folder. On Windows, press `Shift` + right-click in the folder and choose *Open Command Prompt/PowerShell here*.

</details>

## Step 2: Install the USB driver (Windows only)

Install the [Google USB driver](https://developer.android.com/studio/run/win-usb). macOS and Linux need no driver, so skip this step there.

Need help? The archive links to guides for the [USB](https://droidwin.com/android-usb-drivers) and [Fastboot](https://droidwin.com/how-to-install-fastboot-drivers-in-windows-11/) drivers.

## Step 3: Turn on USB debugging

1. Open **Settings > About phone** and tap **Build number** 7 times.
2. Open **Settings > System > Developer options** and turn on **USB debugging**.

<!-- demo: usb-debugging -->

## Step 4: Test the connection

Connect the phone with the cable and run:

```bash
adb devices
```

Accept the USB debugging prompt on the phone. You should see a serial number followed by `device`.

<!-- demo: allow-usb -->

Now test fastboot:

```bash
adb reboot bootloader
fastboot devices
```

You should see a serial number followed by `fastboot`. On Windows, Device Manager should show **Android Bootloader Interface**.

Go back to the normal system:

```bash
fastboot reboot
```

## Done

Both `adb devices` and `fastboot devices` show your phone.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| The phone isn't listed | Try another USB cable and another port |
| It says `unauthorized` | Unlock the phone, reconnect the cable and accept the prompt |
| Still nothing on Windows | Install the USB driver again |

---

Source: [Nothing Archive - Prerequisites and Tools](https://nothingarchive.tech/docs/guides#prerequisites--tools).
