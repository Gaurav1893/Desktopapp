import type { FullConfig } from '@playwright/test';
import { execFileSync } from 'child_process';

async function globalSetup(_config: FullConfig) {
  const script = `
$policyPath = 'HKCU:\\Software\\Policies\\Google\\Chrome'
if (-not (Test-Path $policyPath)) {
  New-Item -Path $policyPath -Force | Out-Null
}

$policyValue = '[{"protocol":"invystaca","allowed_origins":["https://provider.invysta-technical.com"]}]'
New-ItemProperty -Path $policyPath -Name 'AutoLaunchProtocolsFromOrigins' -PropertyType String -Value $policyValue -Force | Out-Null
`;

  execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', script], {
    stdio: 'ignore',
  });
}

export default globalSetup;