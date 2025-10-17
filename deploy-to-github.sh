#!/bin/bash

# Deploy Portfolio to GitHub Script
# This script initializes git, creates a GitHub repo, and pushes your code

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}📦 Portfolio GitHub Deployment Script${NC}"
echo "======================================"
echo ""

# Get repository name
read -p "Enter repository name (default: portfolio): " REPO_NAME
REPO_NAME=${REPO_NAME:-portfolio}

# Get repository visibility
read -p "Make repository public? (y/n, default: y): " IS_PUBLIC
IS_PUBLIC=${IS_PUBLIC:-y}

if [[ $IS_PUBLIC == "y" || $IS_PUBLIC == "Y" ]]; then
    VISIBILITY="--public"
else
    VISIBILITY="--private"
fi

# Get repository description
read -p "Enter repository description (optional): " REPO_DESC
REPO_DESC=${REPO_DESC:-"Professional portfolio website built with Next.js, TypeScript, and Tailwind CSS"}

echo ""
echo -e "${YELLOW}Configuration:${NC}"
echo "  Repository: $REPO_NAME"
echo "  Visibility: $([ "$VISIBILITY" = "--public" ] && echo "Public" || echo "Private")"
echo "  Description: $REPO_DESC"
echo ""

read -p "Continue? (y/n): " CONFIRM
if [[ $CONFIRM != "y" && $CONFIRM != "Y" ]]; then
    echo "Cancelled."
    exit 0
fi

echo ""
echo -e "${GREEN}Step 1: Initializing Git repository...${NC}"

# Initialize git if not already initialized
if [ ! -d .git ]; then
    git init
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already exists"
fi

echo ""
echo -e "${GREEN}Step 2: Adding files to git...${NC}"

# Add all files (respecting .gitignore)
git add .

echo "✓ Files added to staging"

echo ""
echo -e "${GREEN}Step 3: Creating initial commit...${NC}"

# Create initial commit
git commit -m "Initial commit: Portfolio website

- Next.js 15 with TypeScript
- Tailwind CSS v4
- Mobile responsive design
- Dark/light mode support
- Working contact form
- Project showcase with filtering
- Resume download
- SEO optimized
" || echo "✓ Commit already exists or no changes to commit"

echo ""
echo -e "${GREEN}Step 4: Creating GitHub repository...${NC}"

# Create GitHub repository using gh CLI
if command -v gh &> /dev/null; then
    gh repo create "$REPO_NAME" $VISIBILITY --source=. --description "$REPO_DESC" --push
    echo "✓ Repository created and pushed to GitHub"
else
    echo -e "${RED}✗ GitHub CLI (gh) not found${NC}"
    echo ""
    echo "Please install GitHub CLI:"
    echo "  https://cli.github.com/"
    echo ""
    echo "Or manually create the repository:"
    echo "  1. Go to https://github.com/new"
    echo "  2. Create repository named: $REPO_NAME"
    echo "  3. Run these commands:"
    echo ""
    echo "     git remote add origin git@github.com:YOUR_USERNAME/$REPO_NAME.git"
    echo "     git branch -M main"
    echo "     git push -u origin main"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ Success!${NC}"
echo ""
echo "Your portfolio is now on GitHub:"
echo "  https://github.com/$(gh api user -q .login)/$REPO_NAME"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "  1. Deploy to Vercel: https://vercel.com/new"
echo "  2. Set environment variable: WEB3FORMS_ACCESS_KEY"
echo "  3. Connect your GitHub repository"
echo "  4. Deploy! 🚀"
echo ""

