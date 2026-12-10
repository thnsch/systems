# Section 11 - Install Kubernetes the kubeadm Way

The exact package repository and versions depend on the target Kubernetes release and Linux distribution. Use the official kubeadm installation guide for those steps.

## Install and initialize the control plane

After installing a compatible container runtime, `kubelet`, `kubeadm`, and `kubectl`:

```bash
sudo systemctl enable --now kubelet
sudo kubeadm init \
  --apiserver-advertise-address=CONTROL_PLANE_IP \
  --pod-network-cidr=POD_CIDR
```

Use the Pod CIDR required by the chosen CNI plugin. Save the `kubeadm join` command printed by `kubeadm init` securely; it contains a short-lived bootstrap token.

Configure kubectl for the current user as directed by the init output:

```bash
mkdir -p "$HOME/.kube"
sudo cp -i /etc/kubernetes/admin.conf "$HOME/.kube/config"
sudo chown "$(id -u):$(id -g)" "$HOME/.kube/config"
kubectl get nodes
```

The node may remain `NotReady` until a compatible CNI is installed.

## Install networking and join nodes

Apply the selected CNI's official manifest, then check readiness:

```bash
kubectl apply -f CNI_MANIFEST.yaml
kubectl get pods -A
kubectl get nodes
```

Run the generated `kubeadm join ...` command on each worker. Confirm nodes and system pods:

```bash
kubectl get nodes -o wide
kubectl get pods -n kube-system
```

Do not reuse old course URLs or pinned package versions without checking compatibility with the chosen cluster release.
