"use strict";

/*
 * Short animations for the steps where people usually get stuck.
 * A guide page shows one with this comment (GitHub hides it):
 *
 *   <!-- demo: bootloader-keys -->
 *
 * A demo is one drawing plus a list of scenes. The drawing says in which scenes each part is active:
 *
 *   data-in="2-4"   visible in scenes 2 to 4 ("3-" means from scene 3 on)
 *   data-on="2"     gets the class "on", for example a switch or a highlight
 *   data-held="2"   a side button is pressed
 *   data-type="2"   its text is typed during scene 2
 *   data-t="name"   something a scene can tap with  tap: "name"
 *   data-en, data-hi   text inside the drawing that changes with the language
 *
 * Because every scene is a fixed state, people can step back and forward, and it also works without motion.
 * The texts on screen come from the apps and scripts themselves. Check them when those change.
 */

const DEMO_UI = {
  en: { play: "Play", pause: "Pause", again: "Play again", next: "Next", back: "Back", of: "of", note: "Illustration. Your screen can look a little different." },
  hi: { play: "Chalao", pause: "Roko", again: "Phir se chalao", next: "Aage", back: "Peeche", of: "/", note: "Ye sirf samjhane ke liye hai. Aapki screen thodi alag ho sakti hai." }
};

/* ---------- Drawing parts ---------- */

const layer = (range, content, className = "") => `<div class="d-layer ${className}" data-in="${range}">${content}</div>`;
const row = (title, sub = "", attributes = "", end = "") => `<div class="d-row" ${attributes}><div><b>${title}</b>${sub ? `<span>${sub}</span>` : ""}</div>${end}</div>`;
const toggle = (range) => `<i class="d-toggle" data-on="${range}"></i>`;
const bootLogo = '<div class="d-logo">CMF</div>';

// Button positions are measured from a photo of the phone: volume left, Power right, Essential Key below Power.
function phone(layers, { down = "0", power = "0", labels = false, hints = {} } = {}) {
  const hint = (key) => (hints[key] || []).map(([range, en, hi]) => `<em data-in="${range}" data-en="${en}" data-hi="${hi}"></em>`).join("");
  const label = (side, top, text, on, key) => `<span class="d-label ${side}" style="top:${top}%" data-on="${on}">${text}${hint(key)}</span>`;
  return `<div class="d-phone${labels ? " labelled" : ""}">
    <i class="d-key d-volume"></i><i class="d-key d-volume-down" data-held="${down}"></i>
    <i class="d-key d-power" data-held="${power}"></i><i class="d-key d-essential"></i>
    ${labels ? label("left", 44, "Volume Down", down, "down") + label("right", 40.8, "Power", power, "power") + label("right", 55.5, "Essential Key", "0", "essential") : ""}
    <div class="d-screen">${layers}<i class="d-camera"></i></div>
  </div>`;
}

const windowFrame = (title, body, className, range = "") => `<div class="d-window ${className}"${range ? ` data-in="${range}"` : ""}><div class="d-titlebar"><span>${title}</span><i></i><i></i><i></i></div><div class="d-window-body">${body}</div></div>`;
const line = (range, text, className = "") => `<p class="${className}" data-in="${range}">${text}</p>`;
const typed = (scene, text) => `<kbd data-type="${scene}" data-text="${text}"></kbd>`;
const file = (name, size, attributes = "") => `<div class="d-file" ${attributes}><i class="${name.endsWith(".bat") ? "script" : ""}"></i><span>${name}</span><em>${size}</em></div>`;
const screenshot = (name, spots = "") => `<div class="d-shot"><img src="wiki/images/${name}" alt="">${spots}</div>`;
const spot = (name, x, y) => `<i class="d-spot" style="left:${x}%;top:${y}%" data-t="${name}"></i>`;

const dialer = `<div class="d-dialer"><div class="d-number">${typed(2, "*#*#682#*#*")}</div><div class="d-keypad">${[..."123456789*0#"].map((key) => `<span data-k="${key}">${key}</span>`).join("")}</div><i class="d-call"></i></div>`;

const developerOptions = (on) => `<h6>Developer options</h6>
  ${row("OEM unlocking", "Allow the bootloader to be unlocked", "", '<i class="d-toggle"></i>')}
  ${row("Running services")}
  ${row("USB debugging", "Debug mode when USB is connected", `data-t="usb" data-on="${on}"`, toggle(on))}`;

/* ---------- The demos ---------- */

const DEMOS = {
  "build-number": {
    title: { en: "Where to find the build number", hi: "Build number kahan milega" },
    stage: phone(
      layer("1", `<h6>Settings</h6>${row("Network & internet")}${row("Display")}${row("Battery")}${row("System")}${row("About phone", "CMF Phone 2 Pro", 'data-t="about"')}`) +
      layer("2", `<h6>About phone</h6><div class="d-banner" data-t="banner"><img src="assets/phone-back.webp" alt=""><div><b>CMF Phone 2 Pro</b><span>Nothing OS 4.1</span></div></div>${row("Device name", "CMF Phone 2 Pro")}${row("Storage")}`) +
      layer("3-", `<h6>CMF Phone 2 Pro</h6>${row("Android version", "16")}${row("Nothing OS version", "4.1")}${row("Build number", "Galaga_B4.1-260928-1137", 'data-on="3-"')}`)
    ),
    scenes: [
      { tap: "about", en: "Open <b>Settings</b> and tap <b>About phone</b>.", hi: "<b>Settings</b> kholo aur <b>About phone</b> dabao." },
      { tap: "banner", en: "Tap the <b>device banner</b> at the top.", hi: "Upar wale <b>device banner</b> ko dabao." },
      { en: "This is your <b>Build number</b>. Write it down exactly, but ignore endings such as <code>IND</code> or <code>EEA</code>.", hi: "Ye hai aapka <b>Build number</b>. Isko bilkul waise hi likh lo, bas <code>IND</code> ya <code>EEA</code> jaisa end chhod do." }
    ]
  },

  "usb-debugging": {
    title: { en: "How to turn on USB debugging", hi: "USB debugging kaise chalu karein" },
    stage: phone(
      layer("1-2", `<h6>About phone</h6>${row("Android version", "16")}${row("Nothing OS version", "4.1")}${row("Build number", "Galaga_B4.1-261028-1604", 'data-t="build" data-on="1-2"')}<div class="d-toast" data-in="1" data-count></div><div class="d-toast" data-in="2">You are now a developer!</div>`) +
      layer("3", `<h6>System</h6>${row("Languages")}${row("Gestures")}${row("Date & time")}${row("Developer options", "", 'data-t="developer"')}`) +
      layer("4-", developerOptions("6-")) +
      layer("5", '<div class="d-dialog"><b>Allow USB debugging?</b><span>USB debugging is intended for development purposes only.</span><div><u>Cancel</u><u data-t="ok">OK</u></div></div>', "d-over")
    ),
    scenes: [
      { tap: "build", taps: 7, time: 5200, en: "In <b>About phone</b>, tap <b>Build number</b> 7 times. Can't see it? Tap the device banner first.", hi: "<b>About phone</b> me <b>Build number</b> ko 7 baar dabao. Nahi dikh raha? Pehle device banner dabao." },
      { en: "This message means it worked. If the phone asks for your PIN, enter it.", hi: "Ye message aaya matlab ho gaya. Phone PIN maange to daal do." },
      { tap: "developer", en: "Go back to <b>Settings</b>, open <b>System</b>, then <b>Developer options</b>.", hi: "Wapas <b>Settings</b> me jao, <b>System</b> kholo, phir <b>Developer options</b>." },
      { tap: "usb", en: "Scroll down to <b>USB debugging</b> and tap it.", hi: "Neeche <b>USB debugging</b> tak jao aur dabao." },
      { tap: "ok", en: "Tap <b>OK</b>.", hi: "<b>OK</b> dabao." },
      { en: "The switch is on. You can connect the cable now.", hi: "Switch on ho gaya. Ab cable laga sakte ho." }
    ]
  },

  "allow-usb": {
    wide: true,
    title: { en: "What to do when it says “unauthorized”", hi: "“unauthorized” dikhe to kya karein" },
    stage: windowFrame("Command Prompt",
      line("1-", `C:\\&gt;${typed(1, "adb devices")}`) + line("2-", "List of devices attached") + line("2-", "0123456789ABCDEF&nbsp; <mark class=\"bad\">unauthorized</mark>") +
      line("5-", `C:\\&gt;${typed(5, "adb devices")}`) + line("6-", "List of devices attached") + line("6-", "0123456789ABCDEF&nbsp; <mark>device</mark>"), "terminal") +
      phone(layer("1-", '<div class="d-clock">9:41</div>', "d-home") +
        layer("2-4", '<div class="d-dialog"><b>Allow USB debugging?</b><span>The computer\'s RSA key fingerprint is: 4A:7C:…</span><p data-t="always" data-on="4"><i class="d-check"></i>Always allow from this computer</p><div><u>Cancel</u><u data-t="allow">Allow</u></div></div>', "d-over")),
    scenes: [
      { en: "On the computer, run <code>adb devices</code>.", hi: "Computer par <code>adb devices</code> chalao." },
      { en: "It says <b>unauthorized</b>? Unlock the phone and look at its screen.", hi: "<b>unauthorized</b> dikha? Phone unlock karo aur uski screen dekho." },
      { tap: "always", en: "Tick <b>Always allow from this computer</b>.", hi: "<b>Always allow from this computer</b> par tick karo." },
      { tap: "allow", en: "Tap <b>Allow</b>.", hi: "<b>Allow</b> dabao." },
      { en: "Run the same command again.", hi: "Wahi command phir se chalao." },
      { en: "Now it says <b>device</b>. The connection works.", hi: "Ab <b>device</b> dikha raha hai. Connection ho gaya." }
    ]
  },

  "bootloader-keys": {
    title: { en: "Which buttons to hold", hi: "Kaunse button dabane hain" },
    stage: phone(
      layer("1-2", "", "d-off") + layer("3", bootLogo, "d-off") + layer("4-", `${bootLogo}<div class="d-mode">Bootloader mode</div>`, "d-off"),
      {
        down: "2-3",
        power: "2",
        labels: true,
        hints: {
          down: [["2-3", "Hold", "Hold"]],
          power: [["2", "Hold", "Hold"], ["3", "Let go", "Chhodo"]]
        }
      }
    ),
    scenes: [
      { en: "Is the phone still on? Turn it off. <b>Volume</b> is on the left and <b>Power</b> on the right. The Essential Key is not needed.", hi: "Phone chalu hai? Band karo. <b>Volume</b> left side par hai aur <b>Power</b> right par. Essential Key ki zaroorat nahi." },
      { time: 4600, en: "Hold <b>Power</b> and <b>Volume Down</b> together. Volume Down is the lower half of the volume button.", hi: "<b>Power</b> aur <b>Volume Down</b> ek saath dabakar rakho. Volume button ka neeche wala hissa Volume Down hai." },
      { time: 4600, en: "The logo appears. <b>Let go of Power</b>, but keep holding Volume Down.", hi: "Logo aate hi <b>Power chhod do</b>, par Volume Down dabaye rakho." },
      { en: "The phone is in bootloader mode. Let go and connect the cable.", hi: "Phone bootloader mode me aa gaya. Button chhodo aur cable lagao." }
    ]
  },

  "confirm-keys": {
    title: { en: "How to confirm with the buttons", hi: "Buttons se confirm kaise karein" },
    stage: phone(
      layer("1-3", '<div class="d-confirm"><b>Example</b><p data-on="1">Cancel</p><p data-on="2-3">Change the bootloader</p></div>', "d-off") +
      layer("4-", `${bootLogo}<div class="d-mode">Erasing…</div>`, "d-off"),
      {
        down: "2",
        power: "3",
        labels: true,
        hints: { down: [["2", "Move", "Badlo"]], power: [["3", "Confirm", "Confirm"]] }
      }
    ),
    scenes: [
      { en: "The phone asks you to confirm. Use the side buttons for this.", hi: "Phone confirm karne ko poochega. Iske liye side ke buttons use karo." },
      { en: "Press a <b>Volume</b> button to move to the right option. The words and their order can be different on your phone, so read them first.", hi: "<b>Volume</b> button se sahi option par jao. Aapke phone par shabd aur order alag ho sakte hain, isliye pehle padho." },
      { en: "Press <b>Power</b> to confirm.", hi: "<b>Power</b> dabakar confirm karo." },
      { en: "The phone erases itself and restarts. This can take a few minutes.", hi: "Phone ka data erase hoga aur wo restart hoga. Isme kuch minute lag sakte hain." }
    ]
  },

  "open-updater": {
    view: "tall",
    title: { en: "How the hidden updater opens", hi: "Hidden updater kaise khulta hai" },
    stage: phone(layer("1-2", dialer) + layer("3-", screenshot("updater-classic-start.jpg"))),
    scenes: [
      { en: "Open the <b>Phone</b> app and its keypad.", hi: "<b>Phone</b> app kholo aur keypad par jao." },
      { time: 5600, en: "Type <code>*#*#682#*#*</code>. You don't need the call button.", hi: "<code>*#*#682#*#*</code> type karo. Call button dabane ki zaroorat nahi." },
      { en: "After the last <code>*</code> the updater opens by itself. This is the classic version.", hi: "Aakhri <code>*</code> ke baad updater apne aap khul jayega. Ye classic version hai." }
    ]
  },

  "install-update": {
    view: "close",
    title: { en: "How to install the file", hi: "File kaise install karein" },
    stage: phone(
      layer("1", screenshot("updater-classic-start.jpg", spot("browse", 89, 54.3))) +
      layer("2", `<h6>Download</h6>${row("4b31c3f232b3a8a7…zip", "Your update file", 'data-t="zip"')}${row("photo.jpg")}${row("document.pdf")}`) +
      layer("3-4", screenshot("updater-classic-file-selected.jpg", `${spot("apply", 84, 50.1)}<i class="d-load" data-on="4"></i>`)) +
      layer("5-", bootLogo, "d-off")
    ),
    scenes: [
      { tap: "browse", en: "Tap <b>Browse</b>. In the Beta updater this button is called <b>Import File</b>.", hi: "<b>Browse</b> dabao. Beta updater me is button ka naam <b>Import File</b> hai." },
      { tap: "zip", en: "Open the <b>Download</b> folder and choose the <code>.zip</code> file. Its long name is normal.", hi: "<b>Download</b> folder kholo aur <code>.zip</code> file chuno. Lamba naam normal hai." },
      { tap: "apply", en: "Tap <b>Directly apply OTA from select</b>. In the Beta updater, tap <b>Update</b>.", hi: "<b>Directly apply OTA from select</b> dabao. Beta updater me <b>Update</b> dabao." },
      { time: 5000, en: "Wait until it finishes. Don't turn the phone off.", hi: "Poora hone tak ruko. Phone band mat karna." },
      { en: "Tap <b>Reboot</b> when it asks, or wait for the phone to restart.", hi: "<b>Reboot</b> poochhe to dabao, ya phone ke restart hone ka wait karo." }
    ]
  },

  "extract-files": {
    wide: true,
    title: { en: "What the extraction script asks", hi: "Extract script kya poochhti hai" },
    stage: windowFrame("C:\\CMF",
      file("extract.bat", "9 KB", 'data-t="script" data-on="1-2"') + file("Galaga_…-hash.sha256", "4 KB") + file("Galaga_…-image-boot.7z", "36.8 MB") + file("Galaga_…-image-firmware.7z", "52.6 MB") +
      file("Galaga_…-image-logical.7z.001", "1.95 GB") + file("Galaga_…-image-logical.7z.002", "1.95 GB") + file("Galaga_…-image-logical.7z.003", "211 MB"), "explorer", "1-2") +
      windowFrame("extract.bat",
        line("3-5", "[1] Boot") + line("3-5", "[2] Firmware") + line("3-5", "[3] Logical") + line("3-5", "[A] All") + line("3-5", `Enter your selection: ${typed(3, "A")}`, "prompt") +
        line("4-5", `Proceed with default timestamped extraction directory? (Y/N) [Y]: ${typed(4, "Y")}`, "prompt") +
        line("5", "[EXTRACT] Galaga_…-image-logical.7z.001 - Multi-part legacy archive") + line("5-6", "[SUCCESS] Extraction complete.", "good") +
        line("6-", `Do you want to download the Fastboot flashing script for your model? (Y/N) [Y]: ${typed(6, "Y")}`, "prompt") +
        line("7-", "[7] Nothing Phone (4a) Pro") + line("7-", "[8] CMF Phone (1) - Phone (2) Pro - Phone (3a) Lite") + line("7-", `Enter your selection: ${typed(7, "8")}`, "prompt") +
        line("8-", `Open extracted folder in Explorer? (Y/N): ${typed(8, "Y")}`, "prompt"), "terminal", "3-8") +
      windowFrame("C:\\CMF\\flash_20261225_143000",
        file("Galaga_…-hash.sha256", "4 KB", 'data-on="9-" data-drop') + file("flash_all.bat", "19 KB") + file("apusys.img", "") + file("boot.img", "") + file("dtbo.img", "") + file("init_boot.img", "") + file("…35 .img files in total", ""), "explorer", "9-"),
    scenes: [
      { en: "Put <code>extract.bat</code> in the same folder as <b>all</b> your downloads.", hi: "<code>extract.bat</code> ko usi folder me rakho jahan <b>saari</b> downloads hain." },
      { tap: "script", taps: 2, en: "Double-click <code>extract.bat</code>.", hi: "<code>extract.bat</code> par double-click karo." },
      { en: "Type <b>A</b> and press Enter. It means “all”.", hi: "<b>A</b> type karke Enter dabao. Matlab “sab kuch”." },
      { en: "Type <b>Y</b> to accept the folder it suggests.", hi: "Jo folder wo bata raha hai uske liye <b>Y</b> type karo." },
      { en: "Wait. It reads <code>.002</code> and <code>.003</code> by itself.", hi: "Ruko. <code>.002</code> aur <code>.003</code> wo khud padh leti hai." },
      { en: "Type <b>Y</b> to get the flashing script too.", hi: "Flashing script bhi chahiye, isliye <b>Y</b> type karo." },
      { en: "Type <b>8</b>. That line includes the CMF Phone 2 Pro.", hi: "<b>8</b> type karo. CMF Phone 2 Pro usi line me hai." },
      { en: "Type <b>Y</b> to open the new folder.", hi: "Naya folder kholne ke liye <b>Y</b> type karo." },
      { en: "Now move the <code>-hash.sha256</code> file into this folder <b>yourself</b>.", hi: "Ab <code>-hash.sha256</code> file ko is folder me <b>khud</b> move karo." }
    ]
  },

  "flash-script": {
    wide: true,
    title: { en: "How to answer the flashing script", hi: "Flashing script ko kya jawab dein" },
    stage: windowFrame("CMF Phone 1 - Phone 2 Pro Fastboot ROM Flasher",
      line("1-4", `Is your device bootloader unlocked? [Y,N]?${typed(1, "Y")}`, "prompt") + line("2-5", `Are you in bootloader mode? [Y,N]?${typed(2, "Y")}`, "prompt") +
      line("3-5", `Are your fastboot drivers properly installed? (Can you see 'Android Bootloader Interface' in Device Manager?) [Y,N]?${typed(3, "Y")}`, "prompt") +
      line("4-6", `Begin (Y) or skip hash (N) verification [Y,N]?${typed(4, "Y")}`, "prompt") + line("5-6", "All image files validated successfully.", "good") +
      line("5-8", `Wipe Data? [Y,N]?${typed(5, "Y")}`, "prompt") + line("6-8", `Flash images on both slots? If unsure, say N. [Y,N]?${typed(6, "N")}`, "prompt") +
      line("7-", `Disable android verified boot?, If unsure, say N. Bootloader won't be lockable if you select Y. [Y,N]?${typed(7, "N")}`, "prompt") +
      line("8-", "###############################") + line("8-", "# FLASHING LOGICAL PARTITIONS #") + line("8-", "###############################") +
      line("9-", `Reboot to system? If unsure, say Y. [Y,N]?${typed(9, "Y")}`, "prompt") + line("10-", "Stock firmware restored.", "good"), "terminal large"),
    scenes: [
      { en: "Press <b>Y</b> if you see the Orange State warning at every start. If not, stop here.", hi: "Har start par Orange State warning dikhti hai to <b>Y</b> dabao. Nahi dikhti to yahin ruk jao." },
      { en: "Press <b>Y</b> when the phone is in bootloader mode.", hi: "Phone bootloader mode me hai to <b>Y</b> dabao." },
      { en: "Press <b>Y</b> if Device Manager shows <b>Android Bootloader Interface</b>.", hi: "Device Manager me <b>Android Bootloader Interface</b> dikhe to <b>Y</b> dabao." },
      { en: "Press <b>Y</b> to check the files first. Every <code>.img</code> must be valid.", hi: "Pehle files check karne ke liye <b>Y</b> dabao. Har <code>.img</code> valid honi chahiye." },
      { time: 5600, en: "<b>Y</b> erases everything. You need it for a clean install, a downgrade or relocking. Press <b>N</b> only to upgrade and keep your data.", hi: "<b>Y</b> se sab kuch erase hoga. Clean install, downgrade ya relock ke liye zaroori hai. Sirf upgrade me data rakhna ho to <b>N</b>." },
      { en: "Press <b>N</b> if you aren't sure.", hi: "Pakka nahi pata to <b>N</b> dabao." },
      { time: 5600, en: "Press <b>N</b>. This one matters: with Y you can't lock the bootloader later.", hi: "<b>N</b> dabao. Ye zaroori hai: Y kiya to baad me bootloader lock nahi kar paoge." },
      { en: "Wait. The phone changes to a screen called <b>fastbootd</b>. That is expected, so leave it connected.", hi: "Ruko. Phone <b>fastbootd</b> naam ki screen par jayega. Ye normal hai, cable mat nikalo." },
      { en: "Press <b>Y</b> <b>only if there was no error</b>. After an error, don't restart into the system.", hi: "<b>Koi error nahi aaya tabhi</b> <b>Y</b> dabao. Error aaya ho to system me restart mat karna." },
      { en: "Finished. The phone starts with the setup screen.", hi: "Ho gaya. Phone setup screen ke saath start hoga." }
    ]
  },

  "patch-magisk": {
    title: { en: "How to patch the file in Magisk", hi: "Magisk me file patch kaise karein" },
    stage: phone(
      layer("1", '<h6>Home</h6><div class="d-card"><div><b>Magisk</b><span>Not Installed</span></div><u data-t="install">Install</u></div><div class="d-card"><div><b>App</b><span>Installed 31.1</span></div></div>', "magisk") +
      layer("2-", `<h6>Install</h6><div class="d-card" data-t="patch"><div><b>Patch firmware / image</b></div><em>›</em></div>`, "magisk") +
      layer("3,5", '<div class="d-dialog"><b>Patch firmware / image</b><span>Supported file formats and outputs: …</span><p data-t="storage" data-on="3,5"><i class="d-radio"></i><span>Select from storage<small data-in="5">init_boot.img</small></span></p><p><i class="d-radio"></i>Enter image URL</p><div><u>Cancel</u><u data-t="ok">OK</u></div></div>', "d-over") +
      layer("4", `<h6>Download</h6>${row("init_boot.img", "From exactly your build", 'data-t="file"')}${row("photo.jpg")}${row("document.pdf")}`) +
      layer("6-", '<h6>Installation - <span data-in="6">Flashing…</span><span data-in="7-">Done!</span></h6><pre data-in="6-">- Unpacking boot image\n- Checking ramdisk status\n- Stock boot image detected\n- Patching ramdisk\n- Repacking boot image</pre><pre data-in="7-" class="good">Output file is written to\n/Download/magisk_patched-…img\n- All done!</pre>', "magisk d-log")
    ),
    scenes: [
      { tap: "install", en: "Open Magisk and tap <b>Install</b> next to Magisk.", hi: "Magisk kholo aur Magisk ke saamne <b>Install</b> dabao." },
      { tap: "patch", en: "Tap <b>Patch firmware / image</b>.", hi: "<b>Patch firmware / image</b> dabao." },
      { tap: "storage", en: "Tap <b>Select from storage</b>.", hi: "<b>Select from storage</b> dabao." },
      { tap: "file", en: "Open <b>Download</b> and choose <code>init_boot.img</code>, not <code>boot.img</code>.", hi: "<b>Download</b> kholo aur <code>init_boot.img</code> chuno, <code>boot.img</code> nahi." },
      { tap: "ok", en: "Check the file name, then tap <b>OK</b>.", hi: "File ka naam check karo, phir <b>OK</b> dabao." },
      { en: "Wait while Magisk patches the file.", hi: "Magisk file patch kar raha hai, ruko." },
      { en: "When it says <b>Done!</b>, the new <code>magisk_patched</code> file is in <b>Download</b>.", hi: "<b>Done!</b> aane par nayi <code>magisk_patched</code> file <b>Download</b> me hogi." }
    ]
  },

  "gcam-import": {
    view: "tall",
    title: { en: "Where to double-tap", hi: "Double-tap kahan karna hai" },
    stage: phone(
      layer("1-", '<div class="d-viewfinder"></div><div class="d-zoom"><span>.6</span><span>1×</span><span>2</span></div><div class="d-shutter"><i class="thumb"></i><i class="gap"></i><i class="release"></i><i class="gap" data-t="between" data-on="1-2"></i><i class="flip"></i></div><div class="d-modes"><span>Portrait</span><b>Camera</b><span>Video</span></div>', "d-cam") +
      layer("3", '<div class="d-dialog"><b>Import config</b><p data-on="3"><i class="d-radio"></i>Flame-MediaTek_v1…xml</p><div><u>Cancel</u><u data-t="import">Import</u></div></div>', "d-over")
    ),
    scenes: [
      { en: "Find the <b>empty area</b> between the shutter button and the camera switch icon.", hi: "Shutter button aur camera switch icon ke beech ki <b>khaali jagah</b> dekho." },
      { tap: "between", taps: 2, en: "<b>Double-tap</b> there, quickly.", hi: "Wahan jaldi se <b>do baar tap</b> karo." },
      { tap: "import", en: "Choose the config and tap <b>Import</b>.", hi: "Config chuno aur <b>Import</b> dabao." },
      { en: "Finished. Take a photo to test it.", hi: "Ho gaya. Ek photo lekar test karo." }
    ]
  },

  sideload: {
    wide: true,
    title: { en: "Why 47% is not an error", hi: "47% par rukna error kyun nahi hai" },
    stage: windowFrame("Command Prompt",
      line("3-", `C:\\&gt;${typed(3, "adb sideload rom.zip")}`) + line("4-", "serving: 'rom.zip'&nbsp; <mark class=\"wait\">(~47%)</mark>") + line("5-", "Total xfer: 1.00x"), "terminal") +
      phone(
        layer("1", '<h6>Recovery</h6><div class="d-menu"><p>Reboot system now</p><p data-t="apply" data-on="1">Apply update</p><p>Factory reset</p><p>Advanced</p></div>', "d-recovery") +
        layer("2", '<h6>Apply update</h6><div class="d-menu"><p data-t="adb" data-on="2">Apply from ADB</p></div>', "d-recovery") +
        layer("3-", '<h6>Recovery</h6><pre>Now send the package to the device with adb sideload</pre><pre data-in="4">Installing update…</pre><pre data-in="5-" class="good">exit status 0</pre>', "d-recovery")),
    scenes: [
      { tap: "apply", en: "On the phone, choose <b>Apply update</b>.", hi: "Phone par <b>Apply update</b> chuno." },
      { tap: "adb", en: "Choose <b>Apply from ADB</b>. The phone now waits for the computer.", hi: "<b>Apply from ADB</b> chuno. Ab phone computer ka wait karega." },
      { en: "On the computer, run the command with your ROM's real file name.", hi: "Computer par command chalao, apni ROM file ke asli naam ke saath." },
      { time: 5600, en: "The computer often stops near <b>47%</b>. Leave it alone: the phone is still installing.", hi: "Computer aksar <b>47%</b> par ruk jata hai. Kuch mat karo, phone abhi install kar raha hai." },
      { en: "Trust the phone. <code>exit status 0</code> means it worked.", hi: "Phone ki screen dekho. <code>exit status 0</code> matlab kaam ho gaya." }
    ]
  }
};

/* ---------- Player ---------- */

function inScenes(ranges, scene) {
  return ranges.split(",").some((range) => {
    const [from, to] = range.split("-");
    return scene >= Number(from) && scene <= (to === undefined ? Number(from) : Number(to || Infinity));
  });
}

function sceneTime(scene, caption) {
  // Long enough to read the caption without hurrying.
  return scene.time || Math.max(3000, 1600 + caption.replace(/<[^>]+>/g, "").length * 42);
}

function createDemo(name, lang) {
  const demo = DEMOS[name];
  if (!demo) {
    return null;
  }
  const words = DEMO_UI[lang];
  const total = demo.scenes.length;
  const figure = document.createElement("figure");
  figure.className = `demo${demo.wide ? " wide" : ""}`;
  figure.innerHTML = `<figcaption>${demo.title[lang]}</figcaption>
    <div class="d-stage ${demo.view || ""}" aria-hidden="true">${demo.stage}<i class="d-finger"></i></div>
    <div class="d-side">
      <ol>${demo.scenes.map((scene) => `<li>${scene[lang]}</li>`).join("")}</ol>
      <div class="d-controls">
        <button type="button" data-demo="back">${words.back}</button>
        <button type="button" data-demo="play" class="main">${words.play}</button>
        <button type="button" data-demo="next">${words.next}</button>
        <span></span>
      </div>
      <p class="d-note">${words.note}</p>
    </div>`;

  const stage = figure.querySelector(".d-stage");
  stage.querySelectorAll("[data-en]").forEach((el) => { el.textContent = el.dataset[lang]; });
  const finger = figure.querySelector(".d-finger");
  const captions = [...figure.querySelectorAll(".d-side li")];
  const buttons = Object.fromEntries([...figure.querySelectorAll("[data-demo]")].map((button) => [button.dataset.demo, button]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 1;
  let playing = false;
  let started = false;
  let timers = [];

  const later = (action, delay) => timers.push(setTimeout(action, delay));

  function placeFinger() {
    const target = stage.querySelector(`[data-t="${demo.scenes[current - 1].tap}"]`);
    finger.classList.toggle("shown", Boolean(target));
    if (target) {
      const box = stage.getBoundingClientRect();
      const spotBox = target.getBoundingClientRect();
      // On wide rows the finger stays right of the words, so they can still be read.
      const across = spotBox.width > 120 ? 0.82 : 0.5;
      finger.style.translate = `${spotBox.left - box.left + spotBox.width * across}px ${spotBox.top - box.top + spotBox.height / 2}px`;
    }
  }

  function tapOnce() {
    finger.classList.remove("tap");
    void finger.offsetWidth; // Restarts the tap animation.
    finger.classList.add("tap");
  }

  function show(number, animate) {
    timers.forEach(clearTimeout);
    timers = [];
    current = number;
    const scene = demo.scenes[number - 1];
    const time = sceneTime(scene, scene[lang]);
    stage.querySelectorAll("[data-in]").forEach((el) => el.classList.toggle("in", inScenes(el.dataset.in, number)));
    stage.querySelectorAll("[data-on]").forEach((el) => el.classList.toggle("on", inScenes(el.dataset.on, number)));
    stage.querySelectorAll("[data-held]").forEach((el) => el.classList.toggle("held", inScenes(el.dataset.held, number)));
    captions.forEach((li, i) => {
      li.classList.toggle("now", i === number - 1);
      li.setAttribute("aria-current", i === number - 1 ? "step" : "false");
    });
    finger.classList.remove("tap");
    placeFinger();

    stage.querySelectorAll("[data-type]").forEach((el) => {
      const text = el.dataset.text;
      const typeScene = Number(el.dataset.type);
      if (typeScene !== number || !animate) {
        el.textContent = typeScene <= number ? text : "";
        return;
      }
      el.textContent = "";
      const pause = Math.min(330, (time * 0.6) / text.length);
      [...text].forEach((character, i) => later(() => {
        el.textContent = text.slice(0, i + 1);
        const key = stage.querySelector(`[data-k="${character}"]`);
        if (key) {
          key.classList.add("hit");
          later(() => key.classList.remove("hit"), 150);
        }
      }, 700 + i * pause));
    });
    stage.querySelectorAll("[data-k]").forEach((key) => key.classList.remove("hit"));

    const counter = stage.querySelector("[data-count]");
    const taps = scene.taps || 1;
    if (counter) {
      counter.textContent = animate ? "" : `${taps}×`;
    }
    if (scene.tap && animate) {
      const gap = taps === 2 ? 260 : 480;
      const first = taps > 2 ? 900 : time * 0.6;
      for (let i = 0; i < taps; i += 1) {
        later(() => {
          tapOnce();
          if (counter) {
            counter.textContent = `${i + 1} / ${taps}`;
          }
        }, first + i * gap);
      }
    }

    figure.querySelector(".d-controls span").textContent = `${number} ${words.of} ${total}`;
    buttons.back.disabled = number === 1;
    buttons.next.disabled = number === total;
    if (playing && number < total) {
      later(() => show(number + 1, true), time);
    } else if (playing) {
      setPlaying(false);
    }
    updatePlayButton();
  }

  function updatePlayButton() {
    buttons.play.textContent = playing ? words.pause : current === total ? words.again : words.play;
  }

  function setPlaying(value) {
    playing = value;
    updatePlayButton();
  }

  function play() {
    started = true;
    setPlaying(true);
    show(current === total ? 1 : current, true);
  }

  function stop() {
    setPlaying(false);
    show(current, false);
  }

  buttons.play.addEventListener("click", () => (playing ? stop() : play()));
  ["back", "next"].forEach((direction) => buttons[direction].addEventListener("click", () => {
    started = true;
    playing = false;
    show(current + (direction === "next" ? 1 : -1), !calm);
    if (buttons[direction].disabled) {
      buttons.play.focus();
    }
  }));
  captions.forEach((li, i) => li.addEventListener("click", () => {
    started = true;
    playing = false;
    show(i + 1, !calm);
  }));

  show(1, false);
  new ResizeObserver(placeFinger).observe(stage);
  // Plays once when it is on screen, and never for people who ask for less motion.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !started && !calm) {
      play();
    } else if (!entry.isIntersecting && playing) {
      stop();
    }
  }, { threshold: 0.6 }).observe(stage);
  return figure;
}
