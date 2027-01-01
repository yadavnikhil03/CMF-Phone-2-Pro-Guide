# Remove Root or Fix a Bootloop After Rooting

Both have the same fix: put back the original `init_boot.img`. A bootloop after rooting usually means the patched file didn't match your build.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | Not meant to | The original `init_boot.img` of your build |

## Step 1: Get the original `init_boot.img`

Still have the original file from when you rooted? Use it and skip this part.

<!-- include: get-init-boot.md -->
No? Do all steps in [Get the init_boot.img File](get-init-boot.md), then come back here.
<!-- /include -->

## Step 2: Put the phone in bootloader mode

Hold **Power + Volume Down**, and let go of Power when the logo appears. Connect the cable and check:

```bash
fastboot devices
```

You should see a serial number followed by `fastboot`.

<!-- demo: bootloader-keys -->

## Step 3: Flash the original file

Open a terminal in the folder with `init_boot.img` and run:

```bash
fastboot flash init_boot init_boot.img
fastboot reboot
```

## Done

The phone starts normally and is no longer rooted. To root it again, use the file from **exactly** your build: [Root the Phone](rooting.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| `fastboot devices` shows nothing | Try another cable and port, then install the driver: [Set Up Your Computer](tools.md) |
| It still keeps restarting | [Reinstall Nothing OS](stock-rom.md) |

---

Source: [Nothing Archive - Rooting](https://nothingarchive.tech/docs/guides#rooting).
