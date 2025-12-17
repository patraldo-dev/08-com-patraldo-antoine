#!/bin/bash

<<<<<<< HEAD
    # Check if a commit message is provided as an argument
    if [ -z "$1" ]; then
      echo "Usage: $0 \"Your commit message\""
      exit 1
    fi

    COMMIT_MESSAGE="$1"

    # Add all changes to the staging area
    git add .

    # Commit the changes with the provided message
    git commit -m "$COMMIT_MESSAGE"

    # Push the changes to the remote repository (assuming 'origin' and 'main' or 'master' branch)
    # You might need to adjust 'main' to 'master' depending on your repository's default branch
    git push origin main

    echo "Changes added, committed, and pushed successfully!"
=======
if [ -z "$1" ]; then
  echo "Usage: $0 \"Your commit message\""
  exit 1
fi

COMMIT_MESSAGE="$1"
CURRENT_BRANCH=$(git branch --show-current)

git add .
git commit -m "$COMMIT_MESSAGE"
git push origin "$CURRENT_BRANCH"

echo "Changes added, committed, and pushed to branch: $CURRENT_BRANCH"

>>>>>>> 866536baf9b1f63e07bae3f5c12dae20760f9bc4
