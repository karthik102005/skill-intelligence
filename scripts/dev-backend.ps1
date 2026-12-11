$ErrorActionPreference = 'Stop'

if (-not $env:DB_USERNAME) {
  throw 'Set DB_USERNAME before starting the backend.'
}
if (-not $env:DB_PASSWORD) {
  throw 'Set DB_PASSWORD before starting the backend.'
}

# The existing skill_intelligence database belongs to an older schema. Keep it
# untouched and run this application against its own Flyway-managed database.
$env:DB_URL = 'jdbc:postgresql://localhost:5432/skill_intelligence_app'
$env:FLYWAY_ENABLED = 'true'

mvn -f (Join-Path $PSScriptRoot '..\backend\pom.xml') spring-boot:run
