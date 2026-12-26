param(
    [Parameter(Mandatory = $false)]
    [string]$RemoteUrl
)

$ErrorActionPreference = 'Stop'

Write-Host '=== Git Repository Status ===' -ForegroundColor Cyan
git status

Write-Host "`n=== Recent Commits ===" -ForegroundColor Cyan
git log -n 5 --oneline

Write-Host "`n=== Verify .gitignore excludes node_modules and .env ===" -ForegroundColor Cyan
git check-ignore -v node_modules/ .env Experiment-09-REST-API/node_modules/ Experiment-09-REST-API/.env

if ($RemoteUrl) {
    $existing = git remote
    if ($existing -contains 'origin') {
        git remote set-url origin $RemoteUrl
    } else {
        git remote add origin $RemoteUrl
    }
    git branch -M main
    Write-Host "`nPushing to $RemoteUrl ..." -ForegroundColor Green
    git push -u origin main
} else {
    Write-Host "`nPass -RemoteUrl 'https://github.com/<username>/FSD-Workshop-I-Experiments.git' to push." -ForegroundColor Yellow
}
