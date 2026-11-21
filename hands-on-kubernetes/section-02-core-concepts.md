# Section 02 - Core Concepts

## Inspect resources

```bash
kubectl get nodes -o wide
kubectl get pods
kubectl get pods -A                         # all namespaces
kubectl get pods -n NAMESPACE
kubectl describe pod -n NAMESPACE POD
kubectl get all -n NAMESPACE
kubectl api-resources
kubectl explain deployment.spec
```

## Create and update workloads

```bash
kubectl run nginx --image=nginx
kubectl create deployment nginx --image=nginx --replicas=3
kubectl create deployment nginx --image=nginx --dry-run=client -o yaml > deployment.yaml
kubectl apply -f deployment.yaml
kubectl scale deployment/nginx --replicas=4
kubectl delete deployment nginx
```

Prefer `kubectl apply -f` with a saved manifest for repeatable changes. Imperative commands are useful for quick exercises and generating starter YAML with `--dry-run=client -o yaml`.

## Pods, namespaces, and services

```bash
kubectl create namespace dev
kubectl get pods -n dev
kubectl config set-context --current --namespace=dev
kubectl expose deployment nginx --name=nginx-svc --port=80 --target-port=80
kubectl get services
kubectl describe service nginx-svc
```

Service YAML and `kubectl expose` can create different service types; specify `--type=NodePort` or use a matching service manifest when needed.

## Container and etcd inspection

```bash
crictl ps -a
crictl images
crictl logs CONTAINER_ID

export ETCDCTL_API=3
etcdctl version
etcdctl get KEY
```

`crictl` talks to a configured CRI runtime. `etcdctl` operations require the correct endpoint and TLS options in a secured cluster.
