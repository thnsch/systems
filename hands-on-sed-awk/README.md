# sed and awk DevOps/SRE Hands-on

In this hands-on, I practiced using `sed` and `awk` for everyday DevOps and SRE
tasks.

The exercises use log files, configuration files, and CSV data to search for
text, replace values, extract fields, and print selected columns.

## Environment

I ran the exercises on **Ubuntu 24.04**.

## Create the exercise files

Run the following commands to create the files used in the exercises:

```bash
cat > sample.log <<'EOF'
2026-05-13T09:01:23Z INFO serviceA Request from 10.0.0.12:2001 path=/api/v1/users status=200 time=34ms
2026-05-13T09:01:24Z ERROR serviceB Failure reading /etc/passwd user=svc-redis
2026-05-13T09:02:10Z WARN serviceA Slow response path=/api/v1/orders status=504 time=1200ms
2026-05-13T09:03:00Z INFO serviceC Started worker pid=4532
EOF

cat > hosts.conf <<'EOF'
# hosts list
server01.example.com ansible\_host=10.0.0.11 env=prod
server02.example.com ansible\_host=10.0.0.12 env=staging
db01.example.com ansible\_host=10.0.1.5 env=prod
EOF

cat > data.csv <<'EOF'
id,name,region,cost
1,alpha,us-east,12.50
2,beta,eu-west,8.75
3,gamma,ap-south,15.00
EOF
```

## About

### Purpose

Both can scan for patterns and process input as it flows through a pipeline.

- **`sed`** - Focuses on editing text, especially line-oriented transformations.
- **`awk`** - Works conveniently with records and fields, and can also perform calculations.

### History

Both tools grew out of Unix text-processing work at Bell Labs in the 1970s.

- **`sed`** was developed by Lee E. McMahon as a noninteractive, stream-oriented counterpart to the `ed` text editor. It brought editing operations-such as substitutions and deletions-to pipelines and automated text processing. <citation src="2"></citation>
- **`awk`** was created by Alfred Aho, Peter Weinberger, and Brian Kernighan. Its name comes from their surnames. It was designed as a compact pattern-and-action language for processing text records and fields, and grew into a small programming language for tasks such as data extraction, calculations, and reports. <citation src="1,2"></citation>

In short,  
`sed` (stream editor) carried the editor’s text-transforming approach into streams;  
`awk` (AhoWeinbergerKernighan) made pattern-based text processing more programmable and field-aware.


