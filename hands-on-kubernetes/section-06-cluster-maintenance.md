# Section 06 - Cluster Maintenance

## Safely take a node out of service

```bash
kubectl cordon NODE
kubectl drain NODE --ignore-daemonsets
# Perform the maintenance, then:
kubectl uncordon NODE
kubectl get nodes
```

Review PodDisruptionBudgets and workloads that cannot be evicted before draining. Add `--delete-emptydir-data` only when you understand and accept the loss of that node-local data.

## Upgrade with kubeadm

Follow the version-specific kubeadm upgrade guide and upgrade one node at a time. Typical control-plane workflow:

```bash
sudo kubeadm upgrade plan
sudo kubeadm upgrade apply v<VERSION>
```

Upgrade the node's kubelet package using the operating system's package manager, then:

```bash
sudo systemctl daemon-reload
sudo systemctl restart kubelet
sudo systemctl status kubelet
kubectl get nodes
```

For worker nodes, drain the node first, upgrade kubelet (and kubeadm as directed by the release procedure), run `kubeadm upgrade node` when required, restart kubelet, and uncordon.

## etcd snapshots

Use the cluster's actual endpoint, CA, client certificate, and key. Save snapshots to a protected location:

```bash
export ETCDCTL_API=3
etcdctl --endpoints="$ENDPOINT" --cacert="$CA_FILE" \
  --cert="$CERT_FILE" --key="$KEY_FILE" \
  snapshot save /secure/path/etcd-snapshot.db
etcdctl --endpoints="$ENDPOINT" --cacert="$CA_FILE" \
  --cert="$CERT_FILE" --key="$KEY_FILE" \
  snapshot status /secure/path/etcd-snapshot.db -w table
```

Restore is a recovery operation that creates a data directory; it is not a routine in-place edit. Follow the etcd-version-specific restore procedure and back up existing data first.
