# Install a Fastboot ROM

Use this only if the ROM zip contains many `.img` files. If it contains `payload.bin`, use [Install a Custom ROM](custom-rom.md).

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | **Yes, everything** | A fastboot ROM made for Galaga |

## Step 1: Unlock the bootloader

<!-- include: unlock.md -->
Do all steps in [Unlock the Bootloader](unlock.md), then come back here. It includes setting up the computer and the backup.
<!-- /include -->

## Step 2: Read the ROM's notes

Some of these ROMs need a specific Nothing OS firmware version first. If yours does, [install that version](stock-rom.md) before you continue.

## Step 3: Put the phone in bootloader mode

Turn the phone off, hold **Power + Volume Down**, and let go of Power when the logo appears. Connect the cable and check:

```bash
fastboot devices
```

<!-- demo: bootloader-keys -->

## Step 4: Install the ROM

Open a terminal in the folder with the ROM and use the real name of your file. `-w` **erases your data**:

```bash
fastboot -w update rom.zip
```

Updating the same ROM and want to keep your data? Leave out `-w`, but only if the maintainer says that is supported.

## Done

The phone starts into the new ROM. **Don't relock the bootloader** while it is installed: it may brick the phone.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| `fastboot devices` shows nothing | [Set Up Your Computer](tools.md#if-it-doesnt-work) |
| The phone won't start | [Reinstall Nothing OS](stock-rom.md) |

---

Source: [Nothing Archive - Flashing Custom ROM](https://nothingarchive.tech/docs/guides#flashing-custom-rom).
