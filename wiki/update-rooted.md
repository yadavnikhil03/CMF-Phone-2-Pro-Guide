# Update a Rooted Phone

Updates check every partition. If root or anything else changed one, the update stops. So you undo the change, update, and then root again.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | No, but a backup is still wise | The boot file of the build you have **now** |

## Step 1: Get the original boot file

<!-- include: get-init-boot.md -->
Do all steps in [Get the init_boot.img File](get-init-boot.md) for the build you are on **now**, then come back here.
<!-- /include -->

## Step 2: Undo your changes

Connect the phone, open a terminal in the folder with the images, and go to the bootloader:

```bash
adb reboot bootloader
```

**Rooted with Magisk or KernelSU only?** You changed `init_boot`, so this is enough:

```bash
fastboot flash init_boot init_boot.img
```

<details>
<summary>I also changed something else</summary>

Flash back **only what you changed**. On this MediaTek phone the archive lists `init_boot`, `vbmeta` and `lk`:

```bash
fastboot flash vbmeta vbmeta.img
fastboot flash --slot=all lk lk.img
```

- `lk.img` is in the `-image-firmware` file, not in `-image-boot`.
- Flashed a custom recovery? Also run `fastboot flash vendor_boot vendor_boot.img`.

</details>

Then start the phone:

```bash
fastboot reboot
```

## Step 3: Install the update

Try the normal update in **Settings** first. If it works, skip this part.

<!-- include: ota-sideload.md 2-5 -->
If it fails, do steps 2 to 5 in [Update Your Phone](ota-sideload.md), then come back here.
<!-- /include -->

## Step 4: Root again (only if you want to)

Follow [Root the Phone](rooting.md) with the `init_boot.img` of the **new** build. Your bootloader is still unlocked, so skip that part. Your modules stay.

## Done

**Settings > About phone** shows the new build. If you rooted again, Magisk shows as installed.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| The update still fails | Another partition is still changed. Open *I also changed something else* under *Undo your changes* |
| The phone keeps restarting | [Remove Root or Fix a Bootloop](unroot.md) |

---

Source: [Nothing Archive - OTA Sideloading](https://nothingarchive.tech/docs/guides#ota-sideloading).
