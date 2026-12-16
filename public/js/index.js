// Tree: [id, title, text, [terms], children?]
// TODO: move to package data file
const Tree = [
  [
    "start",
    "How to use this manual",
    "Cybersecurity is broad, so learn it in layers: foundations first (how computers and networks work, and what security aims to protect), then the technical specialties, then practice. Pick the tree branch matching your goal. Attackers lean on branches 5 and 6, defenders on 7 and 8, and everyone needs 1 to 4. Branches 9 to 11 cover governance, AI and emerging technology, and practice. The coverage map on the next page shows how the tree lines up with Security+, CISSP, CyBOK, NIST CSF and NICE. Read each topic, then do something hands-on with it: a lab, a CTF challenge or a small script. Mark topics done with the button below each reading.",
    ["roadmap", "hands-on", "labs"],
  ],
  [
    "map",
    "Coverage map: this tree against the standards",
    "Use this page to check what you have covered. CompTIA Security+ SY0-701: general concepts (branches 1, 3, 4), threats and vulnerabilities (1, 5, 6), architecture (2, 8), operations (7), program management (9). CISSP: risk and governance (1, 9), asset security (1), architecture and engineering (1, 3), network (2), identity (4), assessment and testing (6, 9), operations (7), software development (5). NIST CSF 2.0: Govern (9), Identify (1, 9), Protect (3, 4, 8), Detect, Respond and Recover (7). CyBOK areas such as human factors, law, hardware and cyber-physical systems appear in 1, 2 and 9. NICE work roles are explored in branch 11.",
    ["Security+", "CISSP", "CyBOK", "NIST CSF 2.0", "NICE"],
  ],
  [
    "ahead",
    "Future watch: dated changes to 2035",
    "Check these dates against official sources, then plan study and work around them.<br>15 March 2026 (done): public TLS certificates capped at 200 days.<br>11 September 2026 (done): EU Cyber Resilience Act reporting duties begin.<br>27 October 2026 (done): NIST IR 8547 finalised.<br>1 December 2026 (done): OSCP+ scaled scoring.<br>15 March 2027: 100-day TLS certificates.<br>11 June 2027: SY0-701 retires in English (vendor-reported).<br>11 December 2027: Cyber Resilience Act applies in full.<br>15 March 2029: 47-day TLS certificates.<br>31 December 2030: US federal high-impact systems need post-quantum key establishment, and RSA and ECC are deprecated after 2030.<br>31 December 2031: federal post-quantum signatures.<br>2035: RSA and ECC disallowed in NIST standards.<br><br>Every topic page also has a looking-ahead note. Notes marked Dated come from sources checked in December 2026. Notes marked Trend are directional judgements, not confirmed dates.",
    ["IR 8547", "CRA", "47-day certificates", "ACME"],
  ],
  [
    "track",
    "Progress tracker",
    "Your ratings, graphs and status for every topic. Data is stored in this browser only, so export a backup file to keep it or move it to another device.",
    [],
  ],
  [
    "deps",
    "Dependency map",
    "What to learn before what. Each arrow runs from a prerequisite to the topic it unlocks.",
    [],
  ],
  [
    "notes",
    "My notes",
    "Everything you have written, collected in one place.",
    [],
  ],
  [
    "found",
    "1. Foundations",
    "The shared vocabulary and mental models behind every other branch.",
    [],
    [
      [
        "cia",
        "The CIA triad and security principles",
        "Confidentiality means only authorised parties read data, integrity means data is not altered undetected, and availability means systems work when needed. Around these sit principles: least privilege (grant the minimum access), defense in depth (layered controls so one failure is not fatal), fail-safe defaults, separation of duties, and zero trust (never trust by network location alone).",
        [
          "CIA",
          "least privilege",
          "defense in depth",
          "zero trust",
          "non-repudiation",
        ],
      ],
      [
        "risk",
        "Threats, vulnerabilities and risk",
        "A vulnerability is a weakness, a threat is something that can exploit it, and risk is the likelihood and impact of that happening. Teams treat risk by mitigating, transferring (insurance), avoiding or accepting it. Threat actors range from opportunistic criminals and hacktivists to insiders and state-backed groups, each with different skill, motive and persistence.",
        [
          "threat actor",
          "attack surface",
          "likelihood x impact",
          "APT",
          "insider threat",
        ],
      ],
      [
        "controls",
        "Types of security controls",
        "Controls are preventive (firewalls, MFA), detective (logging, IDS), corrective (backups, patching) and deterrent. They are also grouped as technical, administrative (policies, training) and physical (locks, cameras). Good programs mix all three kinds, because people and process fail as often as technology does.",
        ["preventive", "detective", "corrective", "compensating"],
      ],
      [
        "social",
        "Social engineering and the human factor",
        "Most breaches involve a person. Phishing, spear phishing, vishing, pretexting, baiting and business email compromise exploit trust and urgency rather than software bugs. Defenses are awareness training, verification procedures for payments and password resets, phishing-resistant authentication and easy ways to report suspicious messages.",
        ["phishing", "pretexting", "BEC", "tailgating"],
      ],
      [
        "data",
        "Data classification and asset lifecycle",
        "Protect data according to its value. Classify it (public, internal, confidential, restricted), keep an inventory of assets and owners, and handle data through its lifecycle: create, store, use, share, archive and destroy. Data loss prevention, encryption, tokenisation and secure disposal are the usual controls.",
        [
          "classification",
          "DLP",
          "tokenisation",
          "data lifecycle",
          "retention",
        ],
      ],
      [
        "models",
        "Security models and zero trust architecture",
        "Formal models explain access rules: Bell-LaPadula protects confidentiality (no read up, no write down), Biba protects integrity, and Clark-Wilson enforces integrity through controlled transactions. Modern architecture adds zero trust: verify every request, assume breach, segment tightly and treat identity and device health as the new perimeter.",
        [
          "Bell-LaPadula",
          "Biba",
          "Clark-Wilson",
          "zero trust",
          "microsegmentation",
        ],
      ],
      [
        "phys",
        "Physical and environmental security",
        "Digital controls fail if someone can walk up to the server. Layer fences, badges, locks, cameras and visitor logs, protect equipment from fire, power loss and heat, and dispose of media securely. Offices and data centres both need controls, as do lost laptops and phones.",
        ["badge access", "mantrap", "environmental controls", "device loss"],
      ],
    ],
  ],
  [
    "sys",
    "2. Networking and Systems",
    "You cannot defend or attack what you do not understand. Spend real time here.",
    [],
    [
      [
        "net",
        "Networking fundamentals (OSI and TCP/IP)",
        "The OSI model describes seven layers, from physical to application, and TCP/IP collapses them into four. Learn IP addressing and subnetting, MAC addresses and ARP, routing, NAT, the TCP three-way handshake and UDP. Use Wireshark to look at real packets: seeing a handshake or an ARP request makes every later topic concrete.",
        ["OSI", "TCP", "UDP", "subnetting", "ARP", "NAT", "Wireshark"],
      ],
      [
        "proto",
        "Core protocols: DNS, HTTP, TLS, SMTP",
        "DNS maps names to addresses and is abused for spoofing and tunnelling. HTTP carries the web, with methods, headers, cookies and status codes you must read fluently. TLS wraps protocols in encryption and authentication. SMTP with SPF, DKIM and DMARC governs email and its spoofing defences.",
        ["DNS", "HTTP", "cookies", "TLS", "SPF", "DKIM", "DMARC"],
      ],
      [
        "linux",
        "Linux and the command line",
        "Most servers, cloud workloads and security tools run on Linux. Learn the filesystem layout, users, groups and permissions (chmod, setuid), processes, services (systemd), package managers, cron, SSH and shell scripting. Fluency with grep, awk, find and pipes pays off in both investigations and exploitation.",
        ["permissions", "setuid", "systemd", "SSH", "bash"],
      ],
      [
        "win",
        "Windows and Active Directory",
        "Enterprises run on Windows and Active Directory. Learn the registry, services, event logs, NTFS permissions and PowerShell. For AD, understand domains, users and groups, Group Policy, Kerberos and NTLM authentication. Many real-world intrusions are AD attacks, such as Kerberoasting and pass-the-hash, so defenders must know them too.",
        [
          "registry",
          "PowerShell",
          "Kerberos",
          "NTLM",
          "Group Policy",
          "Kerberoasting",
        ],
      ],
      [
        "prog",
        "Programming and scripting",
        "Python is the usual glue language for automation, parsing logs and writing tools. Learn some C to understand memory and why memory-corruption bugs exist, plus JavaScript and SQL because the web depends on them. You need to read code far more often than write large programs.",
        ["Python", "C", "SQL", "JavaScript", "regex"],
      ],
      [
        "os",
        "Operating system, virtualisation and hardware security",
        "Operating systems isolate processes with privilege rings, memory protection and access control. Hypervisors isolate virtual machines, and escapes are serious bugs. Below the OS, secure boot, TPMs and hardware roots of trust protect firmware, while side-channel attacks such as Spectre show that hardware itself can leak secrets.",
        ["hypervisor", "secure boot", "TPM", "firmware", "side channel"],
      ],
      [
        "iot",
        "Wireless, IoT and OT/ICS security",
        "Wi-Fi should use WPA3 or WPA2-Enterprise, and Bluetooth, RFID and cellular have their own weaknesses. IoT devices often ship with default credentials and no updates. Industrial control systems put safety and availability first, run older protocols such as Modbus, and need segmentation and careful, passive monitoring.",
        ["WPA3", "IoT", "SCADA", "Modbus", "Purdue model"],
      ],
    ],
  ],
  [
    "crypto",
    "3. Cryptography",
    "Cryptography provides confidentiality, integrity and authentication. Use it, do not invent it.",
    [],
    [
      [
        "sym",
        "Symmetric encryption",
        "One shared key encrypts and decrypts. AES is the standard block cipher, used in modes such as GCM that also authenticate the data. ECB mode leaks patterns and must be avoided, and reusing a nonce can destroy security. Symmetric crypto is fast, so it protects bulk data, but sharing the key is the hard part.",
        ["AES", "block cipher", "GCM", "nonce", "ChaCha20"],
      ],
      [
        "asym",
        "Asymmetric encryption and signatures",
        "Key pairs separate a public key from a private key. RSA and elliptic-curve schemes handle key exchange (Diffie-Hellman) and digital signatures, which give authenticity and non-repudiation. They are slow, so real protocols use them to agree on a symmetric key. Quantum computers threaten today's schemes, hence post-quantum standards.",
        ["RSA", "ECC", "Diffie-Hellman", "signature", "post-quantum"],
      ],
      [
        "hash",
        "Hashing, MACs and password storage",
        "A hash function maps data to a fixed digest and is one-way and collision resistant: use SHA-2 or SHA-3, never MD5 or SHA-1 for security. A MAC or HMAC adds a secret key for integrity. Store passwords with slow, salted algorithms such as Argon2, bcrypt or scrypt, never with a plain fast hash.",
        ["SHA-256", "HMAC", "salt", "Argon2", "bcrypt", "rainbow table"],
      ],
      [
        "pki",
        "PKI, certificates and TLS",
        "A certificate binds a public key to an identity and is signed by a certificate authority. Browsers trust a set of root CAs, and chains of trust link site certificates to them. TLS 1.3 negotiates keys, authenticates the server and encrypts traffic. Know revocation, certificate transparency and what breaks when certificates expire.",
        ["X.509", "CA", "chain of trust", "TLS 1.3", "HSTS"],
      ],
    ],
  ],
  [
    "iam",
    "4. Identity and Access",
    "Attackers log in more often than they break in, so identity is the new perimeter.",
    [],
    [
      [
        "authn",
        "Authentication and MFA",
        "Authentication proves who you are with something you know, have or are. Passwords are weak alone, so use multi-factor authentication. SMS codes are phishable, authenticator apps are better, and FIDO2 passkeys and hardware keys resist phishing by binding to the real site. Learn credential stuffing, password spraying and session hijacking.",
        ["MFA", "passkeys", "FIDO2", "credential stuffing", "session"],
      ],
      [
        "authz",
        "Authorization models",
        "Authorization decides what an authenticated identity may do. Models include discretionary (owner decides), mandatory (policy decides), role-based (RBAC) and attribute-based (ABAC). Broken access control is the top web risk, so test that every request checks permissions on the server, not just in the interface.",
        ["RBAC", "ABAC", "DAC", "MAC", "IDOR"],
      ],
      [
        "fed",
        "SSO, OAuth, OIDC and SAML",
        "Federation lets one identity provider vouch for you elsewhere. SAML is common in enterprises, OAuth 2.0 delegates access with tokens, and OpenID Connect adds login on top of OAuth. Learn tokens (JWT), scopes, redirect URI validation and the classic mistakes: accepting unsigned tokens, open redirects and missing state parameters.",
        ["SAML", "OAuth 2.0", "OIDC", "JWT", "PKCE"],
      ],
      [
        "pam",
        "Privileged access and lifecycle",
        "Administrator and service accounts are the prize. Use privileged access management, just-in-time elevation, vaulted secrets, separate admin accounts and regular access reviews. Handle joiners, movers and leavers promptly, since stale accounts are a common way in.",
        ["PAM", "service account", "JIT access", "secrets management"],
      ],
    ],
  ],
  [
    "app",
    "5. Application Security",
    "Most data is exposed through software flaws. Learn how bugs arise and how to prevent them.",
    [],
    [
      [
        "owasp",
        "The OWASP Top 10",
        "OWASP ranks the most critical web application risks, and the 2025 edition replaced the 2021 list. Broken access control stays first and now absorbs SSRF. Software supply chain failures replace vulnerable and outdated components, mishandling of exceptional conditions is new, and injection has dropped out of the top three. Misconfiguration, cryptographic failures, insecure design, authentication, integrity and logging and alerting failures remain. OWASP calls the list a starting point, not a compliance checklist, so use it as a curriculum and practise each class in a deliberately vulnerable app.",
        [
          "OWASP Top 10:2025",
          "misconfiguration",
          "SSRF",
          "supply chain failures",
          "exceptional conditions",
        ],
      ],
      [
        "inj",
        "Injection and XSS",
        "Injection happens when untrusted input is interpreted as code. SQL injection is prevented with parameterised queries, never string concatenation. Cross-site scripting runs attacker script in a victim's browser and is prevented by contextual output encoding and a content security policy. CSRF abuses a logged-in session and is blocked with tokens and SameSite cookies.",
        ["SQLi", "XSS", "CSRF", "parameterised query", "CSP"],
      ],
      [
        "sdlc",
        "Secure development lifecycle",
        "Build security in rather than bolting it on: threat modelling (for example STRIDE), secure coding standards, code review, static and dynamic testing, dependency scanning and software bills of materials. Supply-chain attacks target libraries and build systems, so pin and verify dependencies.",
        ["STRIDE", "SAST", "DAST", "SBOM", "supply chain"],
      ],
      [
        "api",
        "API and mobile security",
        "APIs expose object IDs and business logic directly. Test for broken object-level authorization, excessive data exposure, missing rate limits and weak token handling. For mobile apps, check insecure local storage, certificate pinning, exported components and hard-coded secrets.",
        ["REST", "GraphQL", "BOLA", "rate limiting", "pinning"],
      ],
      [
        "mem",
        "Memory corruption and reverse engineering",
        "In languages like C, buffer overflows and use-after-free bugs let attackers overwrite control data. Mitigations include stack canaries, ASLR, DEP and memory-safe languages. Reverse engineering with Ghidra or a debugger teaches how binaries behave. This is a deep specialty, so approach it after the basics.",
        ["buffer overflow", "ASLR", "ROP", "Ghidra", "assembly"],
      ],
    ],
  ],
  [
    "off",
    "6. Offensive Security",
    "Thinking like an attacker, with written authorisation, shows defenders where they are weak.",
    [],
    [
      [
        "rules",
        "Ethics, law and rules of engagement",
        "Only test systems you own or have written permission to test. A scope document defines targets, methods and times. Unauthorised access is a crime in nearly every jurisdiction regardless of intent. Learn responsible disclosure and bug bounty programme rules before you point a tool at anything.",
        ["scope", "authorisation", "disclosure", "bug bounty"],
      ],
      [
        "recon",
        "Reconnaissance and scanning",
        "Passive recon gathers public information (DNS, certificates, search engines, leaked data) without touching the target. Active recon scans with tools such as Nmap to find hosts, open ports and service versions. The quality of enumeration largely decides how well the rest of an engagement goes.",
        ["OSINT", "Nmap", "enumeration", "subdomains"],
      ],
      [
        "exploit",
        "Vulnerability assessment and exploitation",
        "Scanners like Nessus or OpenVAS find known weaknesses, tracked as CVEs and scored with CVSS. Exploitation turns a weakness into access, with frameworks such as Metasploit helping. Validate findings by hand, since scanners produce false positives, and rank them by real business impact.",
        ["CVE", "CVSS", "Metasploit", "exploit", "false positive"],
      ],
      [
        "post",
        "Privilege escalation and lateral movement",
        "After initial access an attacker raises privileges (misconfigured services, weak permissions, kernel bugs), harvests credentials and moves between systems toward the objective. Understanding this chain explains why segmentation, patching and credential hygiene matter.",
        ["privesc", "lateral movement", "persistence", "pivoting"],
      ],
      [
        "web",
        "Web and network penetration testing",
        "A web test maps the application, then probes authentication, access control, input handling and business logic with an intercepting proxy such as Burp Suite. A network test covers services, weak configurations and Active Directory. Finish with a report: clear findings, evidence, risk rating and fix guidance. The report is the real product.",
        ["Burp Suite", "pentest report", "red team", "purple team"],
      ],
    ],
  ],
  [
    "def",
    "7. Defensive Security",
    "Defenders must detect, understand and contain attacks, usually under time pressure.",
    [],
    [
      [
        "log",
        "Logging, monitoring and SIEM",
        "You can only detect what you record. Collect endpoint, authentication, network, cloud and application logs centrally in a SIEM, normalise them and write alerts. Tune ruthlessly: an alert nobody trusts is worse than none. Synchronised clocks and sufficient retention are basic but often missed.",
        ["SIEM", "syslog", "Sysmon", "alert fatigue", "retention"],
      ],
      [
        "att",
        "MITRE ATT&CK and detection engineering",
        "ATT&CK catalogues attacker tactics and techniques across Enterprise, Mobile and ICS matrices. Version 20 (October 2026) is current, and Enterprise has 15 tactics because v19 split Defense Evasion into Stealth and Defense Impairment, so older diagrams are out of date. Recent releases also add AI-related techniques. Use it to map what you can and cannot detect. Detection engineering writes tested, versioned rules (for example Sigma) aimed at behaviours rather than easily changed indicators.",
        ["ATT&CK", "TTP", "Sigma", "YARA", "IOC"],
      ],
      [
        "ir",
        "Incident response",
        "The classic cycle is preparation, detection and analysis, containment, eradication, recovery and lessons learned. Have a plan, defined roles, contact lists and practised playbooks before the incident. Preserve evidence, communicate carefully, and finish with a blameless review that produces concrete fixes.",
        ["playbook", "containment", "eradication", "post-mortem", "tabletop"],
      ],
      [
        "for",
        "Digital forensics",
        "Forensics recovers and interprets evidence while keeping it admissible. Maintain chain of custody, work on forensic images, and hash evidence to prove it is unchanged. Study disk, memory and network artefacts, timelines and log analysis, using tools such as Autopsy and Volatility.",
        ["chain of custody", "disk image", "memory forensics", "timeline"],
      ],
      [
        "mal",
        "Malware analysis and threat intelligence",
        "Static analysis inspects a sample without running it, and dynamic analysis runs it in an isolated sandbox. Learn the families: ransomware, trojans, loaders, infostealers. Threat intelligence turns observations into usable context about adversaries, tooling and indicators that guide detection and priorities.",
        ["sandbox", "ransomware", "C2", "threat intel", "IOC"],
      ],
      [
        "harden",
        "Hardening, patching and endpoint defense",
        "Reduce attack surface with secure baselines (CIS Benchmarks), disabled unused services, timely patching, application allow-listing and EDR on endpoints. Back up offline and test restores, since backups are the best answer to ransomware. Network controls include segmentation, firewalls, IDS/IPS and DNS filtering.",
        ["CIS Benchmarks", "EDR", "firewall", "IDS", "segmentation"],
      ],
      [
        "vuln",
        "Vulnerability management and automation",
        "Run it as a cycle: discover assets, scan, prioritise by exploitability and business impact (CVSS plus context such as known exploitation), remediate, then verify. Automate repeatable work with SOAR playbooks and infrastructure as code, but keep humans in the loop for decisions with real impact.",
        ["CVSS", "KEV", "SOAR", "patch SLA", "remediation"],
      ],
      [
        "ransom",
        "Ransomware and extortion",
        "Ransomware crews typically get in through phishing, exposed services or stolen credentials, move laterally, steal data and then encrypt. Defences are patching internet-facing systems, MFA, segmentation, EDR, tested offline backups and a rehearsed response plan. Decide your payment policy before an incident, with legal advice.",
        [
          "double extortion",
          "initial access broker",
          "offline backup",
          "negotiation",
        ],
      ],
    ],
  ],
  [
    "cloud",
    "8. Cloud and Modern Infrastructure",
    "Infrastructure is now code and APIs, which changes both risk and tooling.",
    [],
    [
      [
        "shared",
        "Cloud fundamentals and shared responsibility",
        "The provider secures the underlying platform and you secure what you put on it, with the split depending on IaaS, PaaS or SaaS. Most cloud breaches come from customer misconfiguration: public storage buckets, exposed keys and over-broad roles. Learn the basics of one major provider thoroughly.",
        ["IaaS", "PaaS", "SaaS", "shared responsibility", "CSPM"],
      ],
      [
        "cloudiam",
        "Cloud identity and secrets",
        "Cloud IAM policies decide who can do what to which resource. Apply least privilege, prefer short-lived credentials over long-lived keys, enable audit logging, and never commit secrets to repositories. Learn how attackers abuse metadata services and over-privileged roles.",
        ["IAM policy", "access keys", "metadata service", "KMS"],
      ],
      [
        "cont",
        "Containers, Kubernetes and DevSecOps",
        "Containers share a kernel, so isolation is weaker than a virtual machine. Scan images, run as non-root, restrict capabilities and secure the Kubernetes API, RBAC and network policies. Integrate security checks into CI/CD pipelines, and treat infrastructure-as-code files as something to scan and review.",
        ["Docker", "Kubernetes", "IaC", "CI/CD", "image scanning"],
      ],
    ],
  ],
  [
    "grc",
    "9. Governance, Risk and Compliance",
    "Security succeeds when it is aligned with the organisation, its laws and its risk appetite.",
    [],
    [
      [
        "fw",
        "Frameworks and standards",
        "Frameworks give structure: NIST CSF 2.0 organises work into six functions: govern, identify, protect, detect, respond and recover, with Govern setting strategy, roles, policy and supply-chain risk. ISO 27001:2022 defines a certifiable management system, and its Annex A lists 93 controls in four themes (organizational, people, physical, technological). The CIS Controls v8.1 give 18 prioritised controls in three implementation groups, with IG1 as basic hygiene. PCI DSS v4.0.1 covers payment card data, and its newer requirements have been mandatory since 31 March 2025. Pick one framework as a backbone and map the others to it.",
        [
          "NIST CSF 2.0",
          "Govern",
          "ISO 27001:2022",
          "Annex A",
          "CIS Controls v8.1",
          "IG1",
          "PCI DSS 4.0.1",
          "SOC 2",
        ],
      ],
      [
        "rm",
        "Risk management and policy",
        "Run a repeatable cycle: identify assets, assess risks, choose treatments, monitor. Write policies, standards and procedures that people can actually follow, and measure with metrics leadership understands. Vendor and third-party risk deserve their own process.",
        ["risk register", "policy", "audit", "third-party risk"],
      ],
      [
        "priv",
        "Privacy and legal requirements",
        "Privacy law such as the GDPR in Europe sets rules for personal data: lawful basis, minimisation, data subject rights and breach notification within tight deadlines. Learn data classification, retention and how security and privacy overlap. Consult legal counsel for actual obligations.",
        ["GDPR", "PII", "data minimisation", "breach notification"],
      ],
      [
        "bcp",
        "Business continuity and disaster recovery",
        "Plan for failures of any kind. A business impact analysis identifies critical processes, recovery time and recovery point objectives set targets, and backups, redundancy and tested recovery plans meet them. Exercises reveal gaps that documents hide.",
        ["BIA", "RTO", "RPO", "DR plan"],
      ],
      [
        "assess",
        "Security assessment, testing and audit",
        "Assessments check whether controls actually work. Combine vulnerability scans, penetration tests, red-team exercises, configuration audits and control testing against a framework. Internal audits find gaps early, and external audits such as SOC 2 reports or ISO certification give outside assurance. Track every finding to closure.",
        [
          "audit",
          "control testing",
          "gap analysis",
          "SOC 2 report",
          "remediation tracking",
        ],
      ],
    ],
  ],
  [
    "ai",
    "10. AI and Emerging Technology",
    "Machine learning changes both the attack surface and the toolbox.",
    [],
    [
      [
        "llm",
        "Securing LLM and AI applications",
        "Language-model apps add new risks. Prompt injection, where untrusted text steers the model, tops OWASP’s separate LLM risk list. Others include sensitive information disclosure, supply-chain weaknesses and excessive agent permissions. Treat model output as untrusted, restrict tools and data access, filter inputs and outputs, and log actions. NIST has also drafted a cyber AI profile for CSF 2.0.",
        [
          "prompt injection",
          "OWASP LLM Top 10",
          "agent permissions",
          "data poisoning",
          "NIST AI RMF",
        ],
      ],
      [
        "aiuse",
        "AI for attack and defence",
        "Attackers use AI for convincing phishing, deepfake voice and faster reconnaissance. Defenders use it for triage, anomaly detection and drafting detections. Validate AI output, protect the data you feed into tools, and keep humans accountable for decisions.",
        ["deepfake", "AI triage", "anomaly detection", "hallucination"],
      ],
      [
        "pqc",
        "Post-quantum cryptography",
        "A large quantum computer could break RSA and elliptic-curve cryptography, and adversaries can record traffic today to decrypt later. NIST has standardised ML-KEM for key exchange and ML-DSA and SLH-DSA for signatures. Start with a cryptographic inventory and plan for crypto-agility.",
        ["ML-KEM", "ML-DSA", "harvest now decrypt later", "crypto-agility"],
      ],
    ],
  ],
  [
    "prac",
    "11. Practice and Career",
    "Skill comes from doing. Build a routine of labs and projects.",
    [],
    [
      [
        "lab",
        "Build a home lab and practice platforms",
        "Run virtual machines for a small network with a vulnerable target, a Linux box, a Windows domain and a SIEM. Practise on legal platforms: TryHackMe, Hack The Box, OverTheWire, PortSwigger Web Security Academy and picoCTF. Keep notes of every technique, since writing them up cements learning.",
        ["VirtualBox", "CTF", "TryHackMe", "PortSwigger Academy"],
      ],
      [
        "cert",
        "Certifications and learning paths",
        "Certifications structure study and open doors. Common entry points are CompTIA Security+ and Network+. Check the exam version first: one vendor source reports that SY0-801 launched on 17 November 2026 and that SY0-701 retires in English on 11 June 2027. CISSP has eight domains (outline refreshed April 2024) and suits experienced practitioners, as does CISM for management. For hands-on work, OffSec PEN-200 leads to OSCP+, a proctored practical exam of nearly 24 hours plus a report, scored with a scaled method from 1 December 2026. SANS and GIAC offer SEC401 (GSEC) for essentials, SEC504 (GCIH) for incident handling and SEC560 (GPEN) for penetration testing. Choose by the role you want, not by prestige.",
        [
          "Security+",
          "SY0-801",
          "OSCP+",
          "PEN-200",
          "CISSP",
          "CISM",
          "GSEC",
          "GCIH",
        ],
      ],
      [
        "roles",
        "Roles and specialisations",
        "Common paths include SOC analyst, incident responder, penetration tester, security engineer, cloud security engineer, application security engineer, threat hunter, forensic analyst and GRC analyst. Try several branches of this tree early, then specialise while staying broadly literate. The NICE Framework (components v2.2.0) groups cybersecurity work into five categories and 42 work roles, including OT cybersecurity engineering and supply chain risk management, and is a good way to explore roles.",
        ["SOC", "blue team", "red team", "AppSec"],
      ],
    ],
  ],
];

// Future Changes Notes
// TODO: move  to package data file
const FUT = {
  cia: "Trend: resilience (recovering fast) and safety are joining the triad as explicit goals, especially for OT and regulated products.",
  social:
    "Trend: AI voice and video fakes make agreed verification steps (call-backs, code words) more reliable than spotting fakes by eye.",
  data: "Trend: you cannot plan AI governance or post-quantum migration without knowing where long-lived sensitive data sits, so inventories come first.",
  models:
    "Trend: zero trust is moving from diagrams into procurement requirements, centred on identity and device health.",
  net: "Trend: encrypted DNS and QUIC reduce what network sensors see, so endpoint and identity telemetry matter more.",
  proto:
    "Dated: public TLS certificates are shrinking to 200 days (since 15 March 2026), 100 days (15 March 2027) and 47 days (15 March 2029). Learn ACME automation.",
  linux:
    "Trend: memory-safe code (Rust) is entering kernels and system tools, and eBPF-based security tooling is growing.",
  win: "Trend: legacy protocols such as NTLM are being phased out. Learn Kerberos hardening and cloud identity alongside on-premises AD.",
  prog: "Trend: AI assistants now write much code, so reviewing generated code and spotting invented package names becomes a core skill.",
  os: "Trend: confidential computing and hardware attestation move sensitive workloads outside the provider’s trust boundary.",
  iot: "Dated: the EU Cyber Resilience Act covers connected products. Reporting duties began 11 September 2026 and full requirements apply from 11 December 2027.",
  sym: "Trend: symmetric ciphers are expected to survive quantum computers with adequate key sizes, so migration pressure falls on public-key cryptography.",
  asym: "Dated: NIST IR 8547 (final, 27 October 2026) deprecates RSA, ECDSA, EdDSA, DH and ECDH after 2030 and disallows them after 2035.",
  hash: "Trend: passkeys reduce reliance on passwords, but legacy systems will store password hashes for years, so Argon2 knowledge stays useful.",
  pki: "Dated: certificate lifetimes fall to 100 days on 15 March 2027 and 47 days on 15 March 2029, with domain validation reuse cut to 10 days. Automation is effectively mandatory.",
  authn:
    "Trend: passkeys and phishing-resistant MFA are becoming the default, so attackers shift to session theft and help-desk social engineering.",
  authz:
    "Trend: authorization is moving into central policy engines with fine-grained rules, driven by APIs and AI agents.",
  fed: "Trend: tokens delegated to AI agents and other non-human clients are a growing risk. Learn short-lived scopes and token binding.",
  pam: "Trend: non-human identities (service accounts, API keys, agent credentials) now outnumber people, and PAM is expanding to cover them.",
  owasp:
    "Dated: OWASP released a Top 10 for Agentic Applications on 9 December 2025, introducing least agency. The web list is updated roughly every four years.",
  inj: "Trend: prompt injection is injection for AI apps. The old rule still applies: keep untrusted data apart from instructions.",
  sdlc: "Dated: under the EU Cyber Resilience Act, secure-by-design and vulnerability-handling duties apply in full from 11 December 2027.",
  api: "Trend: agents call APIs at machine speed, so rate limits, scoped tokens and per-action authorization matter more.",
  mem: "Trend: pressure to use memory-safe languages for new code should reduce classic overflows while logic and supply-chain bugs gain share.",
  rules:
    "Dated: from 11 September 2026 EU manufacturers must report actively exploited vulnerabilities (24-hour early warning, 72-hour notification), which formalises disclosure.",
  exploit:
    "Dated: since April 2026 NIST enriches only the highest-risk CVEs in the NVD, so do not rely on NVD scores alone. Cross-check vendor advisories and exploitation data.",
  post: "Trend: identity-based attacks (token theft, cloud role abuse) are replacing malware-heavy lateral movement.",
  web: "Trend: AI-assisted and agentic testing tools are arriving, so human value shifts to business logic testing and clear reporting.",
  log: "Trend: rising log costs push teams toward security data lakes and detection as code, with AI summarising alerts.",
  att: "Dated: ATT&CK v20 (13 October 2026) is current. MITRE ships major releases each April and October, so re-check your mappings twice a year.",
  ir: "Dated: the CRA 24-hour and 72-hour clocks, alongside NIS2 and GDPR, mean response plans need a regulatory notification step. One report does not satisfy the others.",
  for: "Trend: cloud, SaaS and identity logs are replacing disks as primary evidence, so collection must be planned before an incident.",
  mal: "Trend: AI-assisted malware and phishing kits are spreading, and ATT&CK now catalogues AI-related techniques.",
  vuln: "Dated: NVD enrichment is now risk-based and CVE funding has relied on short contract extensions. Use several sources (vendor advisories, CISA KEV, the EU vulnerability database).",
  ransom:
    "Trend: data-theft-only extortion is growing, so backups alone no longer solve the problem.",
  cloudiam:
    "Trend: workload identity federation is replacing long-lived access keys.",
  cont: "Trend: signed images, build attestations and SBOMs are becoming procurement requirements.",
  fw: "Dated: NIST has drafted an AI profile for CSF 2.0. Watch for the final version.",
  priv: "Dated: CRA, NIS2, GDPR and DORA can all apply to one event, and a CRA report does not automatically satisfy the others.",
  bcp: "Trend: EU resilience rules stress tested recovery and mapping of cloud and supplier dependencies.",
  assess:
    "Trend: continuous control monitoring and automated evidence collection are replacing point-in-time audits.",
  llm: "Dated: OWASP’s agentic list (December 2025) targets agents that plan and act. Apply least agency: give agents the minimum autonomy and tool access needed.",
  aiuse:
    "Trend: autonomous SOC agents and AI-driven attacks speed up both sides, so human accountability and validation stay essential.",
  pqc: "Dated: US federal high-impact systems must adopt post-quantum key establishment by 31 December 2030 and signatures by 31 December 2031. One source says NIST signalled a more aggressive timeline on 3 December 2026, so watch its announcements.",
  cert: "Dated: one vendor source says SY0-701 retires in English on 11 June 2027, and OSCP+ scaled scoring began 1 December 2026. Re-check exam versions before booking.",
  roles:
    "Trend: NICE v2.2.0 added OT cybersecurity engineering and supply chain risk roles. Detection engineering and AI security are growing specialisms.",
};

// Wrapper for querySelector
const querySelect = (s) => document.querySelector(s),
  A = querySelect("#a");
  
let doneReading = {}, // Likely contains data about completed learning
  flat = [], // Likely just contains all treeItems as a flat array without depth
  byId = {},
  parent = {}; // Holds parent list during recursive enumeration

// On page rendering loads data from localStorage
try {
  doneReading = JSON.parse(localStorage.getItem("csdone") || "{}");
} catch (e) {}

// Saves data to localStorage
function save() {
  try {
    localStorage.setItem("csdone", JSON.stringify(doneReading));
  } catch (e) {}
}

// On page render runs following
(
  // treeListRecursor takes Tree and Children Tree
  // p - parent tree list
  // l - tree [item] list
  function treeListRecursor(list, parentList) 
  {
    list.forEach((treeItem) => { // For n in T
      byId[treeItem[0]] = treeItem;
      parent[treeItem[0]] = parentList;
      flat.push(treeItem);
      if (treeItem[4]) treeListRecursor(treeItem[4], treeItem[0]); // Recurses if children
    });
  })
(Tree, null); // Feeds Tree,null to treeListRecursor at page render

// Default starter sections, not part of the guide pkg
const SP = ["start", "map", "ahead", "track", "deps", "notes"];

const leaves = flat.filter(
  // Filters out tree items with depth (has children in element 3)
  (n) => !n[4] && !SP.includes(n[0]) // Also filters for items that arent in the SP-sections
  );

// Builds the tree in the sidebar
function buildSidebarTree(treeList) {
  return treeList
    .map((n) => {
      const k = n[4];
      return `<li data-id="${n[0]}"${k ? ' class="closed"' : ""}><div class="row${k ? " dom" : ""}" tabindex="0" role="treeitem" data-id="${n[0]}"><span class="tg">${k ? "▸" : "•"}</span><span>${n[1]}</span><span class="ck"></span></div>${k ? '<ul class="t">' + buildSidebarTree(k) + "</ul>" : ""}</li>`;
    })
    .join("");// Returns listElement(s) joined by ""
}

// On page render, loads and renders sidebar tree structure
querySelect("#tree").innerHTML = buildSidebarTree(Tree);

// Likely marks row in tree sidebar
function mark() {
  // Gets all rows from tree list
  document.querySelectorAll(".row").forEach((row) => {
    const id = row.dataset.id,
      treeListItem = byId[id]; // byid used to get tree list items by id
    let markCharacter = ""; // mark?
    
    // If depth
    if (treeListItem[4]) {
      const ls = leaves.filter((x) => x[0] !== id && isUnder(x[0], id));
      const d = ls.filter((x) => doneReading[x[0]]).length;
      markCharacter = d + "/" + ls.length;
    } 
    else if (!SP.includes(id)) markCharacter = (doneReading[id] ? "✓ " : "") + "●";
    
    const k = row.querySelector(".ck");
    k.textContent = markCharacter;
    k.style.color = !treeListItem[4] && !SP.includes(id) ? COL[stat(id)] : "";
  });
  const p = leaves.filter((x) => doneReading[x[0]]).length;
  querySelect("#prog i").style.width = (100 * p) / leaves.length + "%";
}

// Unknown utility function
function isUnder(id, anc) {
  for (let parentId = parent[id]; parentId; parentId = parent[parentId]) if (parentId === anc) return true;
  return false;
}

function show(id) {
  const n = byId[id] || byId.start;
  id = n[0];
  document.querySelectorAll(".row.on").forEach((r) => r.classList.remove("on"));
  const r = document.querySelector(`.row[data-id="${id}"]`);
  r.classList.add("on");
  for (let p = parent[id]; p; p = parent[p])
    document.querySelector(`li[data-id="${p}"]`).classList.remove("closed");
  const trail = [];
  for (let p = parent[id]; p; p = parent[p]) trail.unshift(byId[p][1]);
  let h = `<div class="crumb">${trail.join(" / ") || "Start"}</div><h2>${n[1]}</h2><p>${n[2]}</p>${PG[id] ? PG[id]() : ""}`;
  if (n[3] && n[3].length)
    h += `<h3>Key terms to look up</h3><div class="terms">${n[3].map((t) => `<span>${t}</span>`).join("")}</div>`;
  if (FUT[id])
    h += `<aside class="ahead"><b>Looking ahead</b><p>${FUT[id]}</p></aside>`;
  if (n[4])
    h += `<h3>In this branch</h3><ul class="kids">${n[4].map((k) => `<li><a data-go="${k[0]}">${k[1]}</a></li>`).join("")}</ul>`;
  if (!n[4] && !SP.includes(id)) h += panel(id);
  h += `<p style="color:var(--mute);font-size:.85rem;margin-top:30px">Last reviewed December 2026. Standards change often, so confirm current versions with the official source.</p>`;
  const i = flat.indexOf(n),
    pv = flat[i - 1],
    nx = flat[i + 1];
  h += `<div class="bar">${!n[4] && !SP.includes(id) ? `<button class="p" id="dn">${doneReading[id] ? "Marked as read ✓ (undo)" : "Mark as read"}</button>` : ""}${pv ? `<button data-go="${pv[0]}">Previous: ${pv[1]}</button>` : ""}${nx ? `<button data-go="${nx[0]}">Next: ${nx[1]}</button>` : ""}</div>`;
  A.innerHTML = h;
  document.title = n[1] + " | Field Study Manual";
  scrollTo(0, 0);
  document.body.classList.remove("open");
  const d = querySelect("#dn");
  if (d)
    d.onclick = () => {
      doneReading[id] = !doneReading[id];
      save();
      mark();
      show(id);
    };
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  mark();
}

document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]");
  if (g) {
    show(g.dataset.go);
    return;
  }
  const tg = e.target.closest(".tg");
  const r = e.target.closest(".row");
  if (r) {
    const n = byId[r.dataset.id];
    if (n[4] && tg) {
      r.parentElement.classList.toggle("closed");
      return;
    }
    show(r.dataset.id);
  }
});

document.addEventListener("keydown", (e) => {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.classList.contains("row")
  ) {
    e.preventDefault();
    show(e.target.dataset.id);
  }
});

querySelect("#menu").onclick = () => document.body.classList.toggle("open");
querySelect("#q").oninput = (e) => {
  const v = e.target.value.toLowerCase().trim();
  document.querySelectorAll("#tree li").forEach((li) => {
    const n = byId[li.dataset.id];
    const hit =
      !v ||
      (n[1] + " " + (n[3] || []).join(" ") + " " + n[2])
        .toLowerCase()
        .includes(v);
    li.style.display =
      hit ||
      (n[4] &&
        n[4].some((k) =>
          (k[1] + " " + k[3].join(" ") + " " + k[2]).toLowerCase().includes(v),
        ))
        ? ""
        : "none";
    if (v && n[4]) li.classList.remove("closed");
  });
};

addEventListener("hashchange", () => show(location.hash.slice(1)));

// Colors
const COL = {
    new: "#8a96a0",
    read: "#5b8def",
    weak: "#d0463b",
    ok: "#d9a21b",
    strong: "#2e9e6a",
    stale: "#9b59b6",
  },
  // Labels
  LAB = {
    new: "Not started",
    read: "Read, not rated",
    weak: "Needs more learning",
    ok: "Getting there",
    strong: "Solid",
    stale: "Review due (30+ days)",
  },
  DAY = 864e5;
  
// Dependency matrix map
// TODO: Move to package data file
const PRE = {
  data: ["cia"],
  models: ["cia", "authz"],
  phys: ["controls"],
  proto: ["net"],
  win: ["net"],
  os: ["linux", "win"],
  iot: ["proto"],
  asym: ["sym"],
  hash: ["sym"],
  pki: ["asym", "hash", "proto"],
  authn: ["hash"],
  authz: ["cia"],
  fed: ["authn", "authz", "proto"],
  pam: ["authz"],
  owasp: ["proto", "authz"],
  inj: ["owasp", "prog"],
  sdlc: ["owasp"],
  api: ["fed", "inj"],
  mem: ["prog", "os"],
  rules: ["cia"],
  recon: ["rules", "proto"],
  exploit: ["recon"],
  post: ["exploit", "linux", "win"],
  web: ["inj", "recon"],
  log: ["proto", "linux", "win"],
  att: ["log"],
  ir: ["log", "controls"],
  for: ["ir", "os"],
  mal: ["os", "mem"],
  harden: ["controls", "linux", "win"],
  vuln: ["harden"],
  ransom: ["ir", "harden"],
  shared: ["net", "authz"],
  cloudiam: ["shared"],
  cont: ["shared", "linux"],
  fw: ["risk", "controls"],
  rm: ["risk"],
  priv: ["rm", "data"],
  bcp: ["rm"],
  assess: ["rm", "exploit"],
  llm: ["inj", "api"],
  aiuse: ["mal"],
  pqc: ["asym", "pki"],
};

let state = { conf: {}, notes: {} };

try {
  state = Object.assign(state, JSON.parse(localStorage.getItem("csstate") || "{}"));
} catch (e) {}
function saveState() {
  try {
    localStorage.setItem("csstate", JSON.stringify(state));
  } catch (e) {}
}

const E = (s) =>
  String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const cur = (id) => {
    const h = state.conf[id];
    return h && h.length ? h[h.length - 1][1] : 0;
  },
  lastT = (id) => {
    const h = state.conf[id];
    return h && h.length ? h[h.length - 1][0] : 0;
  };

function stat(id) {
  const c = cur(id);
  if (!c) return doneReading[id] ? "read" : "new";
  if (c <= 2) return "weak";
  if (c === 3) return "ok";
  return Date.now() - lastT(id) > 30 * DAY ? "stale" : "strong";
}
const lk = (id) =>
  `<a data-go='${id}' style='color:var(--acc);cursor:pointer'>${E(byId[id][1])}</a>`;

function spark(p, w, h, m) {
  m = m || 5;
  if (!p.length)
    return "<p class='sm'>No ratings yet. Rate a topic to start the graph.</p>";
  const t0 = p[0][0],
    t1 = Math.max(p[p.length - 1][0], t0 + DAY),
    X = (t) => 30 + ((w - 40) * (t - t0)) / (t1 - t0),
    Y = (v) => h - 18 - ((h - 30) * v) / m,
    d = (x) => new Date(x).toLocaleDateString();
  let s = `<svg viewBox='0 0 ${w} ${h}' style='width:100%;max-width:${w}px' role='img' aria-label='Progress over time'>`;
  for (let v = 0; v <= m; v += Math.ceil(m / 5))
    s += `<line x1='30' x2='${w - 10}' y1='${Y(v)}' y2='${Y(v)}' stroke='var(--line)'/><text x='4' y='${Y(v) + 4}' font-size='10' fill='var(--mute)'>${v}</text>`;
  s +=
    `<polyline fill='none' stroke='var(--acc)' stroke-width='2' points='${p.map((q) => X(q[0]) + "," + Y(q[1])).join(" ")}'/>` +
    p
      .map(
        (q) =>
          `<circle cx='${X(q[0])}' cy='${Y(q[1])}' r='3.5' fill='var(--acc)'/>`,
      )
      .join("");
  return (
    s +
    `<text x='30' y='${h - 3}' font-size='10' fill='var(--mute)'>${d(t0)}</text><text x='${w - 10}' y='${h - 3}' font-size='10' text-anchor='end' fill='var(--mute)'>${d(t1)}</text></svg>`
  );
}
const mini = (p) => {
  if (!p.length) return "";
  const t0 = p[0][0],
    t1 = Math.max(p[p.length - 1][0], t0 + DAY),
    X = (t) => 4 + (112 * (t - t0)) / (t1 - t0),
    Y = (v) => 26 - (22 * v) / 5;
  return `<svg viewBox='0 0 120 28' width='120' height='28'><polyline fill='none' stroke='var(--acc)' stroke-width='1.5' points='${p.map((q) => X(q[0]) + "," + Y(q[1])).join(" ")}'/></svg>`;
};
function panel(id) {
  const hs = state.conf[id] || [],
    c = cur(id),
    pre = PRE[id] || [],
    un = Object.keys(PRE).filter((k) => PRE[k].includes(id)),
    weak = pre.filter((p) => cur(p) < 3);
  return `<div class='trk'><h3>Your progress</h3><div class='conf'>${[1, 2, 3, 4, 5].map((i) => `<button data-act='conf' data-id='${id}' data-v='${i}'${i === c ? " class='p'" : ""}>${i}</button>`).join("")}</div><p class='sm'>Rate how well you know this: 1 is new to you, 5 means you could teach it. Status: <b style='color:${COL[stat(id)]}'>${LAB[stat(id)]}</b></p>${spark(hs, 520, 110)}${pre.length ? `<p class='sm'>Prerequisites: ${pre.map(lk).join(", ")}${weak.length ? ` <b style='color:${COL.weak}'>Revisit first: ${weak.map(lk).join(", ")}</b>` : ""}</p>` : ""}${un.length ? `<p class='sm'>Unlocks: ${un.map(lk).join(", ")}</p>` : ""}<h3>Your notes</h3><textarea id='nt' data-id='${id}' rows='5' placeholder='Write notes for this topic'>${E(state.notes[id] || "")}</textarea></div>`;
}
function gSeries() {
  const ev = [];
  Object.keys(state.conf).forEach((id) =>
    state.conf[id].forEach((x) => ev.push([x[0], id, x[1]])),
  );
  ev.sort((a, b) => a[0] - b[0]);
  const c = {},
    p1 = [],
    p2 = [];
  ev.forEach((e) => {
    c[e[1]] = e[2];
    const v = Object.values(c);
    p1.push([e[0], v.reduce((a, b) => a + b, 0) / leaves.length]);
    p2.push([e[0], v.filter((x) => x >= 4).length]);
  });
  return [p1, p2];
}
const dump = () =>
  JSON.stringify(
    {
      app: "field-study-manual",
      version: 1,
      exported: new Date().toISOString(),
      read: doneReading,
      ratings: state.conf,
      notes: state.notes,
    },
    null,
    2,
  );

async function exp() {
  const m = querySelect("#msg");
  try {
    const d = await claude.use("downloads");
    if (!d) {
      querySelect("#imt").value = dump();
      m.textContent =
        "File saving is unavailable here. Copy the JSON from the box below.";
      return;
    }
    await d.save({
      filename:
        "subject-progress-" +
        new Date().toISOString().slice(0, 10) +
        ".json",
      data: dump(),
    });
    m.textContent = "Export complete.";
  } catch (e) {
    querySelect("#imt").value = dump();
    m.textContent =
      e && e.code === "declined"
        ? "Save cancelled. The JSON is in the box below if you need it."
        : "Could not save a file. Copy the JSON from the box below.";
  }
}
function imp(txt) {
  try {
    const j = JSON.parse(txt);
    if (!j || j.app !== "field-study-manual") throw 0;
    const nd = {},
      nc = {},
      nn = {};
    Object.keys(j.read || {}).forEach((k) => {
      if (byId[k] && j.read[k]) nd[k] = true;
    });
    Object.keys(j.ratings || {}).forEach((k) => {
      if (byId[k] && Array.isArray(j.ratings[k]))
        nc[k] = j.ratings[k]
          .filter(
            (x) => Array.isArray(x) && +x[0] > 0 && x[1] >= 1 && x[1] <= 5,
          )
          .map((x) => [+x[0], +x[1]]);
    });
    Object.keys(j.notes || {}).forEach((k) => {
      if (byId[k] && typeof j.notes[k] === "string")
        nn[k] = j.notes[k].slice(0, 20000);
    });
    doneReading = nd;
    state.conf = nc;
    state.notes = nn;
    save();
    saveState();
    show("track");
    querySelect("#msg").textContent =
      "Import complete. Your data was replaced by the file.";
  } catch (e) {
    const m = querySelect("#msg");
    if (m)
      m.textContent =
        "That does not look like an export from this guide. Nothing was changed.";
  }
}
const PG = {
  track: () => {
    const [p1, p2] = gSeries(),
      cnt = {};
    leaves.forEach((n) => {
      const s = stat(n[0]);
      cnt[s] = (cnt[s] || 0) + 1;
    });
    const need = leaves.filter((n) =>
        ["weak", "stale", "read"].includes(stat(n[0])),
      ),
      nxt = leaves
        .filter(
          (n) => cur(n[0]) < 4 && (PRE[n[0]] || []).every((p) => cur(p) >= 3),
        )
        .slice(0, 6);
    return `<h3>Status</h3><p>${Object.keys(LAB)
      .map(
        (k) =>
          `<span class='pill' style='border-color:${COL[k]}'><i style='background:${COL[k]}'></i>${LAB[k]}: ${cnt[k] || 0}</span>`,
      )
      .join(
        "",
      )}</p><h3>Average confidence over time</h3>${spark(p1, 560, 130, 5)}<h3>Topics rated 4 or 5 over time</h3>${spark(p2, 560, 130, leaves.length)}<h3>Needs more learning</h3>${need.length ? `<ul class='kids'>${need.map((n) => `<li>${lk(n[0])} <span class='sm'>${LAB[stat(n[0])]}</span></li>`).join("")}</ul>` : "<p class='sm'>Nothing flagged yet.</p>"}<h3>Suggested next (prerequisites rated 3 or more)</h3>${nxt.length ? `<ul class='kids'>${nxt.map((n) => `<li>${lk(n[0])}</li>`).join("")}</ul>` : "<p class='sm'>Rate some topics to get suggestions.</p>"}<h3>Every topic</h3><div style='overflow-x:auto'><table class='tt'>${leaves
      .map((n) => {
        const id = n[0];
        return `<tr><td>${lk(id)}${state.notes[id] ? " ✎" : ""}</td><td style='color:${COL[stat(id)]}'>● ${LAB[stat(id)]}</td><td>${cur(id) || "-"}</td><td>${mini(state.conf[id] || [])}</td></tr>`;
      })
      .join(
        "",
      )}</table></div><h3>Back up or move your progress</h3><div class='bar'><button class='p' data-act='export'>Export JSON file</button><button data-act='copy'>Show JSON to copy</button></div><p class='sm'>Import a backup (this replaces your current data). <input type='file' id='imf' accept='.json,application/json'></p><textarea id='imt' rows='4' placeholder='Or paste exported JSON here'></textarea><div class='bar'><button data-act='import'>Import pasted JSON</button></div><p class='sm' id='msg'></p>`;
  },
  deps: () => {
    const ids = leaves.map((n) => n[0]),
      D = {};
    const dep = (id) =>
      D[id] !== undefined
        ? D[id]
        : (D[id] = 1 + Math.max(-1, ...(PRE[id] || []).map(dep)));
    ids.forEach(dep);
    const cols = {};
    ids.forEach((id) => (cols[D[id]] = cols[D[id]] || []).push(id));
    const nc = Math.max(...Object.keys(cols).map(Number)) + 1,
      CW = 170,
      RH = 30,
      W = nc * CW + 20,
      H = Math.max(...Object.values(cols).map((a) => a.length)) * RH + 20,
      P = {};
    Object.keys(cols).forEach((c) =>
      cols[c].forEach((id, i) => {
        P[id] = [10 + c * CW, 10 + i * RH];
      }),
    );
    let s = `<svg viewBox='0 0 ${W} ${H}' width='${W}' height='${H}' role='img' aria-label='Prerequisite map'>`;
    ids.forEach((id) =>
      (PRE[id] || []).forEach((p) => {
        const a = P[p],
          b = P[id];
        s += `<path d='M${a[0] + 140},${a[1] + 11}C${a[0] + 155},${a[1] + 11} ${b[0] - 15},${b[1] + 11} ${b[0]},${b[1] + 11}' fill='none' stroke='var(--line)'/>`;
      }),
    );
    ids.forEach((id) => {
      const p = P[id],
        t = byId[id][1];
      s += `<g data-go='${id}' style='cursor:pointer'><rect x='${p[0]}' y='${p[1]}' width='140' height='22' rx='4' fill='var(--panel)' stroke='${COL[stat(id)]}' stroke-width='2'/><text x='${p[0] + 6}' y='${p[1] + 15}' font-size='10.5' fill='var(--ink)'>${E(t.length > 24 ? t.slice(0, 23) + "…" : t)}</text></g>`;
    });
    return `<p class='sm'>Arrows run from a prerequisite to the topic it unlocks, left to right. Border colour shows your status. Select a topic to open it. The prerequisites are the guide author's judgement, not a formal standard.</p><p>${Object.keys(
      LAB,
    )
      .map(
        (k) =>
          `<span class='pill' style='border-color:${COL[k]}'><i style='background:${COL[k]}'></i>${LAB[k]}</span>`,
      )
      .join("")}</p><div style='overflow-x:auto'>${s}</svg></div>`;
  },
  notes: () => {
    const L = flat.filter((n) => state.notes[n[0]] && state.notes[n[0]].trim());
    return L.length
      ? L.map(
          (n) =>
            `<div class='ahead' style='border-left-color:var(--line)'><b>${lk(n[0])}</b><p style='white-space:pre-wrap'>${E(state.notes[n[0]])}</p></div>`,
        ).join("")
      : "<p class='sm'>No notes yet. Open any topic and write in the notes box at the bottom of the page.</p>";
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const a = b.dataset.act,
    id = b.dataset.id;
  if (a === "conf") {
    (state.conf[id] = state.conf[id] || []).push([Date.now(), +b.dataset.v]);
    doneReading[id] = true;
    save();
    saveState();
    querySelect(".trk").outerHTML = panel(id);
    mark();
  } else if (a === "export") exp();
  else if (a === "copy") {
    querySelect("#imt").value = dump();
    querySelect("#imt").select();
  } else if (a === "import") imp(querySelect("#imt").value);
});
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "nt") {
    state.notes[t.dataset.id] = t.value;
    saveState();
  }
});
document.addEventListener("change", (e) => {
  const f = e.target;
  if (f.id === "imf" && f.files[0]) {
    const r = new FileReader();
    r.onload = () => imp(String(r.result));
    r.readAsText(f.files[0]);
  }
});
show(location.hash.slice(1) || "start");
