$ErrorActionPreference = 'Stop'

$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
  [Security.Principal.WindowsBuiltInRole]::Administrator
)

if (-not $isAdmin) {
  throw 'This script must be run from an elevated (Run as Administrator) PowerShell.'
}

$policyPath = 'HKLM:\SOFTWARE\Policies\Google\Chrome'
if (-not (Test-Path $policyPath)) {
  New-Item -Path $policyPath -Force | Out-Null
}

$policyValue = '[{"protocol":"invystaca","allowed_origins":["https://provider.invysta-technical.com","https://provider-new-auth.invysta-technical.com"]}]'
New-ItemProperty -Path $policyPath -Name 'AutoLaunchProtocolsFromOrigins' -PropertyType String -Value $policyValue -Force | Out-Null

$written = (Get-ItemProperty -Path $policyPath -Name 'AutoLaunchProtocolsFromOrigins').AutoLaunchProtocolsFromOrigins
if ($written -ne $policyValue) {
  throw 'Policy write verification failed.'
}

Write-Host 'Chrome policy updated successfully.'
Write-Host 'Close all Chrome windows, then rerun the Playwright test.'
