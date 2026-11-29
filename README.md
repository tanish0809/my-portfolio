<div align="center">

# Tanish Kr. Jaiswal — Portfolio

**B.Tech CSE (AIML) student · building IoT and AI projects**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build_step-none-7c3aed?style=for-the-badge)

[Live site](https://tanish0809.github.io/my-portfolio/) · 
[LinkedIn](https://www.linkedin.com/in/tanish-jaiswal-a63400426/) · [Email](mailto:2630btech2102@kiet.edu)

</div>

---

## About

A personal portfolio with a warm, hand-made feel: paper texture, a taped polaroid photo, sticky-note recommendations and handwritten touches. It is plain HTML, CSS and JavaScript with no framework and no build step, so it opens straight from a folder and can be hosted for free.

## Sections

1. **Home** – intro with a typing animation, live counters and a polaroid photo
2. **About** – short bio, strengths, a code-card summary and a "right now" card with a live Ghaziabad clock
3. **Skills** – HTML5, CSS3, JavaScript, C, C++, Python, Arduino IDE and GitHub, with filter tabs
4. **Education** – timeline from B.Tech at KIET back to Class X
5. **Projects** – EarthSync, Smart Room Light Controller and an Object Detection experiment
6. **Recommendations** – sticky notes, plus a form for visitors to add their own
7. **Contact** – email, LinkedIn, location and a message form

## Features

- 🌗 **Light and dark mode** – remembers the visitor's choice and follows the system setting by default
- 🎨 **Accent colours** – violet, coral, teal or blue, saved per visitor
- ⌨️ **Quick menu** – `Ctrl K`, `⌘ K` or `/` to jump to a section, toggle the theme, copy the email or print
- 🗂️ **Filters and search** – skill tabs, project tabs, live project search and a details pop-up
- 💬 **Recommendations** – visitors can add a sticky note and delete their own (saved on their device only)
- ✉️ **Contact form** – validation, character counter, opens the visitor's email app, with a "Copy message" fallback
- ♿ **Accessible** – keyboard navigation, focus trapping in dialogs, reduced-motion support
- 🖨️ **Print friendly** – `Ctrl P` hides interactive parts for a clean printout
- 🎉 **Extras** – scroll-progress ring, confetti on submit, a Konami-code easter egg

## Project structure

```
├── index.html      # page content
├── style.css       # styling, light/dark themes, responsive rules
├── script.js       # interactivity (theme, menu, filters, forms, quick menu)
├── profile.jpg     # profile photo
└── README.md
```

## Run it locally

No install needed. Open `index.html` in a browser.

For a local server instead:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://tanish0809.github.io/my-portfolio/`.

## Make it yours

- **Content:** edit the text directly in `index.html`. Each section is marked with a comment.
- **Photo:** replace `profile.jpg`, keeping the same file name.
- **Colours and fonts:** every colour is a variable at the top of `style.css`; `--h` is the default accent hue.
- **Quick menu entries:** edit the `commands` list in `script.js`.
- **Typing phrases:** edit the `phrases` list in the `typedText` block in `script.js`.
- **Project cards:** copy an existing `project-card` in `index.html` and set `data-category` to `iot` or `ai`.

## Notes

- Recommendations are stored in the visitor's browser (`localStorage`), so other visitors do not see them.
- The contact form has no server. It opens the visitor's email app with the message filled in.
- Skill icons come from [devicon](https://devicon.dev/) and fonts from Google Fonts, so those need an internet connection. Everything else works offline.

---

<div align="center">

Designed and built by **Tanish Kr. Jaiswal** · Ghaziabad, India

</div>
