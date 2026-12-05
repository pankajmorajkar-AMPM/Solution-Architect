# 🏛️ ArchQuest – Solution Architect learning app (v2.1)

Learn solution architecture from scratch: **Student → Analyst → Specialist → Consultant → Solution Architect**.
31 lessons, each with an animated diagram, key ideas, real-world example, pro tip, key terms and a quiz.

## Features
- 📖🧠✏️🃏💬 Five study modes per lesson: lesson, mind map, sketch notes, flashcards and a Riya & Arjun comic
- 🎯 Shuffled quizzes, star ratings, mastery-based levels (stage = all lessons passed + 70% mastery)
- 🧪 Level test with its own 15 questions · 🎓 20-question capstone exam + certificate
- 🧠 Review deck with spaced repetition (1, 3, 7 days) · ⚡ quick practice
- 🏗️ Five design challenges with model-answer checklists
- 🔎 Library: search, glossary, bookmarks, certifications & reading links · 📝 notes per lesson
- 🔥 Streaks, daily XP goal, 35-day activity map, 11 badges, level-up animations
- ⏰ Daily reminder notifications (Android) · 💾 backup/restore code · works fully offline

## Editing content
Lessons live in `web/content.js` (mind maps and comics in `web/extras.js`), the app in `web/app.html`. After editing run:
```
python3 web/build.py
```
This writes `app/src/main/assets/index.html`. Push to GitHub and the **Build APK** workflow publishes
`ArchQuest.apk` (and `ArchQuest-PlayStore.aab`) under **Releases**.

## Release signing (one-time, for Play Store and stable updates)
Add three repository secrets (Settings → Secrets and variables → Actions):
`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`. Without them the app is signed with a debug key.
Keep your keystore file safe — you need the same key for every future update.
