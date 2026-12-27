# SMAN 34 Jakarta

Integrated School Website, School Portal, and School Management System.

## Project status

Project Foundation is being established. The initial implementation uses Laravel, React, Inertia.js, MySQL, Redis, and Docker.

## Development principles

- Modular monolith for the core Laravel application.
- React + Inertia.js for the application interface.
- MySQL as the source of truth; Redis for cache and queues.
- Synthetic data only in development and testing.
- No production credentials or real student data in the repository.

See `docs/` for architecture and implementation notes as they are added.
