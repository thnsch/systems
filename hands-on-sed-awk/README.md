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


