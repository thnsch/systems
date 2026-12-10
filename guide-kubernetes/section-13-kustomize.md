# Section 13 - Kustomize

Kustomize builds customized manifests; building alone does not deploy them.

## Build and apply

```bash
kustomize version
kustomize build ./path/to/overlay
kustomize build ./path/to/overlay | kubectl apply -f -
kubectl apply -k ./path/to/overlay
kubectl diff -k ./path/to/overlay
```

`kubectl apply -k` reads the `kustomization.yaml` in the specified directory and applies its resources.

## Typical directory pattern

```text
base/
  kustomization.yaml
  deployment.yaml
overlays/
  dev/
    kustomization.yaml
  prod/
    kustomization.yaml
```

Use a base for shared resources and overlays for environment-specific patches, images, names, labels, or replicas. Review the rendered output before applying:

```bash
kustomize build overlays/dev
```
