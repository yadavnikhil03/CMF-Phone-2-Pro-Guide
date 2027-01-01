# Test Your Hardware

Find out whether the screen, touch or a sensor is faulty, using the tests built into the phone.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Not needed | No | The Phone app |

## Step 1: Open the hardware test

Open the **Phone** app and dial this code. It opens by itself, without pressing call.

```text
*#*#0#*#*
```

## Step 2: Test the part you suspect

Choose the matching test: screen, touch or sensors. Note which test fails.

## Step 3: Run more tests

Dial this code to open **Nothing Diagnostics**:

```text
*#*#9#*#*
```

There are more hidden tests in it:

1. Tap the phone icon in the middle of the screen **10 times**.
2. Enter the password `nothing`.

Only run tests there. Don't change settings you don't understand.

## Done

- **Everything passed:** the hardware is probably fine. Go to [Something Isn't Working Right](troubleshooting.md).
- **A test failed:** [update the phone](ota-sideload.md) and test again. If it still fails, go to [Support and Repair](support-and-repair.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| A code does nothing | The archive lists these codes for Nothing OS in general, so one may not work on your version. Try the other one |

## All dialer codes

| Code | What it opens | Use it when |
| :--- | :--- | :--- |
| `*#*#0#*#*` | Hardware test: screen, sensors, touch | Touch, display or a sensor seems faulty |
| `*#*#9#*#*` | Nothing Diagnostics | You want more tests |
| `*#06#` | IMEI and serial number | Support asks for them |
| `*#*#4636#*#*` | Phone, battery, usage and Wi-Fi info | Checking network or battery details |
| `*#*#682#*#*` | Offline updater | [Installing an update yourself](ota-sideload.md) |
| `*#*#569#*#*` | Nothing Feedback / Log tool | Reporting a bug |
| `*#07#` | SAR and regulatory info | |
| `*#*#225#*#*` | Calendar storage info | |
| `*#*#426#*#*` | Google Play / Firebase diagnostics | |

- `*#*#682#*#*` won't work if Nothing Beta Hub is installed.
- **Your IMEI is private.** Don't post it or show it in screenshots.

## Battery health

The archive describes a hidden **Battery Information** page (maximum capacity, cycle count), but it was tested only on the Phone (3a), (3) and (4a) series, **not on this phone**. If you want to try, it changes nothing on your phone: [archive guide](https://nothingarchive.tech/docs/guides#battery-information-check).

---

Source: [Nothing Archive - Dialer Codes](https://nothingarchive.tech/docs/guides#dialer-codes).
