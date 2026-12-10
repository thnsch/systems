# Section 06 - Deploying Resources to Azure

## Authenticate

For local development, sign in with Azure CLI and select the intended subscription:

```bash
az login
az account list --output table
az account set --subscription SUBSCRIPTION_ID
```

For automation, prefer workload identity or a service principal configured through supported environment variables. Do not put client secrets, certificates, or storage access keys in Terraform files or source control. Assign only the permissions the deployment requires.

## Create a resource group and virtual network

```hcl
terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = ">= 3.0"
    }
  }
}

variable "location" {
  type    = string
  default = "West Europe"
}

provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "practice" {
  name     = "rg-terraform-practice"
  location = var.location
}

resource "azurerm_virtual_network" "practice" {
  name                = "vnet-terraform-practice"
  location            = azurerm_resource_group.practice.location
  resource_group_name = azurerm_resource_group.practice.name
  address_space       = ["10.20.0.0/16"]
}
```

Review the plan before applying. Azure networking and compute resources may incur charges.

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform destroy
```

## Read an existing virtual network

Data sources look up objects managed outside the current configuration:

```hcl
data "azurerm_virtual_network" "existing" {
  name                = var.network_name
  resource_group_name = var.network_resource_group
}

output "network_location" {
  value = data.azurerm_virtual_network.existing.location
}
```

Use provider documentation for the current data-source and subnet schemas before adding dependent resources.

## Configure Azure Blob remote state

Create the storage account and container through a separate bootstrap configuration or an approved platform process. Then configure the backend. Authenticate using the recommended Azure identity method for your environment rather than embedding an access key.

```hcl
terraform {
  backend "azurerm" {
    resource_group_name  = "REPLACE_WITH_BACKEND_RESOURCE_GROUP"
    storage_account_name = "REPLACE_WITH_STORAGE_ACCOUNT"
    container_name       = "tfstate"
    key                  = "practice.terraform.tfstate"
  }
}
```

```bash
terraform init
```

The course notes include Azure App Service and VM examples written for older AzureRM provider versions. Resource schemas and product availability have changed; check the selected version's documentation before adapting those examples.

## Further reading

- [AzureRM provider](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs)
- [AzureRM authentication](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs/guides/service_principal_client_secret)
- [AzureRM backend](https://developer.hashicorp.com/terraform/language/backend/azurerm)
- [Terraform data sources](https://developer.hashicorp.com/terraform/language/data-sources)
