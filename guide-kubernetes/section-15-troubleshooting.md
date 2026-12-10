# Section 15 - Troubleshooting

## Start with status and events

```bash
kubectl get nodes -o wide
kubectl get pods -A -o wide
kubectl get events -A --sort-by=.metadata.creationTimestamp
kubectl describe node NODE
kubectl describe pod -n NAMESPACE POD
```

Trace a workload from Deployment to ReplicaSet to Pod; for connectivity, check the client, Service, endpoints, and backend Pods in sequence.

## Container and control-plane logs

```bash
kubectl logs -n NAMESPACE POD
kubectl logs -n NAMESPACE POD --previous
kubectl logs -n NAMESPACE POD -c CONTAINER
kubectl exec -n NAMESPACE -it POD -- sh

kubectl get pods -n kube-system
kubectl describe pod -n kube-system POD
kubectl logs -n kube-system POD
kubectl cluster-info dump
```

On a node, inspect kubelet and service logs when the API is unavailable:

```bash
sudo systemctl status kubelet
sudo journalctl -u kubelet
sudo journalctl -u SERVICE
```

For a container runtime view when kubectl cannot reach the cluster:

```bash
crictl ps -a
crictl pods
crictl logs CONTAINER_ID
```

## Common network checks

```bash
kubectl get services,endpointslices -A
kubectl get pods -n kube-system -o wide
kubectl logs -n kube-system POD
kubectl exec -n NAMESPACE POD -- nslookup SERVICE
kubectl exec -n NAMESPACE POD -- ip route
```

Use `kubectl config get-contexts` and `kubectl config current-context` to verify that commands target the intended cluster and namespace.
