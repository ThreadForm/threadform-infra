# Local infrastructure

Standalone repository for local infrastructure, sample catalog data, and
Docker Compose definitions for the API services.

## Full workspace stack

From the workspace root (`..`), use `docker compose up --build -d` to start
the portal along with all APIs, or `docker compose down` to stop everything.
The root and infra Compose files share a project name and MongoDB volume, so
existing local database data is reused.

## Start the local stack

Prerequisite: Docker Desktop with Docker Compose.

Set `JWT_SECRET` before starting the stack. For local use, copy `.env.example`
to `.env`, then generate Base64 from 32 random bytes with PowerShell:

```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
"JWT_SECRET=$([Convert]::ToBase64String($bytes))" | Set-Content .\.env -NoNewline
$rng.Dispose()
```

Keep `.env` local; the Auth service and Gateway need the same secret.

```powershell
docker compose up --build -d
```

This builds and starts MongoDB, Catalog, API Gateway, Auth, Cart, Order,
Inventory, Payment, and Notification services. The first build downloads the
Java base images and Maven dependencies.

Check status and follow logs:

```powershell
docker compose ps
docker compose logs -f
```

MongoDB listens on `localhost:27017`; the APIs are exposed on ports `8080`
through `8087` (Gateway is `8081`). The seed script inserts twelve sample
products into `ecomm_catalog` on the first initialization of the MongoDB
volume. Existing databases are not reseeded automatically.

To apply newly added samples to an existing database, run:

```powershell
docker compose exec -T mongodb mongosh --quiet mongodb://localhost:27017/ecomm_catalog --file /docker-entrypoint-initdb.d/init.js
```

Stop the stack while preserving its data:

```powershell
docker compose down
```

## Cloud VM deployment

`docker-compose.cloud.yml` runs the API services against MongoDB Atlas and
places Caddy in front of the API Gateway. Only Caddy's HTTP/HTTPS ports are
published; the backend service ports and MongoDB are not exposed publicly.

The cloud Compose file expects the application repositories to be sibling
folders, matching the local workspace layout. On the VM, clone the API
repositories and this repository under one parent directory.

1. In Atlas, allow the VM's public IP in the project's network access list and
   create a database user. URL-encode special characters in the user's password.
2. Point a DNS `A` record such as `api.yourdomain.com` to the VM's public IP.
   Allow inbound TCP ports 80 and 443 in the cloud firewall/security list.
3. From this directory on the VM, copy `.env.cloud.example` to `.env.cloud`.
   Set `API_DOMAIN`, `MONGODB_ATLAS_BASE_URI`, and a strong `JWT_SECRET`.
   The Atlas URI value must stop at `.mongodb.net` (no trailing slash, database
   name, or query options). Keep `.env.cloud` private.
4. Validate and start the cloud stack:

   ```sh
   docker compose --env-file .env.cloud -f docker-compose.cloud.yml config --quiet
   docker compose --env-file .env.cloud -f docker-compose.cloud.yml up --build -d
   ```

Caddy obtains and renews HTTPS certificates automatically after the DNS record
points to the VM and ports 80/443 are reachable. Set the portal's
`API_GATEWAY_URL` to `https://api.yourdomain.com` when deploying it to Vercel.
Do not use the cloud Compose file until the Atlas URI, DNS, and firewall are
configured. The standard `docker-compose.yml` above remains for local development.

