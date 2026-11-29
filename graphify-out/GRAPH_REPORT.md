# Graph Report - NotificationForwarder  (2026-11-29)

## Corpus Check
- 68 files · ~56,534 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .xml 10, (none) 6, .cmd 4)

## Summary
- 822 nodes · 1320 edges · 59 communities (43 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9c48bee7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MainActivity.kt
- QueueCrypto.kt
- NotificationRepository
- Windows laptop startup and recovery
- QueueDao
- QueueMigrationInstrumentedTest.kt
- WorkerScheduler.kt
- SettingsStore
- WebhookClient
- hermes-worker.js
- server.js
- SensitiveNotificationFilter
- ingestion.test.js
- outage-receiver.js
- outage-receiver.test.js
- package.json
- server.test.js
- Ingestion hardening implementation report
- Call
- Run ingestion integration tests on an Android phone
- MainScreen
- Ingestion hardening — progress and continuation
- HomeScreen
- readRoutes.test.js
- .onCreate
- Build & Release APK workflow
- AppTab
- Namespace rename plan
- Independent ingestion implementation sign-off
- Q: Audit sensitive banking notification data flows, persistence, logging, exported components and dependencies
- gradlew
- Design.md
- appsettings
- c_users_kean5_onedrive_desktop_project_notificationforwarder_webhook_server_createapp
- c_users_kean5_onedrive_desktop_project_notificationforwarder_webhook_server_loadconfig
- c_users_kean5_onedrive_desktop_project_notificationforwarder_webhook_storage_opennotificationstore
- filtermode
- preparedwebhookrequest
- sendresult
- Luna ingestion hardening review
- WebhookClient.kt
- Durable receiver implementation report
- High-Severity Fix Implementation Report
- QueueWorker
- NotificationPayload
- Hermes synthetic processing setup
- WebhookClientTest.kt
- .responseCall
- Hermes finance bridge project scope
- Sensitive notification security audit
- Callback
- Project diary current independent sign-off
- validateConfig

## God Nodes (most connected - your core abstractions)
1. `NotificationRepository` - 50 edges
2. `QueueDao` - 31 edges
3. `SettingsStore` - 31 edges
4. `WebhookClient` - 20 edges
5. `QueueMigrationInstrumentedTest` - 19 edges
6. `NotificationPayload` - 19 edges
7. `createApp()` - 17 edges
8. `MainScreen()` - 15 edges
9. `Call` - 15 edges
10. `QueueItem` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Project diary current independent sign-off` --references--> `Windows laptop startup and recovery`  [EXTRACTED]
  Dairy.md → webhook/windows/README.md
- `Hermes finance bridge project scope` --references--> `NotificationForwarder current README`  [EXTRACTED]
  PROJECT.md → README.md
- `Hermes finance bridge project scope` --references--> `Sensitive notification security audit`  [EXTRACTED]
  PROJECT.md → SECURITY_AUDIT.md
- `Hermes finance bridge project scope` --references--> `Coordinated ingestion setup`  [EXTRACTED]
  PROJECT.md → SETUP.md
- `Hermes finance bridge project scope` --references--> `Hermes synthetic processing setup`  [EXTRACTED]
  PROJECT.md → webhook/HERMES_SETUP.md

## Import Cycles
- None detected.

## Communities (59 total, 10 thin omitted)

### Community 0 - "MainActivity.kt"
Cohesion: 0.03
Nodes (62): arrangement, button, card, carddefaults, channel, collectasstate, collectlatest, column (+54 more)

### Community 1 - "QueueCrypto.kt"
Cohesion: 0.13
Nodes (17): aeadbadtagexception, EncryptedQueuePayload, QueueCrypto, QueueKeyMissingException, QueuePayloadCorruptException, base64, cipher, gcmparameterspec (+9 more)

### Community 2 - "NotificationRepository"
Cohesion: 0.09
Nodes (9): QueueMigrationInstrumentedTest, Corrupt, DecryptionResult, KeyMissing, Flow, NotificationRepository, Success, PendingQueueItem (+1 more)

### Community 3 - "Windows laptop startup and recovery"
Cohesion: 0.20
Nodes (10): Current ingestion architecture, Android receiver worker boundaries, Current verification records, At-least-once inference limitation, Windows laptop startup and recovery, Machine-specific settings and ngrok binary, Recovery boundary and sleep limitation, NotificationForwarder-Laptop scheduled task (+2 more)

### Community 4 - "QueueDao"
Cohesion: 0.06
Nodes (19): Flow, QueueDao, QueueConverters, QueueItem, QueueMetrics, QueueStatus, FAILED, PENDING (+11 more)

### Community 5 - "QueueMigrationInstrumentedTest.kt"
Cohesion: 0.08
Nodes (23): after, androidjunit4, Context, SharedPreferences, ContextWrapper, AppDatabase, Callback, androidx (+15 more)

### Community 6 - "WorkerScheduler.kt"
Cohesion: 0.09
Nodes (20): Context, T, SecureInitialization, NotificationForwarderApp, BootCompletedReceiver, Context, Context, WorkerScheduler (+12 more)

### Community 7 - "SettingsStore"
Cohesion: 0.06
Nodes (32): buildHeadersPreview(), AppNotificationListenerService, RecentEvent, AppSettings, AuthMode, BEARER, CUSTOM, NONE (+24 more)

### Community 8 - "WebhookClient"
Cohesion: 0.27
Nodes (6): PreparedWebhookRequest, Ready, Rejected, SendResult, WebhookClient, settings

### Community 9 - "hermes-worker.js"
Cohesion: 0.06
Nodes (44): ref_node_assert_strict, ref_node_child_process, ref_node_test, crypto, { DatabaseSync }, fs, inferNotification(), webhook_hermes_worker_lease_ms (+36 more)

### Community 10 - "server.js"
Cohesion: 0.13
Nodes (22): serve(), closeStorage(), createApp(), crypto, { DEFAULT_DATABASE_PATH, openNotificationStore }, dotenv, { evaluate: filterSensitiveNotification }, express (+14 more)

### Community 11 - "SensitiveNotificationFilter"
Cohesion: 0.07
Nodes (14): RetryPolicy, FilterRejection, Rule, SensitiveNotificationFilter, QueuePayloadTest, RetryPolicyTest, Fixture, SensitiveNotificationFilterTest (+6 more)

### Community 12 - "ingestion.test.js"
Cohesion: 0.09
Nodes (23): ref_node_http, ref_node_worker_threads, test_fixtures_sensitive_notifications, assert, { CATALOGUE_VERSION, evaluate, normalize }, { createApp, loadConfig, validateConfig }, crypto, { DatabaseSync } (+15 more)

### Community 13 - "outage-receiver.js"
Cohesion: 0.18
Nodes (13): ref_node_os, ref_node_readline, withReceiver(), { createApp, loadConfig }, createOutageReceiver(), fs, { openNotificationStore }, os (+5 more)

### Community 14 - "outage-receiver.test.js"
Cohesion: 0.18
Nodes (10): ref_node_crypto, ref_node_events, assert, { createOutageReceiver }, fs, { once }, os, path (+2 more)

### Community 15 - "package.json"
Cohesion: 0.08
Nodes (24): dotenv, express, author, dependencies, dotenv, express, description, engines (+16 more)

### Community 16 - "server.test.js"
Cohesion: 0.08
Nodes (12): ref_node_net, { after, test }, assert, { createApp, loadConfig, start, validateConfig }, { DatabaseSync }, fs, net, { openNotificationStore, resolveDatabasePath } (+4 more)

### Community 17 - "Ingestion hardening implementation report"
Cohesion: 0.14
Nodes (13): 1. Requirement completion and deviations, 2026-09-21 test completion amendment (runtime status superseded above), 2026-09-22 device-test result (historical checkpoint before this review), 2026-09-22 Luna review and graph refresh, 2026-09-24 independent repository sign-off, 2. Changed behavior and interfaces, 3. Filter catalogue and coverage, 4. Validation commands and results (+5 more)

### Community 18 - "Call"
Cohesion: 0.15
Nodes (7): DeliveryCoordinator, T, Call, mutex, noncancellable, withcontext, withlock

### Community 19 - "Run ingestion integration tests on an Android phone"
Cohesion: 0.20
Nodes (9): 1. Prepare the phone, 2. Prepare PowerShell, 3. Run the tests, 4. Optional cleanup, Controlled device outage acceptance, Outage and recovery, Run ingestion integration tests on an Android phone, Scope (+1 more)

### Community 20 - "MainScreen"
Cohesion: 0.23
Nodes (14): QueueEntry, DropdownSelector(), FilterScreen(), MainScreen(), parseKeyValuePairs(), QueueScreen(), QueueStatusBadge(), saveSettings() (+6 more)

### Community 21 - "Ingestion hardening — progress and continuation"
Cohesion: 0.22
Nodes (8): Current checkpoint — 2026-09-26, Implemented in the checkout, Ingestion hardening — progress and continuation, Main records, Next-session handoff: outage retry loss, Operational constraints, Unfinished work — do not treat as accepted, Verified

### Community 22 - "HomeScreen"
Cohesion: 0.24
Nodes (10): QueueStats, HomeScreen(), isBatteryUnrestricted(), isNotificationListenerEnabled(), androidx, Context, openBatterySettings(), QueueStatCard() (+2 more)

### Community 23 - "readRoutes.test.js"
Cohesion: 0.11
Nodes (19): ref_node_fs, ref_node_path, ref_node_sqlite, installReadRoutes(), parseListQuery(), assert, config, { createApp, validateConfig } (+11 more)

### Community 24 - ".onCreate"
Cohesion: 0.22
Nodes (8): MainActivity, AppTheme(), Bundle, color, ComponentActivity, composable, darkcolorscheme, materialtheme

### Community 25 - "Build & Release APK workflow"
Cohesion: 0.40
Nodes (5): Build & Release APK workflow, Temurin JDK 17, Signed release APK, Tagged GitHub releases, Versioned APK artifacts

### Community 26 - "AppTab"
Cohesion: 0.40
Nodes (5): AppTab, FILTER, HOME, QUEUE, WEBHOOK

### Community 27 - "Namespace rename plan"
Cohesion: 0.29
Nodes (6): Decision, Final review (parent agent), Final review results, Graphify assessment, Implementation (Luna, xhigh), Namespace rename plan

### Community 28 - "Independent ingestion implementation sign-off"
Cohesion: 0.33
Nodes (5): Evidence and limitations, Independent ingestion implementation sign-off, Remaining acceptance gates, Source review, Verdict

### Community 29 - "Q: Audit sensitive banking notification data flows, persistence, logging, exported components and dependencies"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Audit sensitive banking notification data flows, persistence, logging, exported components and dependencies, Source Nodes

### Community 30 - "gradlew"
Cohesion: 0.83
Nodes (3): gradlew script, die(), warn()

### Community 45 - "Luna ingestion hardening review"
Cohesion: 0.15
Nodes (12): Astra review request, Changes made in this handoff, Evidence limitations retained as unresolved review items, Findings and dispositions, Graph outcome, Luna ingestion hardening review, No confirmed implementation blocker, Remaining rollout and live acceptance (+4 more)

### Community 46 - "WebhookClient.kt"
Cohesion: 0.17
Nodes (10): EndpointValidator, call, gsonbuilder, jsonparser, OkHttpClient, resume, suspendcancellablecoroutine, tohttpurlornull (+2 more)

### Community 47 - "Durable receiver implementation report"
Cohesion: 0.17
Nodes (11): 10. Follow-up status — 2026-09-18, 1. Outcome, 2. Baseline, 3. Changes, 4. Contract, 5. Verification table, 6. Durability evidence, 7. Limitations and deviations (+3 more)

### Community 48 - "High-Severity Fix Implementation Report"
Cohesion: 0.17
Nodes (12): 1. Transport, logging and backups (H1-H4), 2. Secure initialization and encrypted queue (H5-H6), 3. Retention and cleanup (H5), 4. Policy enforcement, revisions, and cancellation (H6), 5. Hardened Node receiver (H7), Astra review checklist, Astra review follow-up, Follow-up status — 2026-09-18 (+4 more)

### Community 49 - "QueueWorker"
Cohesion: 0.33
Nodes (6): DeliveryPlan, CoroutineWorker, Result, QueueWorker, Ready, Rejected

### Community 51 - "Hermes synthetic processing setup"
Cohesion: 0.22
Nodes (10): Webhook configuration guidance, NotificationForwarder current README, Coordinated ingestion setup, Live transport acceptance checklist, Queue-preserving coordinated upgrade, Quiet stdin classification boundary, Hermes synthetic processing setup, Durable claim leases and bounded retries (+2 more)

### Community 52 - "WebhookClientTest.kt"
Cohesion: 0.25
Nodes (7): Callback, asserttrue, protocol, request, runblocking, timeout, toresponsebody

### Community 54 - "Hermes finance bridge project scope"
Cohesion: 0.29
Nodes (7): Bounded transport retention and recovery, Hermes finance bridge project scope, Historical and user-reported evidence boundaries, Graph navigation limits, Remaining operational limitations, Independent repository sign-off complete, Schema-v2 transport contract

### Community 55 - "Sensitive notification security audit"
Cohesion: 0.29
Nodes (6): Sensitive notification security audit, Historical high-severity findings H1-H7, Medium findings M1-M5, H1-H7 remediation status, Application UID trust boundary, Static audit verification limits

### Community 56 - "Callback"
Cohesion: 0.40
Nodes (4): Callback, Callback, java, okhttp3

### Community 57 - "Project diary current independent sign-off"
Cohesion: 0.33
Nodes (6): Project diary current independent sign-off, Documentation validation, Graph refresh outcome and limits, Independent ingestion sign-off complete, Synthetic rollout and live acceptance pending, Review evidence chronology

### Community 58 - "validateConfig"
Cohesion: 0.40
Nodes (4): validateConfig(), config, { loadConfig, validateConfig }, [major, minor]

## Knowledge Gaps
- **215 isolated node(s):** `HOME`, `WEBHOOK`, `FILTER`, `QUEUE`, `KeyMissing` (+210 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 435 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `NotificationRepository` connect `NotificationRepository` to `MainActivity.kt`, `QueueMigrationInstrumentedTest.kt`, `SettingsStore`, `WebhookClient`, `QueueWorker`, `MainScreen`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Why does `SettingsStore` connect `SettingsStore` to `MainActivity.kt`, `NotificationRepository`, `QueueMigrationInstrumentedTest.kt`, `WorkerScheduler.kt`, `WebhookClient`, `QueueWorker`, `MainScreen`, `.onCreate`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `NotificationPayload` connect `NotificationPayload` to `MainActivity.kt`, `QueueCrypto.kt`, `NotificationRepository`, `QueueMigrationInstrumentedTest.kt`, `WebhookClient`, `SensitiveNotificationFilter`, `WebhookClient.kt`, `MainScreen`, `WebhookClientTest.kt`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **What connects `HOME`, `WEBHOOK`, `FILTER` to the rest of the system?**
  _215 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MainActivity.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.031746031746031744 - nodes in this community are weakly interconnected._
- **Should `QueueCrypto.kt` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Should `NotificationRepository` be split into smaller, more focused modules?**
  _Cohesion score 0.09049773755656108 - nodes in this community are weakly interconnected._