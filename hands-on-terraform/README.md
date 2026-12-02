# Terraform Hands-on Reference

Quick practical references distilled from my Terraform course notes. The examples use placeholders such as `PROJECT_ID`, `REGION`, and `RESOURCE_NAME`; replace them with values for your own account and environment.

## Sections

- [01 - Terraform workflow and state](section-01-workflow-and-state.md)
- [02 - Managing infrastructure with AWS](section-02-aws-infrastructure.md)
- [03 - Modules and remote state](section-03-modules-and-remote-state.md)
- [04 - Advanced Terraform features](section-04-advanced-features.md)
- [05 - Deploying resources to GCP](section-05-gcp.md)
- [06 - Deploying resources to Azure](section-06-azure.md)

Cloud resources can incur charges. Review plans before applying, and destroy practice infrastructure when finished. Provider resources, arguments, and authentication options change over time; check the documentation for the provider version selected in `.terraform.lock.hcl`.  
Never commit state files, credentials, or secret variable files.
