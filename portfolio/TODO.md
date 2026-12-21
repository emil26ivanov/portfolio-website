# Portfolio — things to fill in

Everything below is in `src/data/content.js` unless noted.

- [ ] **CV** — put your PDF at `public/cv.pdf`, then set `CV_URL = './cv.pdf'`. The "Download CV" button appears automatically.
- [ ] **Graduation year** — replace `[2027]` (English and French `facts`).
- [ ] **Internship dates** — check "Summer 2027" / "été 2027" in `hero.status`.
- [ ] **Program name** — I guessed "Computer Science Technology / Techniques de l’informatique" (Collège Ahuntsic, from your git email). Fix if wrong.
- [ ] **ServiceDesk Mobile link** — add a GitHub link in `href` (it's empty, so the card isn't clickable).
- [ ] **Project screenshots** — save images in `src/assets/` (e.g. `tutor-app.png`), import them at the top of `content.js`, and set `image: tutorApp` on the project. Until then a grey box shows.
- [ ] **More projects** — add objects to `PROJECTS` (2 or 4 looks best in the grid).
- [ ] **Skills** — check the lists in `SKILL_ITEMS`; remove anything you wouldn't want to be asked about in an interview.
- [ ] **Profile photo** — uses `src/assets/profile.jpg`. Replace that file to change it, or set `PROFILE_IMAGE = null` for a placeholder.

When done: commit, merge the `redesign/internship-one-pager` branch into `main` and push — GitHub Actions publishes to emilivanov.ca.
