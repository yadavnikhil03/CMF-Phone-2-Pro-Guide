# Get the Full Firmware Ready

This takes you from "I have nothing" to one folder that is ready to flash. It only prepares files on your computer, so nothing here can harm your phone.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Needed | No | About 4.2 GB to download, plus space to extract it |

> **You may not need this.** For a normal update use [Update Your Phone](ota-sideload.md). For root you only need one small file: [Get init_boot.img](get-init-boot.md).

## Step 1: Choose the build

Pick the build you want to **end up on**. For most people that is the newest one. For a downgrade, pick the older one you want.

The name must start with **`Galaga`**. That is the CMF Phone 2 Pro. `Galaxian` is the Nothing Phone (3a) Lite and `Tetris` is the CMF Phone 1. Don't use those files.

## Step 2: Download the files

1. Open the [firmware page](https://nothingarchive.tech/docs/firmware#galaga) and expand **Phone (2) Pro - Galaga**.
2. Find your build's row and press **GitHub** in the last column, **OTA Images**.
3. Scroll down to **Assets** and open it.
4. Download **all** the files below into one new folder, for example `C:\CMF`.

![Phone (2) Pro table in Nothing Archive, with the GitHub button in the OTA Images column](images/archive-firmware-table.png)

These are the six files of `Galaga_B4.1-261028-1604`:

| File ends in | Size on GitHub | What it is |
| :--- | :--- | :--- |
| `-hash.sha256` | 3.53 KB | Checksums, to prove nothing is damaged |
| `-image-boot.7z` | 36.8 MB | Boot images |
| `-image-firmware.7z` | 52.6 MB | Modem and low-level firmware |
| `-image-logical.7z.001` | 1.95 GB | System, part 1 |
| `-image-logical.7z.002` | 1.95 GB | System, part 2 |
| `-image-logical.7z.003` | 211 MB | System, part 3 |

**Skip** "Source code (zip)" and "Source code (tar.gz)". They are not firmware.

<details>
<summary>My build has different files</summary>

- **Number of parts:** builds from May to September 2025 (`250526` to `250903`) have **four** logical parts, `.001` to `.004`. Always download every part that is listed.
- **`Galaga_V3.2-250507-1139`** has no logical parts. Get those images from its [Full OTA](https://android.googleapis.com/packages/ota-api/package/2800780fa49032a870618ec026097f5a09aa805b.zip) with a [payload dumper](https://github.com/search?q=payload+dumper&type=repositories).
- **`Galaga_V3.2-250425-1517`** has no image download in the archive.
- **`.tar.zst` instead of `.7z`:** the archive now uses this format for new releases. The steps are the same.

![The files attached to build Galaga_B4.1-261028-1604](images/release-files.png)

</details>

## Step 3: Check the `.001`, `.002` and `.003` parts

These are **one big archive cut into pieces**.

- Wait until **every** part has finished downloading.
- Keep all parts in the **same folder**.
- **Don't rename them.** If a download manager made `...logical.7z.001.7z`, rename it back to `...logical.7z.001`, and do the same for the others.

Can't see the full names on Windows? In File Explorer turn on **View > Show > File name extensions**.

## Step 4: Extract everything with the script

On Windows:

1. Install [7-Zip](https://www.7-zip.org/).
2. Open [extract.bat](https://github.com/spike0en/nothing_archive/blob/main/scripts/extract.bat) and press the **Download raw file** button at the top right of the code.
3. Put `extract.bat` in the same folder as your downloads and double-click it.
4. Answer its questions:

| The script asks | Type |
| :--- | :--- |
| Select categories to extract | `A` |
| Proceed with default timestamped extraction directory? | `Y` |
| Download the Fastboot flashing script for your model? | `Y` |
| Select your device model | `8` (CMF Phone (1) - Phone (2) Pro - Phone (3a) Lite) |
| Open extracted folder in Explorer? | `Y` |

You get a new folder named like `flash_20261225_143000`, with the images and `flash_all.bat` inside. **Move the `-hash.sha256` file into that folder yourself.** The script doesn't move it.

<!-- demo: extract-files -->

<details>
<summary>Linux and macOS</summary>

Install `7z` first (on Linux, the `p7zip-full` package). Put [extract.sh](https://github.com/spike0en/nothing_archive/blob/main/scripts/extract.sh) next to the downloads, then run:

```bash
bash extract.sh
```

</details>

<details>
<summary>Extract by hand instead of using the script</summary>

On Windows:

1. Make an empty folder for the images, for example `C:\CMF\flash`.
2. Right-click `...image-boot.7z`, choose **7-Zip > Extract files...** and select that folder.
3. Do the same with `...image-firmware.7z`.
4. Do the same with `...image-logical.7z.001`. **Don't extract `.002` or `.003`:** 7-Zip reads them by itself.
5. Move the `-hash.sha256` file into the folder.
6. Open [flash_all.bat for this phone](https://github.com/spike0en/nothing_flasher/blob/galaga-tetris/Windows/flash_all.bat), check that the branch box says **`galaga-tetris`**, press **Download raw file**, and put it in the folder too.

![Where to download flash_all.bat: the download icon beside Raw. The branch must say galaga-tetris](images/flasher-download.png)

On Linux or macOS, for `.7z` files:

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

## Step 5: Count the files

Everything must sit **directly in one folder**, not in sub-folders. Count **35 `.img` files**, plus the hash file and `flash_all.bat` (`flash_all.sh` on Linux and macOS).

There is **no `recovery.img`**, and that is correct. This phone doesn't have that partition. A small `spike0en_nothing_archive.txt` file is normal too.

<details>
<summary>Show the full list of 35 files</summary>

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

</details>

## Step 6: Check that nothing is damaged

**Windows:** there is nothing to do yet. `flash_all.bat` offers this check before it flashes. Press `Y` when it asks to begin hash verification.

Every **`.img`** file must say `[VALID]`. If any `.img` is `[INVALID]` or `[MISSING]`, stop and fix that file.

<details>
<summary>Linux and macOS, or checking one file yourself</summary>

On Linux and macOS, inside the folder:

```bash
sha256sum -c *-hash.sha256
```

To check one file in PowerShell, compare the result with the matching line in the hash file (open it with Notepad):

```powershell
Get-FileHash -Path init_boot.img -Algorithm SHA256
```

Newer hash files begin with a few information lines starting with `#`. From reading the script, it may count those lines as "missing". Only the `.img` lines matter.

</details>

## Done

You have one folder with 35 `.img` files, the hash file and the flashing script. Next: [Reinstall Nothing OS](stock-rom.md).

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| 7-Zip reports an error or asks for another volume | A part is missing, renamed or unfinished. Compare names and sizes with the release page and download that part again |
| Fewer than 35 `.img` files | One archive was not extracted. The list in *Count the files* shows which files come from which archive |
| `extract.bat` says "No valid image files found" | The script is not in the same folder as the downloads, or the files were renamed |
| `extract.bat` says 7-Zip was not found | Install 7-Zip in its default location and run it again |
| An `.img` file is `[INVALID]` | Download that archive again and extract it again. Don't flash it |

---

Source: [Nothing Archive - Firmware](https://nothingarchive.tech/docs/firmware), [Flashing guide](https://nothingarchive.tech/docs/guides#flashing-stock-rom-unbrick--downgrade), and the files of release [`Galaga_B4.1-261028-1604`](https://github.com/spike0en/nothing_archive/releases/tag/Galaga_B4.1-261028-1604).
