<#
  Publish this gallery to GitHub Pages.

  1. Create an EMPTY repository on github.com (no README), e.g. "an-khoa-moment".
  2. In this folder, run:
       .\deploy.ps1 -RepoUrl https://github.com/<your-username>/an-khoa-moment.git
  3. On GitHub: Settings > Pages > "Deploy from a branch" > main / (root) > Save.
     After about a minute the site is live at
       https://<your-username>.github.io/an-khoa-moment/

  Run the same command again any time you change something: it commits and pushes the update.
#>
param(
  [Parameter(Mandatory = $true)][string]$RepoUrl,
  [string]$Message = "Update gallery"
)

$ErrorActionPreference = "Continue"
Set-Location -Path $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git is not installed. Get it from https://git-scm.com/download/win and run this again." -ForegroundColor Red
  exit 1
}

if (-not (git config user.name)) {
  Write-Host "Git doesn't know your name yet. Run these two lines once, then run this script again:" -ForegroundColor Yellow
  Write-Host '  git config --global user.name  "Your Name"'
  Write-Host '  git config --global user.email "you@example.com"'
  exit 1
}

if (-not (Test-Path ".git")) {
  git init -b main | Out-Null
  Write-Host "Created a new git repository." -ForegroundColor Green
}

$remote = git remote 2>$null | Where-Object { $_ -eq "origin" }
if ($remote) { git remote set-url origin $RepoUrl } else { git remote add origin $RepoUrl }

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git commit -m $Message | Out-Null
  Write-Host "Committed: $Message" -ForegroundColor Green
} else {
  Write-Host "Nothing new to commit." -ForegroundColor DarkGray
}

git branch -M main
git push -u origin main
if ($LASTEXITCODE -ne 0) {
  Write-Host "Push failed. Check the repo URL and that you are signed in to GitHub (a sign-in window should pop up the first time)." -ForegroundColor Red
  exit 1
}

$pages = $RepoUrl -replace '\.git$', '' -replace '^https://github\.com/([^/]+)/(.+)$', 'https://$1.github.io/$2/'
Write-Host ""
Write-Host "Pushed." -ForegroundColor Green
Write-Host "If this is the first time: open the repo on GitHub > Settings > Pages,"
Write-Host "choose 'Deploy from a branch', branch 'main', folder '/ (root)', and Save."
Write-Host "Your gallery will be at: $pages" -ForegroundColor Cyan
