# sample-vehicle-rental
## Team workflow

1. `main` is always deployable. Nobody pushes directly to it.
2. Create a branch for every task, named like `feature/booking-form` or `fix/navbar-bug`.
3. Commit small and often, with clear messages.
4. Open a Pull Request into `main` with a short description.
5. At least one teammate reviews and approves before merging.
6. Use **Squash and merge**, then delete the branch.
7. Netlify deploys `main` automatically.

Before starting work each day:

    git checkout main
    git pull origin main
    git checkout -b feature/your-task