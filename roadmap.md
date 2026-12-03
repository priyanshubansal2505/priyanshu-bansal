# Backend integration roadmap

- [x] Create the approved tables and access rules; seed the current portfolio content.
- [x] Load projects, skills, and certifications from the database without changing the existing presentation.
- [ ] Activate visitor-event collection after the tracking function is deployed; it currently returns 404 in preview.
- [x] Verify the live preview, database access rules, tests, and unchanged Chatbase embed.

## Separate Render API

- [x] Create a separate `backend` Node.js + Express API for Render, document environment variables and deployment, and do not deploy it.