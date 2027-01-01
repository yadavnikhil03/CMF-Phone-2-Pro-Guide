# Forgot Your Private Space Password

Nothing OS can reset it with your normal lock screen password.

| Computer | Erases the phone | You also need |
| :--- | :--- | :--- |
| Not needed | Not described as deleting anything | Your lock screen password |

## Step 1: Check your build

Open **Settings > About phone** and tap the device banner. You need build `V3.2-250616-1258` (June 2025) or newer.

Yours is older? [Update Your Phone](ota-sideload.md) first.

<!-- demo: build-number -->

## Step 2: Open the reset options

Open Private Space. Where it asks for the password, look for **Reset options**.

The release note doesn't give the exact menu path, so the wording may differ slightly on your version.

## Step 3: Set a new password

Confirm with your **lock screen password**, then choose a new Private Space password.

## Done

Open Private Space with the new password and check that your files and apps are there.

## If it doesn't work

| Problem | What to do |
| :--- | :--- |
| You can't find Reset options, or can't get in | Ask [official support](support-and-repair.md) before trying anything that deletes data |
| A guide tells you to run `adb shell pm remove-user` | **Don't.** It permanently deletes everything in Private Space. Older versions of this guide used it, and it was removed |

---

Source: [Nothing Archive - Changelog V3.2-250616-1258](https://nothingarchive.tech/docs/changelogs/galaga/Galaga-V3.2-250616-1258).
