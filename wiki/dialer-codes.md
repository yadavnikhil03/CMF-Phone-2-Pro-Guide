# Test Your Phone with Dialer Codes

Open the **Phone** app and type a code. Most open by themselves, without pressing call.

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
- The archive lists these codes for Nothing OS in general, so one may not work on your version.

## More hidden tests

1. Dial `*#*#9#*#*`.
2. Tap the phone icon in the middle of the screen **10 times**.
3. Enter the password `nothing`.

Only run tests there. Don't change settings you don't understand.

## If a test fails

Try [updating](ota-sideload.md) first. If it still fails, it may be a hardware fault: [Support and Repair](support-and-repair.md).

## Battery health

The archive describes a hidden **Battery Information** page (maximum capacity, cycle count), but it was tested only on the Phone (3a), (3) and (4a) series, **not on this phone**. If you want to try, it changes nothing on your phone: [archive guide](https://nothingarchive.tech/docs/guides#battery-information-check).

---

Source: [Nothing Archive - Dialer Codes](https://nothingarchive.tech/docs/guides#dialer-codes).
