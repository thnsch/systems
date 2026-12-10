# Section 02 - Managing Infrastructure with AWS

## Configure the AWS provider

Use the AWS CLI's configured profile or another supported credential chain instead of hard-coding credentials in Terraform:

```bash
aws sso login --profile PROFILE
export AWS_PROFILE=PROFILE
```

Declare providers and their versions in the `terraform` block. Commit `.terraform.lock.hcl` after initialization.

```hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}
```

The version constraint is an example; choose a version compatible with your configuration and update it deliberately.

## Variables, locals, and outputs

```hcl
variable "aws_region" {
  description = "AWS region for this deployment."
  type        = string
  default     = "eu-central-1"
}

variable "instance_type" {
  type    = string
  default = "t3.micro"
}

locals {
  common_tags = {
    ManagedBy = "Terraform"
    Project   = "practice"
  }
}
```

Provide input values in `terraform.tfvars` or `*.auto.tfvars` (loaded automatically), a `-var-file`, or `TF_VAR_*` environment variables:

```hcl
# terraform.tfvars - use account- and region-specific values
instance_type = "t3.micro"
image_id = "ami-REPLACE_WITH_VALID_ID"
```

```bash
terraform plan -var-file=staging.tfvars
TF_VAR_image_id=ami-REPLACE_WITH_VALID_ID terraform plan
```

Outputs expose useful attributes from managed objects:

```hcl
output "instance_id" {
  value = aws_instance.web.id
}

output "instance_public_ip" {
  value = aws_instance.web.public_ip
}
```

Marking an output `sensitive = true` hides it in ordinary CLI output, but does not remove it from state.

## Look up an AMI and create an instance

Data sources read information about objects not managed by the current configuration. Confirm that the selected image, network, and instance type are available in your chosen region.

```hcl
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

variable "image_id" {
  description = "Optional AMI override; otherwise use the Ubuntu image lookup."
  type        = string
  default     = null

  validation {
    condition     = var.image_id == null || startswith(var.image_id, "ami-")
    error_message = "image_id must be null or an AMI ID beginning with ami-."
  }
}

locals {
  selected_ami_id = var.image_id != null ? var.image_id : data.aws_ami.ubuntu.id
}

resource "aws_instance" "web" {
  ami           = local.selected_ami_id
  instance_type = var.instance_type

  tags = merge(local.common_tags, {
    Name = "terraform-practice"
  })
}
```

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform destroy
```

Creating an instance or related networking resources may incur charges. Review the plan and clean up practice resources after use.

## Resource references and dependencies

Terraform infers dependencies from references such as `aws_instance.web.id`. Use `depends_on` only for a dependency Terraform cannot infer from an expression:

```hcl
resource "aws_instance" "web" {
  # ...
  depends_on = [aws_iam_role_policy.example]
}
```

Use `count` for indexed instances or `for_each` for instances keyed by stable names. Prefer stable keys when resources may be added or removed:

```hcl
variable "instance_names" {
  type    = set(string)
  default = ["web-a", "web-b"]
}

resource "aws_instance" "web_group" {
  for_each      = var.instance_names
  ami           = data.aws_ami.ubuntu.id
  instance_type = var.instance_type

  tags = {
    Name = each.key
  }
}
```

## Further reading

- [AWS provider authentication](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#authentication-and-configuration)
- [AWS provider documentation](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [Terraform variables](https://developer.hashicorp.com/terraform/language/values/variables)
- [Terraform data sources](https://developer.hashicorp.com/terraform/language/data-sources)
