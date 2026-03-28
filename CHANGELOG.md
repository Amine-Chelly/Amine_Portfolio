# Project Changelog

This document logs the changes and current progress of the Amine Portfolio project. 
It ensures we know exactly where we left off so we can seamlessly continue development next time.

## 2026-03-28

**Completed:**
- Updated the Django `Skill` model to include a `proficiency_level` field, which is required by the frontend's Home component.
- Migrated the Django database to apply the `Skill` model changes.
- Updated the `Projects.jsx` React component to correctly use `project.repository_url` and `project.live_url` instead of placeholder/mock property names.
- Updated the `About.jsx` React component to correctly map `exp.role` instead of `exp.position`.
- Generated a Django superuser account (`admin` / `admin`) so dummy data can freely be entered into the admin dashboard at `http://localhost:8000/admin`.
- Added a root `.gitignore` file to ignore Python virtual environments and caches.

## Phase 2 Update (Contact & Admin)
**Completed:**
- Registered `Skill`, `Project`, and `Experience` in Django Admin.
- Created `ContactMessage` model to capture Name, Email, and Message.
- Built a secure `POST /api/contact/` endpoint.
- Developed `Contact.jsx` React page with validation, loading states, and success feedback.
- Created `backend/seed.py` and ran it to populate dummy Skills, Projects, and Experiences.

**Next Steps / Where We Left Off:**
- The local codebase is completely synched, populated with dummy data, and ready for you to replace with your real portfolio content.
- Git is STILL not installed on this machine! We still need to initialize the Git repository and push the code to `https://github.com/Amine-Chelly/Amine_Portfolio.git` once Git is installed!
