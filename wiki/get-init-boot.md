# Get the `init_boot.img` File

This is the one small file you need to root, to remove root, or to fix a bootloop after rooting. Nothing here changes your phone.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | No | Your exact build number |

## Step 1: Find your exact build number

Open **Settings > About phone** and tap the device banner. Note the **Build number**, for example `Galaga_B4.1-261028-1604`. Ignore endings such as `IND`, `EEA` or `TUR`.

<!-- demo: build-number -->

**The phone doesn't start?** Use the build that was on the phone when you rooted it.

> The file must match your build **exactly**. A wrong one **will cause a bootloop**.

## Step 2: Download the boot file

1. Open the [firmware page](https://nothingarchive.tech/docs/firmware#galaga) and expand **Phone (2) Pro - Galaga**.
2. Find your build's row and press **GitHub** in the last column, **OTA Images**.
3. Scroll down to **Assets** and open it.
4. Download only the file that ends in **`-image-boot.7z`**. It is about 37 MB.

![Phone (2) Pro table in Nothing Archive, with the GitHub button in the OTA Images column](images/archive-firmware-table.png)

The name must start with **`Galaga`**. `Galaxian` and `Tetris` are other phones.

## Step 3: Extract it

1. Install [7-Zip](https://www.7-zip.org/).
2. Right-click the downloaded file, choose **7-Zip > Extract files...** and select an empty folder.
3. Open that folder and find **`init_boot.img`**.

<details>
<summary>macOS, Linux, or a .tar.zst file</summary>

Install `7z` first (on Linux, the `p7zip-full` package). Then, in the download folder:

```bash
7za -y x "*-image-boot.7z"
```

New releases use `.tar.zst` instead of `.7z`. This command works on Windows, macOS and Linux:

```bash
tar --zstd -xf <file>.tar.zst
```

</details>

**Keep this original file.** It is your way back if something goes wrong.

## Done

You have `init_boot.img` from exactly your build, in a folder on your computer.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| 7-Zip reports an error | The download is unfinished or damaged. Download it again |
| Your build is `V3.2-250425-1517` | The archive has no images for it. [Update the phone](ota-sideload.md) first, then use the new build |
| You see `boot.img` and `init_boot.img` | Use **`init_boot`**. The archive says to always prefer it on phones that have both |

---

Source: [Nothing Archive - Firmware](https://nothingarchive.tech/docs/firmware#galaga) and [Rooting](https://nothingarchive.tech/docs/guides#rooting).
