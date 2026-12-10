# Section 10 - Design and Install a Cluster

This section's notes are primarily a design checklist rather than a command lab.

## Plan before provisioning

- Choose the environment: learning, development/test, or production.
- Decide on a managed service or self-managed installation; account for cloud/on-prem constraints.
- Estimate node count, Pod count, workload types, CPU/memory/storage needs, and expected growth.
- Decide control-plane availability and etcd topology, backup, and recovery requirements.
- Select a supported Kubernetes version, container runtime, CNI, and network ranges that do not overlap existing networks.

## Gather facts from an existing cluster

```bash
kubectl get nodes -o wide
kubectl get pods -A
kubectl top nodes
kubectl get storageclass
kubectl cluster-info
```

For hands-on cluster initialization and node joining, see [Section 11 - kubeadm Install](section-11-kubeadm-install.md).
