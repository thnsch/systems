# Section 12 - Helm

## Discover charts and releases

```bash
helm version
helm repo add REPO_NAME REPO_URL
helm repo update
helm search repo KEYWORD
helm show values REPO_NAME/CHART
helm list -A
```

## Install and manage a release

```bash
helm install RELEASE REPO_NAME/CHART --namespace NAMESPACE --create-namespace
helm install RELEASE REPO_NAME/CHART -f values.yaml -n NAMESPACE
helm upgrade RELEASE REPO_NAME/CHART -f values.yaml -n NAMESPACE
helm history RELEASE -n NAMESPACE
helm rollback RELEASE REVISION -n NAMESPACE
helm get values RELEASE -n NAMESPACE
helm get manifest RELEASE -n NAMESPACE
helm uninstall RELEASE -n NAMESPACE
```

For a local chart, use its directory instead of `REPO_NAME/CHART`. Review chart defaults and rendered manifests before applying a chart to a cluster.
