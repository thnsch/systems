# Section 04 - Advanced Terraform Features

## Locals and expressions

Locals name values for reuse inside a module. Built-in functions transform values; expressions can generate collections:

```hcl
locals {
  service_name = "catalog"
  common_tags = {
    Service = local.service_name
    Owner   = "platform"
  }
}

variable "names" {
  type    = list(string)
  default = ["api", "worker"]
}

output "upper_names" {
  value = [for name in var.names : upper(name)]
}
```

Try expressions interactively:

```bash
terraform console
```

```hcl
> upper("hello")
> length(["api", "worker"])
> { for name in ["api", "worker"] : name => upper(name) }
```

Exit with `Ctrl-D`. Console expressions use values from the current configuration and state, so avoid displaying sensitive values in shared terminals or logs.

## Dependencies and lifecycle

Terraform builds a dependency graph from references. Add `depends_on` only for hidden dependencies that cannot be expressed as a reference:

```hcl
resource "example_resource" "consumer" {
  # ...
  depends_on = [example_policy.required]
}
```

Inspect the graph when diagnosing ordering:

```bash
terraform graph
```

## Override files

Terraform loads `.tf` and `.tf.json` files in a directory together. Duplicate resource definitions usually indicate a configuration error. Special `_override.tf` and `_override.tf.json` files can override selected blocks, but are easy to overlook; use them only when their precedence is intentional and documented.

## Debugging

Enable logs for a single command and keep the output private; logs can contain sensitive configuration details:

```bash
TF_LOG=DEBUG terraform plan
TF_LOG=DEBUG TF_LOG_PATH=terraform.log terraform plan
```

Supported levels include `TRACE`, `DEBUG`, `INFO`, `WARN`, and `ERROR`. Turn logging off by unsetting the environment variable:

```bash
unset TF_LOG TF_LOG_PATH
```

## Further reading

- [Terraform expressions](https://developer.hashicorp.com/terraform/language/expressions)
- [Terraform functions](https://developer.hashicorp.com/terraform/language/functions)
- [Resource dependencies](https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on)
- [Terraform debugging](https://developer.hashicorp.com/terraform/internals/debugging)
