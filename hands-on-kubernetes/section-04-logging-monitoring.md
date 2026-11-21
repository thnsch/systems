# Section 04 - Logging and Monitoring

Metrics Server provides current resource usage; it is not a long-term metrics store.

```bash
kubectl top nodes
kubectl top pods -A
kubectl top pod -n NAMESPACE POD --containers
```

Check whether Metrics Server is installed and ready:

```bash
kubectl get pods -n kube-system
kubectl get deployment metrics-server -n kube-system
kubectl describe deployment metrics-server -n kube-system
```

On Minikube, the course notes use:

```bash
minikube addons enable metrics-server
```

For historical metrics, use a monitoring stack such as Prometheus rather than `kubectl top`.
