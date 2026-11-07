# `sed` exercises

The exercises use `sample.log` and `hosts.conf`.

## Common sed options
| Option | Description |
|---|---|
| `-n` | Suppress automatic printing. Use with `p` when you only want selected lines. (see exercise 1) |
| `-E` | Enable extended regular expressions. This makes `+`, `?`, and other extended regex operators available. |
| `-i` | Modify the file in place. |
| `-i.bak` | Modify the file in place and create a backup with the `.bak` suffix. |
| `-e` | Specify a `sed` expression. Useful when using multiple expressions. |
| `-f FILE` | Read `sed` commands from a script file. |

## 1. Find error lines

**Task:** Print lines containing `ERROR`.

**Command line:**

```bash
sed -n '/ERROR/p' sample.log
```

**Output:**

```text
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
```

## 2. Count error lines

**Task:** Count lines containing `ERROR`.

**Command line:**

```bash
sed -n '/ERROR/p' sample.log | wc -l
```

**Output:**

```text
1
```

## 3. Mask IP addresses

**Task:** Replace IPv4 addresses with `<IP>`.

**Command line:**

```bash
sed -E 's/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/<IP>/g' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from <IP>:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 4. Save masked output to a file

**Task:** Mask IP addresses and save the result to `sample_masked.log`.

**Command line:**

```bash
sed -E 's/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/<IP>/g' sample.log > sample_masked.log
cat sample_masked.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from <IP>:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 5. Replace a value on selected lines

**Task:** Replace `status=504` with `status=502` only on `serviceA` lines.

**Command line:**

```bash
sed -n -E '/serviceA/ s/status=504/status=502/p' sample.log
```

**Output:**

```text
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=502 time=1200ms
```

## 6. Edit a file in place

**Task:** Replace `env=staging` with `env=prod` in `hosts.conf`.

**Command line:**

```bash
sed -i.bak 's/env=staging/env=prod/' hosts.conf
cat hosts.conf
```

**Output:**

```text
# hosts list
server01.example.com ansible_host=10.0.0.11 env=prod
server02.example.com ansible_host=10.0.0.12 env=prod
db01.example.com ansible_host=10.0.1.5 env=prod
```

## 7. Swap the first two fields

**Task:** Swap the first two space-separated fields on each line.

**Command line:**

```bash
sed -E 's/^([^ ]+) ([^ ]+)/\2 \1/' sample.log
```

**Output:**

```text
INFO 2026-05-13T09:01:23Z serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
ERROR 2026-05-13T09:01:24Z serviceB Failure reading /etc/passwd user=svc-redis
WARN 2026-05-13T09:02:10Z serviceA Slow response path=/api/v1/orders status=504 time=1200ms
INFO 2026-05-13T09:03:00Z serviceC Started worker pid=4532
```

## 8. Extract selected log fields

**Task:** Print the timestamp, service name, and status code.

**Command line:**

```bash
sed -n -E 's/^([^ ]+) [^ ]+ ([^ ]+) .*status=([0-9]+).*/\1 \2 \3/p' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z serviceA 200
2026-05-13T09:02:10Z serviceA 504
```

## 9. Delete matching lines

**Task:** Remove lines containing `WARN` from the output.

**Command line:**

```bash
sed '/WARN/d' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 10. Print a line range

**Task:** Print lines 2 through 3.

**Command line:**

```bash
sed -n '2,3p' sample.log
```

**Output:**

```text
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
```

## 11. Insert text before a match

**Task:** Insert `--- ALERT ---` before lines containing `ERROR`.

**Command line:**

```bash
sed '/ERROR/i\--- ALERT ---' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
--- ALERT ---
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 12. Append text after a match

**Task:** Append `--- END ALERT ---` after lines containing `ERROR`.

**Command line:**

```bash
sed '/ERROR/a\--- END ALERT ---' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
--- END ALERT ---
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 13. Insert multiple lines

**Task:** Insert two lines before `server02.example.com`.

**Command line:**

```bash
sed '/server02.example.com/i\# staged change\nansible_user=deploy' hosts.conf
```

**Output:**

```text
# hosts list
server01.example.com ansible_host=10.0.0.11 env=prod
# staged change
ansible_user=deploy
server02.example.com ansible_host=10.0.0.12 env=prod
db01.example.com ansible_host=10.0.1.5 env=prod
```

## 14. Replace all occurrences

**Task:** Replace every occurrence of `serviceA` with `frontend`.

**Command line:**

```bash
sed 's/serviceA/frontend/g' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO frontend Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN frontend Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 15. Replace occurrences in range

**Task:** Replace every occurrence of `serviceA` with `frontend` within the range line 2 to 3.

**Command line:**

```bash
sed '2,3 s/serviceA/frontend/g' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN frontend Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
```

## 16. Use another delimiter

**Task:** Replace every occurrence of `serviceA` with `frontend` using another delimiter than slash.

**Command line:**

```bash
sed -n 's#serviceA#frontend#p' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO frontend Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:02:10Z WARN frontend Slow response path=/api/v1/orders status=504 time=1200ms
```