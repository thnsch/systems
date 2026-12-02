# Section 03 - Modules and Remote State

## Call a module

A module is a directory of Terraform configuration. The directory you run Terraform from is the root module; module blocks call child modules.

![Diagram showing variable, local, and output values across root and child modules](terraform-modules-and-variables.svg)

The parent passes input values to a child module's declared variables; the child uses locals for values scoped within that module and exposes selected results through outputs. The parent reads those results as `module.INSTANCE_NAME.OUTPUT_NAME`.

```hcl
module "network" {
  source = "./modules/network"

  name   = "practice"
  region = var.aws_region
}
```

Child modules declare inputs as variables and expose selected values as outputs:

```hcl
# modules/network/variables.tf
variable "name" {
  type = string
}

# modules/network/outputs.tf
output "vpc_id" {
  value = aws_vpc.this.id
}
```

Reference a child output with `module.network.vpc_id`. Child modules do not automatically inherit root variables, locals, or outputs; pass required inputs explicitly. Provider configurations are normally inherited, while aliases can be passed explicitly:

```hcl
module "west_network" {
  source = "./modules/network"

  providers = {
    aws = aws.west
  }
}
```

For registry modules, specify a source and version, then initialize:

```hcl
module "ec2" {
  source  = "terraform-aws-modules/ec2-instance/aws"
  version = "VERSION"
  # Set required inputs from the selected module version's documentation.
}
```

```bash
terraform init
terraform get
```

Check the registry documentation for the module's current version, required inputs, and outputs.

## Configure a remote backend

Remote backends centralize state and may provide locking. Set up the storage and access permissions before configuring a backend. Backend blocks cannot reference normal Terraform variables; use literal values or a partial backend configuration file.

Example S3 backend:

```hcl
terraform {
  backend "s3" {
    bucket       = "REPLACE_WITH_STATE_BUCKET"
    key          = "practice/terraform.tfstate"
    region       = "eu-central-1"
    use_lockfile = true
  }
}
```

Use a unique state key for each independent configuration. Configure credentials through the normal AWS credential chain, not in the backend block. Protect the bucket and state with appropriate IAM permissions, encryption, versioning, and backup/recovery controls.

After adding or changing backend configuration:

```bash
terraform init
```

When intentionally moving existing local state to the configured backend:

```bash
terraform init -migrate-state
```

Do not copy, edit, or delete a state file by hand. Ensure you understand the migration prompt and have a recoverable backup before confirming.

## Read outputs from another state

```hcl
data "terraform_remote_state" "network" {
  backend = "s3"

  config = {
    bucket = "REPLACE_WITH_STATE_BUCKET"
    key    = "network/terraform.tfstate"
    region = "eu-central-1"
  }
}

output "network_id" {
  value = data.terraform_remote_state.network.outputs.vpc_id
}
```

Only root-module outputs are exposed through this data source. However, access to the state backend generally grants access to the complete state object, which can contain sensitive values. Share purpose-built outputs or another data store when that is preferable to granting state access.

## Provisioners: last resort

Provisioners can run local or remote commands during resource creation or destruction, but their effects are not modeled like normal resource attributes. Prefer provider features such as startup metadata, cloud-init, or configuration-management tools. A failed creation provisioner can leave an object behind and mark it tainted for replacement.

Use a provisioner only when there is no suitable provider-native alternative. Do not put credentials in provisioner commands or connection blocks. See the [provisioner documentation](https://developer.hashicorp.com/terraform/language/resources/provisioners/syntax) for supported connection and lifecycle behavior.

## Further reading

- [Module sources](https://developer.hashicorp.com/terraform/language/modules/sources)
- [Terraform module composition](https://developer.hashicorp.com/terraform/language/modules)
- [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3)
- [Remote state data source](https://developer.hashicorp.com/terraform/language/state/remote-state-data)
