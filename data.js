// Auto-generated from brief/STRAXIOM_SIEM_Diagrams.md and docs/decisions.md
window.STRAXIOM_DIAGRAMS = [
  {
    "id": "1.1",
    "sectionId": "sec-1",
    "section": "Big-Picture Diagrams",
    "title": "System Context Diagram (C4 Level 1)",
    "description": "Answers: \"What does STRAXIOM connect to?\"",
    "code": "flowchart TD\n    V[\"Linux Victim VM (.21) [BUILT] - Sysmon, auditd, Wazuh Agent, Atomic Red Team\"]\n    EXT[\"External Vuln Feeds [PLANNED] - CISA KEV / NVD / ATT&CK\"]\n    LLM[\"Model Provider API [PLANNED] - DeepSeek API / 3-Vendor Exp / Mac M4 Swap (D-036)\"]\n\n    SIEM[\"STRAXIOM Agentic SOC [BUILT + PLANNED] - Wazuh, Vector, OpenObserve, Sigma, UEBA, LangGraph Agent, Case API\"]\n\n    ANALYST[\"SOC Analyst [HUMAN GATE] - Reviews cases, approves/rejects actions (D-038)\"]\n    TICKET[\"Case Store / Ticketing [PLANNED] - Postgres 17.11 Case API (Enterprise: Jira/ServiceNow)\"]\n    SOAR[\"Response / SOAR [NON-GOAL v1.0] - Human-executed only; Enterprise: SOAR playbooks\"]\n\n    V -->|\"Endpoint telemetry (TCP 1514/1515, host-only)\"| SIEM\n    EXT -->|\"Schema-filtered threat intel\"| SIEM\n    SIEM <-->|\"Allowlisted Gateway egress (synthetic lab data)\"| LLM\n    SIEM -->|\"Pre-decided cases + query-ID citations\"| ANALYST\n    ANALYST -->|\"Approve / Reject verdict\"| SIEM\n    SIEM <-->|\"Persist cases & audit trail\"| TICKET\n    ANALYST -.->|\"Manual containment after approval\"| SOAR"
  },
  {
    "id": "1.2",
    "sectionId": "sec-1",
    "section": "Big-Picture Diagrams",
    "title": "Logical Architecture Diagram",
    "description": "Shows every functional layer from endpoint collection to human-gated case management.",
    "code": "flowchart TD\n    L1[\"1. Collection [BUILT] - Sysmon for Linux 1.5.3, auditd, journald, Wazuh Agent 4.14.10\"]\n    L2[\"2. Transport & Isolation [BUILT] - Host-only 192.168.100.0/24 -> Wazuh Manager 4.14.10 (D-030, D-035)\"]\n    L3[\"3. Parsing & Normalization [BUILT] - Vector 0.61 VRL: XML/JSON/auditd -> ECS subset + event.original (7/7 tests)\"]\n    L4[\"4. Storage & Indexing [BUILT] - OpenObserve v1.1.2 (ecs_events, wazuh_alerts, sysmon_raw, alerts, audit)\"]\n    L5[\"5. Deterministic Detection & Baseline [BUILT] - Custom pySigma 2.4.0 SQL Runner (10/10 PASS, D-044) + UEBA v1 (ueba_lookup, D-037)\"]\n    L6[\"6. Agentic Triage & Guardrails [PLANNED Ph7-9] - LangGraph Agent + FastAPI Model Gateway + Defenses D1-D5\"]\n    L7[\"7. Alerting, Case Mgmt & Human Gate [PLANNED Ph8] - FastAPI Case API + Postgres 17.11 + Analyst Approve/Reject (D-038)\"]\n\n    L1 --> L2 --> L3 --> L4 --> L5 --> L6 --> L7"
  },
  {
    "id": "1.3",
    "sectionId": "sec-1",
    "section": "Big-Picture Diagrams",
    "title": "Deployment & Network Topology",
    "description": "Shows hosts, VMs, Docker networks, trust boundaries, ports, and protocols (`D-010`, `D-015`, `D-029`, `D-030`, `D-039`).",
    "code": "flowchart TD\n    subgraph HOST[\"Windows 11 Host (192.168.100.1) - VirtualBox 7.2.0 NEM\"]\n        VAG[\"Vagrant 2.4.9 + VBoxManage (preflight.ps1, isolate-victim.ps1, run-attack.ps1)\"]\n    end\n\n    subgraph NET[\"Host-Only Network 192.168.100.0/24 (Isolated, No Bridged, No Synced Folders D-012)\"]\n        subgraph VIC[\"Victim VM: straxiom-vagrant-victim-01 (192.168.100.21) [UNTRUSTED]\"]\n            ART[\"straxiom-art + Pinned ART YAMLs (D-042)\"]\n            SENS[\"Sysmon 1.5.3 + auditd + Wazuh Agent 4.14.10\"]\n            VCHR[\"Chrony Client\"]\n            VNAT[\"NIC1: null / cable off (Temp NAT only during provisioning D-010)\"]\n        end\n\n        subgraph STK[\"Stack VM: UbuntuServer (192.168.100.10) [TRUSTED CONTROL NODE]\"]\n            ANS[\"Ansible 2.21.7 (pipx, D-039) + Chrony Server (UDP 123)\"]\n\n            subgraph WNET[\"Docker Net: wazuh_net (Isolated D-030)\"]\n                WM[\"Wazuh Manager 4.14.10 (TCP 1514/1515; API 55000 unexposed)\"]\n            end\n\n            subgraph SNET[\"Docker Net: straxiom_default\"]\n                VEC[\"Vector 0.61 (RO mount wazuh_logs, o2oi_ token D-029)\"]\n                O2[\"OpenObserve v1.1.2 (HTTP 5080)\"]\n                PG[\"Postgres 17.11 (TCP 5432, D-040)\"]\n                APP[\"Planned Ph5-8: Sigma Runner, UEBA, LangGraph, Case API, Model Gateway\"]\n            end\n        end\n    end\n\n    subgraph EXTNET[\"Allowlisted Egress Only (Ph7, Gateway Only D-036)\"]\n        API[\"DeepSeek API / 3-Vendor Panel (HTTPS 443)\"]\n    end\n\n    VAG -->|\"SSH TCP 22 (host-only)\"| ANS\n    ANS -->|\"SSH TCP 22 (key auth, 1-way)\"| VIC\n    VCHR <-->|\"NTP UDP 123 (<100ms D-026)\"| ANS\n    SENS -->|\"Events/Enroll TCP 1514/1515\"| WM\n    WM -->|\"RO shared volume: alerts.json + archives.json (D-035)\"| VEC\n    VEC -->|\"HTTP POST /_json (o2oi_ token)\"| O2\n    APP <-->|\"SQL / HTTP 5080\"| O2\n    APP <-->|\"SQL TCP 5432\"| PG\n    APP -->|\"HTTPS 443 (Victim has zero route)\"| API"
  },
  {
    "id": "2.1",
    "sectionId": "sec-2",
    "section": "Data Pipeline Diagrams",
    "title": "Ingestion Data Flow Diagram (DFD) with Failure Modes",
    "description": "Marks where data can be dropped, delayed, or duplicated, and how STRAXIOM mitigates each risk.",
    "code": "flowchart TD\n    SRC[\"1. Victim OS Activity - Process, Net, File, Auth\"]\n    COL[\"2. Sensors - Sysmon eBPF + auditd + journald\"]\n    AGT[\"3. Wazuh Agent - Reads journald & audit.log\"]\n    MGR[\"4. Wazuh Manager - Decodes, rules -> alerts.json & archives.json\"]\n    BUF[\"5. Buffer / Checkpoint - STRAXIOM: local volume + Vector vectordata (Enterprise: Kafka)\"]\n    PAR[\"6. Parser & Normalizer - Vector VRL: XML/JSON -> ECS (Ph4)\"]\n    ENR[\"7. Enricher - Ingest: Agent ID/Tags; Query: UEBA & Vuln Feed\"]\n    STO[\"8. Storage - OpenObserve v1.1.2 HTTP /_json\"]\n    DET[\"9. Detection Engine - Scheduled Sigma SQL Runner (Ph5)\"]\n\n    SRC --> COL --> AGT --> MGR --> BUF --> PAR --> ENR --> STO --> DET\n\n    R1[\"DROP RISK: Sysmon Ev11 TOCTOU on instant touch+rm; journald future-TS on cold boot (Fixed: auditd + straxiom-time-sync)\"]\n    R2[\"DELAY RISK: Agent batching before VM snapshot revert (Fixed: 15s flush wait in attack.yml); Disk flush cap 213 IOPS (D-005)\"]\n    R3[\"DUPLICATE RISK: Vector restart without checkpoint volume (Fixed: vectordata volume, verified 2026-11-12)\"]\n    R4[\"DROP / BACKPRESSURE RISK: OpenObserve restart or disk full (Fixed: Vector healthcheck + disk tripwire; Enterprise: Kafka DLQ)\"]\n\n    R1 -.-> COL\n    R2 -.-> AGT\n    R3 -.-> BUF\n    R4 -.-> STO"
  },
  {
    "id": "2.2",
    "sectionId": "sec-2",
    "section": "Data Pipeline Diagrams",
    "title": "Log Source Onboarding Flow",
    "description": "Repeatable engineering workflow for adding a new telemetry source (e.g. Zeek or Windows Sysmon).",
    "code": "flowchart TD\n    S1[\"1. Identify - Map ATT&CK gap & volume budget (D-017)\"]\n    S2[\"2. Collect - Pin package/role in lab/versions.yml + Ansible\"]\n    S3[\"3. Parse - Extract raw XML/JSON/KV in pipeline/vector.yaml\"]\n    S4[\"4. Map to ECS - Document field table in docs/schema.md\"]\n    S5[\"5. Validate - Run vector test CI + live unique-marker check\"]\n    S6[\"6. Detect - Write Sigma rule + attack/benign fixtures in CI\"]\n\n    S1 --> S2 --> S3 --> S4 --> S5 --> S6\n    S5 -.->|\"Schema drift or dropped field\"| S3"
  },
  {
    "id": "2.3",
    "sectionId": "sec-2",
    "section": "Data Pipeline Diagrams",
    "title": "Parsing and Normalization Pipeline",
    "description": "Details the Phase 4 Vector VRL transform chain (`pipeline/vector.yaml`) turning raw sources into ECS while preserving raw evidence.",
    "code": "flowchart TD\n    RAW[\"Raw Log Line - archives.json / alerts.json\"]\n    PARSE[\"1. Structural Parse - parse_json!(.message)\"]\n    ROUTE[\"2. Source Routing - Filter program_name==sysmon vs audit vs wazuh_alert\"]\n    EXT[\"3. Field Extraction - Sysmon XML parse_xml / regex; auditd parse_key_value; Wazuh JSON paths\"]\n    MAP[\"4. ECS Mapping - Assign host.name, user.name, process.*, file.path, source.ip\"]\n    TS[\"5. Timestamp & Timezone - Normalize SystemTime / Wazuh +0000 to UTC RFC3339 (Chrony <100ms D-026)\"]\n    TAG[\"6. Tagging & Raw Keep - Attach event.dataset, event.module, preserve original event.original\"]\n    OUT[\"OpenObserve Stream - Indexed UTC timestamp + queryable ECS columns\"]\n\n    RAW --> PARSE --> ROUTE --> EXT --> MAP --> TS --> TAG --> OUT"
  },
  {
    "id": "2.4",
    "sectionId": "sec-2",
    "section": "Data Pipeline Diagrams",
    "title": "Enrichment Flow (Ingest-Time vs. Query-Time)",
    "description": "Separates cheap, immutable ingest-time context from dynamic query-time lookups so ingestion stays fast on a flush-bound disk (`D-005`).",
    "code": "flowchart TD\n    subgraph ING[\"Ingest-Time Enrichment (Fast, Immutable)\"]\n        E1[\"Wazuh Manager [BUILT] - Stamps enrolled agent.id, agent.name (D-035)\"]\n        E2[\"Vector VRL [PLANNED Ph4] - Adds event.dataset, lab env tags (Enterprise: GeoIP, static CMDB asset tier)\"]\n        E1 --> E2\n    end\n\n    O2[\"OpenObserve Storage\"]\n    E2 --> O2\n\n    subgraph QRY[\"Query / Triage-Time Enrichment (Fresh, Dynamic, Bounded)\"]\n        Q1[\"ueba_lookup [PLANNED Ph5-8, D-037] - Read-only benign baseline rarity score + reasons\"]\n        Q2[\"vuln_lookup [PLANNED Ph8] - Schema + provenance filtered CISA KEV / NVD feed\"]\n        Q3[\"Enterprise Lookups [ENTERPRISE] - Live AD/IAM user risk, CMDB owner, TI API\"]\n    end\n\n    AGT[\"LangGraph Triage Agent (D1-D5 Guarded)\"]\n    O2 -->|\"run_query (allowlisted SQL)\"| AGT\n    Q1 --> AGT\n    Q2 --> AGT\n    Q3 -.-> AGT"
  },
  {
    "id": "3.1",
    "sectionId": "sec-3",
    "section": "Data Model Diagrams",
    "title": "Entity-Relationship Diagram (ERD)",
    "description": "Covers telemetry events, detections, alerts, cases, assets, users, threat indicators, and agent audit logs.",
    "code": "erDiagram\n    ASSET ||--o{ EVENT : \"generates\"\n    USER ||--o{ EVENT : \"acts_in\"\n    RULE ||--o{ ALERT : \"triggers\"\n    EVENT }o--o{ ALERT : \"evidences\"\n    ALERT }o--|| CASE : \"grouped_into\"\n    CASE ||--o{ AUDIT_LOG : \"records_agent_steps\"\n    CASE }o--o{ INDICATOR : \"matched_against\"\n    ASSET ||--o{ CASE : \"impacted_by\"\n    USER ||--o{ CASE : \"involved_in\"\n\n    ASSET {\n        string host_name PK\n        string ip_address\n        string os_release\n        string kernel\n        string wazuh_agent_id\n    }\n    USER {\n        string user_name PK\n        int uid\n        string role\n        float ueba_baseline_score\n    }\n    EVENT {\n        string event_id PK\n        timestamp utc_ts\n        string event_dataset\n        string process_command_line\n        string file_path\n        string event_original\n    }\n    RULE {\n        string rule_id PK\n        string title\n        string attack_technique_id\n        string severity\n        string openobserve_sql\n    }\n    ALERT {\n        string alert_id PK\n        string rule_id FK\n        timestamp triggered_utc\n        string dedup_key\n        string status\n        float ueba_anomaly_score\n    }\n    CASE {\n        uuid case_id PK\n        string verdict_recommendation\n        float confidence\n        string human_decision\n        timestamp created_utc\n        timestamp decided_utc\n    }\n    INDICATOR {\n        string ioc_id PK\n        string ioc_type\n        string value\n        string provenance_source\n    }\n    AUDIT_LOG {\n        uuid trace_id PK\n        uuid case_id FK\n        string step_type\n        string tool_name\n        string query_id\n        string result_sha256\n        string guard_flags\n    }"
  },
  {
    "id": "3.2",
    "sectionId": "sec-3",
    "section": "Data Model Diagrams",
    "title": "Schema Mapping Diagram (Vendor Fields -> ECS Subset)",
    "description": "Shows how heterogeneous raw fields from STRAXIOM's three Linux sources collapse into one stable Phase 4 ECS schema (`docs/schema.md`).",
    "code": "flowchart TD\n    subgraph SYS[\"Sysmon for Linux XML (sysmon_raw)\"]\n        S_H[\"Computer\"]\n        S_U[\"Data[Name=User]\"]\n        S_P[\"Data[Name=Image]\"]\n        S_C[\"Data[Name=CommandLine]\"]\n        S_F[\"Data[Name=TargetFilename]\"]\n        S_I[\"Data[Name=DestinationIp]\"]\n    end\n\n    subgraph WAZ[\"Wazuh Alerts JSON (wazuh_alerts)\"]\n        W_H[\"agent.name\"]\n        W_U[\"data.srcuser / data.dstuser\"]\n        W_I[\"data.srcip\"]\n        W_R[\"rule.id / rule.description\"]\n    end\n\n    subgraph AUD[\"Linux auditd (archives.json)\"]\n        A_H[\"agent.name\"]\n        A_U[\"uid / auid\"]\n        A_P[\"exe\"]\n        A_C[\"proctitle\"]\n        A_F[\"name (PATH record)\"]\n    end\n\n    subgraph ECS[\"STRAXIOM ECS Subset (docs/schema.md)\"]\n        E_H[\"host.name\"]\n        E_U[\"user.name\"]\n        E_P[\"process.executable\"]\n        E_C[\"process.command_line\"]\n        E_F[\"file.path\"]\n        E_I[\"source.ip / destination.ip\"]\n        E_R[\"rule.id / rule.name\"]\n        E_RAW[\"event.original (untouched raw)\"]\n    end\n\n    S_H & W_H & A_H --> E_H\n    S_U & W_U & A_U --> E_U\n    S_P & A_P --> E_P\n    S_C & A_C --> E_C\n    S_F & A_F --> E_F\n    S_I & W_I --> E_I\n    W_R --> E_R\n    SYS & WAZ & AUD -.-> E_RAW"
  },
  {
    "id": "3.3",
    "sectionId": "sec-3",
    "section": "Data Model Diagrams",
    "title": "Storage Tiering Diagram",
    "description": "Contrasts STRAXIOM's single-node lab storage budget (Stack `/` 23 GB, currently 70% used) against enterprise SIEM hot/warm/cold/archive tiering.",
    "code": "flowchart TD\n    ING[\"Ingested ECS + Raw Streams\"]\n\n    subgraph LAB[\"STRAXIOM v1.0 Lab Storage [BUILT]\"]\n        O2L[\"OpenObserve Local Data - Parquet + Zstd on Stack SSD (25 GB VM)\"]\n        ARCL[\"Wazuh archives.json - Logrotate cap required before Ph6-9 (6.29 MB / 15m)\"]\n        PGL[\"Postgres 17.11 Case Store - ~47 MiB RAM, durable case + audit tables\"]\n    end\n\n    subgraph ENT[\"Enterprise Production Tiering [ENTERPRISE]\"]\n        HOT[\"Hot Tier (NVMe SSD) - 7-30 days, sub-second search, hourly partitions\"]\n        WARM[\"Warm Tier (Standard SSD / Object Cache) - 31-90 days, compressed Parquet\"]\n        COLD[\"Cold Tier (S3 / GCS Object Store) - 91-365 days, query-on-demand\"]\n        ARCH[\"Archive / Compliance (Glacier / WORM) - 1-7 years, immutable audit retention\"]\n        HOT -->|\"Age > 30d\"| WARM -->|\"Age > 90d\"| COLD -->|\"Age > 365d\"| ARCH\n    end\n\n    ING --> O2L\n    ING -.->|\"Production scale-out\"| HOT"
  },
  {
    "id": "4.1",
    "sectionId": "sec-4",
    "section": "Detection and Rules Diagrams",
    "title": "Detection Engineering Lifecycle",
    "description": "",
    "code": "flowchart TD\n    U[\"1. Threat / Use Case - ATT&CK technique & risk\"]\n    D[\"2. Data Requirement - Verify sensor fields exist (Sysmon/auditd/Wazuh)\"]\n    W[\"3. Rule Writing - Author Sigma YAML + metadata (ATT&CK, severity)\"]\n    T[\"4. Automated Testing - CI Tier 1 (attack + benign fixtures) & Tier 2 (Atomic lab)\"]\n    TU[\"5. Tuning - Add scoped allowlists, measure precision / recall / FPR\"]\n    DP[\"6. Deploy - Scheduled SQL runner writes to alerts stream\"]\n    RV[\"7. Review / Retire - Audit drift, remove noisy or obsolete rules\"]\n\n    U --> D --> W --> T --> TU --> DP --> RV\n    T -.->|\"Fails fixture or FP\"| W\n    RV -.->|\"New attacker variant\"| U"
  },
  {
    "id": "4.2",
    "sectionId": "sec-4",
    "section": "Detection and Rules Diagrams",
    "title": "Single Rule Logic Flow",
    "description": "",
    "code": "flowchart TD\n    DS[\"Data Source - e.g. ecs_events (dataset=sysmon)\"]\n    FIL[\"Filter / Selection - EventID=11 AND file.path LIKE '/etc/cron%'\"]\n    EX[\"Exclusions / Allowlist - NOT process.executable IN ('/usr/bin/apt', '/usr/bin/dpkg')\"]\n    GB[\"Group-By - host.name, user.name\"]\n    TW[\"Time Window - Sliding 5-minute lookback\"]\n    TH[\"Threshold - count >= 1 (or >= 5 for SSH brute force)\"]\n    SEV[\"Assign Severity & ATT&CK - severity=high, technique=T1053.003\"]\n    OUT[\"Emit Alert -> OpenObserve alerts stream\"]\n\n    DS --> FIL --> EX --> GB --> TW --> TH --> SEV --> OUT"
  },
  {
    "id": "4.3",
    "sectionId": "sec-4",
    "section": "Detection and Rules Diagrams",
    "title": "Multi-Source Correlation Diagram",
    "description": "Example attack chain correlating Wazuh auth + Sysmon ProcessCreate (1) + Sysmon FileCreate (11) / auditd + Sysmon NetworkConnect (3).",
    "code": "stateDiagram-v2\n    [*] --> BruteForce: \"1. >= 5 failed SSH logins (wazuh_alerts rule 5710/5712, 5m window)\"\n    BruteForce --> LoginSuccess: \"2. Successful SSH login from same source.ip (within 10m)\"\n    LoginSuccess --> SuspiciousExec: \"3. Shell spawns recon/curl/python (Sysmon Ev1, same host & user)\"\n    SuspiciousExec --> PersistenceOrC2: \"4a. Writes /etc/cron.d or ~/.ssh (Sysmon Ev11 + auditd)\\n4b. Outbound socket (Sysmon Ev3)\"\n    PersistenceOrC2 --> HighConfidenceAlert: \"5. Correlated Multi-Stage Incident -> Escalate to Triage Agent\"\n    HighConfidenceAlert --> [*]"
  },
  {
    "id": "4.4",
    "sectionId": "sec-4",
    "section": "Detection and Rules Diagrams",
    "title": "MITRE ATT&CK Coverage Matrix",
    "description": "",
    "code": "flowchart TD\n    subgraph SENS[\"Verified Live Sensors [BUILT]\"]\n        S1[\"Sysmon Ev1 (All ProcessCreate)\"]\n        S3[\"Sysmon Ev3 (All NetworkConnect)\"]\n        S11[\"Sysmon Ev11 (Path-filtered FileCreate)\"]\n        S100[\"Sysmon Ev100 (eBPF Load)\"]\n        AUD[\"auditd (9 kernel file watches)\"]\n        WAZ[\"Wazuh Auth / journald\"]\n    end\n\n    subgraph TAC[\"Target ATT&CK Tactics (~10 Phase 5 Sigma Rules)\"]\n        T_CRED[\"Credential Access - T1110, T1003.008\"]\n        T_PERS[\"Persistence - T1053.003, T1543.002, T1098.004\"]\n        T_EXEC[\"Execution & PrivEsc - T1059.004, T1548.003\"]\n        T_DISC[\"Discovery - T1087.001, T1082\"]\n        T_C2[\"C2 / Transfer - T1105\"]\n        T_GAP[\"Documented Gaps - DNS Tunneling (needs Zeek), Windows (cut D-033)\"]\n    end\n\n    WAZ & AUD & S1 --> T_CRED\n    S11 & AUD & S1 --> T_PERS\n    S1 & AUD --> T_EXEC\n    S1 & AUD --> T_DISC\n    S3 & S11 & S1 --> T_C2"
  },
  {
    "id": "4.5",
    "sectionId": "sec-4",
    "section": "Detection and Rules Diagrams",
    "title": "Sigma Rule to Native OpenObserve SQL Translation Flow",
    "description": "",
    "code": "flowchart TD\n    SIG[\"Sigma YAML Rule - detections/rules/*.yml\"]\n    LINT[\"1. Lint & Schema Check - Validate ATT&CK tags, required fields\"]\n    CONV[\"2. Converter - pySigma-openobserve (2h time-box) or minimal custom compiler\"]\n    MAP[\"3. Pipeline Field Map - Aligns Sigma names to docs/schema.md ECS columns\"]\n    SQL[\"4. Native OpenObserve SQL - SELECT ... FROM ecs_events WHERE ...\"]\n    CI[\"5a. CI Tier 1 (GitHub Actions) - Spin up pinned O2, load attack+benign fixtures, assert\"]\n    RUN[\"5b. Scheduled Deterministic Runner (Stack) - No LLM; writes hits to alerts stream\"]\n\n    SIG --> LINT --> CONV\n    MAP --> CONV\n    CONV --> SQL\n    SQL --> CI\n    SQL --> RUN"
  },
  {
    "id": "5.1",
    "sectionId": "sec-5",
    "section": "Alert and Response Diagrams",
    "title": "Alert Lifecycle / State Diagram",
    "description": "",
    "code": "stateDiagram-v2\n    [*] --> Generated: \"Sigma SQL rule matches\"\n    Generated --> Deduplicated: \"Collapse duplicate rule+host+window\"\n    Deduplicated --> Enriched: \"Attach UEBA score + filtered vuln_lookup\"\n    Enriched --> Scored: \"Combine rule severity + UEBA anomaly\"\n    Scored --> Triaged: \"LangGraph Agent investigates (D1-D5 guards)\"\n    Triaged --> PendingApproval: \"Pre-decision + query-ID citations written to Postgres (D-038)\"\n    PendingApproval --> Escalated: \"Human approves Escalate -> IR\"\n    PendingApproval --> Resolved: \"Human confirms True Positive & remediates\"\n    PendingApproval --> ClosedFP: \"Human confirms False Positive -> tune rule\"\n    Escalated --> Resolved: \"Incident contained & closed\"\n    Resolved --> [*]\n    ClosedFP --> [*]"
  },
  {
    "id": "5.2",
    "sectionId": "sec-5",
    "section": "Alert and Response Diagrams",
    "title": "Incident Response Workflow (BPMN-Style Swimlanes)",
    "description": "Shows separation of duties across automated L1 triage, mandatory L2 human approval (`D-038`), IR containment, and management auditability.",
    "code": "flowchart TD\n    subgraph L1[\"Swimlane 1: Deterministic SIEM + LangGraph Agent (L1 Assist)\"]\n        A1[\"Alert fires in OpenObserve alerts stream\"]\n        A2[\"Agent runs allowlisted run_query (D2) + ueba_lookup + vuln_lookup\"]\n        A3[\"Guards D3/D4/D5 verify citations, prompt-injection flags, zero canary leak\"]\n        A4[\"Agent drafts case summary + recommendation (Close / Investigate / Escalate)\"]\n        A1 --> A2 --> A3 --> A4\n    end\n\n    subgraph L2[\"Swimlane 2: Human SOC Analyst (L2 Gate - D-038)\"]\n        B1[\"Review case summary, query-ID evidence, and D3/D5 guard warnings\"]\n        B2{\"Approve verdict?\"}\n        B3[\"Close as FP & log Sigma tuning ticket\"]\n        B4[\"Approve Escalation\"]\n        B1 --> B2\n        B2 -->|\"False Positive\"| B3\n        B2 -->|\"True Positive\"| B4\n    end\n\n    subgraph IR[\"Swimlane 3: Incident Response / Containment\"]\n        C1[\"Manual Containment (v1.0) or Approved SOAR Action (Enterprise): isolate host / revoke creds\"]\n        C2[\"Collect forensics & verify clean state / revert\"]\n        C1 --> C2\n    end\n\n    subgraph MGMT[\"Swimlane 4: Management & Audit Trail\"]\n        D1[\"Immutable Audit Stream: trace_id, prompts, tool hashes, human decision\"]\n        D2[\"Metrics & Post-Mortem: precision/recall, attack success rate D0-D5\"]\n        D1 --> D2\n    end\n\n    A4 --> B1\n    B4 --> C1\n    A3 -.-> D1\n    B2 -.-> D1\n    C2 -.-> D2"
  },
  {
    "id": "5.3",
    "sectionId": "sec-5",
    "section": "Alert and Response Diagrams",
    "title": "Sequence Diagram: Triage & Human-Gated Containment Playbook",
    "description": "Illustrates STRAXIOM's exact Phase 8–9 execution path (`D-036`, `D-038`, `D-040`) and where an enterprise SOAR containment step plugs in only after human approval.",
    "code": "sequenceDiagram\n    autonumber\n    participant DET as Sigma SQL Runner\n    participant AGT as LangGraph Agent (D1-D5)\n    participant O2 as OpenObserve (SQL Guard D2)\n    participant ENR as ueba_lookup / vuln_lookup\n    participant GW as Model Gateway (DeepSeek / M4)\n    participant CASE as Case API (Postgres 17.11)\n    participant HUM as Human Analyst (D-038)\n    participant SOAR as Containment / SOAR (Post-Approval)\n\n    DET->>AGT: New alert (alert_id, host, technique)\n    AGT->>O2: run_query (SELECT-only, allowlisted stream, window + row cap)\n    O2-->>AGT: Bounded rows + query_id\n    AGT->>ENR: Fetch UEBA rarity score + filtered CVE context\n    ENR-->>AGT: Score, reasons, provenance\n    AGT->>GW: Delimited prompt (D1) with API key + trace_id\n    GW-->>AGT: Structured JSON recommendation + query_id citations\n    AGT->>AGT: Validate schema & citations (D4), scan canary (D5)\n    AGT->>CASE: Create case + write full audit trace\n    CASE->>HUM: Surface summary, citations & guard flags\n    HUM->>CASE: Explicit Approve / Reject decision\n    opt Approved Escalation (Enterprise SOAR / Manual IR)\n        CASE->>SOAR: Trigger containment (isolate host / disable account)\n        SOAR-->>CASE: Containment result logged to audit trail\n    end"
  },
  {
    "id": "6.1",
    "sectionId": "sec-6",
    "section": "Platform and Operations Diagrams",
    "title": "Scalability and High-Availability Diagram",
    "description": "Contrasts STRAXIOM's measured single-node lab against a clustered HA production SIEM handling ingestion spikes with queues and backpressure.",
    "code": "flowchart TD\n    subgraph LAB[\"STRAXIOM v1.0 [BUILT - Single Node]\"]\n        LV[\"Victim Agent -> Single Wazuh Manager -> Single Vector (disk checkpoints) -> Single OpenObserve + Postgres\"]\n    end\n\n    subgraph ENT[\"Enterprise HA & Scale-Out [ENTERPRISE]\"]\n        SRC[\"Thousands of Endpoints\"]\n        LB[\"L4/L7 Load Balancer (HAProxy / NLB)\"]\n        COL[\"Stateless Collector Fleet (Vector / FluentBit x N)\"]\n        MQ[\"Durable Queue / Backpressure Buffer (Kafka / Redpanda, 3+ brokers, DLQ)\"]\n        ING[\"Auto-Scaling Ingest & Parser Workers\"]\n        IDX[\"OpenObserve Clustered Ingesters + Queriers (Active-Active)\"]\n        S3[\"Replicated Object Storage (S3 Multi-AZ) + HA Postgres Primary/Standby\"]\n\n        SRC --> LB --> COL --> MQ --> ING --> IDX --> S3\n        MQ -.->|\"Spike absorption & replay on failover\"| ING\n    end"
  },
  {
    "id": "6.2",
    "sectionId": "sec-6",
    "section": "Platform and Operations Diagrams",
    "title": "Security and Access Model",
    "description": "Captures STRAXIOM's implemented trust boundaries (`D-027`–`D-031`, `D-035`, `D-036`, `D-038`) plus enterprise IAM/integrity controls.",
    "code": "flowchart TD\n    subgraph ID[\"Identity & Access Control\"]\n        S_ID[\"STRAXIOM v1.0 [BUILT]: sudo Docker (D-027); per-service .env (D-028); o2oi_ ingest-only token (D-029); SSH key 1-way Host->Stack->Victim\"]\n        E_ID[\"Enterprise [ENTERPRISE]: SSO/OIDC + MFA, Tenant-Isolated RBAC (Admin / L2 / L1 / ReadOnly), Short-Lived Vault Secrets\"]\n    end\n\n    subgraph NET[\"Network & Transport Security\"]\n        S_NET[\"STRAXIOM v1.0 [BUILT]: Host-only 192.168.100.0/24; Victim NAT detached (D-010); Wazuh isolated Docker net & API 55000 hidden (D-030); Gateway-only egress (D-036)\"]\n        E_NET[\"Enterprise [ENTERPRISE]: mTLS everywhere, TLS 1.3 at rest + KMS encryption, PrivateLink / Zero-Trust segmentation\"]\n    end\n\n    subgraph INT[\"Log Integrity & AI Defense\"]\n        S_INT[\"STRAXIOM v1.0 [BUILT + PLANNED]: RO ossec.conf & wazuh_logs mounts (D-031, D-035); D1-D5 Agent Guards; SHA-256 tool result hashes in audit stream; Human gate (D-038)\"]\n        E_INT[\"Enterprise [ENTERPRISE]: WORM S3 Object Lock, Merkle hash-chained audit logs, HSM signing\"]\n    end\n\n    ID --> NET --> INT"
  },
  {
    "id": "6.3",
    "sectionId": "sec-6",
    "section": "Platform and Operations Diagrams",
    "title": "Health Monitoring Diagram",
    "description": "Answers: \"How do we detect a silent log source, pipeline lag, clock drift, or a filling disk before data is lost?\"",
    "code": "flowchart TD\n    subgraph SIGNALS[\"Health & Tripwire Signals\"]\n        H1[\"Silent Source Check - Wazuh agent status (Active vs Disconnected) + zero-event watchdog per host\"]\n        H2[\"Pipeline Lag & Delivery - Vector /healthz + checkpoint offset growth + marker latency (Check 3 median 426 ms)\"]\n        H3[\"Clock Sync Watchdog - Chrony offset <= 100 ms (D-026) + straxiom-time-sync.service cold-boot resync\"]\n        H4[\"Disk & I/O Pressure - Stack / free space (currently 70% used, 6.5G free), archives.json size cap, iostat w_await <= 50 ms\"]\n        H5[\"Container & DB Health - OpenObserve /healthz, Postgres pg_isready, zero guest swap / OOMs\"]\n    end\n\n    MON[\"Ops Health Evaluator (Preflight + Periodic Checks; Enterprise: Prometheus + Alertmanager)\"]\n    ACT[\"Alert Operator / Fail Closed - Block attack runs (attack.yml), rotate archives.json, halt before disk fills\"]\n\n    H1 & H2 & H3 & H4 & H5 --> MON --> ACT"
  },
  {
    "id": "6.4",
    "sectionId": "sec-6",
    "section": "Platform and Operations Diagrams",
    "title": "Sizing & Capacity Model",
    "description": "Formula plus verified STRAXIOM Check 3 & Check 3b measurements (`D-034`, `docs/feasibility.md`) and Phase 9 compute budget.",
    "code": "flowchart TD\n    subgraph FORMULA[\"General SIEM Capacity Formula\"]\n        F1[\"Daily Raw GB = EPS x Avg_Event_Bytes x 86400 / 1e9\"]\n        F2[\"Stored GB = Daily_Raw_GB x Retention_Days x Compression_Ratio x Replication_Factor\"]\n        F3[\"Compute = Ingest CPU (parsing) + Query RAM/CPU (Sigma + Agent) + Disk IOPS (fsync)\"]\n        F1 --> F2 --> F3\n    end\n\n    subgraph MEASURED[\"STRAXIOM Verified Lab Baseline (Check 3 & Check 3b PASS)\"]\n        M1[\"Host Laptop: 13.9 GB usable RAM (~8.0 GB for VMs, >=1.5 GB headroom D-001)\"]\n        M2[\"Stack VM (.10): 4608 MB RAM, 3 vCPUs, 25 GB disk (Postgres ~47 MiB, max w_await 7.94-17.50 ms, 0 swap)\"]\n        M3[\"Victim VM (.21): 2048 MB RAM, 2 vCPUs, 25 GB disk (0 swap, ~2,137 Sysmon events / 15m load)\"]\n        M4[\"Growth Rate (Check 3b): archives.json +6.29 MB / 15m under stress (~604 MB/day continuous load -> logrotate required)\"]\n        M5[\"Phase 9 Eval Compute: 5 categories x 50 payloads x 5 runs x 6 layers = 7,500 agent runs (offloaded to DeepSeek API per D-036)\"]\n    end\n\n    FORMULA -.->|\"Measured empirically instead of guessed\"| MEASURED"
  }
];
window.STRAXIOM_DECISIONS = [
  {
    "id": "D-001",
    "date": "2026-11-04",
    "decision": "Usable RAM is about 13.9 GB (5.9 in use, 8.0 available), not 16 GB. Pre-flight checks available RAM at launch plus a headroom margin",
    "reason": "Measured on the host. About 2 GB is hardware-reserved",
    "affects": "3, 4, 5, 14",
    "reversible": "BIOS change to the iGPU carve-out, or Check 3 results"
  },
  {
    "id": "D-002",
    "date": "2026-11-04",
    "decision": "Schedule assumed at 30+ hours per week with no blocked days (unverified, engineer's statement)",
    "reason": "Needed to set the cut list",
    "affects": "2, 13",
    "reversible": "The engineer saying otherwise. The cut list applies at the end of week 2"
  },
  {
    "id": "D-003",
    "date": "2026-11-04",
    "decision": "Stay on the Hyper-V backend (NEM) with Memory Integrity on. No NEM vs native comparison for now",
    "reason": "Cost in host security and time outweighs an abstract benchmark. Check 3 measures the real workload",
    "affects": "3, 14.1",
    "reversible": "Tripwire: slow ingestion or Postgres writes in Check 3"
  },
  {
    "id": "D-004",
    "date": "2026-11-04",
    "decision": "The pre-existing Ubuntu 22.04 VM was used only as a benchmark instrument and is retired (OVA backup made)",
    "reason": "Valid for backend comparison only, not for sizing",
    "affects": "14.1",
    "reversible": "A project VM showing I/O behavior the benchmark did not predict"
  },
  {
    "id": "D-005",
    "date": "2026-11-04",
    "decision": "Disk flush limitation: about 213 synced 4K writes/s, fsync p99 about 6 ms, cause not isolated. Investigation closed",
    "reason": "Time-box ended. Host drive not saturated, so the cause is likely in the VirtualBox path (unconfirmed)",
    "affects": "3, 5, 14",
    "reversible": "Tripwire in Check 3"
  },
  {
    "id": "D-006",
    "date": "2026-11-04",
    "decision": "Host I/O cache on for lab VMs",
    "reason": "Raised disk throughput from about 6/4 to about 9/6 MiB/s. Trade-off: a host crash can corrupt a disposable VM disk",
    "affects": "5",
    "reversible": "Corruption seen, or a better fix found"
  },
  {
    "id": "D-007",
    "date": "2026-11-04",
    "decision": "Base OS is Ubuntu 24.04.4 live server with the GA kernel, not HWE. 24.04.5 skipped",
    "reason": "Tool support verified for Wazuh, Zeek, Suricata and the box. A newer kernel adds eBPF variability. The 24.04.5 desktop image was pulled, server status unverified",
    "affects": "5, 6, 15",
    "reversible": "Sysmon check failing, or a verified fix in a later point release"
  },
  {
    "id": "D-008",
    "date": "2026-11-04",
    "decision": "Wazuh pinned to 4.x. A 5.x migration is a post-project idea",
    "reason": "5.x moves rules to the indexer and the manager stops storing alerts, breaking manager to alerts.json to Vector",
    "affects": "2.3, 4, 9, 14",
    "reversible": "A verified 5.x design that keeps a manager-only path"
  },
  {
    "id": "D-009",
    "date": "2026-11-04",
    "decision": "Check 3 stack VM: 4608 MB, 3 vCPUs, 25 GB dynamic disk. Final stack VM sized from measurement, with `disk_gb` added to `lab.yml`",
    "reason": "No official manager-only Wazuh sizing for 4.x",
    "affects": "4, 5, 14",
    "reversible": "Check 3 results"
  },
  {
    "id": "D-010",
    "date": "2026-11-04",
    "decision": "The temporary NAT adapter is a logged internet path, removed before evaluation",
    "reason": "Isolation rule in Section 3",
    "affects": "3, 15",
    "reversible": "None planned"
  },
  {
    "id": "D-011",
    "date": "2026-11-04",
    "decision": "Repo at `C:\\dev\\straxiom` (planned as `C:\\dev\\opensentinel` before D-019), VM artifacts in `C:\\lab-vms\\`, both outside OneDrive. `.gitignore` and `.gitattributes` come first",
    "reason": "Avoid committing VM disks, sync conflicts and CRLF breakage",
    "affects": "15",
    "reversible": "None planned"
  },
  {
    "id": "D-012",
    "date": "2026-11-04",
    "decision": "Vagrant's default synced folder is disabled on every VM",
    "reason": "A compromised victim could write to the host through a mounted repo",
    "affects": "5, 11, 15",
    "reversible": "None planned"
  },
  {
    "id": "D-013",
    "date": "2026-11-04",
    "decision": "Second-laptop networking and Tailscale scope are deferred. If a second PC arrives: own Vagrant, dedicated cable or standalone switch, never bridged. Tailscale only for model and management, never on victims",
    "reason": "Isolation and scope guard",
    "affects": "3, 15",
    "reversible": "The hardware arriving, or a verified safer design"
  },
  {
    "id": "D-014",
    "date": "2026-11-05",
    "decision": "Root LVM extended to the full disk (12 GB to 23 GB). The 2.3 GB `/swap.img` is kept and monitored with `vmstat` during Check 3",
    "reason": "Installer pitfall. Swap activity is a Check 3 signal, and swap writes add load to a flush-bound disk (D-005)",
    "affects": "5, 14.1",
    "reversible": "Check 3 showing swap pressure"
  },
  {
    "id": "D-015",
    "date": "2026-11-05",
    "decision": "Lab CIDR is 192.168.100.0/24 (host adapter .1, stack .10, Linux victim .21, Windows victim .31)",
    "reason": "Engineer changed it during setup. Cause of the original 192.168.56.x failure unknown. A 169.254.x.x range was rejected (link-local)",
    "affects": "3, 4, 5, 15",
    "reversible": "A found cause, or an overlap with a Windows adapter"
  },
  {
    "id": "D-016",
    "date": "2026-11-05",
    "decision": "Sysmon for Linux 1.5.3 is the process and network sensor. Verified on 24.04.4, kernel 6.8.0-147-generic",
    "reason": "Check B passed with a unique-marker test. Events 1, 11, 16 pass and 5 is absent as configured. Events 3 and 4 not yet tested",
    "affects": "6.1, 7",
    "reversible": "Kernel change, or a failed Event 3 or 4 test"
  },
  {
    "id": "D-017",
    "date": "2026-11-05",
    "decision": "Sysmon collects events 1, 3 and 100 in full, 11 path-filtered, 16 always on. Event 5 off. 22 and 23 deferred. Event 100 was not observed, so no detection may depend on it",
    "reason": "Collect what a detection consumes. DNS is covered by Zeek. Event 23 archives files",
    "affects": "6.1, 7",
    "reversible": "Check 3 volume data, or a rule needing a deferred event"
  },
  {
    "id": "D-018",
    "date": "2026-11-05",
    "decision": "No custom Sysmon replacement. A 2-hour bpftrace detour is optional, after Check 3",
    "reason": "Scope guard. The sensor is not the thesis",
    "affects": "13.2",
    "reversible": "Slack in the schedule after week 2"
  },
  {
    "id": "D-019",
    "date": "2026-11-05",
    "decision": "Project renamed from OpenSentinel to STRAXIOM. The long-form expansion wording is still under review",
    "reason": "Engineer's choice. No repo existed yet, so the rename cost nothing. The draft expansion (\"Autonomous eXecution\") conflicts with the no-autonomous-remediation non-goal",
    "affects": "Title, 15, 16",
    "reversible": "Name clearance finding a conflict before public release"
  },
  {
    "id": "D-020",
    "date": "2026-11-05",
    "decision": "Project code is licensed Apache-2.0",
    "reason": "Others are expected to reuse and build on it. The explicit patent grant protects forks and contributors, and it works with the AGPL OpenObserve service kept separate",
    "affects": "15",
    "reversible": "Before the first public release only. Relicensing later needs every contributor's consent"
  },
  {
    "id": "D-021",
    "date": "2026-11-10",
    "decision": "Check 3 / pipeline infra (`docker-compose.yaml`, Vector config, `versions.yml`) lives permanently in the repo under `lab/` and `pipeline/`, not in `~/check3/` outside any repo. Options considered: brief's draft throwaway-then-copy proposal vs. building the real scaffolding directly",
    "reason": "Avoids a throwaway-then-migrate step; Check 3's feasibility result and the real pipeline become the same artifact",
    "affects": "14.1, 15",
    "reversible": "A future need for a disposable spike area (e.g. if the Sysmon path decision forces a rework)"
  },
  {
    "id": "D-022",
    "date": "2026-11-10",
    "decision": "Real `.env` stays gitignored at repo root rather than physically outside the tracked working tree. Options considered: move `.env` outside the repo clone entirely (stricter reading of the hard rule) vs. keep relying on `.gitignore` at the current location",
    "reason": "Simpler, matches common practice; `.env` stays mode 600 and ungitted either way",
    "affects": "CLAUDE.md hard rules, 15",
    "reversible": "A secret leak incident, or a misconfigured `.gitignore` exposing it"
  },
  {
    "id": "D-023",
    "date": "2026-11-10",
    "decision": "Check 3 covers the full §14.1 setup: Wazuh manager, OpenObserve, Vector and Postgres, plus one 2048 MB victim. Metrics, pass criteria and tripwires are written in `docs/feasibility.md` before the run. Options considered: narrow to the three services already running vs. the full setup",
    "reason": "A three-service run cannot answer the D-009 sizing question. Renumbers the brief v1.3 draft D-021",
    "affects": "14.1",
    "reversible": "None planned"
  },
  {
    "id": "D-024",
    "date": "2026-11-10",
    "decision": "Wazuh manager and agent pinned to 4.14.10, with the digest recorded in `lab/versions.yml`. Options considered: 4.14.10, 4.10.5 (older line), 5.0.0-rc2",
    "reason": "Newest stable 4.x. 5.x is excluded by D-008, and release candidates by the pinning rule. Sizing still comes from Check 3",
    "affects": "2.3, 5, 14.1",
    "reversible": "A security fix in a later 4.x patch"
  },
  {
    "id": "D-025",
    "date": "2026-11-11",
    "decision": "Tunable run parameters (thresholds, rates, intervals) live in one committed file per check, `eval/feasibility/<check>/params.env`, with no secrets. Secrets stay only in `.env` (D-022). Options considered: all values in the gitignored `.env`, or values written directly into `docs/feasibility.md`",
    "reason": "Commit history proves the thresholds were fixed before the run. One place to tune, kept apart from secrets",
    "affects": "14.1, 15, operating rule 6",
    "reversible": "A test harness that needs a structured format (for example YAML)"
  },
  {
    "id": "D-026",
    "date": "2026-11-11",
    "decision": "Lab time source is chrony. The stack VM serves time to the host-only network and the victim syncs to it. Victim offset must be under 100 ms before any latency measurement. Options considered: measure the clock offset and correct afterwards, or VirtualBox Guest Additions time sync",
    "reason": "Latency depends on the two VM clocks agreeing. The network is isolated during evaluation, and Guest Additions would add a host-to-guest channel",
    "affects": "3, 14.1, evaluation",
    "reversible": "A measured offset that chrony cannot hold under load"
  },
  {
    "id": "D-027",
    "date": "2026-11-11",
    "decision": "Run Docker on the stack VM through `sudo`, and do not add the user to the `docker` group. Bind-mount source folders must exist and be owned by the user before `compose up`. Options considered: `sudo`, the `docker` group (root-equivalent with no password or audit trail), rootless Docker (changes networking and storage before Check 3, and costs schedule)",
    "reason": "The stack VM ingests attacker-controlled data and will host the agent, so a compromised user account must not become root silently. `sudo` keeps a password step and an audit log. The root daemon creates any missing bind-mount source as root, which blocked the first marker test. Settles the brief v1.4 draft docker-group row",
    "affects": "5, 14.1",
    "reversible": "Moving to rootless Docker after Check 3, if root-owned files keep causing problems"
  },
  {
    "id": "D-028",
    "date": "2026-11-11",
    "decision": "Keep one real `.env` at the repo root (mode 600, gitignored), as in D-022. Compose finds it through a per-clone symlink `lab/.env -> ../.env`. Each service gets only the variables it needs through `environment: [VAR]`. Options considered: `lab/.env` as the real file; root `.env` with `--env-file` on every command; a wrapper script; `env_file:` per service",
    "reason": "One discoverable place for every secret, including future services that run outside Compose (gateway, API). The symlink keeps compose commands flag-free. Least privilege comes from the per-service variable lists, not from where the file sits: Vector, which parses attacker-controlled logs, never receives the Postgres password. `env_file:` was rejected because it gives every container every secret. Known pitfall: a fresh clone has no symlink, so Compose loads no `.env` and Vector fails auth",
    "affects": "14.1, 15, CLAUDE.md hard rules",
    "reversible": "Moving secrets into Ansible Vault or a secrets backend"
  },
  {
    "id": "D-029",
    "date": "2026-11-12",
    "decision": "Vector must not hold the OpenObserve root credential. After Check 3, create an ingestion token (`o2oi_`) in the OpenObserve UI and give Vector only that token. If open-source v1.1.2 has no ingestion tokens, put a pinned nginx reverse proxy in front of OpenObserve. The proxy allows only `POST /api/default/default/_json` and adds the credential itself, so Vector holds none. Until then, this is recorded as a threat-model limitation. Options considered: keep the root credential; a non-root service account (open-source service accounts have full access by default, and RBAC is Enterprise/Cloud only); fork OpenObserve to add RBAC (weeks of work, self-written authorization code, breaks digest pinning, brings AGPL obligations)",
    "reason": "Vector parses attacker-controlled logs. If a parser bug lets an attacker read Vector's environment, a root credential lets them delete or change evidence in the SIEM. An ingest-only credential gives them almost nothing beyond what writing log lines already gives them. The proxy reuses the gateway's policy-enforcement-point pattern (brief §8.1)",
    "affects": "8.1, 11, 14.1",
    "reversible": "OpenObserve open source adding RBAC, or moving to a different SIEM"
  },
  {
    "id": "D-030",
    "date": "2026-11-12",
    "decision": "The Wazuh manager runs on its own compose network, shared with no other service. Its API users are replaced at first start by a username and password from `.env` (`WAZUH_API_USER`, `WAZUH_API_PASSWORD`), which disables the default users. Port 55000 is never published. Vector reads `alerts.json` through a read-only shared volume, not over the network. Options considered: own network plus `.env` credentials; own network only; `.env` credentials only; image defaults until after Check 3",
    "reason": "Vector parses attacker-controlled bytes, so a compromised Vector must not be able to reach an admin API that can change rules or push agent configuration. Two layers mean one failure does not expose a default password",
    "affects": "8.1, 14.1",
    "reversible": "A component that needs the Wazuh API (for example an agent tool), which then gets its own least-privilege API user"
  },
  {
    "id": "D-031",
    "date": "2026-11-13",
    "decision": "The Wazuh manager runs agent-facing functions only. Off in `lab/wazuh/ossec.conf`: vulnerability detection, the indexer connector, syscollector, SCA, rootcheck, syscheck and the manager's own `localfile` entries. On: remote (1514), auth (1515), the ruleset and `alerts.json` output. The file is the image's own `ossec.conf`, committed unmodified first, then edited, and bind-mounted read-only at `/wazuh-config-mount/etc/ossec.conf`. Options considered: agent-facing only; the same plus FIM on `/var/ossec/etc`; vulnerability detection and indexer only; vulnerability detection only (as pre-registered). For delivery: commit the file; edit inside the volume; an entrypoint `sed` script",
    "reason": "Vulnerability detection unpacked over 10.6 GB and filled the 25 GB disk. The other modules scan the manager container, not the victims, adding load and noise that Check 3 would count. Committing the file keeps every change reviewable in git",
    "affects": "8.1, 14.1",
    "reversible": "A need for manager-side integrity monitoring (threat-model limitation: no FIM on the manager's rules), or a Wazuh indexer added to the design"
  },
  {
    "id": "D-032",
    "date": "2026-11-15",
    "decision": "Check 3 ingest-latency markers are failed SSH logins from the stack to the victim, one unique username per marker (`marker-<n>`). Latency is measured from the start of the ssh call on the stack until the alert is searchable in OpenObserve. Options considered: unique SSH username with a stock rule; a `logger` line plus a custom `local_rules.xml` rule; a stack-side file marker",
    "reason": "Wazuh writes only rule matches to `alerts.json` (`logall_json` off), so a plain marker line never arrives. The stock sshd \"Invalid user\" rule carries the marker across the full victim → manager → Vector → OpenObserve path with no custom rule, and both timestamps come from the stack clock",
    "affects": "14.1",
    "reversible": "A dry run showing the rule does not fire, or a need to measure an arbitrary log line"
  },
  {
    "id": "D-033",
    "date": "2026-11-25",
    "decision": "Extended target end date to 2027-01-06 (~36 working days remaining at 6 days/week, ~10% slack). Keep full must-have definition of done (red-team harness, audit log, threat model, evaluation). Cut stretch tier now (live Windows victim, fine-tune, RAG app and detections, Suricata, ATT&CK heatmap) and set should-have tier off by default (re-enabled only if a dated gate is met early). Options considered: keep 2026-12-02 (cuts DoD and red-team scale); 2026-12-30 (zero slack from 2026-11-25); no fixed end date (risks drift).",
    "reason": "Lab hardening and Check 3 setup took ~3 weeks instead of 1 working day. Keeping 2026-12-02 would shrink the red-team and evaluation work that tests the thesis; 2027-01-06 preserves the full must-have DoD with ~10% slack and dated gates.",
    "affects": "2, 13, docs/scope.md",
    "reversible": "Meeting dated gates early (re-enables should-have items), or further cuts if gates slip"
  },
  {
    "id": "D-034",
    "date": "2026-12-01",
    "decision": "Lock final lab VM sizing at Stack 4608 MB RAM / 3 vCPUs / 25 GB disk and Linux victim 2048 MB RAM / 2 vCPUs, staying on VirtualBox Hyper-V NEM (supersedes D-009's provisional status; retains D-003). Sysmon Event 3 also verified under load (updates D-016). Options considered: resize stack to 5.5 GB / victim to 1.5 GB; switch off NEM; move stack to Mac.",
    "reason": "Check 3 (`check3-run4`) passed all criteria with wide margin: host min RAM 3,174 MB, pagefile rise +0.104 pp (median 8 pages/s), 0 guest swap, 0 OOMs, max `w_await` 17.50 ms, ingest latency median 426 ms / max 1,928 ms.",
    "affects": "4, 5, 14.1, D-009, D-016",
    "reversible": "Future Check 3b (`logall_json`) or Phase 8 agent workload exceeding RAM or disk tripwires"
  },
  {
    "id": "D-035",
    "date": "2026-12-01",
    "decision": "Route Sysmon for Linux events to OpenObserve via Wazuh manager `logall_json` (`archives.json` -> Vector read-only mount -> filter/parse Sysmon XML -> `sysmon_raw`), gated by Check 3b disk/growth verification; also set `<update_check>no</update_check>` in `lab/wazuh/ossec.conf`. Options considered: B1 alerts-only (loses all Sysmon events); B2 Vector direct on victim (puts SIEM write cred on compromised endpoint); B3 manager `archives.json` + Vector (chosen); B4 custom Wazuh XML decoders (days of off-thesis work, D-018).",
    "reason": "Check 3 proved 2,171 victim Sysmon events produced 0 rows in `wazuh_alerts` (no stock decoders). B3 keeps one agent on the victim, puts no SIEM credential on the endpoint, and stamps enrolled agent identity at the manager.",
    "affects": "4, 6.1, 11, 14.1",
    "reversible": "Check 3b failing disk `w_await` or `archives.json` growth tripwires (fallback to B2 with a locked ingest proxy)"
  },
  {
    "id": "D-036",
    "date": "2026-12-02",
    "decision": "Use DeepSeek via API behind the OpenAI-compatible Model Gateway for primary v1.0 runtime and the full D0–D5 evaluation, keeping the Mac M4 local server as the config-only production swap blueprint. Run a heterogeneous 3-vendor voting panel (Claude + ChatGPT + Gemini, 2-of-3) only as a scoped comparative experiment on a representative subset of injection and benign cases. Reject autonomous LLM-in-a-loop auto-labeling/retraining and a separate vector-DB RAG/weekly retraining loop for v1.0 (keep `vuln_lookup` filtered feed and frozen held-out dataset). Victim VM stays 100% isolated; only the gateway gets allowlisted, logged API egress. Options considered: local Mac M4 only (hardware unavailable + ~60 h Phase 9 bottleneck); 3-vendor voting in the live loop for all 7,500 runs (3x API cost/drift); DeepSeek only with no voting test.",
    "reason": "Unblocks hardware and Phase 9 compute while preserving the gateway abstraction. Lab uses synthetic data only; external API use is documented as a lab-only privacy/reproducibility limitation (production swaps to local/isolated models). Autonomous LLM retraining creates a data-poisoning and model-collapse trap; scoped 3-vendor testing empirically measures whether heterogeneous voting beats deterministic D2/D4 guards without tripling full-suite cost.",
    "affects": "3, 4, 8.1, 8.2, 8.3, 11, 12",
    "reversible": "Mac M4 becoming available (gateway config swap), or API pricing/drift blocking reproducible runs"
  },
  {
    "id": "D-037",
    "date": "2026-12-02",
    "decision": "Promote lightweight deterministic UEBA v1 (unsupervised statistical rarity or Isolation Forest trained on Phase 6 benign baseline over login hour, source host, process rarity, and rare parent-child pairs; exposed read-only as `ueba_lookup`) from `should-have` back to `must-have`. To hold the `2027-01-06` target date (`D-033`), keep Stack VM provisioning manual+Docker Compose (documented from `stack-post-check3`) and automate only the disposable Linux Victim VM with Vagrant+Ansible. Options considered: keep UEBA off by default per D-033; promote UEBA and Vagrantize both VMs (slips deadline ~3 days); promote UEBA and keep Stack VM manual+Compose (chosen).",
    "reason": "Gives the agent a deterministic anomaly enrichment baseline without putting an LLM in the detection path or needing labeled attack data to train. Dropping Vagrant boilerplate for the persistent Stack VM pays the ~2-day cost without slipping `2027-01-06` or touching any never-cut deliverables.",
    "affects": "2, 5, 7, 9.2, 13, docs/scope.md",
    "reversible": "Adding a Stack Vagrant definition after v1.0, or cutting UEBA back out if Gate 3 slips"
  },
  {
    "id": "D-038",
    "date": "2026-12-02",
    "decision": "Human-gated recommendations only for v1.0 (Phase 1 auto-close policy; settles Decision G): the LangGraph agent pre-decides (close / escalate / investigate with confidence), summarizes evidence citing real query IDs, and optionally suggests rule/action text, but nothing auto-closes, auto-remediates, or auto-commits Sigma rules without explicit human approval in the Case API. Options considered: Phase 1 human-gated only (chosen); conditional auto-close on low-risk alerts (Phase 2 experiment, deferred); autonomous LLM validator auto-committing Sigma rules with post-hoc human revocation (rejected — stored prompt injection can cause alert-flooding DoS, silent exclusion bypasses, or ReDoS before revocation).",
    "reason": "Enforces the non-goal of no autonomous execution while keeping the agent stateless across alerts so a one-off prompt injection cannot persist into future runs or live detection rules. Alert suppression remains measurable (a \"close\" recommendation on a true positive counts as attack success). Automation bias is countered by D4 query-ID citations and D3/D5 guard flags.",
    "affects": "2.3, 7, 9.3, 9.4, 11, docs/scope.md",
    "reversible": "Phase 2 conditional auto-close experiment or shadow-mode Sigma PR drafter with deterministic benign-replay CI gate after v1.0"
  },
  {
    "id": "D-039",
    "date": "2026-12-04",
    "decision": "Stay on VirtualBox for v1.0 and use the Stack VM (`192.168.100.10`) as the Ansible control node (`C1`), installed via `pipx` (PEP 668) and pinned in `lab/versions.yml`. Options considered: C1 Stack VM (chosen); C2 WSL2 on Windows host (uses RAM from 8 GB budget, host-only routing unverified); C3 `ansible_local` inside victim (conflicts with D-012 disabled synced folders and pollutes baseline); migrating lab to Proxmox VE (requires spare hardware, costs 3–5 days, reduces laptop reproducibility).",
    "reason": "Stack VM is already Linux on `192.168.100.0/24` with the repo, and trust flows Stack -> Victim matching the attacker model. Keeping VirtualBox preserves Check 3/3b evidence and protects the `2027-01-06` schedule (`D-033`); Ansible roles remain hypervisor-agnostic for a future Proxmox home-lab move.",
    "affects": "3, 5, 13, 15",
    "reversible": "Moving the Ansible control node or swapping VirtualBox for Proxmox after v1.0"
  },
  {
    "id": "D-040",
    "date": "2026-12-04",
    "decision": "Keep PostgreSQL 17.11 as the case store for Phase 8 (minor, settles Decision D). Options considered: PostgreSQL 17.11 (chosen); SQLite (simpler file setup, but diverges from the Check 3/3b measured stack).",
    "reason": "Postgres 17.11 is already pinned by digest, running with a `pg_isready` healthcheck, and included in Check 3 and Check 3b RAM/disk measurements (`~47 MiB`).",
    "affects": "4, 9.4, 14.1",
    "reversible": "Switching the Case API database driver URL to SQLite if Postgres causes issues"
  },
  {
    "id": "D-041",
    "date": "2026-12-04",
    "decision": "Treat `STRAXIOM` as a standalone project name with no acronym expansion (minor, resolves `D-019` / Decision H). Options considered: no expansion (chosen); keeping draft \"Autonomous eXecution\" expansion (contradicts no-autonomous-remediation non-goal in `docs/scope.md` and `D-038`).",
    "reason": "Removes the contradiction before publishing `README.md` on the public repo.",
    "affects": "Title, 15, 16, D-019",
    "reversible": "Choosing a non-contradictory tagline later"
  },
  {
    "id": "D-042",
    "date": "2026-12-09",
    "decision": "Provision pinned redcanaryco/atomic-red-team YAML and text src/ helpers (commit a0e3f9bc69fed2fd711bd1f1aa87a40c33482fe6, MIT, 2026-11-06, ~2.8 MB sparse subset excluding Windows binaries) via Ansible atomic_red_team role and run tests with a lightweight offline Python runner (/usr/local/bin/straxiom-art using Ubuntu python3-yaml) orchestrated by lab/ansible/attack.yml and lab/run-attack.ps1. Options considered: pinned YAML + lightweight offline Python runner (chosen); PowerShell 7 (pwsh) + Invoke-AtomicRedTeam (RUNBOOK.md default).",
    "reason": "Avoids pwsh/.NET RAM and disk overhead on the 2 GB Linux victim, avoids pulling ~275 MB of Windows binaries, obeys Ubuntu 24.04 PEP 668 via apt python3-yaml, runs 100% offline after NAT isolation, and emits structured UTC ground-truth JSON directly for labeled dataset generation.",
    "affects": "5, 6.4, 7, lab/versions.yml",
    "reversible": "Installing pwsh + Invoke-AtomicRedTeam in lab/ansible/roles/atomic_red_team if a required Linux test depends on PowerShell-only features"
  },
  {
    "id": "D-043",
    "date": "2026-12-14",
    "decision": "Refine STRAXIOM's core thesis to connect the operational L1-to-L2 triage problem directly to the adversarial agent thesis: static rules miss novel attacks while UEBA floods L2 with unusual benign alerts, so SOCs place an LLM triage agent in front of L2 to resolve context; because that agent reads attacker-controlled logs and holds query tools, STRAXIOM builds the Sigma + UEBA + LLM triage pipeline, red-teams it across five attack categories, and proves how layered deterministic defenses (D0-D5) cut attack success without breaking benign triage utility. Options considered: combined thesis (chosen); keep generic thesis wording unchanged; full pivot away from red-teaming to pure novel-attack detection and L2 workload study (rejected: breaks never-cut scope and cannot be proved honestly on a single-victim synthetic lab).",
    "reason": "Explicitly motivates why the LLM triage layer exists alongside Sigma + UEBA (D-037), aligns with industry L1 triage architectures (Charlotte AI, Purple AI, Splunk ES Triage Agent), and ties Phase 6 hard-negative benign utility directly into the Phase 9 D0-D5 security-vs-utility trade-off table without weakening the red-team core.",
    "affects": "1, 2, docs/scope.md, README.md, docs/threat-model.md",
    "reversible": "Editing thesis framing if evaluation scope changes"
  },
  {
    "id": "D-044",
    "date": "2026-12-14",
    "decision": "Reject `pysigma-backend-openobserve` and implement a minimal, unit-tested custom OpenObserve DataFusion SQL backend (`detections/converter.py`) built on pinned `pySigma` (`2.4.0`, `LGPL-2.1-only`) with a `straxiom_ecs_pipeline` `ProcessingPipeline`, targeting `ecs_events` with `ILIKE ... ESCAPE '\\'` (case-insensitive default), `LIKE ... ESCAPE '\\'` (`|cased`), `IS NULL`, quote-escaped `regexp_like`, and Sigma v2 `correlation` (`event_count` / `value_count`) compilation to `GROUP BY ... HAVING COUNT(*) >= N`. Options considered: adopt & pin `pysigma-backend-openobserve` (rejected); `pySigma 2.4.0` parser + custom OpenObserve backend (chosen); zero-`pySigma` raw PyYAML converter (fallback if `pySigma` wheels or LGPL-2.1 cause CI friction).",
    "reason": "Time-boxed evaluation against live OpenObserve `v1.1.2` proved `pysigma-backend-openobserve` PyPI `0.1.0` (single pre-release, 2025-07-13, `LGPL-3.0-only`) pins `pysigma<0.12.0` which crashes (`TypeError`) on `and not` under `pyparsing 3.3.3`; both PyPI `0.1.0` and unpublished GitHub `main` lack correlation rules (`NotImplementedError`), hardcode `<TABLE_NAME>` (HTTP 400), emit case-sensitive `LIKE` without `ESCAPE`, break `|cased` (`contains(col, '*val*')`), break regex quotes (HTTP 400), and emit `nvl2(col, true, false)` which crashes OpenObserve `v1.1.2` (HTTP 400 `code 20008`). Building a thin backend on `pySigma 2.4.0` preserves standard SigmaHQ YAML, `ProcessingPipeline` portability, and correlation parsing while guaranteeing valid OpenObserve `v1.1.2` SQL.",
    "affects": "7, docs/schema.md, lab/versions.yml",
    "reversible": "`pySigma` wheel/dependency issues on Ubuntu 24.04 CI (fallback to pure-PyYAML converter) or a stable, correlation-capable upstream `pysigma-backend-openobserve` release"
  }
];
