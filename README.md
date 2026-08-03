# FitForge

A personalized workout plan generator for **bodybuilding** and **calisthenics**.
You answer a few questions (style, level, goal, days/week, equipment, injuries)
and it builds you a full weekly split — warm-up, exercises with sets/reps, and
cool-down stretches — filtered specifically for your situation.

No backend, no API key, no database. It's a static site: HTML + CSS + vanilla
JS. The "AI" right now is a rule-based recommendation engine (`app.js` +
`data.js`) — good enough to actually work, and structured so you can later
swap in a real LLM call without touching the UI.

```
fitforge/
├── index.html   → the page shell
├── style.css    → all visual design
├── data.js      → the exercise database + warm-up/stretch pools + split templates
├── app.js       → the generation engine (the "brain")
└── ui.js        → the wizard flow + results screen
```

---

## 1. Run it locally right now

You don't need to install anything. Just open `index.html` in a browser:

- **Windows:** double-click `index.html`
- **Mac:** double-click `index.html`, or right-click → Open With → your browser

That's it — the whole app runs in the browser, no server needed.

*(Optional, if you want it to feel more like a real dev workflow: install
[VS Code](https://code.visualstudio.com/), open this folder, install the
"Live Server" extension, and click "Go Live" at the bottom right. It reloads
automatically every time you edit a file.)*

---

## 2. Push it to GitHub (step by step)

This assumes you've never used Git before. Follow every step in order.

### Step 1 — Install Git
Download and install from [git-scm.com](https://git-scm.com/downloads).
Confirm it worked by opening a terminal (Command Prompt / Terminal / PowerShell)
and typing:
```bash
git --version
```

### Step 2 — Create a GitHub account
Go to [github.com](https://github.com) and sign up if you haven't already.

### Step 3 — Create a new (empty) repository on GitHub
1. Click the **+** in the top right → **New repository**
2. Name it `fitforge`
3. Leave it **Public** (so GitHub Pages can serve it for free)
4. Do **NOT** check "Add a README" — you already have one
5. Click **Create repository**
6. GitHub will show you a page with a URL like:
   `https://github.com/YOUR-USERNAME/fitforge.git`
   Keep this tab open, you'll need that URL in Step 5.

### Step 4 — Open a terminal in this project folder
Navigate to the `fitforge` folder on your computer:
```bash
cd path/to/fitforge
```

### Step 5 — Turn this folder into a Git repo and push it
Run these one at a time:
```bash
git init
git add .
git commit -m "Initial commit: FitForge MVP"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fitforge.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your actual GitHub username. If this is your
first time pushing from this computer, GitHub will ask you to sign in
(a browser window usually pops up — just log in there).

Refresh your GitHub repo page — your files should now be there.

### Step 6 — Make it live on the internet (GitHub Pages, free hosting)
1. On your repo page, go to **Settings** (top tab)
2. In the left sidebar, click **Pages**
3. Under "Build and deployment" → **Source**, choose **Deploy from a branch**
4. Under **Branch**, choose `main` and folder `/ (root)` → **Save**
5. Wait 1-2 minutes, then refresh — GitHub will show you a live URL like:
   `https://YOUR-USERNAME.github.io/fitforge/`

That link is your live app. Share it with anyone.

---

## 3. Making changes after this (your normal workflow)

Every time you edit a file and want to update what's live:
```bash
git add .
git commit -m "describe what you changed"
git push
```
GitHub Pages auto-updates within a minute or two of every push.

---

## 4. Where to go next (in order of what actually matters)

1. **Test it on real people.** Get 5-10 friends to go through the wizard and
   tell you where the plan felt wrong or generic.
2. **Grow `data.js`.** The exercise database is the product. More exercises,
   more tags (e.g. "home vs gym", more injury types), better rep-range logic
   = a noticeably better plan. This is the highest-leverage thing to work on.
3. **Add progression.** Right now it generates one static plan. Real
   retention comes from the plan adapting week to week (increase reps/sets
   over time, deload weeks, swap exercises when one gets easy).
4. **Only then, consider a real LLM.** Once the rule-based version works,
   you can add a "smart notes" layer — call the Anthropic API with the
   user's profile + generated plan and ask it to add personalized coaching
   notes, form cues, or answer follow-up questions. Keep the core plan
   generation rule-based (fast, free, predictable) and use the LLM for the
   parts that benefit from open-ended language.
