# Hands-on `awk` Practice for DevOps and SRE

Practice selecting fields, filtering logs and configuration files, extracting key-value fields, and producing small reports.  
This lab assumes `sample.log`, `hosts.conf`, and `data.csv` have already been created.

## Prerequisites

- A terminal shell with `awk` installed (`gawk` or another POSIX-compatible `awk`)

## `awk` essentials

General form:

```bash
awk 'PATTERN { ACTION }' file
```

- A `PATTERN` selects records to process;  
  an `{ ACTION }` says what to do with them.
- `$0` is the whole current line; `$1`, `$2`, and so on are fields.
- `NF` is the number of fields in the current line.
- `NR` is the current record number.
- By default, `awk` splits fields on whitespace.

Try:

```bash
awk '{ print $1, $2, $3 }' sample.log
```

For these logs, `$1` is the timestamp, `$2` is the log level, and `$3` is the service.

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA
2026-05-13T09:01:24Z ERROR serviceB
2026-05-13T09:02:10Z WARN serviceA
2026-05-13T09:03:00Z INFO serviceC
```

## Guided practice: logs

Try each task before checking the example command.

### 1. Print selected fields

Print the timestamp, log level, and service for every log line.

```bash
awk '{ print $1, $2, $3 }' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z INFO serviceA
2026-05-13T09:01:24Z ERROR serviceB
2026-05-13T09:02:10Z WARN serviceA
2026-05-13T09:03:00Z INFO serviceC
```

### 2. Filter by log level

Print only `ERROR` lines.

```bash
awk '$2 == "ERROR"' sample.log
```

**Output:**

```text
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
```

With no explicit action, a matching record is printed.

### 3. Count errors

Count lines whose log level is `ERROR`.

```bash
awk '$2 == "ERROR" { count++ }
     END { print "errors:", count }' sample.log
```

**Output:**

```text
errors: 1
```

`END` runs once after all input lines have been processed.

### 4. Count entries by service

Print a count for each service.

```bash
awk '{ count[$3]++ }
     END {
       for (service in count)
         print service, count[service]
     }' sample.log | sort
```

**Output:**

```text
serviceA 2
serviceB 1
serviceC 1
```

`count` map  
`service` key  
`count[service]` value  

Sorting makes the output consistent because array iteration order is unspecified.

### 5. Extract status values

Print the status value from lines that have a `status=` field.

```bash
awk '{
       for (i = 1; i <= NF; i++) {
         if ($i ~ /^status=/) {
           status = $i
           sub(/^status=/, "", status)
           print status
         }
       }
     }' sample.log
```

**Output:**

```text
200
504
```

### 6. Print slow requests

Print the timestamp, service, and response time for requests slower than 500 ms.

```bash
awk '{
       time = ""

       for (i = 1; i <= NF; i++) {
         if ($i ~ /^time=/) {
           time = $i
           sub(/^time=/, "", time)
           sub(/ms$/, "", time)
         }
       }

       if (time != "" && time > 500)
         print $1, $3, time "ms"
     }' sample.log
```

**Output:**

```text
2026-05-13T09:02:10Z serviceA 1200ms
```

The command removes `time=` and `ms` before comparing the value as a number.

### 7. Average response time by service

Only lines containing a `time=` field are included.

```bash
awk '{
       time = ""

       for (i = 1; i <= NF; i++) {
         if ($i ~ /^time=/) {
           time = $i
           sub(/^time=/, "", time)
           sub(/ms$/, "", time)
         }
       }

       if (time != "") {
         total[$3] += time
         count[$3]++
       }
     }
     END {
       for (service in total)
         printf "%s average=%.2fms requests=%d\n",
                service, total[service] / count[service], count[service]
     }' sample.log | sort
```

**Output:**

```text
serviceA average=617.00ms requests=2
```

## Guided practice: configuration files

### 8. Skip comments

Print all non-comment lines in `hosts.conf`.

```bash
awk '/^[[:space:]]*#/ { next }
     { print }' hosts.conf
```

**Output:**

```text
server01.example.com ansible_host=10.0.0.11 env=prod
server02.example.com ansible_host=10.0.0.12 env=staging
db01.example.com ansible_host=10.0.1.5 env=prod
```

`next` skips the current record and moves to the next line.

### 9. Print hostnames and IP addresses

Print each hostname with its `ansible_host` value.

```bash
awk '/^[[:space:]]*#/ { next }
     {
       ip = ""

       for (i = 1; i <= NF; i++) {
         if ($i ~ /^ansible_host=/) {
           ip = $i
           sub(/^ansible_host=/, "", ip)
         }
       }

       print $1, ip
     }' hosts.conf
```

**Output:**

```text
server01.example.com 10.0.0.11
server02.example.com 10.0.0.12
db01.example.com 10.0.1.5
```

### 10. Print production hosts

Print the hostnames whose environment is `prod`.

```bash
awk '/^[[:space:]]*#/ { next }
     {
       env = ""

       for (i = 1; i <= NF; i++) {
         if ($i ~ /^env=/) {
           env = $i
           sub(/^env=/, "", env)
         }
       }

       if (env == "prod")
         print $1
     }' hosts.conf
```

**Output:**

```text
server01.example.com
db01.example.com
```

## Guided practice: CSV files

These examples assume fields do not contain quoted commas.

### 11. Print selected columns

Print the name and cost columns, skipping the header row.

```bash
awk -F',' 'NR > 1 { print $2, $4 }' data.csv
```

**Output:**

```text
alpha 12.50
beta 8.75
gamma 15.00
```

`-F','` sets the input field separator to a comma.

### 12. Filter by region

Print the name and cost for records in `us-east`.

```bash
awk -F',' 'NR > 1 && $3 == "us-east" {
             print $2, $4
           }' data.csv
```

**Output:**

```text
alpha 12.50
```

### 13. Sum the cost column

```bash
awk -F',' 'NR > 1 { total += $4 }
           END { printf "total: %.2f\n", total }' data.csv
```

**Output:**

```text
total: 36.25
```

### 14. Calculate the average cost

```bash
awk -F',' 'NR > 1 {
             total += $4
             count++
           }
           END {
             if (count > 0)
               printf "average: %.2f\n", total / count
           }' data.csv
```

**Output:**

```text
average: 12.08
```

### 15. Convert selected CSV columns to TSV

Print the ID, name, and cost as tab-separated values.

```bash
awk -F',' 'BEGIN { OFS = "\t" }
           NR > 1 { print $1, $2, $4 }' data.csv
```

**Output:**

```text
1	alpha	12.50
2	beta	8.75
3	gamma	15.00
```

To save the output:

```bash
awk -F',' 'BEGIN { OFS = "\t" }
           NR > 1 { print $1, $2, $4 }' data.csv > selected.tsv
cat selected.tsv
```

**Output:**

```text
1	alpha	12.50
2	beta	8.75
3	gamma	15.00
```

## Challenges

Try these without looking at the solutions first:

1. Print only `WARN` lines from `sample.log`.
2. Print the timestamp and service for every line with a `status=200` field.
3. Count log lines by severity.
4. Print production hosts with their IP addresses.
5. Find the most expensive CSV record.
6. Calculate the average response time for each service.
7. Print the last field of every log line that contains a `time=` field.
8. Print the number of fields in each non-comment line of `hosts.conf`.

<details>
<summary>Challenge solutions</summary>

### 1. Print `WARN` lines

```bash
awk '$2 == "WARN"' sample.log
```

**Output:**

```text
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
```

### 2. Print timestamp and service for status 200

```bash
awk '{
       for (i = 1; i <= NF; i++)
         if ($i == "status=200")
           print $1, $3
     }' sample.log
```

**Output:**

```text
2026-05-13T09:01:23Z serviceA
```

### 3. Count log lines by severity

```bash
awk '{ count[$2]++ }
     END {
       for (level in count)
         print level, count[level]
     }' sample.log | sort
```

**Output:**

```text
ERROR 1
INFO 2
WARN 1
```

### 4. Print production hostname and IP

```bash
awk '/^[[:space:]]*#/ { next }
     {
       ip = ""
       env = ""

       for (i = 1; i <= NF; i++) {
         if ($i ~ /^ansible_host=/) {
           ip = $i
           sub(/^ansible_host=/, "", ip)
         }

         if ($i == "env=prod")
           env = "prod"
       }

       if (env == "prod")
         print $1, ip
     }' hosts.conf
```

**Output:**

```text
server01.example.com 10.0.0.11
db01.example.com 10.0.1.5
```

### 5. Find the most expensive CSV record

```bash
awk -F',' 'NR > 1 && ($4 > highest || NR == 2) {
             highest = $4
             name = $2
           }
           END {
             print name, highest
           }' data.csv
```

**Output:**

```text
gamma 15.00
```

### 6. Average response time by service

See Exercise 7.

**Output:**

```text
serviceA average=617.00ms requests=2
```

### 7. Print the final field from lines containing `time=`

```bash
awk '{
       has_time = 0

       for (i = 1; i <= NF; i++)
         if ($i ~ /^time=/)
           has_time = 1

       if (has_time)
         print $NF
     }' sample.log
```

**Output:**

```text
time=34ms
time=1200ms
```

### 8. Count fields in non-comment configuration lines

```bash
awk '/^[[:space:]]*#/ { next }
     { print $1, NF }' hosts.conf
```

**Output:**

```text
server01.example.com 3
server02.example.com 3
db01.example.com 3
```

</details>

## Combine `sed` and `awk`

Use `sed` for line-oriented changes and `awk` to extract or summarize fields.

### Mask IP addresses, then count log lines by service

```bash
sed -E 's/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/<IP>/g' sample.log |
awk '{ count[$3]++ }
     END {
       for (service in count)
         print service, count[service]
     }' |
sort
```

**Output:**

```text
serviceA 2
serviceB 1
serviceC 1
```

### Remove comment lines, then print production hosts

```bash
sed '/^[[:space:]]*#/d' hosts.conf |
awk '{
       for (i = 1; i <= NF; i++)
         if ($i == "env=prod")
           print $1
     }'
```

**Output:**

```text
server01.example.com
db01.example.com
```

## Quick reference

| Goal | Example |
|---|---|
| Print selected fields | `awk '{ print $1, $3 }' file` |
| Set a delimiter | `awk -F',' '{ print $1, $2 }' file.csv` |
| Skip a CSV header | `awk -F',' 'NR > 1 { print $2 }' file.csv` |
| Filter by field value | `awk '$2 == "ERROR" { print }' file` |
| Skip comments | `awk '/^[[:space:]]*#/ { next } { print }' file` |
| Count records | `awk '{ count++ } END { print count }' file` |
| Count by field | `awk '{ count[$3]++ } END { for (k in count) print k, count[k] }' file` |
| Sum a field | `awk '{ total += $4 } END { print total }' file` |
| Format a number | `awk '{ printf "%.2f\n", $1 }' file` |
| Redirect output | `awk 'PROGRAM' file > output.txt` |

## Notes for real-world use

- Preview commands before redirecting output or editing files.
- `-F','` is convenient for simple CSV files, but it does not handle every CSV feature, such as quoted commas. Use a CSV-aware parser for complex data.
- Array output order is unspecified; pipe it through `sort` when stable output matters.
- Log formats vary. Confirm the fields and delimiters in your actual logs before applying a command.