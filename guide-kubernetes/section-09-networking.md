# Section 09 - Networking

## Host network inspection

```bash
ip link
ip addr
ip route
ip route get DESTINATION_IP
ss -lntup
```

Host route, interface, forwarding, and iptables changes affect the machine and may disrupt connectivity. Use them only in a lab or with an approved change plan.

## Kubernetes services and DNS

```bash
kubectl get services -A
kubectl describe service -n NAMESPACE SERVICE
kubectl get endpointslices -A
kubectl get pods -o wide -A
```

Test a service from a pod:

```bash
kubectl exec -n NAMESPACE -it POD -- sh
nslookup SERVICE
nslookup SERVICE.OTHER_NAMESPACE.svc.cluster.local
```

The usual service DNS form is `SERVICE.NAMESPACE.svc.cluster.local`. Same-namespace clients can typically use just the service name.

## CNI and cluster DNS checks

```bash
kubectl get pods -n kube-system -o wide
kubectl get configmap -n kube-system coredns
kubectl get endpointslices -n kube-system
kubectl logs -n kube-system POD
kubectl describe daemonset -n kube-system kube-proxy
```

Inspect the CNI and kube-proxy pods, node routes, and CoreDNS when pod-to-pod, service, or DNS traffic fails. CNI installation manifests are version- and cluster-specific.

## Ingress

```bash
kubectl get ingress -A
kubectl describe ingress -n NAMESPACE INGRESS
kubectl apply -f ingress.yaml
```

An Ingress resource needs a compatible Ingress controller. Verify host/path rules, service name and port, controller health, and DNS resolution.
