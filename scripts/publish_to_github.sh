#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Usage: scripts/publish_to_github.sh <github-username> <repository-name> [branch]

Creates a new GitHub repository using the REST API, sets it as the origin remote,
and pushes the specified branch (defaults to current branch).

Environment variables:
  GITHUB_TOKEN  Personal access token with "repo" scope.

Example:
  export GITHUB_TOKEN=ghp_exampletoken
  scripts/publish_to_github.sh alice student-projects-hub main
USAGE
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

if [[ $# -lt 2 || $# -gt 3 ]]; then
  usage >&2
  exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME=$2
BRANCH=${3:-$(git branch --show-current)}

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "Error: GITHUB_TOKEN environment variable is not set." >&2
  exit 2
fi

API_URL="https://api.github.com/user/repos"
JSON_PAYLOAD=$(jq -n --arg name "$REPO_NAME" '{name: $name, private: false}')

# Create the repository if it does not already exist.
create_repo() {
  response=$(curl -sS -w '\n%{http_code}' \
    -H "Accept: application/vnd.github+json" \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "X-GitHub-Api-Version: 2022-11-28" \
    -d "$JSON_PAYLOAD" \
    "$API_URL")

  body=$(echo "$response" | sed '$d')
  status=$(echo "$response" | tail -n1)

  if [[ "$status" == "201" ]]; then
    echo "Created repository ${GITHUB_USERNAME}/${REPO_NAME}."
  elif [[ "$status" == "422" && $(echo "$body" | jq -r '.errors[0].message // empty') == *"name already exists"* ]]; then
    echo "Repository ${GITHUB_USERNAME}/${REPO_NAME} already exists. Continuing." >&2
  else
    echo "GitHub API returned status $status" >&2
    echo "$body" >&2
    exit 3
  fi
}

create_repo

REMOTE_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"
if git remote get-url origin &>/dev/null; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

echo "Pushing branch ${BRANCH} to ${REMOTE_URL}."
git push -u origin "$BRANCH"
