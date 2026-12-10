# Section 14 - Other Topics: JSONPath and Advanced kubectl

This section follows the exercise topics listed in the course overview. Examples use `kubectl`'s JSONPath support; it is similar to, but not identical to, every standalone JSONPath implementation.

## YAML

YAML represents mappings (key/value objects) and ordered sequences (lists). Indentation is significant.

```yaml
car:
  color: blue
  wheels:
    - location: front-left
      model: A
    - location: rear-right
      model: B
```

```yaml
containers:
  - name: web
    image: nginx:1.27
  - name: sidecar
    image: busybox:1.36
```

The first example has nested mappings and a list of wheel objects. The second is a list of container objects.

## JSONPath - Introduction

JSONPath starts at the root (`$`), uses dots to access object fields, and square brackets to index arrays. In kubectl's `-o=jsonpath` expressions, the root `$` is optional.

Given a JSON object such as `{"car":{"color":"blue","wheels":[{"model":"A"},{"model":"B"}]}}`:

```text
$.car.color
$.car.wheels[1].model
```

When querying Kubernetes data, first inspect the JSON structure, then select the fields:

```bash
kubectl get pod -n NAMESPACE POD -o json
kubectl get pod -n NAMESPACE POD -o=jsonpath='{.spec.containers[0].image}'
```

## JSONPath - Wild Cards

`*` selects all object values or all elements in an array.

Given an object containing `car` and `bus`, each with a `color`:

```text
$.*.color
```

Select every wheel model under every vehicle:

```text
$.*.wheels[*].model
```

The equivalent Kubernetes pattern selects each container image across all Pods:

```bash
kubectl get pods -n NAMESPACE \
  -o=jsonpath='{.items[*].spec.containers[*].image}'
```

## JSONPath - Lists, Dictionaries, and Conditions

### Lists and dictionaries

Square brackets index a list; dots follow dictionary/object keys:

```text
$.car.wheels[0].model
$[0,3]
```

The first expression gets the first wheel's model. In JSONPath implementations supporting index lists, `$[0,3]` selects the first and fourth elements. For a slice, `$[0:3]` selects indices 0 through 2; support for negative indices and slices depends on the implementation.

### Conditions

Filters use `?()` and `@` to refer to the current list element:

```text
$[?(@ > 40)]
$.car.wheels[?(@.location == "rear-right")].model
```

In kubectl, a filter can select Pods with a matching label:

```bash
kubectl get pods -n NAMESPACE \
  -o=jsonpath='{.items[?(@.metadata.labels.app=="web")].metadata.name}'
```

Filter expressions and operators vary between JSONPath implementations. Check the target tool's syntax when moving expressions between a standalone JSONPath utility and kubectl.

## JSONPath - Kubernetes

Kubernetes objects are JSON structures even when their manifests are written in YAML. Use `-o=json` to discover available fields, then construct a query.

List every node name and its operating-system image:

```bash
kubectl get nodes \
  -o=jsonpath='{range .items[*]}{.metadata.name}{"\t"}{.status.nodeInfo.osImage}{"\n"}{end}'
```

List all container images in a Pod:

```bash
kubectl get pod -n NAMESPACE POD \
  -o=jsonpath='{.spec.containers[*].image}{"\n"}'
```

## Advanced kubectl - Multiple Queries

Combine multiple expressions in a JSONPath template to print multiple fields. Add quoted separators for readable output:

```bash
kubectl get nodes \
  -o=jsonpath='{.items[*].metadata.name}{"\n"}{.items[*].status.capacity.cpu}{"\n"}'
```

For aligned name/CPU pairs, use a `range` loop instead:

```bash
kubectl get nodes \
  -o=jsonpath='{range .items[*]}{.metadata.name}{"\t"}{.status.capacity.cpu}{"\n"}{end}'
```

## Advanced kubectl - Loops

`range` iterates through a list and `end` closes the loop. Each field expression inside the loop is relative to the current item:

```bash
kubectl get pods -A \
  -o=jsonpath='{range .items[*]}{.metadata.namespace}{"/"}{.metadata.name}{"\t"}{.status.phase}{"\n"}{end}'
```

```bash
kubectl get nodes \
  -o=jsonpath='{range .items[*]}{.metadata.name}{"\t"}{.status.capacity.memory}{"\n"}{end}'
```

## Advanced kubectl - Custom Columns

Custom column paths are relative field paths (no leading `$`):

```bash
kubectl get nodes \
  -o=custom-columns=NODE:.metadata.name,OS:.status.nodeInfo.osImage
```

```bash
kubectl get pods -A \
  -o=custom-columns=NAMESPACE:.metadata.namespace,NAME:.metadata.name,PHASE:.status.phase
```

## Advanced kubectl - Sort

`--sort-by` takes a field path, not a JSONPath expression with a root marker:

```bash
kubectl get nodes --sort-by=.metadata.name
kubectl get persistentvolumes --sort-by=.spec.capacity.storage
```

Combine sorting and custom columns:

```bash
kubectl get persistentvolumes \
  --sort-by=.spec.capacity.storage \
  -o=custom-columns=NAME:.metadata.name,CAPACITY:.spec.capacity.storage
```

## Query kubeconfig data

Inspect the active context and list configured user names:

```bash
kubectl config view --minify
kubectl config view --kubeconfig=KUBECONFIG \
  -o=jsonpath='{.users[*].name}'
```

Kubeconfig output can contain credential material. Keep it private and avoid publishing it.

## Related exercises

- [KodeKloud JSONPath course](https://learn.kodekloud.com/user/courses/json-path-test-free-course)
- [JSONPath quiz](https://kodekloud.com/p/json-path-quiz)
- [Kubernetes JSONPath examples](https://kubernetes.io/docs/reference/kubectl/jsonpath/)
