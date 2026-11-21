# Section 07 - Security

## RBAC and authorization checks

```bash
kubectl get roles,rolebindings -n NAMESPACE
kubectl describe role -n NAMESPACE ROLE
kubectl describe rolebinding -n NAMESPACE BINDING
kubectl auth can-i create pods -n NAMESPACE
kubectl auth can-i delete nodes
kubectl auth can-i create deployments --as=USER -n NAMESPACE
```

Create a namespaced role and binding from manifests with `kubectl apply -f`. Use a `ClusterRole` and `ClusterRoleBinding` only when cluster-wide scope is intended.

## Service accounts and credentials

```bash
kubectl create serviceaccount -n NAMESPACE NAME
kubectl get serviceaccounts -n NAMESPACE
kubectl create token -n NAMESPACE NAME
kubectl set serviceaccount -n NAMESPACE deployment/APP NAME
```

Treat tokens as credentials. Do not copy them into notes, terminal recordings, or source control.

## Certificate signing requests

Inspect and process existing requests:

```bash
kubectl get csr
kubectl get csr CSR_NAME -o yaml
kubectl certificate approve CSR_NAME
kubectl certificate deny CSR_NAME
kubectl certificate delete CSR_NAME
```

Only approve requests after verifying the requester and requested identity. Certificate key generation, signing, and API-server TLS configuration are cluster-specific; use the official certificate documentation rather than copying example keys.

## API access and registry credentials

```bash
kubectl config get-contexts
kubectl config use-context CONTEXT
kubectl config view --minify
kubectl proxy
```

Create a registry pull secret without putting credentials in a shared command transcript:

```bash
kubectl create secret docker-registry regcred \
  --docker-server=REGISTRY \
  --docker-username=USERNAME \
  --docker-password=PASSWORD \
  --docker-email=EMAIL \
  -n NAMESPACE
```

Restrict access to kubeconfig files and avoid sharing `kubectl config view` output if it contains credentials.
