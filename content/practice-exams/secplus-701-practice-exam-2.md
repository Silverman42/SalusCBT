# CompTIA Security+ (SY0-701) Practice Exam 2

90 questions: 5 performance-based questions (17 points) and 85 multiple-choice questions (85 points), 102 points in total.

Anything before the first "# Part" heading is ignored. See docs/batch-upload.md.

# Part 1: Performance-based questions

## PBQ 1. Spot a password spray (3 points)

**Template:** sshLog
**Domain:** 4.0

The SIEM raised two alerts for SSH login failures on `files02`. Below is `/var/log/auth.log`.

```text
analyst@files02:~$ cat /var/log/auth.log
Dec  4 01:55:21 files02 CRON[901]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 01:58:02 files02 sshd[3101]: Accepted publickey for ops from 10.0.4.8 port 63796 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  4 01:58:03 files02 sshd[3102]: pam_unix(sshd:session): session opened for user ops(uid=1001) by (uid=0)
Dec  4 02:01:58 files02 CRON[902]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:03:15 files02 sshd[3103]: Failed password for grace from 10.0.4.33 port 35978 ssh2
Dec  4 02:03:29 files02 sshd[3104]: Accepted password for grace from 10.0.4.33 port 30259 ssh2
Dec  4 02:03:30 files02 sshd[3105]: pam_unix(sshd:session): session opened for user grace(uid=1007) by (uid=0)
Dec  4 02:08:35 files02 CRON[903]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:09:30 files02 sshd[3106]: Failed password for root from 80.94.95.200 port 32277 ssh2
Dec  4 02:09:34 files02 sshd[3107]: Failed password for root from 80.94.95.200 port 60214 ssh2
Dec  4 02:09:39 files02 sshd[3108]: Failed password for root from 80.94.95.200 port 52194 ssh2
Dec  4 02:09:43 files02 sshd[3109]: Invalid user admin from 80.94.95.200 port 62525
Dec  4 02:09:44 files02 sshd[3110]: Failed password for invalid user admin from 80.94.95.200 port 62525 ssh2
Dec  4 02:09:48 files02 sshd[3111]: Failed password for root from 80.94.95.200 port 56956 ssh2
Dec  4 02:09:51 files02 sshd[3112]: Failed password for root from 80.94.95.200 port 60044 ssh2
Dec  4 02:09:56 files02 sshd[3113]: Failed password for root from 80.94.95.200 port 55405 ssh2
Dec  4 02:09:59 files02 sshd[3114]: Failed password for root from 80.94.95.200 port 48344 ssh2
Dec  4 02:10:03 files02 sshd[3115]: Invalid user admin from 80.94.95.200 port 53737
Dec  4 02:10:04 files02 sshd[3116]: Failed password for invalid user admin from 80.94.95.200 port 53737 ssh2
Dec  4 02:10:06 files02 sshd[3117]: Failed password for root from 80.94.95.200 port 31549 ssh2
Dec  4 02:10:09 files02 sshd[3118]: Failed password for root from 80.94.95.200 port 61034 ssh2
Dec  4 02:10:13 files02 sshd[3119]: Failed password for root from 80.94.95.200 port 38105 ssh2
Dec  4 02:10:18 files02 sshd[3120]: Failed password for root from 80.94.95.200 port 49096 ssh2
Dec  4 02:10:22 files02 sshd[3121]: Failed password for root from 80.94.95.200 port 44657 ssh2
Dec  4 02:10:26 files02 sshd[3122]: Failed password for root from 80.94.95.200 port 39947 ssh2
Dec  4 02:10:29 files02 sshd[3123]: Failed password for root from 80.94.95.200 port 54240 ssh2
Dec  4 02:10:34 files02 sshd[3124]: Invalid user admin from 80.94.95.200 port 53413
Dec  4 02:10:35 files02 sshd[3125]: Failed password for invalid user admin from 80.94.95.200 port 53413 ssh2
Dec  4 02:10:38 files02 sshd[3126]: Failed password for root from 80.94.95.200 port 49448 ssh2
Dec  4 02:10:43 files02 sshd[3127]: Failed password for root from 80.94.95.200 port 38967 ssh2
Dec  4 02:10:47 files02 sshd[3128]: Invalid user admin from 80.94.95.200 port 45257
Dec  4 02:10:48 files02 sshd[3129]: Failed password for invalid user admin from 80.94.95.200 port 45257 ssh2
Dec  4 02:10:51 files02 sshd[3130]: Failed password for root from 80.94.95.200 port 44341 ssh2
Dec  4 02:10:54 files02 sshd[3131]: Failed password for root from 80.94.95.200 port 37377 ssh2
Dec  4 02:10:59 files02 sshd[3132]: Failed password for root from 80.94.95.200 port 54137 ssh2
Dec  4 02:11:03 files02 sshd[3133]: Failed password for root from 80.94.95.200 port 50383 ssh2
Dec  4 02:11:06 files02 sshd[3134]: Failed password for root from 80.94.95.200 port 44065 ssh2
Dec  4 02:11:09 files02 sshd[3135]: Failed password for root from 80.94.95.200 port 57097 ssh2
Dec  4 02:11:12 files02 sshd[3136]: Failed password for root from 80.94.95.200 port 45992 ssh2
Dec  4 02:11:17 files02 sshd[3137]: Invalid user admin from 80.94.95.200 port 42185
Dec  4 02:11:18 files02 sshd[3138]: Failed password for invalid user admin from 80.94.95.200 port 42185 ssh2
Dec  4 02:11:20 files02 sshd[3139]: Failed password for root from 80.94.95.200 port 40835 ssh2
Dec  4 02:11:25 files02 sshd[3140]: Failed password for root from 80.94.95.200 port 55758 ssh2
Dec  4 02:11:29 files02 sshd[3141]: Failed password for root from 80.94.95.200 port 46115 ssh2
Dec  4 02:12:40 files02 sshd[3142]: Failed password for amaka from 194.26.29.113 port 60768 ssh2
Dec  4 02:13:32 files02 sshd[3143]: Failed password for bayo from 194.26.29.113 port 45903 ssh2
Dec  4 02:14:12 files02 sshd[3144]: Failed password for chioma from 194.26.29.113 port 60136 ssh2
Dec  4 02:14:54 files02 sshd[3145]: Failed password for david from 194.26.29.113 port 53112 ssh2
Dec  4 02:15:12 files02 CRON[904]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:15:47 files02 sshd[3146]: Failed password for efe from 194.26.29.113 port 54193 ssh2
Dec  4 02:16:57 files02 sshd[3147]: Failed password for funmi from 194.26.29.113 port 50964 ssh2
Dec  4 02:18:15 files02 sshd[3148]: Failed password for grace from 194.26.29.113 port 45174 ssh2
Dec  4 02:19:44 files02 sshd[3149]: Failed password for hassan from 194.26.29.113 port 30120 ssh2
Dec  4 02:21:12 files02 sshd[3150]: Failed password for ifeoma from 194.26.29.113 port 42629 ssh2
Dec  4 02:21:49 files02 CRON[905]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:22:10 files02 sshd[3151]: Failed password for james from 194.26.29.113 port 41171 ssh2
Dec  4 02:23:09 files02 sshd[3152]: Accepted password for tunde from 194.26.29.113 port 52577 ssh2
Dec  4 02:23:10 files02 sshd[3153]: pam_unix(sshd:session): session opened for user tunde(uid=1012) by (uid=0)
Dec  4 02:24:07 files02 sshd[3154]: Failed password for kelechi from 194.26.29.113 port 30700 ssh2
Dec  4 02:25:24 files02 sshd[3155]: Failed password for lola from 194.26.29.113 port 53047 ssh2
Dec  4 02:26:41 files02 sshd[3156]: Failed password for musa from 194.26.29.113 port 55359 ssh2
Dec  4 02:28:26 files02 CRON[906]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:31:47 files02 sshd[3157]: Accepted publickey for ops from 10.0.4.8 port 41297 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  4 02:31:48 files02 sshd[3158]: pam_unix(sshd:session): session opened for user ops(uid=1001) by (uid=0)
Dec  4 02:35:03 files02 CRON[907]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:41:40 files02 CRON[908]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
Dec  4 02:46:12 files02 sshd[3159]: Accepted publickey for ops from 10.0.4.8 port 39231 ssh2: ED25519 SHA256:Hk3pQ9...
Dec  4 02:46:13 files02 sshd[3160]: pam_unix(sshd:session): session opened for user ops(uid=1001) by (uid=0)
Dec  4 02:48:17 files02 CRON[909]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)
```

**1a.** _(ip)_ Source IP address of the password spray?
**1b.** _(text)_ Account the spraying IP successfully logged in to?
**1c.** _(integer)_ Number of different accounts the spraying IP tried?
**1d.** (Practice, not scored) Write a one-line command that lists each account the spraying IP tried.

## PBQ 2. Find insecure services on an identity server (3 points)

**Template:** nmap
**Domain:** 2.0

You scan the in-scope identity management server to find services that expose credentials or data.

```text
analyst@kali:~$ nmap -sV 10.0.8.30
Starting Nmap 7.94 ( https://nmap.org ) at 2026-12-04 09:37 WAT
Nmap scan report for idm01 (10.0.8.30)
Host is up (0.0012s latency).
Not shown: 993 closed tcp ports (reset)
PORT     STATE SERVICE    VERSION
21/tcp   open  ftp        vsftpd 3.0.5
22/tcp   open  ssh        OpenSSH 9.6p1 Ubuntu 3ubuntu13.5 (Ubuntu Linux; protocol 2.0)
80/tcp   open  http       nginx 1.24.0 (Ubuntu)
389/tcp  open  ldap       OpenLDAP 2.2.X - 2.3.X
443/tcp  open  ssl/http   nginx 1.24.0 (Ubuntu)
636/tcp  open  ssl/ldap   OpenLDAP 2.2.X - 2.3.X
5432/tcp open  postgresql PostgreSQL DB 9.6.0 or later
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 10.47 seconds
```

**2a.** Port where directory clients bind in cleartext, and the open port they should use instead?
**2b.** Database port that should be reachable only from the application servers?
**2c.** Web port that should only redirect visitors to HTTPS?

## PBQ 3. Check staged installers (3 points)

**Template:** hashCheck
**Domain:** 1.0

Installers are staged for rollout. The vendors' published SHA-256 values are in `vendor_hashes.txt`.

```text
analyst@ws-it-11:~/rollout$ cat vendor_hashes.txt
57e1b5a3f5205d26627b4da0ea5d40703e49e69f076202e3f90358dde7b0992f  payroll-client-8.2.msi
723cf57770c3ce3a8add8f1ca1a16baa78ea6f09723df65d5fd5f4b7ea5eb67d  edr-sensor-6.4.pkg
9cba3210d7b09f3e48af34dad419ef73114c506ba16aca315b6bb2c59c96f748  vpn-gateway-fw-11.0.img
b774e07d061bead084929bbefd7649d5ab246934b7431e4f30ec4faf36969d4a  office-addin-2.3.zip

analyst@ws-it-11:~/rollout$ sha256sum payroll-client-8.2.msi edr-sensor-6.4.pkg vpn-gateway-fw-11.0.img office-addin-2.3.zip
57e1b5e4d205d25eba9caa1c6ee725f5c84a77aae11561d36492d616d6b0992f  payroll-client-8.2.msi
723cf57770c3ce3a8add8f1ca1a16baa78ea6f09723df65d5fd5f4b7ea5eb67d  edr-sensor-6.4.pkg
9cba3210d7b09f3e48af34dad419ef73114c506ba16aca315b6bb2c59c96f748  vpn-gateway-fw-11.0.img
b774e07d061bead084929bbefd7649d5ab246934b7431e4f30ec4faf36969d4a  office-addin-2.3.zip
```

**3a.** Which file failed the integrity check?
**3b.** Which command checks every file against `vendor_hashes.txt` in one step?

- A. md5sum vendor_hashes.txt
- B. sha256sum -c vendor_hashes.txt
- C. cat vendor_hashes.txt | sort
- D. chmod 600 vendor_hashes.txt

**3c.** Attackers who break into a vendor's website could replace both the installer and its published hash. Which check would still detect the tampering?

- A. Comparing the two hashes again
- B. Checking the file's modified date
- C. Verifying the vendor's code-signing signature
- D. Downloading the file again over HTTPS

## PBQ 4. Fix account files and SSH (4 points)

**Template:** permissions
**Domain:** 4.0

Hardening review of `hr02`. Record the fixes you would make.

```text
analyst@hr02:~$ ls -l /etc
total 24
-rw-r--r-- 1 root     root           102 Dec  4 08:12 group
-rw-r--r-- 1 root     root             5 Dec  4 08:12 hostname
-rw-rw-rw- 1 root     root           415 Dec  4 08:12 passwd
-rw-r----- 1 root     shadow         538 Dec  4 08:12 shadow
drwxr-xr-x 2 root     root          4096 Dec  4 08:12 ssh
-r--r----- 1 root     root            66 Dec  4 08:12 sudoers

analyst@hr02:~$ ls -la /home/ops/.ssh
total 20
drwxrwxrwx 2 ops      ops           4096 Dec  4 08:12 .
drwxr-xr-x 3 ops      ops           4096 Dec  4 08:12 ..
-rw------- 1 ops      ops            402 Dec  4 08:12 authorized_keys
-rw------- 1 ops      ops            411 Dec  4 08:12 id_ed25519
-rw-r--r-- 1 ops      ops             98 Dec  4 08:12 id_ed25519.pub

analyst@hr02:~$ cat /etc/ssh/sshd_config
# This is the sshd server system-wide configuration file.
# See sshd_config(5) for more information.
Include /etc/ssh/sshd_config.d/*.conf

Port 22
PermitRootLogin no
MaxAuthTries 4
PubkeyAuthentication yes
PasswordAuthentication yes
PermitEmptyPasswords yes
KbdInteractiveAuthentication no
UsePAM yes
X11Forwarding no
Subsystem sftp /usr/lib/openssh/sftp-server
```

**4a.** _(path)_ Which file in `/etc` has dangerously permissive permissions?
**4b.** _(octal)_ Octal mode for that file (owner read/write, group read, others read)?
**4c.** _(octal)_ Octal mode for the `/home/ops/.ssh` directory (owner full access, nobody else)?
**4d.** _(directive)_ Which `sshd_config` directive lets accounts with blank passwords log in, and must be set to `no`?

## PBQ 5. Configure the edge firewall (4 points)

**Template:** firewall
**Domain:** 3.0

Rules are processed top to bottom; first match wins. Fill in **Port** and **Action** for each rule.

1. The partner network can upload files to sftp01 using SFTP.
2. Mail servers anywhere on the internet can deliver email to mail01.
3. Staff on the office LAN can browse websites on the internet over HTTPS only.
4. Everything else is blocked.

```text
  Partner 203.0.113.0/24 ──┐
  Internet ────────────────┤
                           ▼
                      [ Firewall ]──► DMZ   sftp01  10.30.1.20  (SFTP)
                           │          DMZ   mail01  10.30.1.25  (SMTP)
                           │
  Office LAN 192.168.60.0/24
```

Port choices: Any, 21, 22, 23, 25, 80, 110, 443. Action choices: ALLOW, DENY.

| #   | Source          | Destination | Port   | Protocol | Action |
| --- | --------------- | ----------- | ------ | -------- | ------ |
| 1   | 203.0.113.0/24  | 10.30.1.20  | ______ | TCP      | ______ |
| 2   | Any             | 10.30.1.25  | ______ | TCP      | ______ |
| 3   | 192.168.60.0/24 | Any         | ______ | TCP      | ______ |
| 4   | Any             | Any         | ______ | TCP      | ______ |

# Part 2: Multiple-choice questions

**1.** A company buys phones for staff and lets them use the phones for personal purposes as well. Which deployment model is this?

- A. VDI
- B. COPE
- C. BYOD
- D. CYOD

**2.** After signing a contract, a company reviews its vendor's latest audit reports and security ratings every year. What is this?

- A. Change management
- B. Rules of engagement
- C. Ongoing vendor monitoring
- D. Legal hold

**3.** Logs from firewalls, servers and endpoints are collected into one central system where they can be searched together. What is this?

- A. Port mirroring
- B. Log rotation
- C. Data masking
- D. Log aggregation

**4.** A legacy system cannot support MFA, so the company allows access to it only through a monitored jump server that requires MFA. What type of control is the jump server?

- A. Compensating
- B. Corrective
- C. Deterrent
- D. Directive

**5.** A payroll company processes employee data strictly on the employer's instructions. What is the payroll company's role?

- A. Data processor
- B. Data owner
- C. Data subject
- D. Data controller

**6.** A company applies patches promptly and operates the security controls it has committed to. Which term describes this?

- A. Attestation
- B. Due care
- C. Exemption
- D. Due diligence

**7.** A user must email a confidential file so that only the intended recipient can read it. What should the user do?

- A. Sign it with the user's own private key
- B. Hash it with SHA-256
- C. Encrypt it with the recipient's public key
- D. Encode it with Base64

**8.** An administrator wants to push password and screen-lock settings to every Windows workstation in the domain from one place. What should be used?

- A. NetFlow
- B. A honeypot
- C. SELinux
- D. Group Policy

**9.** After a breach, investigators find a hidden service that lets the attacker log in without going through normal authentication. What is this?

- A. Adware
- B. Spyware
- C. Logic bomb
- D. Backdoor

**10.** Testers research the target using LinkedIn profiles, public DNS records and job adverts, without touching its systems. What is this?

- A. Lateral movement
- B. Active reconnaissance
- C. Passive reconnaissance
- D. Exploitation

**11.** A switch port must authenticate a connecting device through a RADIUS server before giving it network access. Which technology is this?

- A. 802.1X port-based network access control
- B. Spanning Tree Protocol
- C. Link aggregation
- D. Port mirroring

**12.** Which policy requires security reviews and testing at every stage of building software?

- A. Data retention policy
- B. Software development lifecycle policy
- C. Business continuity policy
- D. Acceptable use policy

**13.** Code runs only when an event triggers it, there are no servers to manage, and billing is per execution. Which model is this?

- A. Virtual desktop infrastructure
- B. On-premises hosting
- C. Serverless computing
- D. Infrastructure as a service

**14.** An employee removes the manufacturer's operating system restrictions from a company iPhone so that any app can be installed. What is this?

- A. Bluesnarfing
- B. Sideloading
- C. SIM cloning
- D. Jailbreaking

**15.** **(Choose TWO)** Which TWO actions make vulnerability scan results more accurate?

- A. Run credentialed scans
- B. Disable host logging during the scan
- C. Run the scan less often
- D. Update the scanner's plugins before each scan
- E. Scan only one port range

**16.** Administrator passwords are kept in a vault that checks them out to an approved admin and changes them after use. What is this?

- A. Privileged access management with password vaulting
- B. Password hints
- C. A shared spreadsheet with access controls
- D. Single sign-on

**17.** The finance app allows sign-in only between 07:00 and 19:00 and only from company-managed devices. Which approach is this?

- A. Discretionary access control
- B. Conditional access using time and device attributes
- C. Implicit trust
- D. Federation

**18.** Before installing access points in a new office, the team measures signal strength across the building and maps coverage. What is this?

- A. Jamming test
- B. War driving
- C. Penetration test
- D. Site survey with a heat map

**19.** The response team walks through a ransomware scenario around a table, discussing what each person would do, without touching any systems. What is this?

- A. Tabletop exercise
- B. Failover test
- C. Penetration test
- D. Parallel processing

**20.** An attacker calls payroll, claims to be a new external auditor and invents a detailed story to obtain the employee list. What technique is this?

- A. Smishing
- B. Watering hole
- C. Pretexting
- D. Typosquatting

**21.** An administrator generates a file containing the server's public key and organization details, and sends it to a certificate authority. What is this file?

- A. Root certificate
- B. Certificate signing request
- C. Certificate revocation list
- D. OCSP response

**22.** A certificate authority must store its root private key in a dedicated, tamper-resistant hardware appliance. What should it use?

- A. Password vault
- B. Trusted Platform Module
- C. Hardware security module
- D. Key escrow agent

**23.** A vulnerable system cannot be patched for three months because of vendor support terms. Management formally approves this with compensating controls and a review date. What is this?

- A. Transferring it with insurance
- B. Ignoring it until the next scan
- C. Marking it as a false positive
- D. A documented exception

**24.** An attacker uses a stolen NTLM password hash to authenticate to other Windows servers without ever cracking it. What attack is this?

- A. Pass-the-hash
- B. Credential stuffing
- C. Rainbow table attack
- D. Password spraying

**25.** Which type of data does PCI DSS protect?

- A. Student education records
- B. Payment card data
- C. Classified government data
- D. Patient health records

**26.** **(Choose TWO)** Which TWO controls protect data at rest?

- A. An SSH tunnel
- B. Full disk encryption on laptops
- C. IPsec tunnel mode
- D. TLS 1.3
- E. Database column encryption

**27.** A car's braking controller runs an operating system that must respond to inputs within strict time limits. What is this?

- A. Container runtime
- B. Real-time operating system
- C. Hypervisor
- D. Thin client

**28.** In a risk register, who is accountable for a specific risk and its response?

- A. Data subject
- B. External auditor
- C. Risk owner
- D. Data custodian

**29.** A vulnerability scanner fails to report a flaw that is actually present on the server. What is this?

- A. True negative
- B. False positive
- C. True positive
- D. False negative

**30.** An attacker floods a switch with thousands of fake source MAC addresses, so the switch starts sending all frames out of every port. What attack is this?

- A. MAC flooding
- B. DNS poisoning
- C. Replay attack
- D. ARP poisoning

**31.** An attacker inside one guest virtual machine breaks out to reach the hypervisor and the other guests on the host. What is this?

- A. Resource reuse
- B. VM sprawl
- C. VM escape
- D. Sideloading

**32.** Staff sign in with a FIDO2 passkey stored on their phone instead of typing a password. What is this?

- A. Passwordless authentication
- B. Key escrow
- C. Password spraying
- D. Single-factor knowledge-based authentication

**33.** The legal team must find, collect and hand over relevant emails for a lawsuit. What is this process?

- A. Threat hunting
- B. Order of volatility
- C. Sandboxing
- D. E-discovery

**34.** A visitor walks into a secure office right behind an employee who has just badged through the door. What is this?

- A. Dumpster diving
- B. Tailgating
- C. Pretexting
- D. Shoulder surfing

**35.** Several servers run at 100% CPU overnight, and an unknown process connects to a cryptocurrency mining pool. What is this?

- A. DDoS attack
- B. Ransomware
- C. Cryptojacking
- D. Logic bomb

**36.** A large group lets each regional subsidiary set its own security rules within broad group guidance. Which governance structure is this?

- A. Centralized governance
- B. Federated identity
- C. An outsourced SOC
- D. Decentralized governance

**37.** A rogue access point in the lobby broadcasts the same network name as the corporate Wi-Fi. What attack is this?

- A. RFID cloning
- B. Evil twin
- C. Bluejacking
- D. War driving

**38.** Which firewall can identify applications whatever port they use, and inspect content for threats?

- A. Next-generation firewall
- B. Unmanaged switch
- C. Network tap
- D. Stateless packet filter

**39.** All staff web traffic goes through a server that filters URLs and caches content on their behalf. What is this server?

- A. Load balancer
- B. Reverse proxy
- C. Jump server
- D. Forward proxy

**40.** An analyst reviews a set of alerts to work out whether they are a real incident and how far it has spread. Which incident response phase is this?

- A. Eradication
- B. Recovery
- C. Analysis
- D. Containment

**41.** Which tool correlates telemetry from endpoints, network, email and cloud services to detect and respond to threats?

- A. XDR
- B. EDR
- C. HIDS
- D. Antivirus

**42.** Which document lists the deliverables, timeline and acceptance criteria for one specific project with a vendor?

- A. Business partners agreement
- B. Statement of work
- C. Memorandum of understanding
- D. Non-disclosure agreement

**43.** A company uses a SaaS CRM. Who is responsible for patching the CRM application?

- A. The customer's end users
- B. The SaaS provider
- C. The customer's internet provider
- D. The customer's IT team

**44.** A recovery site has hardware, power and network links, but the company's data must be restored before it can take over. Which type of site is this?

- A. Warm site
- B. Geographic dispersion
- C. Cold site
- D. Hot site

**45.** Which statement BEST describes zero trust?

- A. Devices inside the corporate network are trusted by default
- B. Users are verified once a day at their first login
- C. Every request is verified using identity, device and context, whatever the network location
- D. Only traffic from the internet needs inspection

**46.** Which document defines how long logs and business records are kept, and when they are destroyed?

- A. Incident response plan
- B. Acceptable use policy
- C. Change management policy
- D. Data retention policy

**47.** Penetration testers receive network diagrams but no credentials or source code. Which type of test is this?

- A. Unknown environment
- B. Partially known environment
- C. Passive reconnaissance
- D. Known environment

**48.** Accounts are locked for 15 minutes after five failed logins. Which attack does this MAINLY slow down?

- A. Online password guessing
- B. Phishing
- C. Offline cracking of stolen password hashes
- D. Pass-the-hash

**49.** Every quarter, managers review and confirm the access their staff hold, and remove anything no longer needed. What is this?

- A. Privilege escalation
- B. Federation
- C. Access recertification
- D. Provisioning

**50.** A company adds MFA to reduce the likelihood of account takeover. Which risk response is this?

- A. Transference
- B. Acceptance
- C. Avoidance
- D. Mitigation

**51.** Malware runs entirely in memory through PowerShell and writes no files to disk. What type of malware is this?

- A. Fileless malware
- B. Bloatware
- C. Keylogger
- D. Logic bomb

**52.** An analyst needs to see the actual contents of a suspicious HTTP session. Which data source provides this?

- A. A firewall summary report
- B. A vulnerability scan report
- C. Packet capture
- D. NetFlow records

**53.** Before approving a database upgrade, the change manager asks which other systems and business processes the change will affect. Which activity is this?

- A. Version control
- B. Impact analysis
- C. Backout plan
- D. Maintenance window

**54.** Which agreement sets the general terms for all future work between two companies, with individual projects added later as work orders?

- A. Non-disclosure agreement
- B. Memorandum of understanding
- C. Statement of work
- D. Master service agreement

**55.** **(Choose TWO)** Which TWO steps should be part of hardening a new server before it goes live?

- A. Postpone patching until the next quarter
- B. Give all administrators one shared account
- C. Turn off the host firewall to simplify troubleshooting
- D. Disable services and close ports that are not needed
- E. Change or disable default accounts and passwords

**56.** A full backup runs on Sunday. Each weekday backup copies everything changed since that full backup, so a restore needs only the full backup and the latest weekday backup. Which type is the weekday backup?

- A. Incremental
- B. Snapshot
- C. Journaling
- D. Differential

**57.** Malware writes its code into the memory of a trusted running process and executes from there. What is this?

- A. Race condition
- B. SQL injection
- C. Memory injection
- D. Directory traversal

**58.** A trusted third party holds a copy of the company's encryption keys so data can be recovered if the keys are lost. What is this?

- A. Key escrow
- B. Certificate pinning
- C. Salting
- D. Key stretching

**59.** **(Choose TWO)** Which TWO must be in place BEFORE a penetration test begins?

- A. Signed authorization from the system owner
- B. The lessons learned meeting minutes
- C. A final remediation report
- D. A public disclosure of the findings
- E. Agreed rules of engagement defining the scope

**60.** Dozens of workstations contact the same unknown external server every 60 seconds and receive short instructions. What does this MOST likely indicate?

- A. Routine patch downloads
- B. Botnet command-and-control beaconing
- C. DNS zone transfers
- D. Load balancer health checks

**61.** A company runs its service on two different cloud providers so one provider's outage cannot stop the service. What is this?

- A. Single-tenant hosting
- B. Multi-cloud deployment
- C. Vertical scaling
- D. Serverless computing

**62.** The company forms its incident response team, writes playbooks and buys forensic tools. Which incident response phase is this?

- A. Preparation
- B. Detection
- C. Recovery
- D. Lessons learned

**63.** A food company's secret recipe is an example of which data type?

- A. Public data
- B. Personal data
- C. Regulated data
- D. Trade secret

**64.** A document offers recommended practices that staff may adapt to their situation; they are not mandatory. What type of document is this?

- A. Standard
- B. Policy
- C. Guideline
- D. Procedure

**65.** Every login screen shows a banner warning that unauthorized use will be prosecuted. Which control type is this?

- A. Corrective
- B. Compensating
- C. Deterrent
- D. Detective

**66.** Which email authentication method adds a digital signature to outgoing messages so receivers can verify they were not altered?

- A. DKIM
- B. SPF
- C. DMARC
- D. MX record

**67.** A bank joins a group where member banks share threat intelligence specific to the financial sector. What is this group?

- A. Change advisory board
- B. Information Sharing and Analysis Center
- C. Risk register
- D. Penetration test team

**68.** Mail clients should read email over IMAP secured with TLS. Which port should be open?

- A. 143
- B. 25
- C. 110
- D. 993

**69.** An email that appears to come from a court, with a fake subpoena attached, is sent only to the company's chief financial officer. What attack is this?

- A. Smishing
- B. Vishing
- C. Whaling
- D. Watering hole

**70.** An on-path attacker forces a client and server to negotiate an old, weak protocol version instead of TLS 1.3. What attack is this?

- A. Replay attack
- B. Downgrade attack
- C. Birthday attack
- D. Brute-force attack

**71.** A script automatically disables any account flagged by an impossible-travel alert. What is the MAIN benefit?

- A. Faster reaction time
- B. It guarantees there are no false positives
- C. It removes the need for analysts
- D. It removes the need for logging

**72.** A web app fetches any URL a user supplies. An attacker makes it request the cloud metadata address 169.254.169.254 and steals credentials. What attack is this?

- A. Directory traversal
- B. Cross-site scripting
- C. Cross-site request forgery
- D. Server-side request forgery

**73.** Tools assess the organization's risk automatically and constantly, rather than at set intervals. Which type of risk assessment is this?

- A. Recurring
- B. Ad hoc
- C. Continuous
- D. One-time

**74.** Public web servers are placed in a separate network zone between the internet and the internal network. What is this zone?

- A. Air gap
- B. Screened subnet
- C. Intranet
- D. Honeynet

**75.** Which group inside the organization independently reviews controls and reports its findings to the board's audit committee?

- A. Change advisory board
- B. External regulators
- C. Red team
- D. Internal audit

**76.** A data centre entrance has a small room with two interlocking doors that lets only one person through at a time. What is this?

- A. Access control vestibule
- B. Video surveillance
- C. Bollards
- D. Fencing

**77.** A tool notices that an employee downloaded 50 times more files than usual at 3 a.m., by comparing activity against a learned baseline. What is this tool?

- A. DNS filtering
- B. Antivirus signatures
- C. Port security
- D. User and entity behavior analytics

**78.** A phishing-related fraud costs $15,000 each time it happens, and it happens three times a year. What is the annualized loss expectancy?

- A. $15,000
- B. $45,000
- C. $18,000
- D. $5,000

**79.** Files are labelled Secret or Top Secret, and the system grants access only to users with a matching clearance. Which access control model is this?

- A. Mandatory access control
- B. Role-based access control
- C. Rule-based access control
- D. Discretionary access control

**80.** Data held in RAM while an application processes it is in which state?

- A. Data at rest
- B. Data in transit
- C. Data in use
- D. Archived data

**81.** A factory still runs workstations on an operating system that no longer receives security updates. What type of vulnerability is this?

- A. Supply chain compromise
- B. End-of-life software
- C. Misconfiguration
- D. Zero-day

**82.** Branch offices use ordinary internet links, and a central controller routes each application's traffic over the best path. What is this?

- A. SD-WAN
- B. Screened subnet
- C. NAT
- D. VLAN trunking

**83.** An attacker hides stolen data inside the pixels of an ordinary-looking image file. Which technique is this?

- A. Key stretching
- B. Tokenization
- C. Hashing
- D. Steganography

**84.** An attacker finds two different documents that produce the same hash value. Which attack is this?

- A. Downgrade attack
- B. Replay attack
- C. Birthday attack
- D. Pass-the-hash

**85.** A teenager downloads ready-made attack tools and runs them against a school website without understanding how they work. Which threat actor is this?

- A. Nation-state
- B. Unskilled attacker
- C. Insider threat
- D. Organized crime

# Part 6: Answers

## Part 1 PBQ solutions

**PBQ 1. Spot a password spray**

- Source IP address of the password spray: **194.26.29.113**
- Account the spraying IP logged in to: **tunde**
- Number of different accounts the spraying IP tried: **14**
- Practice 1d: `grep '194.26.29.113' auth.log | grep -E 'Failed|Accepted' | awk '{print $(NF-5)}' | sort -u`

Two sources fail logins. 80.94.95.200 is a classic brute force: 31 rapid guesses, nearly all against root, and none succeed. 194.26.29.113 is the spray: one attempt per account, roughly a minute apart, to stay under lockout thresholds. It tries 14 different accounts and gets in as tunde, then carries on spraying. Disable tunde, end its sessions, block the IP and force a password reset for every account it tried. grace's single typo from 10.0.4.33 is a normal user mistake.

**PBQ 2. Find insecure services on an identity server**

- Cleartext directory port and its replacement: **389** → use **636**
- Database port to restrict: **5432**
- Web port to redirect: **80**

LDAP on 389 sends bind passwords in cleartext; LDAPS on 636 is already open, so clients should switch and 389 should be closed or require StartTLS. PostgreSQL on 5432 should be firewalled so only the application servers can reach it. HTTP on 80 should only redirect to HTTPS on 443. FTP on 21 is also cleartext and should be replaced with SFTP over 22.

**PBQ 3. Check staged installers**

- Which file failed the integrity check?: **payroll-client-8.2.msi**
- Which command checks every file in one step?: **B. sha256sum -c vendor_hashes.txt**
- Which check would still detect the tampering?: **C. Verifying the vendor's code-signing signature**

sha256sum -c vendor_hashes.txt reports payroll-client-8.2.msi: FAILED. The bad hash shares its first and last six characters with the published value, so compare the full hash, not just the ends. If attackers control the vendor's website they can publish a matching hash, but they cannot produce a valid signature without the vendor's private key. HTTPS only protects the download in transit from the (compromised) site.

**PBQ 4. Fix account files and SSH**

- Which file in /etc has dangerously permissive permissions?: **/etc/passwd**
- Octal mode for that file: **644**
- Octal mode for the /home/ops/.ssh directory: **700**
- Directive to set to no: **PermitEmptyPasswords**

/etc/passwd is -rw-rw-rw-, so any user could add an account with UID 0 and become root. It must be 644 (rw-r--r--): readable by all, writable only by root. The .ssh directory is drwxrwxrwx, so anyone could add a key to authorized_keys; set it to 700 (sshd also refuses keys in a world-writable directory). PermitEmptyPasswords yes lets accounts with no password log in; set it to no.

**PBQ 5. Configure the edge firewall**

- Rule 1 (203.0.113.0/24 to 10.30.1.20): **22 / ALLOW**
- Rule 2 (Any to 10.30.1.25): **25 / ALLOW**
- Rule 3 (192.168.60.0/24 to Any): **443 / ALLOW**
- Rule 4 (Any to Any): **Any / DENY**

SFTP runs over SSH on 22, so the partner rule allows 22, not FTP on 21. Mail servers deliver to each other with SMTP on 25. Office browsing is HTTPS only, so 443 and not 80. Finish with a deny any/any rule.

## Part 2 multiple-choice key

| Q   | Answer   | Domain | Why                                                                                                                                                                |
| --- | -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | **B**    | 4.0    | Corporate-owned, personally enabled (COPE) devices belong to the company but allow personal use.                                                                   |
| 2   | **C**    | 5.0    | Vendor risk does not end at signing; monitoring checks the vendor keeps meeting requirements.                                                                      |
| 3   | **D**    | 4.0    | Log aggregation centralizes logs so a SIEM can correlate events across sources.                                                                                    |
| 4   | **A**    | 1.0    | A compensating control provides equivalent protection when the preferred control cannot be used.                                                                   |
| 5   | **A**    | 5.0    | The processor acts on the controller's behalf. The employer, which decides why and how the data is used, is the controller.                                        |
| 6   | **B**    | 5.0    | Due care is acting responsibly to protect assets. Due diligence is the research and assessment done to know what is needed.                                        |
| 7   | **C**    | 1.0    | Only the recipient's private key can decrypt data encrypted with their public key. Signing proves origin, hashing proves integrity and Base64 gives no protection. |
| 8   | **D**    | 4.0    | Group Policy centrally enforces configuration settings on domain-joined Windows systems.                                                                           |
| 9   | **D**    | 2.0    | A backdoor is a hidden way into a system that bypasses normal authentication.                                                                                      |
| 10  | **C**    | 5.0    | Passive reconnaissance gathers open-source information without interacting with the target's systems.                                                              |
| 11  | **A**    | 3.0    | 802.1X holds the port closed until the device or user authenticates.                                                                                               |
| 12  | **B**    | 5.0    | An SDLC policy builds security into requirements, design, coding, testing and deployment.                                                                          |
| 13  | **C**    | 3.0    | Serverless (function as a service) runs code on demand while the provider manages all the infrastructure.                                                          |
| 14  | **D**    | 2.0    | Jailbreaking removes the OS restrictions. Sideloading is installing apps from outside the official store, which jailbreaking often enables.                        |
| 15  | **A, D** | 4.0    | Credentials let the scanner see patch levels and settings directly, and current plugins detect the latest vulnerabilities.                                         |
| 16  | **A**    | 4.0    | PAM vaults store, broker and rotate privileged credentials so no one knows them permanently.                                                                       |
| 17  | **B**    | 4.0    | Conditional (attribute-based) access policies decide using context such as time of day and device health.                                                          |
| 18  | **D**    | 4.0    | A site survey shows where coverage is weak or leaks outside, so access points can be placed correctly.                                                             |
| 19  | **A**    | 3.0    | A tabletop exercise is a discussion-based test of plans and roles.                                                                                                 |
| 20  | **C**    | 2.0    | Pretexting uses a made-up scenario to make the request seem legitimate.                                                                                            |
| 21  | **B**    | 1.0    | A CSR asks a CA to issue a certificate for the enclosed public key. The private key never leaves the server.                                                       |
| 22  | **C**    | 1.0    | An HSM is a dedicated appliance for generating and protecting keys at scale. A TPM is a chip built into a single computer.                                         |
| 23  | **D**    | 4.0    | An exception (exemption) records the accepted risk, its compensating controls and when it will be reviewed.                                                        |
| 24  | **A**    | 2.0    | Pass-the-hash presents the hash itself as the credential.                                                                                                          |
| 25  | **B**    | 5.0    | PCI DSS applies to any organization that stores, processes or transmits cardholder data.                                                                           |
| 26  | **B, E** | 3.0    | Disk and database encryption protect stored data. TLS, IPsec and SSH protect data in transit.                                                                      |
| 27  | **B**    | 3.0    | An RTOS guarantees response times. Such embedded systems are hard to patch, which is a security concern.                                                           |
| 28  | **C**    | 5.0    | Each risk has an owner responsible for tracking it and making sure the response is carried out.                                                                    |
| 29  | **D**    | 4.0    | A missed real issue is a false negative. A reported issue that does not exist is a false positive.                                                                 |
| 30  | **A**    | 2.0    | Filling the switch's MAC table makes it fail open and behave like a hub, so the attacker can sniff traffic.                                                        |
| 31  | **C**    | 2.0    | VM escape breaks the isolation between a guest and the hypervisor.                                                                                                 |
| 32  | **A**    | 4.0    | Passkeys use public key cryptography and are resistant to phishing, so no password is needed.                                                                      |
| 33  | **D**    | 4.0    | Electronic discovery identifies and produces electronically stored information for legal proceedings.                                                              |
| 34  | **B**    | 2.0    | Following an authorized person through a controlled door without badging is tailgating.                                                                            |
| 35  | **C**    | 2.0    | Unexplained resource consumption plus mining-pool connections indicates cryptojacking.                                                                             |
| 36  | **D**    | 5.0    | Decentralized governance spreads decision-making to business units. Centralized governance keeps it in one central team.                                           |
| 37  | **B**    | 2.0    | An evil twin imitates a legitimate access point so that users connect and their traffic can be captured.                                                           |
| 38  | **A**    | 3.0    | An NGFW adds application awareness and intrusion prevention to traditional port-based filtering.                                                                   |
| 39  | **D**    | 3.0    | A forward proxy acts for internal clients going out. A reverse proxy sits in front of servers and handles traffic coming in.                                       |
| 40  | **C**    | 4.0    | Analysis confirms the incident, its scope and its impact before containment begins.                                                                                |
| 41  | **A**    | 4.0    | Extended detection and response (XDR) covers multiple layers. EDR covers endpoints only.                                                                           |
| 42  | **B**    | 5.0    | A statement of work (SOW) defines exactly what will be delivered and when.                                                                                         |
| 43  | **B**    | 3.0    | In SaaS the provider runs and patches the application. The customer remains responsible for its data and who has access.                                           |
| 44  | **A**    | 3.0    | A warm site is partly ready. A hot site is fully replicated, and a cold site has only space and power.                                                             |
| 45  | **C**    | 1.0    | Zero trust removes implicit trust based on location and checks each access request.                                                                                |
| 46  | **D**    | 4.0    | A retention policy balances legal requirements against the risk and cost of keeping data too long.                                                                 |
| 47  | **B**    | 5.0    | A partially known environment test (formerly grey box) gives testers some inside information.                                                                      |
| 48  | **A**    | 4.0    | Lockout limits guesses against the live login. Offline cracking never touches the login service.                                                                   |
| 49  | **C**    | 4.0    | Recertification (attestation) catches permission creep by having owners confirm access regularly.                                                                  |
| 50  | **D**    | 5.0    | Mitigation adds controls to reduce the likelihood or impact of a risk.                                                                                             |
| 51  | **A**    | 2.0    | Fileless malware lives in memory and abuses built-in tools, which makes it hard for file-based antivirus to detect.                                                |
| 52  | **C**    | 4.0    | A packet capture contains the full payload. NetFlow holds only metadata about the conversation.                                                                    |
| 53  | **B**    | 1.0    | Impact analysis assesses the consequences and dependencies of a change before it is approved.                                                                      |
| 54  | **D**    | 5.0    | An MSA covers the overall relationship. Each project's details go in a statement of work or work order.                                                            |
| 55  | **D, E** | 2.0    | Removing unneeded services shrinks the attack surface, and default credentials are one of the most common ways in.                                                 |
| 56  | **D**    | 3.0    | Differential backups grow each day but make restores simpler. Incremental backups copy only changes since the previous backup.                                     |
| 57  | **C**    | 2.0    | Memory (for example DLL) injection runs malicious code inside a legitimate process to hide and gain its privileges.                                                |
| 58  | **A**    | 1.0    | Key escrow stores keys with a trusted party for recovery or lawful access.                                                                                         |
| 59  | **A, E** | 5.0    | Written permission and an agreed scope make the test legal and controlled. Reports and reviews come afterwards.                                                    |
| 60  | **B**    | 2.0    | Regular beacons from many hosts to one external server are typical of infected bots checking in with their C2 server.                                              |
| 61  | **B**    | 3.0    | Using more than one provider gives platform diversity and removes a single point of failure.                                                                       |
| 62  | **A**    | 4.0    | Preparation puts people, plans and tools in place before an incident happens.                                                                                      |
| 63  | **D**    | 3.0    | A trade secret is confidential business information that gives a competitive advantage.                                                                            |
| 64  | **C**    | 5.0    | Guidelines are advisory. Standards and policies are mandatory, and procedures give exact steps.                                                                    |
| 65  | **C**    | 1.0    | A warning banner discourages misuse but does not stop or record it, so it is a deterrent control.                                                                  |
| 66  | **A**    | 4.0    | DKIM signs messages with the domain's private key, and receivers check it with the public key published in DNS.                                                    |
| 67  | **B**    | 4.0    | An ISAC shares sector-specific threat intelligence among its members.                                                                                              |
| 68  | **D**    | 4.0    | IMAPS uses 993. Plain IMAP is 143, POP3 is 110 and SMTP is 25.                                                                                                     |
| 69  | **C**    | 2.0    | Whaling is spear phishing aimed at senior executives.                                                                                                              |
| 70  | **B**    | 2.0    | A downgrade attack pushes the connection to weaker settings that are easier to break.                                                                              |
| 71  | **A**    | 4.0    | Automation acts in seconds, but analysts are still needed to review alerts and tune the rules.                                                                     |
| 72  | **D**    | 2.0    | SSRF tricks the server into making requests on the attacker's behalf, often to internal-only services.                                                             |
| 73  | **C**    | 5.0    | A continuous assessment runs all the time. Recurring assessments happen on a schedule, such as yearly.                                                             |
| 74  | **B**    | 3.0    | A screened subnet (formerly DMZ) exposes public services while keeping them apart from internal systems.                                                           |
| 75  | **D**    | 5.0    | Internal audit is independent of the areas it reviews and reports to the audit committee.                                                                          |
| 76  | **A**    | 1.0    | An access control vestibule (formerly mantrap) prevents tailgating because the second door opens only after the first closes.                                      |
| 77  | **D**    | 4.0    | UEBA detects deviations from normal behaviour, such as unusual volumes or times.                                                                                   |
| 78  | **B**    | 5.0    | ALE = SLE x ARO = $15,000 x 3 = $45,000.                                                                                                                           |
| 79  | **A**    | 4.0    | In MAC, the system enforces access based on labels and clearances, not the owner's choice.                                                                         |
| 80  | **C**    | 3.0    | Data being processed in memory is in use. Data at rest is stored, and data in transit is moving over a network.                                                    |
| 81  | **B**    | 2.0    | End-of-life (legacy) systems get no more patches, so new flaws stay open permanently.                                                                              |
| 82  | **A**    | 3.0    | Software-defined WAN manages and routes traffic across multiple links from a central policy.                                                                       |
| 83  | **D**    | 1.0    | Steganography conceals data inside other media so its existence is not obvious.                                                                                    |
| 84  | **C**    | 2.0    | A birthday attack looks for hash collisions. Longer hashes such as SHA-256 make collisions impractical.                                                            |
| 85  | **B**    | 2.0    | An unskilled attacker (formerly script kiddie) relies on tools others have written.                                                                                |
