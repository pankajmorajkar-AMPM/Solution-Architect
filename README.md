# ArchQuest – Android app

Solution-architecture learning app (Student → Analyst → Specialist → Consultant → Solution Architect)
packaged as a native Android app. The full app runs offline from `app/src/main/assets/index.html`.

## Option A – Build on GitHub (no software needed)
1. Create a new repository on github.com (e.g. `ArchQuest`).
2. Upload **all** files from this folder, including the hidden `.github` folder
   (drag the folder contents into "Add file → Upload files", or use `git push`).
3. Open the **Actions** tab → "Build APK" runs automatically (about 3–5 minutes).
4. Open the finished run → download **ArchQuest-apk** (a zip) → inside is `ArchQuest.apk`.

## Option B – Android Studio
1. File → Open → select this folder. Let Gradle sync.
2. Build → Build App Bundle(s) / APK(s) → Build APK(s).
3. APK is at `app/build/outputs/apk/debug/app-debug.apk`.

## Installing on the phone
Copy the APK to the phone, tap it, and allow "Install unknown apps" for your file manager when asked.

## Updating content
Edit `app/src/main/assets/index.html`, bump `versionCode` in `app/build.gradle`, and rebuild.
