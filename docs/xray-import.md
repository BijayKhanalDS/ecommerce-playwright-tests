# Importing results into Jira X-Ray

Every run writes JUnit XML to `test-results/junit.xml`. X-Ray can import this format as a Test Execution, creating or updating one X-Ray Test per Playwright test.

## Manual import

1. In Jira, open the project with X-Ray enabled.
2. Go to **X-Ray > Import Execution Results**.
3. Choose the **JUnit XML** format and upload `test-results/junit.xml`.
4. X-Ray creates a Test Execution issue with one result per test.

## Automatic import from CI (X-Ray Cloud)

X-Ray Cloud has a REST endpoint for JUnit results. In CI, after the tests:

```bash
# 1. Get a token with the X-Ray API client id and secret (stored as CI secrets)
TOKEN=$(curl -s -H "Content-Type: application/json" -X POST \
  --data "{\"client_id\":\"$XRAY_CLIENT_ID\",\"client_secret\":\"$XRAY_CLIENT_SECRET\"}" \
  https://xray.cloud.getxray.app/api/v2/authenticate | tr -d '"')

# 2. Upload the results to project KEY
curl -s -H "Content-Type: text/xml" -H "Authorization: Bearer $TOKEN" \
  --data @test-results/junit.xml \
  "https://xray.cloud.getxray.app/api/v2/import/execution/junit?projectKey=KEY"
```

Never commit the client id or secret; keep them as GitHub Actions secrets.
