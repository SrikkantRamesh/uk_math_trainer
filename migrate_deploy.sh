#!/bin/bash

echo "🚀 Starting Migration to SrikkantRamesh..."

# 1. Reset Git Remote
echo "🔗 Resetting Origin..."
git remote remove origin
git remote add origin https://github.com/SrikkantRamesh/uk_math_trainer.git

# 2. Update Local Identity (Repo-specific)
echo "👤 Updating Local Git Identity..."
# Note: User needs to replace 'YOUR_EMAIL' if they want a specific email, 
# but we will set the name to the one requested.
git config user.name "srikkantramesh"
# git config user.email "your_email@example.com" # Uncomment and edit if needed

# 3. Stage and Commit
echo "📦 Staging and Committing..."
git add .
git commit --allow-empty -m "Initial commit for SrikkantRamesh"

# 4. Push
echo "⬆️ Pushing to GitHub..."
echo "NOTE: If prompted, login as 'srikkantramesh' with your Personal Access Token."
git push -u origin main --force

echo "✅ Migration Script Complete!"
