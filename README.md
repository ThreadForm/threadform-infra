# Local infrastructure

Standalone repository for the local MongoDB container, sample catalog data,
and Docker Compose definition for the API services. Production infrastructure
and deployment manifests can be added here later.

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

