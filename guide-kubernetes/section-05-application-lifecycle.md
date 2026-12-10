# Section 05 - Application Lifecycle Management

## Deployments and rollouts

```bash
kubectl get deployments
kubectl get replicasets
kubectl rollout status deployment/APP
kubectl rollout history deployment/APP
kubectl set image deployment/APP CONTAINER=IMAGE:TAG
kubectl rollout undo deployment/APP
kubectl rollout undo deployment/APP --to-revision=REVISION
```

`kubectl set image` changes the live object; also update the source manifest so the change is reproducible.

## Commands and arguments

```bash
kubectl run web --image=IMAGE --command -- BINARY ARG1 ARG2
kubectl exec -it POD -- sh
```

In a container spec, `command` overrides the image entrypoint and `args` supplies its arguments.

## ConfigMaps and Secrets

```bash
kubectl create configmap app-config --from-literal=APP_COLOR=blue
kubectl create configmap app-config --from-file=app.properties
kubectl get configmaps
kubectl describe configmap app-config

kubectl create secret generic app-secret --from-literal=DB_HOST=mysql
kubectl create secret generic app-secret --from-file=app-secret.properties
kubectl get secrets
kubectl describe secret app-secret
```

Secrets are not a substitute for access control or encryption at rest. Avoid placing real secret values in shell history or committed manifests.
