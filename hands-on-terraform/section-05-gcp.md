# Section 05 - Deploying Resources to GCP

## Authenticate

Use Application Default Credentials for local development:

```bash
gcloud auth application-default login
gcloud config set project PROJECT_ID
```

For automation, use a supported workload identity or service account authentication method. Avoid committing downloaded service-account keys; restrict IAM permissions to what the configuration needs.

## Create a VM in an existing network

The example reads an existing network and an image, then creates a small VM. Update the project, region, zone, network, and machine type for your environment. Compute resources can incur charges.

```hcl
terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = ">= 5.0"
    }
  }
}

variable "project_id" {
  type = string
}

variable "region" {
  type    = string
  default = "europe-west1"
}

variable "zone" {
  type    = string
  default = "europe-west1-b"
}

provider "google" {
  project = var.project_id
  region  = var.region
  zone    = var.zone
}

data "google_compute_network" "existing" {
  name = "default"
}

data "google_compute_image" "debian" {
  family  = "debian-12"
  project = "debian-cloud"
}

resource "google_compute_instance" "practice" {
  name         = "terraform-practice"
  machine_type = "e2-micro"
  zone         = var.zone

  boot_disk {
    initialize_params {
      image = data.google_compute_image.debian.self_link
    }
  }

  network_interface {
    network = data.google_compute_network.existing.self_link
  }
}
```

Supply `project_id` in a `terraform.tfvars` file, then review and remove resources with:

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform destroy
```

## Topics from the course

- Use data sources to look up networks, subnets, and images created outside Terraform.
- Compose Cloud Router and Cloud NAT resources or use maintained registry modules.
- Cloud SQL private connectivity requires the supporting VPC and service networking configuration; model dependencies with references and `depends_on` only where needed.
- A GCS backend stores Terraform state in a Cloud Storage bucket. Create and secure the bucket before configuring the backend, use a unique object prefix, and grant only the needed IAM access.
- Firewall rules that allow `0.0.0.0/0` expose services publicly. Restrict source ranges and ports to the intended users.

## Further reading

- [Google provider](https://registry.terraform.io/providers/hashicorp/google/latest/docs)
- [Google provider authentication](https://registry.terraform.io/providers/hashicorp/google/latest/docs/guides/provider_reference)
- [GCS backend](https://developer.hashicorp.com/terraform/language/backend/gcs)
- [Cloud NAT module](https://registry.terraform.io/modules/terraform-google-modules/cloud-nat/google/latest)
