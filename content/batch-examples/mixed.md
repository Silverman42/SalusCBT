# Batch upload example: mixed question types

Anything before the first "# Part" heading is ignored. See docs/batch-upload.md.

# Part 1: Performance-based questions

## PBQ 1. Spot a password spray (2 points)

**Template:** sshLog
**Domain:** 4.0

A SIEM alert fired for many failed logins on `app02`. Below is part of `/var/log/auth.log`.

```text
analyst@app02:~$ cat /var/log/auth.log
Nov  9 03:10:01 app02 sshd[2201]: Failed password for alice from 203.0.113.50 port 50122 ssh2
Nov  9 03:10:03 app02 sshd[2202]: Failed password for bob from 203.0.113.50 port 50123 ssh2
Nov  9 03:10:05 app02 sshd[2203]: Failed password for carol from 203.0.113.50 port 50124 ssh2
Nov  9 03:10:07 app02 sshd[2204]: Accepted password for dave from 203.0.113.50 port 50125 ssh2
Nov  9 03:12:44 app02 sshd[2205]: Accepted publickey for ops from 10.0.0.8 port 41000 ssh2
```

**1a.** _(ip)_ Source IP address of the spray?  
**1b.** _(text)_ Account the attacker logged in to?  
**1c.** (Practice, not scored) Write a command that lists the accounts tried from that IP.

## PBQ 2. Find cleartext services (2 points)

**Template:** nmap
**Domain:** 4.0

You scan a legacy server to find services that send data in cleartext.

```text
analyst@kali:~$ nmap -sV 10.0.9.4
PORT    STATE SERVICE VERSION
21/tcp  open  ftp     vsftpd 3.0.5
22/tcp  open  ssh     OpenSSH 9.6p1
110/tcp open  pop3    Dovecot pop3d
995/tcp open  ssl/pop3 Dovecot pop3d
```

**2a.** Port receiving email in cleartext?  
**2b.** Port that should be used for that email service instead?

## PBQ 3. Check a downloaded update (2 points)

**Template:** hashCheck
**Domain:** 1.0

The vendor's published SHA-256 values are in `vendor_hashes.txt`.

```text
analyst@ws01:~/downloads$ cat vendor_hashes.txt
9f2c1d5b4e3a7c6d8e9f0a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f  edr-agent-5.0.msi
1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f809  db-patch-2.4.deb

analyst@ws01:~/downloads$ sha256sum edr-agent-5.0.msi db-patch-2.4.deb
9f2c1d5b4e3a7c6d8e9f0a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f  edr-agent-5.0.msi
1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f000  db-patch-2.4.deb
```

**3a.** Which file failed the integrity check?  
**3b.** What does a matching hash prove?

- A. The file came from the vendor
- B. The file has not changed since the vendor hashed it
- C. The file is free of malware
- D. The file is encrypted

## PBQ 4. Harden a web server (2 points)

**Template:** permissions
**Domain:** 3.0

Hardening review of `web02`.

```text
analyst@web02:~$ ls -l /etc/ssl/private
-rw-r--r-- 1 root ssl-cert 1704 Nov  9 09:14 web02.key

analyst@web02:~$ cat /etc/ssh/sshd_config
PermitRootLogin no
PasswordAuthentication yes
```

**4a.** _(octal)_ Octal mode for the private key (owner read/write only)?  
**4b.** _(directive)_ Which `sshd_config` directive should be set to `no` to stop password brute force?

## PBQ 5. Allow DNS out (2 points)

**Template:** firewall
**Domain:** 3.0

Rules are processed top to bottom; first match wins. Fill in **Port** and **Action** for each rule.

1. The internal resolver can query DNS servers on the internet.
2. Everything else is blocked.

```text
  Resolver 10.2.0.53 ──► [ Firewall ] ──► Internet
```

Port choices: Any, 53, 80, 443. Action choices: ALLOW, DENY.

| #   | Source    | Destination | Port   | Protocol | Action |
| --- | --------- | ----------- | ------ | -------- | ------ |
| 1   | 10.2.0.53 | Any         | ______ | UDP      | ______ |
| 2   | Any       | Any         | ______ | UDP      | ______ |

# Part 2: Multiple-choice questions

**1.** Which control type is a security guard at the building entrance?

- A. Technical
- B. Physical
- C. Managerial
- D. Corrective

**2.** **(Choose TWO)** Which of the following are examples of multifactor authentication?

- A. Password and PIN
- B. Password and a code from an authenticator app
- C. Smart card and PIN
- D. Fingerprint and retina scan

**3.** A SOC analyst confirms a phishing email reached 40 inboxes. Is quarantining the message across all mailboxes a containment step?

- A. Yes
- B. No

# Part 6: Answers

## Part 1 PBQ solutions

**PBQ 1. Spot a password spray**

- Source IP address of the spray: **203.0.113.50**
- Account the attacker logged in to: **dave**
- Practice 1c: `grep '203.0.113.50' auth.log | awk '{print $9}' | sort -u`

One source tries one password against many accounts, then logs in as dave. Disable dave, end the session and block the IP.

**PBQ 2. Find cleartext services**

- Port receiving email in cleartext: **110**
- Port that should be used instead: **995**

POP3 on 110 sends credentials in cleartext; POP3S on 995 wraps it in TLS.

**PBQ 3. Check a downloaded update**

- Which file failed the integrity check?: **db-patch-2.4.deb**
- What does a matching hash prove?: **B. The file has not changed since the vendor hashed it**

Only db-patch-2.4.deb differs. A hash proves integrity, not origin; a signature proves origin.

**PBQ 4. Harden a web server**

- Octal mode for the private key: **600**
- Directive to set to no: **PasswordAuthentication**

Private keys must be readable by their owner only. Turning off password logins leaves key-based logins, which brute force can't guess.

**PBQ 5. Allow DNS out**

- Rule 1 (10.2.0.53 to Any): **53 / ALLOW**
- Rule 2 (Any to Any): **Any / DENY**

Allow only the resolver to send DNS, then deny everything else.

## Part 2 multiple-choice key

| Q   | Answer   | Domain | Why                                                                        |
| --- | -------- | ------ | -------------------------------------------------------------------------- |
| 1   | **B**    | 1.0    | A guard is a physical control.                                             |
| 2   | **B, C** | 4.0    | Each pair mixes two factor types. A and D use one factor type twice.       |
| 3   | **A**    | 4.0    | Removing the message stops more users opening it, so it limits the spread. |
