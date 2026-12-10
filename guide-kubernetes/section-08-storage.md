# Section 08 - Storage

## Persistent volumes and claims

Create PV and PVC objects from manifests:

```bash
kubectl apply -f pv.yaml
kubectl get persistentvolumes
kubectl describe persistentvolume PV

kubectl apply -f pvc.yaml
kubectl get persistentvolumeclaims -A
kubectl describe pvc -n NAMESPACE PVC
```

Bind a PVC in the Pod or workload manifest, then inspect the resulting objects:

```bash
kubectl get pods,pvc -n NAMESPACE
kubectl describe pod -n NAMESPACE POD
```

PVC binding depends on storage class, access mode, capacity, and volume availability. A PVC may remain `Pending` until a matching PV or dynamic provisioner is available.

## Storage classes and cleanup

```bash
kubectl get storageclass
kubectl describe storageclass CLASS
kubectl delete pvc -n NAMESPACE PVC
```

Deleting a claim can affect the underlying volume according to its reclaim policy. Check the policy and preserve required data before deleting.

## Docker volume commands from the notes

```bash
docker volume create data_volume
docker volume ls
docker run -v data_volume:/var/lib/mysql mysql
docker run --mount type=bind,source=/data/mysql,target=/var/lib/mysql IMAGE
```

These are container-runtime examples, not Kubernetes PV/PVC commands.
