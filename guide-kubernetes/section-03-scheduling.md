# Section 03 - Scheduling

## Inspect scheduling state

```bash
kubectl get pods -o wide
kubectl describe pod POD
kubectl get events --sort-by=.metadata.creationTimestamp
kubectl get nodes --show-labels
```

## Labels and node selection

```bash
kubectl label node NODE size=large
kubectl get nodes -l size=large
kubectl label node NODE size-                 # remove the label
```

Use `nodeSelector`, node affinity, and pod affinity/anti-affinity in a Pod spec for declarative placement. A direct `spec.nodeName` assignment bypasses the scheduler and is mainly useful for understanding or special cases.

## Taints and tolerations

```bash
kubectl taint nodes NODE dedicated=blue:NoSchedule
kubectl describe node NODE
kubectl taint nodes NODE dedicated=blue:NoSchedule-
```

Taints repel pods unless a pod has a matching toleration; tolerations do not by themselves force a pod onto that node.

## DaemonSets and static pods

```bash
kubectl get daemonsets -A
kubectl describe daemonset -n NAMESPACE DAEMONSET
kubectl get pods -n kube-system -o wide
```

DaemonSets run a pod on eligible nodes. In kubeadm-style setups, static pod manifests are commonly under `/etc/kubernetes/manifests`; kubelet watches that directory. Check the scheduler and control-plane pod logs with `kubectl logs -n kube-system POD`.
