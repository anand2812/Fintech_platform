# Fintech DevOps Platform: Real-time Transaction Dashboard

A production-grade DevOps showcase project demonstrating a complete cloud-native architecture for a Fintech application. This project implements a microservices-based transaction monitoring system with a focus on Infrastructure as Code (IaC), CI/CD, and Observability.

## 🏗 System Architecture

```mermaid
graph TD
    User[User] -->|HTTPS| ALB[AWS ALB / Ingress]
    ALB -->|/| Frontend[React Frontend]
    ALB -->|/api| Backend[FastAPI Backend]
    
    subgraph EKS Cluster
        Frontend
        Backend
        Prometheus
        Grafana
    end
    
    Backend -->|Read/Write| RDS[(AWS RDS PostgreSQL)]
    Backend -->|Metrics| Prometheus
    Prometheus -->|Data Source| Grafana
```

## 🚀 Tech Stack

- **Backend**: Python FastAPI (High performance, async support)
- **Frontend**: React + Vite (Modern, fast build tool)
- **Database**: PostgreSQL (AWS RDS)
- **Containerization**: Docker (Multi-stage builds)
- **Orchestration**: Kubernetes (AWS EKS)
- **IaC**: Terraform (VPC, EKS, RDS)
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana

## 📂 Repository Structure

```
fintech-ops-platform/
├── backend/              # FastAPI Application & Dockerfile
├── frontend/             # React Application & Dockerfile
├── terraform/            # Infrastructure as Code (AWS)
├── k8s/                  # Kubernetes Manifests
│   ├── monitoring/       # Prometheus & Grafana
│   └── ...               # App Deployments
├── .github/workflows/    # CI/CD Pipelines
└── docker-compose.yml    # Local Development
```

## 🛠 Setup Instructions

### Prerequisites
- Docker & Docker Compose
- AWS CLI configured
- Terraform installed
- kubectl installed

### Local Development
Run the entire stack locally using Docker Compose:

```bash
docker-compose up --build
```
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- Grafana: `http://localhost:3000`

### Cloud Deployment (AWS)

1. **Provision Infrastructure**
   ```bash
   cd terraform
   terraform init
   terraform apply
   ```
   *Note: This will create VPC, EKS Cluster, and RDS instance. Costs will apply.*

2. **Configure kubectl**
   ```bash
   aws eks update-kubeconfig --name fintech-cluster --region us-east-1
   ```

3. **Deploy Application**
   ```bash
   kubectl apply -f k8s/
   kubectl apply -f k8s/monitoring/
   ```

## 🔄 CI/CD Pipeline

The project uses GitHub Actions for continuous integration and deployment:
1. **Test**: Runs unit tests for Backend and Frontend.
2. **Build**: Builds Docker images for both services.
3. **Push**: Pushes images to Amazon ECR (Elastic Container Registry).
4. **Deploy**: Updates the EKS cluster with the new image tags.

## 📊 Monitoring & Observability

- **Prometheus**: Scrapes metrics from the Backend service (`/metrics` endpoint).
- **Grafana**: Visualizes transaction volume, fraud detection rates, and system health.
- **Alerts**: (Configured in Prometheus) High fraud rate, high latency.

## 💡 Interview Talking Points

- **Why FastAPI?**: Async capabilities allow handling high concurrency for transaction processing.
- **Why EKS?**: Managed Kubernetes reduces control plane overhead and integrates natively with AWS IAM/VPC.
- **Security**:
  - IAM Roles for Service Accounts (IRSA) for fine-grained permissions.
  - Secrets management via K8s Secrets (can be upgraded to AWS Secrets Manager).
  - Network isolation via VPC private subnets.
- **Scalability**: Horizontal Pod Autoscaling (HPA) can be enabled for Backend pods based on CPU/Memory.

## 📝 License
MIT
