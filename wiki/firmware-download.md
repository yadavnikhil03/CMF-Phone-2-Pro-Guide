# Download and Extract the Firmware

This page gets you from "I have nothing" to "I have one folder that is ready to flash". It only prepares files on your computer, so nothing here can harm your phone.

> **Only want a normal update?** You don't need this page. A normal update is one `.zip` file: see [Update Your Phone](ota-sideload.md).

## 1. What do you need?

| Your goal | Files to download |
| :--- | :--- |
| Install an update | One OTA `.zip`: see [Update Your Phone](ota-sideload.md) |
| Root the phone | Only `-image-boot` |
| Undo root before an update | `-image-boot`. Add `-image-firmware` if you also changed `lk` |
| Fix a phone that won't start, downgrade, or return to stock | **All of them**: boot, firmware, every logical part, and the hash file |

## 2. Choose the right build

- **Rooting or undoing root:** the build must match your phone *exactly*. Look in **Settings > About phone**, tap the device banner, and read the build number, for example `Galaga_B4.1-261028-1604`. Ignore endings such as `IND`, `EEA` or `TUR`.
- **Full flash:** pick the build you want to end up on.

The name must start with **`Galaga`**. That is the CMF Phone 2 Pro. `Galaxian` is the Nothing Phone (3a) Lite and `Tetris` is the CMF Phone 1. Don't use those files.

## 3. Download the files

1. Open the [firmware page](https://nothingarchive.tech/docs/firmware#galaga) and expand **Phone (2) Pro - Galaga**.
2. Find your build's row and press **GitHub** in the last column, **OTA Images**.

![Phone (2) Pro table in Nothing Archive, with the GitHub button in the OTA Images column](images/archive-firmware-table.png)

3. Scroll down to **Assets** and open it.

![The files attached to build Galaga_B4.1-261028-1604](images/release-files.png)

For a **full flash** of `Galaga_B4.1-261028-1604`, download these six files into one new folder, for example `C:\CMF`:

| File | Size on GitHub | What it is |
| :--- | :--- | :--- |
| `Galaga_B4.1-261028-1604-hash.sha256` | 3.53 KB | Checksums, to prove nothing is damaged |
| `Galaga_B4.1-261028-1604-image-boot.7z` | 36.8 MB | Boot images |
| `Galaga_B4.1-261028-1604-image-firmware.7z` | 52.6 MB | Modem and low-level firmware |
| `Galaga_B4.1-261028-1604-image-logical.7z.001` | 1.95 GB | System, part 1 |
| `Galaga_B4.1-261028-1604-image-logical.7z.002` | 1.95 GB | System, part 2 |
| `Galaga_B4.1-261028-1604-image-logical.7z.003` | 211 MB | System, part 3 |

**Skip** "Source code (zip)" and "Source code (tar.gz)". They are not firmware.

<details>
<summary>Your build has different files?</summary>

- **Number of parts:** builds from May to September 2025 (`250526` to `250903`) have **four** logical parts, `.001` to `.004`. Always download every part that is listed.
- **`Galaga_V3.2-250507-1139`** has no logical parts. Get those images from its [Full OTA](https://android.googleapis.com/packages/ota-api/package/2800780fa49032a870618ec026097f5a09aa805b.zip) with a [payload dumper](https://github.com/search?q=payload+dumper&type=repositories).
- **`Galaga_V3.2-250425-1517`** has no image download in the archive.
- **`.tar.zst` instead of `.7z`:** the archive now uses this format for new releases. The steps are the same, and section 5 covers both.

</details>

## 4. Understand the `.001`, `.002`, `.003` parts

These are **one big archive cut into pieces**. They are not separate archives.

- Keep all parts in the **same folder**.
- Wait until **every** part has finished downloading.
- Open **only the `.001` file**. 7-Zip reads the other parts by itself.
- **Don't rename them.** Some download managers add an extra ending. If you see `...logical.7z.001.7z`, rename it back to `...logical.7z.001`, and do the same for `.002` and `.003`.

> Can't see the full names on Windows? In File Explorer turn on **View > Show > File name extensions**.

## 5. Extract the files

### Option A: the archive's script (recommended)

It extracts everything and can also download the correct flashing script.

**Windows**

1. Install [7-Zip](https://www.7-zip.org/). The `.7z` files need it.
2. Open [extract.bat](https://github.com/spike0en/nothing_archive/blob/main/scripts/extract.bat) and press the **Download raw file** button at the top right of the code.
3. Put `extract.bat` in the same folder as your downloads and double-click it.
4. Answer its questions:

| The script asks | Type |
| :--- | :--- |
| Select categories to extract | `A` for all (or `1` if you only need boot images) |
| Proceed with default timestamped extraction directory? | `Y` |
| Download the Fastboot flashing script for your model? | `Y` for a full flash, `N` for root |
| Select your device model | `8` (CMF Phone (1) - Phone (2) Pro - Phone (3a) Lite) |
| Open extracted folder in Explorer? | `Y` |

You get a new folder named like `flash_20261225_143000`. The images and `flash_all.bat` are inside it.

5. **Move the `-hash.sha256` file into that new folder yourself.** The script doesn't move it.

**Linux and macOS**

Install `7z` first (on Linux, the `p7zip-full` package). Put [extract.sh](https://github.com/spike0en/nothing_archive/blob/main/scripts/extract.sh) next to the downloads, then run:

```bash
bash extract.sh
```

### Option B: by hand on Windows

1. Install [7-Zip](https://www.7-zip.org/).
2. Make an empty folder for the images, for example `C:\CMF\flash`.
3. Right-click `...image-boot.7z`, choose **7-Zip > Extract files...** and select that folder.
4. Do the same with `...image-firmware.7z`.
5. Do the same with `...image-logical.7z.001`. **Don't extract `.002` or `.003`.**
6. Move the `-hash.sha256` file into the folder.
7. For a full flash, open [flash_all.bat for this phone](https://github.com/spike0en/nothing_flasher/blob/galaga-tetris/Windows/flash_all.bat), press **Download raw file**, and put it in the folder too.

![Where to download flash_all.bat: the download icon beside Raw. The branch must say galaga-tetris](images/flasher-download.png)

Check that the branch box on the left says **`galaga-tetris`**. That is the version for this phone.

<details>
<summary>By hand on Linux or macOS, and for .tar.zst files</summary>

For `.7z` files, from the download folder:

```bash
7za -y x "*.7z*"
```

For `.tar.zst` files:

```bash
for f in *.tar.zst; do tar --zstd -xf "$f"; done
cat *-image-logical.tar.zst.[0-9][0-9][0-9] | tar --zstd -xf -
```

On Windows, extract a single `.tar.zst` with the command below. For split `.tar.zst.001` parts use `extract.bat`.

```cmd
tar --zstd -xf <file>.tar.zst
```

</details>

## 6. Check your folder

For a full flash, **all of these must sit directly in one folder**, not in sub-folders:

```text
flash folder
├── flash_all.bat            (flash_all.sh on Linux and macOS)
├── Galaga_...-hash.sha256
│
├── From image-boot (5)
│   boot  dtbo  init_boot  vbmeta  vendor_boot
│
├── From image-firmware (20)
│   apusys  ccu  connsys_bt  connsys_gnss  connsys_wifi
│   dpm  gpueb  gz  lk  logo  mcf_ota  mcupm  modem
│   pi_img  preloader_raw  scp  spmfw  sspm  tee  vcp
│
└── From image-logical (10)
    odm  odm_dlkm  product  system  system_dlkm
    system_ext  vbmeta_system  vbmeta_vendor
    vendor  vendor_dlkm
```

Each name ends in `.img`, so you should count **35 `.img` files**. A small `spike0en_nothing_archive.txt` file is normal too.

**There is no `recovery.img`, and that is correct.** This phone doesn't have that partition.

## 7. Check that nothing is damaged

**Windows:** `flash_all.bat` offers to do this before it flashes. Press `Y` when it asks to begin hash verification.

> Newer hash files begin with a few information lines starting with `#`. From reading the script, it may count those lines as "missing". What matters is that every **`.img`** file says `[VALID]`. If any `.img` is `[INVALID]` or `[MISSING]`, stop and fix that file.

To check one file yourself in PowerShell, compare the result with the matching line in the hash file (open it with Notepad):

```powershell
Get-FileHash -Path init_boot.img -Algorithm SHA256
```

**Linux and macOS**, inside the folder:

```bash
sha256sum -c *-hash.sha256
```

## Something went wrong

| Problem | Fix |
| :--- | :--- |
| 7-Zip reports an error or asks for another volume | A part is missing, renamed or unfinished. Compare names and sizes with the release page and download that part again |
| Fewer than 35 `.img` files | One archive was not extracted. Section 6 shows which files come from which archive |
| `extract.bat` says "No valid image files found" | The script is not in the same folder as the downloads, or the files were renamed |
| `extract.bat` says 7-Zip was not found | Install 7-Zip in its default location and run it again |
| An `.img` file is `[INVALID]` | Download that archive again and extract it again. Don't flash it |

## Next step

- Full flash: [Flash Stock Firmware](stock-rom.md)
- Root: [Rooting](rooting.md)

---

Source: [Nothing Archive - Firmware](https://nothingarchive.tech/docs/firmware), [Flashing guide](https://nothingarchive.tech/docs/guides#flashing-stock-rom-unbrick--downgrade), and the files of release [`Galaga_B4.1-261028-1604`](https://github.com/spike0en/nothing_archive/releases/tag/Galaga_B4.1-261028-1604).
