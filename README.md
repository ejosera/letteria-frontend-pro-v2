# letteria-frontend-pro

## Repositorio
https://github.com/ejosera/letteria-frontend-pro-v2

# Creo el static web app
```bash
az staticwebapp create --name wa-letteria-frontend-pro2 --resource-group rg-letteria-pro --source https://github.com/ejosera/letteria-frontend-pro-v2 --location westeurope --app-location /frontend --output-location "" --branch main --token ghp_xxxxx
{
  "allowConfigFileUpdates": true,
  "branch": "main",
  "buildProperties": null,
  "contentDistributionEndpoint": "https://content-am2.infrastructure.8.azurestaticapps.net",
  "customDomains": [],
  "databaseConnections": [],
  "defaultHostname": "happy-flower-093c46103.8.azurestaticapps.net",
  "enterpriseGradeCdnStatus": "Disabled",
  "id": "/subscriptions/e4d5da9d-b9f6-4393-9a87-c301c4dec4ca/resourceGroups/rg-letteria-pro/providers/Microsoft.Web/staticSites/wa-letteria-frontend-pro2",
  "identity": null,
  "keyVaultReferenceIdentity": "SystemAssigned",
  "kind": null,
  "linkedBackends": [],
  "location": "West Europe",
  "name": "wa-letteria-frontend-pro2",
  "privateEndpointConnections": [],
  "provider": "GitHub",
  "publicNetworkAccess": null,
  "repositoryToken": null,
  "repositoryUrl": "https://github.com/ejosera/letteria-frontend-pro-v2",
  "resourceGroup": "rg-letteria-pro",
  "sku": {
    "capabilities": null,
    "capacity": null,
    "family": null,
    "locations": null,
    "name": "Free",
    "size": null,
    "skuCapacity": null,
    "tier": "Free"
  },
  "stagingEnvironmentPolicy": "Enabled",
  "systemData": null,
  "tags": null,
  "templateProperties": null,
  "type": "Microsoft.Web/staticSites",
  "userProvidedFunctionApps": null
}  ```
  ---

  # Configuro los cors
## Añado los cors
```bash
az functionapp cors add --resource-group rg-letteria-pro --name fa-letteria-backend-pro2 --allowed-origins happy-flower-093c46103.8.azurestaticapps.net
{
  "allowedOrigins": [
    "happy-flower-093c46103.8.azurestaticapps.net"
  ],
  "supportCredentials": false
}

az functionapp cors add --resource-group rg-letteria-pro --name fa-letteria-backend-pro2 --allowed-origins https://letteria.es
{
  "allowedOrigins": [
    "happy-flower-093c46103.8.azurestaticapps.net",
    "https://letteria.es"
  ],
  "supportCredentials": false
}
```

## compruebo los cors
```bash
az functionapp cors show --resource-group rg-letteria-pro --name fa-letteria-backend-pro2
{
  "allowedOrigins": [
    "happy-flower-093c46103.8.azurestaticapps.net",
    "https://letteria.es"
  ],
  "supportCredentials": false
}
```

# aseguratde tener en app.js
La url está masl en 2 lugares
https://fa-letteria-backend-pro2.azurewebsites.net/api/calculatescore
https://fa-letteria-backend-pro2.azurewebsites.net/api/dailyletters


// ===== BACKEND CALLS =====
async function loadDailyLetterValues() {
  try {
    const response = await fetch(
      "https://fa-letteria-backend-pro.azurewebsites.net/api/dailyletters"
    );



# fix github actions
Original
      - name: Build And Deploy
        id: builddeploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN_BLUE_PEBBLE_0E283EC03 }}
          repo_token: ${{ secrets.GITHUB_TOKEN }} # Used for Github integrations (i.e. PR comments)
          action: "upload"
          ###### Repository/Build Configurations - These values can be configured to match your app requirements. ######
          # For more information regarding Static Web App workflow configurations, please visit: https://aka.ms/swaworkflowconfig
          app_location: "frontend" # App source code path
          api_location: "" # Api source code path - optional
          output_location: "" # Built app content directory - optional
          skip_app_build: true


Tiene que ser

app_location: "/frontend"


## error de git
git pull --tags origin main From https://github.com/ejosera/letteria-frontend-pro * branch main -> FETCH_HEAD hint: You have divergent branches and need to specify how to reconcile them. hint: You can do so by running one of the following commands sometime before hint: your next pull: hint: hint: git config pull.rebase false # merge hint: git config pull.rebase true # rebase hint: git config pull.ff only # fast-forward only hint: hint: You can replace "git config" with "git config --global" to set a default hint: preference for all repositories. You can also pass --rebase, --no-rebase, hint: or --ff-only on the command line to override the configured default per hint: invocation. fatal: Need to specify how to reconcile divergent branches.


Solucion
git pull --no-rebase origin main
