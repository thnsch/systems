# Section 01 - Terraform Workflow and State

Terraform describes infrastructure declaratively. The configuration, provider plugins, execution plan, and state work together to compare desired infrastructure with the objects Terraform manages.

## The usual workflow

Run Terraform from the directory containing the configuration (`.tf` files):

```bash
terraform version
terraform init
terraform fmt -recursive
terraform validate
terraform plan
terraform apply
terraform output
terraform destroy
```

Save and apply a reviewed plan when you want to ensure the applied actions match the plan:

```bash
terraform plan -out=tfplan
terraform show tfplan
terraform apply tfplan
```

Plan files can contain sensitive values. Keep them out of source control and remove them when no longer needed.

## State inspection

State maps Terraform resource addresses to real infrastructure. Local state is stored in `terraform.tfstate`; treat it as sensitive, even when output values are marked `sensitive`.

```bash
terraform state list
terraform state show aws_instance.web
terraform show
terraform output
terraform output -raw instance_public_ip
```

State-changing commands need care. Back up state and understand the effect before using them:

```bash
terraform state mv OLD_ADDRESS NEW_ADDRESS
terraform state rm RESOURCE_ADDRESS
terraform import RESOURCE_ADDRESS PROVIDER_RESOURCE_ID
```

`state rm` stops Terraform from managing the object; it does not delete the real infrastructure. Import associates an existing object with a configuration address; add matching configuration before planning.

## Workspaces

```bash
terraform workspace list
terraform workspace show
terraform workspace new staging
terraform workspace select default
```

Workspaces provide separate state instances for one configuration. They are not an access-control or security boundary; use separate configurations/accounts and permissions when environments need isolation.

## Keep generated and sensitive files out of Git

Typical Terraform working directories should ignore at least:

```gitignore
.terraform/
*.tfstate
*.tfstate.*
*.tfplan
*.plan
*.tfvars
*.tfvars.json
crash.log
```

Commit `.terraform.lock.hcl` so collaborators use the selected provider versions and checksums. If a non-secret example variable file should be committed, allowlist it explicitly rather than committing real credentials or state.

## Further reading

- [Terraform CLI workflow](https://developer.hashicorp.com/terraform/cli/run)
- [Terraform state](https://developer.hashicorp.com/terraform/language/state)
- [Terraform workspaces](https://developer.hashicorp.com/terraform/language/state/workspaces)
