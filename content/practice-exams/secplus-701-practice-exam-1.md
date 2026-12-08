# CompTIA Security+ (SY0-701) Practice Exam 1

90 questions: 5 performance-based questions (17 points) and 85 multiple-choice questions (85 points), 102 points in total.

Anything before the first "# Part" heading is ignored. See docs/batch-upload.md.

# Part 1: Performance-based questions

## PBQ 1. Investigate an SSH brute-force alert (3 points)

**Template:** sshLog
**Domain:** 4.0

A SIEM alert for repeated SSH login failures fired on `api01`. Below is `/var/log/auth.log`.

```text
analyst@api01:~$ cat /var/log/auth.log
Dec  2 01:50:07 api01 CRON[901]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 01:52:14 api01 sshd[2401]: Accepted publickey for ngozi from 10.0.4.21 port 60602 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  2 01:52:15 api01 sshd[2402]: pam_unix(sshd:session): session opened for user ngozi(uid=1002) by (uid=0)
Dec  2 01:57:18 api01 CRON[902]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:04:29 api01 CRON[903]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:05:11 api01 sshd[2403]: Invalid user admin from 45.95.147.12 port 38017
Dec  2 02:05:12 api01 sshd[2404]: Failed password for invalid user admin from 45.95.147.12 port 38017 ssh2
Dec  2 02:05:15 api01 sshd[2405]: Invalid user test from 45.95.147.12 port 60190
Dec  2 02:05:16 api01 sshd[2406]: Failed password for invalid user test from 45.95.147.12 port 60190 ssh2
Dec  2 02:05:20 api01 sshd[2407]: Invalid user pi from 45.95.147.12 port 33919
Dec  2 02:05:21 api01 sshd[2408]: Failed password for invalid user pi from 45.95.147.12 port 33919 ssh2
Dec  2 02:05:24 api01 sshd[2409]: Invalid user guest from 45.95.147.12 port 43761
Dec  2 02:05:25 api01 sshd[2410]: Failed password for invalid user guest from 45.95.147.12 port 43761 ssh2
Dec  2 02:05:32 api01 sshd[2411]: Invalid user ubuntu from 45.95.147.12 port 51813
Dec  2 02:05:33 api01 sshd[2412]: Failed password for invalid user ubuntu from 45.95.147.12 port 51813 ssh2
Dec  2 02:05:39 api01 sshd[2413]: Invalid user oracle from 45.95.147.12 port 64644
Dec  2 02:05:40 api01 sshd[2414]: Failed password for invalid user oracle from 45.95.147.12 port 64644 ssh2
Dec  2 02:11:40 api01 CRON[904]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:18:40 api01 sshd[2415]: Accepted publickey for ngozi from 10.0.4.21 port 32308 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  2 02:18:41 api01 sshd[2416]: pam_unix(sshd:session): session opened for user ngozi(uid=1002) by (uid=0)
Dec  2 02:18:51 api01 CRON[905]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:24:10 api01 sshd[2417]: Failed password for emeka from 102.88.41.7 port 34159 ssh2
Dec  2 02:24:31 api01 sshd[2418]: Failed password for emeka from 102.88.41.7 port 59658 ssh2
Dec  2 02:24:50 api01 sshd[2419]: Accepted password for emeka from 102.88.41.7 port 45785 ssh2
Dec  2 02:24:51 api01 sshd[2420]: pam_unix(sshd:session): session opened for user emeka(uid=1004) by (uid=0)
Dec  2 02:26:02 api01 CRON[906]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:33:02 api01 sshd[2421]: Failed password for deploy from 185.243.115.84 port 59027 ssh2
Dec  2 02:33:07 api01 sshd[2422]: Failed password for root from 185.243.115.84 port 39779 ssh2
Dec  2 02:33:13 api01 CRON[907]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:33:13 api01 sshd[2423]: Invalid user test from 185.243.115.84 port 34115
Dec  2 02:33:14 api01 sshd[2424]: Failed password for invalid user test from 185.243.115.84 port 34115 ssh2
Dec  2 02:33:16 api01 sshd[2425]: Failed password for deploy from 185.243.115.84 port 51779 ssh2
Dec  2 02:33:22 api01 sshd[2426]: Invalid user git from 185.243.115.84 port 48364
Dec  2 02:33:23 api01 sshd[2427]: Failed password for invalid user git from 185.243.115.84 port 48364 ssh2
Dec  2 02:33:26 api01 sshd[2428]: Invalid user git from 185.243.115.84 port 49681
Dec  2 02:33:27 api01 sshd[2429]: Failed password for invalid user git from 185.243.115.84 port 49681 ssh2
Dec  2 02:33:30 api01 sshd[2430]: Failed password for deploy from 185.243.115.84 port 59362 ssh2
Dec  2 02:33:33 api01 sshd[2431]: Invalid user postgres from 185.243.115.84 port 34974
Dec  2 02:33:34 api01 sshd[2432]: Failed password for invalid user postgres from 185.243.115.84 port 34974 ssh2
Dec  2 02:33:37 api01 sshd[2433]: Failed password for deploy from 185.243.115.84 port 61720 ssh2
Dec  2 02:33:42 api01 sshd[2434]: Failed password for deploy from 185.243.115.84 port 37687 ssh2
Dec  2 02:33:45 api01 sshd[2435]: Failed password for root from 185.243.115.84 port 46843 ssh2
Dec  2 02:33:51 api01 sshd[2436]: Failed password for deploy from 185.243.115.84 port 48869 ssh2
Dec  2 02:33:56 api01 sshd[2437]: Failed password for deploy from 185.243.115.84 port 56944 ssh2
Dec  2 02:33:59 api01 sshd[2438]: Failed password for deploy from 185.243.115.84 port 60561 ssh2
Dec  2 02:34:02 api01 sshd[2439]: Invalid user admin from 185.243.115.84 port 31946
Dec  2 02:34:03 api01 sshd[2440]: Failed password for invalid user admin from 185.243.115.84 port 31946 ssh2
Dec  2 02:34:08 api01 sshd[2441]: Failed password for root from 185.243.115.84 port 41040 ssh2
Dec  2 02:34:13 api01 sshd[2442]: Failed password for deploy from 185.243.115.84 port 58599 ssh2
Dec  2 02:34:17 api01 sshd[2443]: Failed password for root from 185.243.115.84 port 38225 ssh2
Dec  2 02:34:21 api01 sshd[2444]: Failed password for root from 185.243.115.84 port 60974 ssh2
Dec  2 02:34:24 api01 sshd[2445]: Failed password for deploy from 185.243.115.84 port 64366 ssh2
Dec  2 02:34:28 api01 sshd[2446]: Invalid user admin from 185.243.115.84 port 47613
Dec  2 02:34:29 api01 sshd[2447]: Failed password for invalid user admin from 185.243.115.84 port 47613 ssh2
Dec  2 02:34:33 api01 sshd[2448]: Failed password for root from 185.243.115.84 port 43977 ssh2
Dec  2 02:34:37 api01 sshd[2449]: Failed password for deploy from 185.243.115.84 port 36385 ssh2
Dec  2 02:34:40 api01 sshd[2450]: Failed password for deploy from 185.243.115.84 port 63764 ssh2
Dec  2 02:34:45 api01 sshd[2451]: Failed password for root from 185.243.115.84 port 54000 ssh2
Dec  2 02:34:51 api01 sshd[2452]: Failed password for deploy from 185.243.115.84 port 64510 ssh2
Dec  2 02:34:55 api01 sshd[2453]: Failed password for deploy from 185.243.115.84 port 61626 ssh2
Dec  2 02:35:01 api01 sshd[2454]: Invalid user ubuntu from 185.243.115.84 port 60723
Dec  2 02:35:02 api01 sshd[2455]: Failed password for invalid user ubuntu from 185.243.115.84 port 60723 ssh2
Dec  2 02:35:06 api01 sshd[2456]: Invalid user admin from 185.243.115.84 port 40954
Dec  2 02:35:07 api01 sshd[2457]: Failed password for invalid user admin from 185.243.115.84 port 40954 ssh2
Dec  2 02:35:09 api01 sshd[2458]: Failed password for deploy from 185.243.115.84 port 63683 ssh2
Dec  2 02:35:12 api01 sshd[2459]: Failed password for root from 185.243.115.84 port 40328 ssh2
Dec  2 02:35:17 api01 sshd[2460]: Failed password for deploy from 185.243.115.84 port 42681 ssh2
Dec  2 02:35:22 api01 sshd[2461]: Failed password for root from 185.243.115.84 port 39918 ssh2
Dec  2 02:35:28 api01 sshd[2462]: Failed password for deploy from 185.243.115.84 port 48326 ssh2
Dec  2 02:35:34 api01 sshd[2463]: Failed password for deploy from 185.243.115.84 port 31090 ssh2
Dec  2 02:35:39 api01 sshd[2464]: Failed password for root from 185.243.115.84 port 47346 ssh2
Dec  2 02:35:44 api01 sshd[2465]: Failed password for root from 185.243.115.84 port 55577 ssh2
Dec  2 02:35:49 api01 sshd[2466]: Invalid user admin from 185.243.115.84 port 30145
Dec  2 02:35:50 api01 sshd[2467]: Failed password for invalid user admin from 185.243.115.84 port 30145 ssh2
Dec  2 02:35:54 api01 sshd[2468]: Failed password for deploy from 185.243.115.84 port 37765 ssh2
Dec  2 02:35:58 api01 sshd[2469]: Failed password for deploy from 185.243.115.84 port 59671 ssh2
Dec  2 02:36:02 api01 sshd[2470]: Invalid user ubuntu from 185.243.115.84 port 49876
Dec  2 02:36:03 api01 sshd[2471]: Failed password for invalid user ubuntu from 185.243.115.84 port 49876 ssh2
Dec  2 02:36:07 api01 sshd[2472]: Failed password for deploy from 185.243.115.84 port 46576 ssh2
Dec  2 02:36:10 api01 sshd[2473]: Invalid user admin from 185.243.115.84 port 54332
Dec  2 02:36:11 api01 sshd[2474]: Failed password for invalid user admin from 185.243.115.84 port 54332 ssh2
Dec  2 02:36:14 api01 sshd[2475]: Invalid user admin from 185.243.115.84 port 35267
Dec  2 02:36:15 api01 sshd[2476]: Failed password for invalid user admin from 185.243.115.84 port 35267 ssh2
Dec  2 02:36:22 api01 sshd[2477]: Accepted password for deploy from 185.243.115.84 port 30500 ssh2
Dec  2 02:36:23 api01 sshd[2478]: pam_unix(sshd:session): session opened for user deploy(uid=1003) by (uid=0)
Dec  2 02:40:24 api01 CRON[908]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:47:35 api01 CRON[909]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:54:46 api01 CRON[910]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  2 02:57:03 api01 sshd[2479]: Accepted publickey for ngozi from 10.0.4.21 port 42019 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  2 02:57:04 api01 sshd[2480]: pam_unix(sshd:session): session opened for user ngozi(uid=1002) by (uid=0)
```

**1a.** _(ip)_ Source IP address of the brute-force attack?
**1b.** _(text)_ Account the attacker successfully logged in to?
**1c.** _(integer)_ Number of `Failed password` entries from that IP?
**1d.** (Practice, not scored) Write a one-line command that shows how many times the attacker tried each account.

## PBQ 2. Find insecure services on a NAS (3 points)

**Template:** nmap
**Domain:** 2.0

You scan the in-scope network storage appliance to find services that expose credentials or data in cleartext.

```text
analyst@kali:~$ nmap -sV 10.0.5.40
Starting Nmap 7.94 ( https://nmap.org ) at 2026-12-02 10:04 WAT
Nmap scan report for nas01 (10.0.5.40)
Host is up (0.0009s latency).
Not shown: 992 closed tcp ports (reset)
PORT     STATE SERVICE      VERSION
21/tcp   open  ftp          ProFTPD 1.3.8
22/tcp   open  ssh          OpenSSH 9.6p1 Ubuntu 3ubuntu13.5 (Ubuntu Linux; protocol 2.0)
23/tcp   open  telnet       BusyBox telnetd
80/tcp   open  http         lighttpd 1.4.73 (NAS admin console)
443/tcp  open  ssl/http     lighttpd 1.4.73 (NAS admin console)
445/tcp  open  microsoft-ds Samba smbd 4.19.5
873/tcp  open  rsync        (protocol version 31)
2049/tcp open  nfs          3-4 (RPC #100003)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 12.08 seconds
```

**2a.** Port offering a cleartext remote shell, and the open port administrators should use instead?
**2b.** Port transferring files in cleartext that should be replaced with SFTP?
**2c.** Port serving the admin console without encryption, which should redirect to HTTPS?

## PBQ 3. Verify a firmware and software bundle (3 points)

**Template:** hashCheck
**Domain:** 1.0

Updates are staged for this month's change window. The vendors' published SHA-256 values are in `vendor_hashes.txt`.

```text
analyst@ws-it-04:~/staging$ cat vendor_hashes.txt
bda798a1839125e1a5c57b941b8156e84fd0218b725011175fe6c429e3f9e1f0  siem-forwarder-7.3.msi
f18263d318826ed86a723e98e774241dc4aa99cc5173a05706e8337a2769fa58  hr-portal-patch-5.0.tar.gz
e11f9ee4d22c270fc3a8f65e10e2980dddf5dbe4fd0b53870a3effd7d67172dd  sw-core24-firmware-2.1.bin
66385e81fd2e9b263d3d7b0286855f5355ac39de2c98895213073861e12d686e  browser-ext-1.9.zip

analyst@ws-it-04:~/staging$ sha256sum siem-forwarder-7.3.msi hr-portal-patch-5.0.tar.gz sw-core24-firmware-2.1.bin browser-ext-1.9.zip
bda798a1839125e1a5c57b941b8156e84fd0218b725011175fe6c429e3f9e1f0  siem-forwarder-7.3.msi
f18263d318826ed86a723e98e774241dc4aa99cc5173a05706e8337a2769fa58  hr-portal-patch-5.0.tar.gz
e11f9ef49a628b620b4c7b60e6733cf51009619dac2da10f76b47749187172dd  sw-core24-firmware-2.1.bin
66385e81fd2e9b263d3d7b0286855f5355ac39de2c98895213073861e12d686e  browser-ext-1.9.zip
```

**3a.** Which file failed the integrity check?
**3b.** Which additional check proves the file was published by the genuine vendor?

- A. Running sha256sum a second time
- B. Verifying the vendor's digital signature on the file
- C. Checking that the file size matches the download page
- D. Scanning the file with antivirus

**3c.** Which hashing algorithm should NOT be relied on for integrity checks, because practical collisions are known?

- A. SHA-256
- B. SHA-384
- C. SHA3-256
- D. MD5

## PBQ 4. Harden sudoers and SSH (4 points)

**Template:** permissions
**Domain:** 4.0

Hardening review of `app03`. Record the fixes you would make.

```text
analyst@app03:~$ ls -l /etc
total 24
-rw-r--r-- 1 root     root            97 Dec  2 08:40 group
-rw-r--r-- 1 root     root             6 Dec  2 08:40 hostname
-rw-r--r-- 1 root     root           388 Dec  2 08:40 passwd
-rw-r----- 1 root     shadow         512 Dec  2 08:40 shadow
drwxr-xr-x 2 root     root          4096 Dec  2 08:40 ssh
-rw-rw-rw- 1 root     root            71 Dec  2 08:40 sudoers

analyst@app03:~$ ls -la /home/svc_backup/.ssh
total 20
drwx------ 2 svc_backup svc_backup  4096 Dec  2 08:40 .
drwxr-xr-x 3 svc_backup svc_backup  4096 Dec  2 08:40 ..
-rw------- 1 svc_backup svc_backup   402 Dec  2 08:40 authorized_keys
-rw-r--r-- 1 svc_backup svc_backup   411 Dec  2 08:40 id_ed25519
-rw-r--r-- 1 svc_backup svc_backup    98 Dec  2 08:40 id_ed25519.pub

analyst@app03:~$ cat /etc/ssh/sshd_config
# This is the sshd server system-wide configuration file.
# See sshd_config(5) for more information.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
PermitRootLogin no
MaxAuthTries 6
PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords no
KbdInteractiveAuthentication no
UsePAM yes
X11Forwarding no
Subsystem sftp /usr/lib/openssh/sftp-server
```

**4a.** _(path)_ Which file in `/etc` has dangerously permissive permissions?
**4b.** _(octal)_ Octal mode for that file (owner read, group read, others nothing)?
**4c.** _(octal)_ Octal mode for the private key `id_ed25519`?
**4d.** _(directive)_ Which `sshd_config` directive should be set to `no` so that only key-based logins work?

## PBQ 5. Configure the data centre firewall (4 points)

**Template:** firewall
**Domain:** 3.0

Rules are processed top to bottom; first match wins. Fill in **Port** and **Action** for each rule.

1. Anyone on the internet can reach the customer portal on portal01 over HTTPS only.
2. The admin LAN can manage the jump server over RDP.
3. Only portal01 can reach the Microsoft SQL Server database on sql01.
4. Everything else is blocked.

```text
  Internet ──┐
             ▼
        [ Firewall ]──► DMZ        portal01  10.20.1.10  (HTTPS portal)
             │
             ├────────► DB zone    sql01     10.20.2.30  (Microsoft SQL Server)
             │
             ├────────► Mgmt zone  jump01    10.20.3.5   (RDP jump server)
             │
  Admin LAN 192.168.50.0/24
```

Port choices: Any, 22, 80, 443, 1433, 3306, 3389. Action choices: ALLOW, DENY.

| #   | Source          | Destination | Port   | Protocol | Action |
| --- | --------------- | ----------- | ------ | -------- | ------ |
| 1   | Any             | 10.20.1.10  | ______ | TCP      | ______ |
| 2   | 192.168.50.0/24 | 10.20.3.5   | ______ | TCP      | ______ |
| 3   | 10.20.1.10      | 10.20.2.30  | ______ | TCP      | ______ |
| 4   | Any             | Any         | ______ | TCP      | ______ |

# Part 2: Multiple-choice questions

**1.** Which device keeps servers running for the minutes between a power cut and the backup generator taking over?

- A. Managed power distribution unit
- B. Surge protector
- C. Uninterruptible power supply
- D. Load balancer

**2.** The number of internet-facing servers with unpatched critical flaws is tracked every month to warn when risk is rising. What is this metric?

- A. Key risk indicator
- B. Recovery time objective
- C. Mean time between failures
- D. Single loss expectancy

**3.** The guest Wi-Fi and corporate laptops use the same physical switches. Which technology keeps their traffic logically separated?

- A. NAT
- B. Load balancing
- C. Port mirroring
- D. VLANs

**4.** Users who type the correct bank URL are sent to a fake site, because the company's DNS resolver cache holds a forged record. What attack is this?

- A. Domain hijacking
- B. DNS cache poisoning
- C. ARP poisoning
- D. Typosquatting

**5.** Which group reviews proposed changes to production systems and approves or rejects them?

- A. Data protection officer
- B. Change advisory board
- C. Red team
- D. Incident response team

**6.** A company runs its critical servers in two data centres 400 km apart so that one regional disaster cannot take down both. What is this?

- A. RAID 1
- B. Port aggregation
- C. Geographic dispersion
- D. Clustering in one data centre

**7.** A firewall rule list ends with a rule that blocks anything not explicitly allowed above it. What is this principle?

- A. Fail-open
- B. Port mirroring
- C. Separation of duties
- D. Implicit deny

**8.** Which control blocks laptops from resolving known malicious domains, even when users work off the VPN?

- A. DNS filtering
- B. Port security
- C. Network access control
- D. VLANs

**9.** Which metric measures the average time it takes to repair a failed component and restore service?

- A. Annualized rate of occurrence
- B. Mean time between failures
- C. Mean time to repair
- D. Recovery point objective

**10.** A cloud storage bucket holding customer invoices was set to public read during testing and never changed back. What type of vulnerability is this?

- A. Race condition
- B. Misconfiguration
- C. Zero-day
- D. Buffer overflow

**11.** Help desk staff can reset passwords but cannot change group memberships or admin rights. Which principle does this apply?

- A. Defense in depth
- B. Implicit deny
- C. Job rotation
- D. Least privilege

**12.** Attackers send small DNS queries with the victim's spoofed IP address to thousands of open resolvers, which send large responses to the victim. What attack is this?

- A. Reflected and amplified DDoS
- B. DNS cache poisoning
- C. Replay attack
- D. On-path attack

**13.** **(Choose TWO)** Which TWO actions belong to the containment phase of incident response?

- A. Hold the lessons learned meeting
- B. Restore data from backups
- C. Disable the compromised user account
- D. Isolate the infected host from the network
- E. Reimage the infected host

**14.** Penetration testers are given only the company name, with no network diagrams, credentials or source code. Which type of test is this?

- A. Unknown environment
- B. Known environment
- C. Bug bounty
- D. Partially known environment

**15.** The same outage keeps recurring after each quick fix. The team keeps asking "why?" until it finds the underlying cause. What is this?

- A. Tabletop exercise
- B. Root cause analysis
- C. Threat hunting
- D. Impact analysis

**16.** TACACS+ records every command an administrator runs after logging in to a core router. Which AAA function is this?

- A. Identification
- B. Authorization
- C. Authentication
- D. Accounting

**17.** Employees receive text messages saying a parcel is held at customs and they must click a link to pay a small fee. What attack is this?

- A. Pharming
- B. Vishing
- C. Smishing
- D. Spear phishing

**18.** The security team places a decoy server running fake services in the DMZ to attract attackers and record what they do. What is this?

- A. DNS sinkhole
- B. Jump server
- C. Honeytoken
- D. Honeypot

**19.** **(Choose TWO)** Which TWO protocols encrypt data in transit and should replace FTP and Telnet?

- A. SSH
- B. SFTP
- C. HTTP
- D. TFTP
- E. SNMPv1

**20.** In a zero trust architecture, which component sits in the data plane and allows or blocks a user's session based on the decision it receives?

- A. Policy administrator
- B. Policy engine
- C. Policy enforcement point
- D. Implicit trust zone

**21.** Which tool raises an alert when critical system files on a server, such as /etc/passwd, are changed?

- A. Data loss prevention
- B. File integrity monitoring
- C. Vulnerability scanning
- D. NetFlow

**22.** Which awareness topic covers locking away printed customer files and never leaving passwords on sticky notes?

- A. Clean desk policy
- B. BYOD policy
- C. Data retention
- D. Change management

**23.** Developers deploy their code to a cloud platform while the provider manages the operating system, runtime and scaling. Which cloud model is this?

- A. On-premises hosting
- B. Software as a service
- C. Platform as a service
- D. Infrastructure as a service

**24.** When an employee joins the finance team, they automatically receive the permissions defined for the finance job function. Which access control model is this?

- A. Discretionary access control
- B. Rule-based access control
- C. Mandatory access control
- D. Role-based access control

**25.** Which technology lets DNS resolvers verify that DNS responses have not been forged?

- A. DHCP snooping
- B. DNSSEC
- C. SNMPv3
- D. DNS round robin

**26.** Which data source summarizes network conversations (who talked to whom, on which ports, and how much data) without capturing the payload?

- A. NetFlow
- B. DHCP logs
- C. Full packet capture
- D. Antivirus logs

**27.** An independent firm is hired to verify that a retailer complies with PCI DSS. What type of assessment is this?

- A. Self-assessment
- B. Tabletop exercise
- C. Internal audit
- D. External audit

**28.** After an incident is closed, the team meets to review what happened and updates its playbooks. Which incident response phase is this?

- A. Lessons learned
- B. Detection
- C. Containment
- D. Eradication

**29.** A full backup runs on Sunday. Each weekday backup copies only what changed since the previous day's backup, and a restore needs the full backup plus every backup since. Which type is the weekday backup?

- A. Snapshot
- B. Incremental
- C. Differential
- D. Full

**30.** A database administrator runs the backups and applies the access controls that the business has decided on. Which role is this?

- A. Data owner
- B. Data subject
- C. Data custodian
- D. Data controller

**31.** A standard user exploits a flaw in a service running as SYSTEM and gains administrator rights on the same host. What is this?

- A. Lateral movement
- B. Session hijacking
- C. Credential stuffing
- D. Privilege escalation

**32.** A sales manager reports their company phone, which holds customer emails, was stolen. Which MDM capability should be used FIRST?

- A. Remote wipe
- B. Screen lock timeout
- C. Application allow list
- D. Geofencing

**33.** Which term describes the maximum time a system can be down before the business must have it working again?

- A. Annualized loss expectancy
- B. Mean time between failures
- C. Recovery time objective
- D. Recovery point objective

**34.** Which system monitors and controls pipelines, valves and pumps spread across a wide geographic area?

- A. SDN
- B. SCADA
- C. RTOS
- D. VDI

**35.** SOC analysts follow a step-by-step checklist, partly automated, whenever a user reports a phishing email. What is this?

- A. Acceptable use policy
- B. Playbook
- C. Service level agreement
- D. Risk register

**36.** A web server log shows the request GET /download?file=../../../../etc/passwd. What attack is being attempted?

- A. Cross-site request forgery
- B. Buffer overflow
- C. SQL injection
- D. Directory traversal

**37.** A flood of traffic takes an online store offline for six hours. Which part of the CIA triad was affected?

- A. Integrity
- B. Non-repudiation
- C. Availability
- D. Confidentiality

**38.** The board approves a risk management policy that every department must follow. Which control category is this policy?

- A. Managerial
- B. Operational
- C. Technical
- D. Physical

**39.** After a ransomware attack, administrators restore the affected servers from last night's backups. Which control type does the restore represent?

- A. Preventive
- B. Corrective
- C. Directive
- D. Deterrent

**40.** Retired hard drives are sent to a disposal vendor. What should the company get back to prove the drives were destroyed?

- A. Chain of custody form
- B. Service level agreement
- C. Certificate of destruction
- D. Asset tag

**41.** **(Choose TWO)** Which TWO controls MOST directly reduce the success of password brute-force attacks against SSH?

- A. Disable password logins and require SSH keys
- B. Allow root to log in directly with a strong password
- C. Move the logs to a larger disk
- D. Increase the idle session timeout
- E. Lock or throttle accounts after repeated failed attempts

**42.** A recently demoted system administrator deletes all backup jobs on their last day. Which threat actor and motive BEST fit?

- A. Insider threat motivated by revenge
- B. Nation-state motivated by espionage
- C. Unskilled attacker seeking notoriety
- D. Hacktivist motivated by ideology

**43.** Which device sits inline on the network and automatically drops packets that match attack signatures?

- A. SIEM
- B. Network tap
- C. IDS
- D. IPS

**44.** Which mitigation BEST stops unknown malware from running on public kiosks?

- A. Antivirus signature updates
- B. Application allow list
- C. Full disk encryption
- D. Application block list

**45.** Which document sets the scope, testing times, allowed techniques and emergency contacts for a penetration test?

- A. Rules of engagement
- B. Acceptable use policy
- C. Service level agreement
- D. Business impact analysis

**46.** Before signing with a cloud vendor, a company sends a security questionnaire and reviews the vendor's audit reports. What is this?

- A. Change management
- B. Legal hold
- C. Rules of engagement
- D. Vendor due diligence

**47.** An attacker within Bluetooth range copies the contacts and calendar from a manager's phone without permission. What attack is this?

- A. Jamming
- B. Evil twin
- C. Bluesnarfing
- D. Bluejacking

**48.** Which log source would show repeated failed logins to a Windows workstation's local accounts?

- A. DHCP log
- B. Windows Security event log
- C. Firewall log
- D. Web proxy log

**49.** A critical patch has been deployed to a web server. What is the BEST way to confirm the vulnerability is fixed?

- A. Close the ticket once the patch is deployed
- B. Read the vendor's release notes
- C. Rescan the host to validate the remediation
- D. Ask the system owner

**50.** Two servers need to agree on a shared session key over an untrusted network without ever sending the key itself. Which technique do they use?

- A. Diffie-Hellman key exchange
- B. AES-256 encryption
- C. SHA-256 hashing
- D. Base64 encoding

**51.** **(Choose TWO)** Which TWO values are used in quantitative risk analysis?

- A. The risk owner's name
- B. A likelihood rating of "high"
- C. Single loss expectancy
- D. A heat map colour
- E. Annualized rate of occurrence

**52.** Which control, placed in front of a web server, inspects HTTP requests to block SQL injection and cross-site scripting?

- A. Forward proxy
- B. Network tap
- C. Layer 4 firewall
- D. Web application firewall

**53.** Two branch offices connect over the internet, and the VPN must encrypt the entire original IP packet, headers included. Which mode is used?

- A. GRE without encryption
- B. IPsec tunnel mode
- C. IPsec transport mode
- D. Telnet

**54.** A caller claiming to be from the IT help desk asks an employee to read out the code from their authenticator app to "fix their mailbox". What attack is this?

- A. Whaling
- B. Typosquatting
- C. Vishing
- D. Smishing

**55.** What is the MAIN benefit of scripting user provisioning and deprovisioning?

- A. Accounts are created and removed consistently and quickly, with fewer mistakes
- B. It removes the need for access audits
- C. It makes MFA unnecessary
- D. It eliminates all vulnerabilities

**56.** An administrator wants industry-recognized configuration guides for hardening Windows Server. Which resource should be used?

- A. CVSS
- B. OWASP Top 10
- C. MITRE ATT&CK
- D. CIS Benchmarks

**57.** A company pays outside security researchers who responsibly report vulnerabilities in its web applications. What is this?

- A. Penetration test
- B. Bug bounty program
- C. Threat hunt
- D. Tabletop exercise

**58.** Every night the SIEM raises hundreds of alerts for the same approved backup job. What should the analyst do?

- A. Tune the rule to exclude the known, approved activity
- B. Delete the backup logs
- C. Turn off the SIEM at night
- D. Ignore all alerts raised at night

**59.** A browser asks the certificate authority in real time whether a web server's certificate has been revoked. Which protocol is it using?

- A. CRL
- B. Wildcard certificate
- C. CSR
- D. OCSP

**60.** A warehouse is worth $120,000. A fire would destroy 40% of it, and a fire is expected once every four years. What is the annualized loss expectancy?

- A. $48,000
- B. $192,000
- C. $12,000
- D. $30,000

**61.** Which password policy matches current NIST guidance?

- A. Allow password hints
- B. Require one symbol, one number and one capital letter
- C. Require long passphrases and block known-breached passwords
- D. Force a password change every 30 days

**62.** Malware spreads from server to server across the network by exploiting an SMB vulnerability, with no user action. What type of malware is this?

- A. Trojan
- B. Worm
- C. Virus
- D. Spyware

**63.** An attacker emails a link with a script in the search parameter. The site echoes the parameter back in the results page and the script runs in the victim's browser. What attack is this?

- A. Reflected cross-site scripting
- B. Stored cross-site scripting
- C. Server-side request forgery
- D. Cross-site request forgery

**64.** WPA3-Personal replaces the WPA2 pre-shared key handshake with which method to resist offline dictionary attacks?

- A. WEP
- B. TKIP
- C. WPS
- D. SAE

**65.** Which DNS TXT record lists the mail servers allowed to send email for a domain?

- A. SPF
- B. DMARC
- C. DNSSEC
- D. DKIM

**66.** Two servers both handle live traffic, and if one fails the other carries the full load. Which design is this?

- A. Cold standby
- B. Active/active cluster
- C. Active/passive cluster
- D. Tape backup

**67.** Risks are rated high, medium or low and plotted on a heat map. Which type of analysis is this?

- A. Penetration testing
- B. Quantitative risk analysis
- C. Gap analysis
- D. Qualitative risk analysis

**68.** A scan reports a vulnerability with a CVSS base score of 9.8. What does this indicate?

- A. 98% of hosts are affected
- B. There is a 98% chance it will be exploited
- C. The vulnerability is critical in severity
- D. The vulnerability is low in severity

**69.** An attacker captures a valid authentication message on the network and sends it again later to gain access. What attack is this?

- A. Replay attack
- B. SQL injection
- C. Downgrade attack
- D. Birthday attack

**70.** A user installs a free PDF converter that works as advertised but also secretly installs a remote access tool. What type of malware is this?

- A. Logic bomb
- B. Worm
- C. Ransomware
- D. Trojan

**71.** Attackers exploit a flaw that the software vendor does not yet know about and for which no patch exists. What is this called?

- A. Supply chain attack
- B. Zero-day
- C. Misconfiguration
- D. Default credentials

**72.** Patient health records whose handling is controlled by law are an example of which data type?

- A. Public data
- B. Intellectual property
- C. Regulated data
- D. Trade secret

**73.** A random value is added to each password before it is hashed, so two users with the same password get different hashes. What is this value?

- A. Key escrow
- B. Pepper
- C. Salt
- D. Certificate pinning

**74.** Under privacy laws such as GDPR, what is the person whose personal data is being processed called?

- A. Data custodian
- B. Data subject
- C. Data controller
- D. Data processor

**75.** Which agreement protects confidential information shared between two companies during merger talks?

- A. Service level agreement
- B. Memorandum of understanding
- C. Business partners agreement
- D. Non-disclosure agreement

**76.** A hardware token that shows a new six-digit code every 30 seconds is which authentication factor?

- A. Something you have
- B. Something you know
- C. Something you are
- D. Somewhere you are

**77.** Malware on a point-of-sale terminal records every key the cashier types and sends it to the attacker. What type of malware is this?

- A. Adware
- B. Ransomware
- C. Rootkit
- D. Keylogger

**78.** Which document sets mandatory specifics, such as a minimum password length of 14 characters, in support of a policy?

- A. Guideline
- B. Policy
- C. Standard
- D. Procedure

**79.** An application is packaged with its libraries and runs in an isolated user space that shares the host's operating system kernel. What is this?

- A. Embedded systems
- B. Containerization
- C. Air-gapped networks
- D. Virtual machines

**80.** A company decides not to launch a product in a country because the regulatory risk is too high. Which risk response is this?

- A. Avoidance
- B. Mitigation
- C. Acceptance
- D. Transference

**81.** Who is accountable for deciding how the HR database is classified and who may access it?

- A. Data subject
- B. Data custodian
- C. Data processor
- D. Data owner

**82.** Malware modifies the operating system kernel so its files and processes are hidden from the OS and antivirus tools. What type of malware is this?

- A. Logic bomb
- B. Rootkit
- C. Adware
- D. Worm

**83.** A group sells stolen card numbers on dark web markets and runs ransomware campaigns against hospitals for payment. Which threat actor is this MOST likely?

- A. Organized crime
- B. Shadow IT
- C. Hacktivist
- D. Nation-state

**84.** A laptop's drive has been seized for investigation. What should the analyst do BEFORE examining it?

- A. Defragment the drive to speed up analysis
- B. Run an antivirus scan on the original drive
- C. Create a bit-for-bit image through a write blocker and record its hash
- D. Boot the laptop to see what is running

**85.** Which control protects customer data while it moves between a mobile app and the company's API?

- A. TLS 1.3
- B. SHA-256 hashing
- C. Full disk encryption
- D. Data masking

# Part 6: Answers

## Part 1 PBQ solutions

**PBQ 1. Investigate an SSH brute-force alert**

- Source IP address of the brute-force attack: **185.243.115.84**
- Account the attacker successfully logged in to: **deploy**
- Number of Failed password entries from that IP: **44**
- Practice 1d: `grep 'Failed password' auth.log | grep '185.243.115.84' | awk '{print $(NF-5)}' | sort | uniq -c | sort -nr`

Count failures per source with grep 'Failed password' auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr. 185.243.115.84 leads with 44 failures; 45.95.147.12 is a short scan of 6 invalid names and 102.88.41.7 is emeka mistyping a password twice. Counting with grep '185.243.115.84' | wc -l over-counts, because the Invalid user lines also contain the IP. Right after the attempts, Accepted password for deploy from the same IP shows the account is compromised: disable deploy, end its sessions, block the IP and review what the session did.

**PBQ 2. Find insecure services on a NAS**

- Cleartext remote shell port and its replacement: **23** → use **22**
- Port transferring files in cleartext: **21**
- Admin console port without encryption: **80**

Telnet on 23 sends the whole session, password included, in cleartext; SSH on 22 is already open, so disable telnet. FTP on 21 sends credentials and files in cleartext; use SFTP over 22. The admin console on 80 sends the admin password in cleartext; redirect it to HTTPS on 443. In a real report, also restrict SMB, rsync and NFS to the hosts that need them.

**PBQ 3. Verify a firmware and software bundle**

- Which file failed the integrity check?: **sw-core24-firmware-2.1.bin**
- Which additional check proves the file was published by the genuine vendor?: **B. Verifying the vendor's digital signature on the file**
- Which hashing algorithm should NOT be relied on?: **D. MD5**

sha256sum -c vendor_hashes.txt reports sw-core24-firmware-2.1.bin: FAILED. Its hash shares the first and last six characters with the published value, a trap for anyone who compares only the ends: compare the full hash, or let -c do it. A hash proves integrity only; a digital signature made with the vendor's private key proves origin. MD5 (and SHA-1) have practical collisions and should not be trusted for integrity.

**PBQ 4. Harden sudoers and SSH**

- Which file in /etc has dangerously permissive permissions?: **/etc/sudoers**
- Octal mode for that file: **440**
- Octal mode for the private key id_ed25519: **600**
- Directive to set to no: **PasswordAuthentication**

/etc/sudoers is -rw-rw-rw-, so any user can grant themselves root. It should be 440 (r--r-----, root:root), and edited only with visudo. The service account's private key is readable by everyone and must be 600. Setting PasswordAuthentication no leaves only key-based logins, which stops password brute force.

**PBQ 5. Configure the data centre firewall**

- Rule 1 (Any to 10.20.1.10): **443 / ALLOW**
- Rule 2 (192.168.50.0/24 to 10.20.3.5): **3389 / ALLOW**
- Rule 3 (10.20.1.10 to 10.20.2.30): **1433 / ALLOW**
- Rule 4 (Any to Any): **Any / DENY**

Allow only what is needed: HTTPS (443) from anywhere to the portal, RDP (3389) from the admin LAN to the jump server, Microsoft SQL Server (1433) only from the portal to the database, then deny everything else. Opening 80, allowing 3306 (MySQL, the wrong database), or allowing RDP from Any would fail the requirements.

## Part 2 multiple-choice key

| Q   | Answer   | Domain | Why                                                                                                                                                                             |
| --- | -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **C**    | 3.0    | A UPS bridges short outages from its batteries until the generator starts.                                                                                                      |
| 2   | **A**    | 5.0    | A key risk indicator (KRI) gives early warning that a risk is growing.                                                                                                          |
| 3   | **D**    | 3.0    | VLANs split one physical network into separate broadcast domains that need routing and filtering to communicate.                                                                |
| 4   | **B**    | 2.0    | Inserting forged records into a resolver's cache is DNS poisoning. Typosquatting relies on users mistyping, and domain hijacking takes over the domain registration.            |
| 5   | **B**    | 1.0    | The change advisory board (CAB) assesses the risk, impact and timing of changes before approving them.                                                                          |
| 6   | **C**    | 3.0    | Spreading sites far apart protects against regional events such as floods and power cuts.                                                                                       |
| 7   | **D**    | 4.0    | Implicit deny means traffic is blocked unless a rule allows it.                                                                                                                 |
| 8   | **A**    | 4.0    | A protective DNS resolver refuses lookups for known bad domains wherever the device is.                                                                                         |
| 9   | **C**    | 5.0    | MTTR is the average repair time. MTBF measures how long a component runs between failures.                                                                                      |
| 10  | **B**    | 2.0    | An insecure setting made by people, not a software flaw, is a misconfiguration.                                                                                                 |
| 11  | **D**    | 4.0    | Least privilege gives people only the access their job needs.                                                                                                                   |
| 12  | **A**    | 2.0    | Spoofing the victim's address makes third-party servers reflect traffic at it, and the large responses amplify the volume.                                                      |
| 13  | **C, D** | 4.0    | Containment stops the spread. Reimaging is eradication, restoring is recovery, and the review comes last.                                                                       |
| 14  | **A**    | 5.0    | An unknown environment test (formerly black box) gives the testers no inside information.                                                                                       |
| 15  | **B**    | 4.0    | Root cause analysis finds the underlying reason so the problem is fixed for good.                                                                                               |
| 16  | **D**    | 1.0    | Accounting records what an authenticated user did. Authentication proves identity and authorization decides what the user may do.                                               |
| 17  | **C**    | 2.0    | Phishing by SMS is smishing. Pharming redirects traffic through DNS or hosts files.                                                                                             |
| 18  | **D**    | 1.0    | A honeypot is a decoy system. A honeytoken is a piece of fake data, and a DNS sinkhole redirects malicious domains.                                                             |
| 19  | **A, B** | 3.0    | SFTP replaces FTP for file transfer and SSH replaces Telnet for remote shells; both encrypt the session. TFTP, HTTP and SNMPv1 are cleartext.                                   |
| 20  | **C**    | 1.0    | The policy enforcement point carries out the decision in the data plane. The policy engine decides and the policy administrator relays the decision, both in the control plane. |
| 21  | **B**    | 4.0    | FIM compares file hashes against a known-good baseline and alerts on changes.                                                                                                   |
| 22  | **A**    | 5.0    | A clean desk policy stops sensitive information being left where others can see it.                                                                                             |
| 23  | **C**    | 3.0    | In PaaS the customer brings the application and the provider runs everything below it.                                                                                          |
| 24  | **D**    | 4.0    | RBAC assigns permissions to roles, and users get them by being given the role.                                                                                                  |
| 25  | **B**    | 4.0    | DNSSEC adds digital signatures to DNS records, so resolvers can check their integrity and origin.                                                                               |
| 26  | **A**    | 4.0    | Flow records give metadata about conversations. Packet capture stores the full content.                                                                                         |
| 27  | **D**    | 5.0    | An external audit is performed by an independent outside party.                                                                                                                 |
| 28  | **A**    | 4.0    | The lessons learned review improves future response and feeds back into preparation.                                                                                            |
| 29  | **B**    | 3.0    | Incremental backups copy changes since the last backup of any kind. Differential backups copy everything since the last full backup.                                            |
| 30  | **C**    | 5.0    | The custodian looks after the data day to day and implements the owner's decisions.                                                                                             |
| 31  | **D**    | 2.0    | Gaining higher rights on the same system is privilege escalation. Lateral movement is moving to other systems.                                                                  |
| 32  | **A**    | 4.0    | Remote wipe erases company data from the lost device before anyone can read it.                                                                                                 |
| 33  | **C**    | 3.0    | RTO is the target time to restore service. RPO is the maximum acceptable data loss measured in time.                                                                            |
| 34  | **B**    | 3.0    | Supervisory control and data acquisition (SCADA) systems run industrial processes across large areas.                                                                           |
| 35  | **B**    | 5.0    | A playbook sets out the exact steps for a specific type of incident.                                                                                                            |
| 36  | **D**    | 2.0    | The ../ sequences try to climb out of the web root to read system files: directory (path) traversal.                                                                            |
| 37  | **C**    | 1.0    | The data was neither read nor changed; legitimate users simply could not reach the service.                                                                                     |
| 38  | **A**    | 1.0    | Policies and risk management decisions are managerial controls. Technical controls are enforced by systems, and operational controls are carried out by people day to day.      |
| 39  | **B**    | 1.0    | A corrective control fixes the damage after an incident and returns systems to normal.                                                                                          |
| 40  | **C**    | 4.0    | A certificate of destruction documents what was destroyed, when and how, for audit and compliance.                                                                              |
| 41  | **A, E** | 2.0    | Keys cannot be guessed like passwords, and lockout or throttling limits how many guesses an attacker gets.                                                                      |
| 42  | **A**    | 2.0    | An insider with legitimate access acting out of a grievance is an insider threat with revenge as the motive.                                                                    |
| 43  | **D**    | 3.0    | An intrusion prevention system is inline and can block. An IDS only alerts, often from a tap or SPAN port.                                                                      |
| 44  | **B**    | 2.0    | An allow list permits only approved programs, so anything unknown is blocked. Block lists and signatures only catch what is already known.                                      |
| 45  | **A**    | 5.0    | The rules of engagement define what testers may and may not do, and when.                                                                                                       |
| 46  | **D**    | 5.0    | Due diligence assesses a vendor's security before entering the relationship.                                                                                                    |
| 47  | **C**    | 2.0    | Bluesnarfing steals data over Bluetooth. Bluejacking only sends unsolicited messages.                                                                                           |
| 48  | **B**    | 4.0    | Logon successes and failures are recorded in the Windows Security event log.                                                                                                    |
| 49  | **C**    | 4.0    | Rescanning verifies the fix actually worked on the system.                                                                                                                      |
| 50  | **A**    | 1.0    | Diffie-Hellman lets two parties derive the same secret from exchanged public values. AES needs the key to already be shared, SHA-256 is a hash and Base64 is only encoding.     |
| 51  | **C, E** | 5.0    | Quantitative analysis uses numbers such as SLE, ARO and ALE. Heat maps and high/medium/low ratings are qualitative.                                                             |
| 52  | **D**    | 3.0    | A WAF understands application-layer (layer 7) traffic. A layer 4 firewall only sees addresses and ports.                                                                        |
| 53  | **B**    | 3.0    | Tunnel mode encrypts the whole original packet and adds a new header, which suits site-to-site VPNs. Transport mode protects only the payload.                                  |
| 54  | **C**    | 2.0    | Voice phishing (vishing) uses phone calls. Smishing uses SMS, whaling targets executives and typosquatting uses look-alike domains.                                             |
| 55  | **A**    | 4.0    | Automation enforces the same baseline every time and closes access promptly, but it does not replace audits or other controls.                                                  |
| 56  | **D**    | 4.0    | CIS Benchmarks are secure configuration baselines. OWASP Top 10 lists web app risks, ATT&CK describes attacker techniques and CVSS scores vulnerabilities.                      |
| 57  | **B**    | 4.0    | A bug bounty rewards external researchers for findings, under published rules.                                                                                                  |
| 58  | **A**    | 4.0    | Tuning removes known false positives so real alerts are not lost in the noise.                                                                                                  |
| 59  | **D**    | 1.0    | OCSP answers a revocation query for one certificate in real time. A CRL is a full list the client downloads periodically; a CSR is a request for a new certificate.             |
| 60  | **C**    | 5.0    | SLE = $120,000 x 0.40 = $48,000. ARO = 0.25. ALE = SLE x ARO = $12,000.                                                                                                         |
| 61  | **C**    | 4.0    | NIST favours length and breached-password checks over forced rotation and composition rules, which push users to predictable patterns.                                          |
| 62  | **B**    | 2.0    | Worms self-replicate across networks without user interaction. A virus needs a user to run an infected file.                                                                    |
| 63  | **A**    | 2.0    | The script comes from the victim's own request and is reflected straight back, so it is reflected XSS. Stored XSS saves the payload on the server.                              |
| 64  | **D**    | 4.0    | Simultaneous Authentication of Equals (SAE) stops attackers capturing a handshake and cracking it offline.                                                                      |
| 65  | **A**    | 4.0    | SPF lists authorized sending servers. DKIM signs messages, and DMARC sets the policy when checks fail.                                                                          |
| 66  | **B**    | 3.0    | In active/active both nodes serve traffic. In active/passive the standby node only takes over after a failure.                                                                  |
| 67  | **D**    | 5.0    | Qualitative analysis uses ratings and categories rather than monetary values.                                                                                                   |
| 68  | **C**    | 4.0    | CVSS rates severity from 0 to 10, and 9.0 to 10.0 is critical. It does not measure how many hosts are affected or how likely exploitation is.                                   |
| 69  | **A**    | 2.0    | Re-sending captured valid data is a replay. Timestamps, nonces and session tokens defeat it.                                                                                    |
| 70  | **D**    | 2.0    | A Trojan pretends to be legitimate software while carrying a hidden malicious payload.                                                                                          |
| 71  | **B**    | 2.0    | A zero-day vulnerability is unknown to the vendor, so defenders have had zero days to patch it.                                                                                 |
| 72  | **C**    | 3.0    | Data governed by laws such as HIPAA or GDPR is regulated data.                                                                                                                  |
| 73  | **C**    | 1.0    | A unique salt per password defeats rainbow tables and hides identical passwords. A pepper is one secret shared by all passwords, so identical passwords would still match.      |
| 74  | **B**    | 5.0    | The data subject is the individual the data is about, and has rights over it.                                                                                                   |
| 75  | **D**    | 5.0    | An NDA legally binds the parties not to disclose the information they share.                                                                                                    |
| 76  | **A**    | 4.0    | A physical token is a possession factor.                                                                                                                                        |
| 77  | **D**    | 2.0    | A keylogger captures keystrokes, including passwords and card numbers.                                                                                                          |
| 78  | **C**    | 5.0    | Standards set mandatory, specific requirements. Guidelines are recommendations and procedures are step-by-step instructions.                                                    |
| 79  | **B**    | 3.0    | Containers share the host kernel and are lighter than virtual machines, which each run a full guest OS on a hypervisor.                                                         |
| 80  | **A**    | 5.0    | Stopping the risky activity entirely is risk avoidance.                                                                                                                         |
| 81  | **D**    | 5.0    | The data owner, usually a senior business manager, is accountable for classification and access decisions.                                                                      |
| 82  | **B**    | 2.0    | A rootkit hides itself deep in the OS, often at kernel level, so normal tools cannot see it.                                                                                    |
| 83  | **A**    | 2.0    | Organized crime groups are driven by financial gain and are well resourced.                                                                                                     |
| 84  | **C**    | 4.0    | Work on a verified copy so the original evidence is never changed; the hash proves the copy matches.                                                                            |
| 85  | **A**    | 3.0    | Data in transit is protected by transport encryption such as TLS. Full disk encryption protects data at rest.                                                                   |
