/* ═══════════════════════════════════════════════════
   mov-showcase — the entire content of the page

   Every zone, group, object and arc is declared here once. render.js builds
   the DOM from this and nothing else, so there is no object on the page that
   is not in this file and no text written in two places. verify/check.py fails
   the build if an arc names an object that does not exist, if an object sits
   in a zone or group that was never declared, or if an object has no arc at
   all — an island on a map about relationships is a content bug, not a layout
   one.

   Every value shown is one mov actually produced against a real subscription,
   copied from the workspace or from the tool's own output. The single
   exception is the budget alert address, replaced with a neutral one because
   this page is public.

   Classic script, no imports: ES modules are blocked over file://, and this
   page has to open by double-clicking it.
   ═══════════════════════════════════════════════════ */

window.MOV = window.MOV || {};

/* ─── ZONES ─────────────────────────────────────────
   Four places a deployment lives, laid out as islands rather than columns.
   `span` is how many twelfths of the map an island takes: they hold different
   amounts, so they are different sizes. Three equal pillars is what a grid
   gives you when nobody decides, and it is not a decision.
   ─────────────────────────────────────────────────── */
window.MOV.ZONES = [
  {
    id: "machine",
    letter: "A",
    span: 7,
    name: "Your machine",
    note: "Files you own and can read. Nothing here is Azure's.",
  },
  {
    id: "github",
    letter: "B",
    span: 5,
    name: "GitHub",
    note: "Where the code lives. mov never uploads a file to a server.",
  },
  {
    id: "azure",
    letter: "C",
    span: 9,
    name: "Azure",
    note: "Where it becomes real. The only zone that bills you.",
  },
  {
    id: "cloudflare",
    letter: "D",
    span: 3,
    name: "Cloudflare",
    note: "Names, a tunnel and a sign-in door, when a profile asks for them.",
  },
];

/* ─── GROUPS ────────────────────────────────────────
   Clusters inside a zone. A flat list per zone flattened structure that is
   really there: vnet, subnet and nsg are one thing, pip, nic and vm are
   another, and only the arcs said so. Grouping says it in the layout, and puts
   related objects close enough that the arcs between them stay short.

   Order here is the order down the zone.
   ─────────────────────────────────────────────────── */
window.MOV.GROUPS = [
  { id: "tools", zone: "machine", name: "Tools" },
  { id: "declared", zone: "machine", name: "What you declare" },
  { id: "produced", zone: "machine", name: "What mov writes back" },

  { id: "yours", zone: "github", name: "Your code" },
  { id: "built", zone: "github", name: "What Actions builds" },
  { id: "upstream", zone: "github", name: "Where mov comes from" },

  { id: "account", zone: "azure", name: "Account" },
  { id: "environment", zone: "azure", name: "Environment" },
  { id: "network", zone: "azure", name: "Network" },
  { id: "machine-c", zone: "azure", name: "The machine" },
  { id: "apps", zone: "azure", name: "Container Apps" },
  { id: "access", zone: "azure", name: "Identity and roles" },
  { id: "anytype", zone: "azure", name: "Any other type" },

  { id: "edge", zone: "cloudflare", name: "In front of it" },
];

/* ─── OBJECTS ───────────────────────────────────────
   `kind` is used for the glyph and nothing else.

   `short` is what the card says, `name` is what the thing is really called.
   Eight cards in Zone C carrying the same company token said nothing eight
   times; the generated name is worth more in the panel, where it reads as
   evidence that the patterns in naming.json produced it.
   ─────────────────────────────────────────────────── */
window.MOV.OBJECTS = [
  /* ── Zone A — your machine ── */
  {
    id: "shell",
    zone: "machine",
    group: "tools",
    kind: "shell",
    name: "Your shell",
    blurb: "PowerShell, any OS.",
    detail:
      "mov is a command you type. Windows, macOS and Linux, same PowerShell. It installs per-user and never asks for administrator rights.",
  },
  {
    id: "mov",
    zone: "machine",
    group: "tools",
    kind: "tool",
    name: "mov",
    blurb: "The tool.",
    detail:
      "Reads your JSON, works out every name and parameter, drives the Azure CLI. It knows nothing about Azure on its own: no region, size, image or API version appears in its source, and a test fails the build if one does. The JSON can start from a full-screen picker over the live catalogue instead of from memory.",
    evidence: {
      language: "text",
      text: "mov new                 pick from the catalogue, get a profile\nmov plan selfhosted     what would change\nmov up selfhosted       make it so\nmov down selfhosted     delete the lot",
    },
  },
  {
    id: "catalog",
    zone: "machine",
    group: "tools",
    kind: "file",
    short: "Catalogue",
    name: "state/catalog/providers.json",
    blurb: "What this subscription can build.",
    detail:
      "Every resource type the subscription offers, read from Azure and kept with its age on it: 317 namespaces, 4,694 types on the one this page was built from. Microsoft's published schemas add what each type needs and what it brings along. mov ships no list of its own, so there is nothing here to go stale in code.",
    evidence: {
      language: "text",
      text: "mov catalog show Microsoft.Web/sites\n  brings along:\n    Microsoft.Web/serverfarms   properties.serverFarmId (curated)\n    another resource (unknown)  customDomainVerificationId (suggestion)",
    },
  },
  {
    id: "az",
    zone: "machine",
    group: "tools",
    kind: "tool",
    name: "Azure CLI",
    blurb: "What actually talks to Azure.",
    detail:
      "mov shells out to `az`. Everything it does is a command you could have typed yourself. Every one is recorded.",
  },
  {
    id: "cf",
    zone: "machine",
    group: "tools",
    kind: "tool",
    name: "Cloudflare CLI",
    blurb: "What talks to Cloudflare.",
    detail:
      "For a profile that reaches for Cloudflare, mov shells out to `cf`, Cloudflare's own CLI, the way it does to `az`: records, a tunnel for a machine with no open port, an Access sign-in door with Entra ID behind it. Sign in once with `cf auth login`. A request body goes through a file, so no secret is on a command line. mov down deletes what the run made, by id, and nothing else in the zone.",
  },
  {
    id: "workspace",
    zone: "machine",
    group: "declared",
    kind: "file",
    short: "Workspace file",
    name: "mov.workspace.json",
    blurb: "The subscriptions it manages, in any tenant.",
    detail:
      "The recipe book, not the kitchen. The subscriptions it manages are declared here, each with the tenant it lives in, and one of them is the pin, which every command acts on unless told otherwise. The subscription acted on decides the tenant, its people and its app registrations included. Deploying to the wrong one cannot be undone. The pin is the default for that reason, never a flag you must remember.",
    evidence: {
      language: "json",
      text: '{\n  "name": "acme-azure",\n  "azure": {\n    "tenantId": "00000000-…",\n    "subscriptions": [\n      { "id": "00000000-…", "name": "ACME - Azure subscription",\n        "paths": { "billing": "billing.json" } },\n      { "id": "00000000-…", "name": "Acme - dev",\n        "tenantId": "00000000-…",\n        "paths": { "directory": "directory-acme.json" } }\n    ],\n    "defaultSubscription": "00000000-…"\n  }\n}',
    },
  },
  {
    id: "naming",
    zone: "machine",
    group: "declared",
    kind: "file",
    short: "Naming patterns",
    name: "naming.json",
    blurb: "One pattern per resource type.",
    detail:
      "Every name in Azure comes from here, with the rule it has to satisfy. A name that breaks its rule is a hard error. mov will not truncate a storage account to make it fit.",
    evidence: {
      language: "json",
      text: '"patterns": {\n  "resourceGroup": "rg-{company}-{env}",\n  "virtualMachine": "vm-{company}-{purpose}",\n  "storageAccount": "st{company}{user}{seq:02d}"\n}',
    },
  },
  {
    id: "defaults",
    zone: "machine",
    group: "declared",
    kind: "file",
    short: "Defaults",
    name: "defaults.json",
    blurb: "What every environment inherits.",
    detail:
      "Region, tags, budget, VM size, admin user, host packages. A profile only states what makes it different. Nothing here is a code-side fallback: a missing value names the file that should have supplied it.",
    evidence: {
      language: "json",
      text: '"location": "swedencentral",\n"cost": { "amount": 200, "currency": "SEK" },\n"itemDefaults": {\n  "compute.vms": {\n    "size": "Standard_B2ts_v2",\n    "image": "Ubuntu2404"\n  }\n}',
    },
  },
  {
    id: "profile",
    zone: "machine",
    group: "declared",
    kind: "file",
    short: "Environment profile",
    name: "profiles/selfhosted.json",
    blurb: "One environment, described.",
    detail:
      "Which stages run, the address space, the firewall rules, how many machines. This is the file you edit. Everything in Zone C exists because something in here asked for it.",
    evidence: {
      language: "json",
      text: '"env": "selfhosted",\n"stages": ["preflight","rg","network","cost","compute","verify"],\n"network": {\n  "addressSpace": "10.20.0.0/16",\n  "subnets": [{ "purpose": "web", "prefix": "10.20.1.0/24" }]\n}',
    },
  },
  {
    id: "keys",
    zone: "machine",
    group: "produced",
    kind: "key",
    short: "Keys",
    name: "keys/",
    blurb: "One key per environment.",
    detail:
      "Generated at deploy, alongside a workspace-local ssh_config. Teardown deletes it: an old key is a way into the next build. Your ~/.ssh is never touched. The config also says how each machine is reached. A VM declared via another VM hops through it, and a VM declared via a bastion is reached by az with this key.",
    evidence: {
      language: "text",
      text: "keys/\n  mov-selfhosted       the private key, this environment only\n  mov-selfhosted.pub   what Azure put on the machine\n  ssh_config           so `mov ssh selfhosted` needs no global config",
    },
  },
  {
    id: "state",
    zone: "machine",
    group: "produced",
    kind: "file",
    short: "State",
    name: "state/",
    blurb: "What Azure said back.",
    detail:
      "Which deployments ran, what they returned, and every command issued. `mov status` reads it, teardown targets it, and `mov docs` turns it into a record of the work.",
  },

  /* ── Zone B — GitHub ── */
  {
    id: "app-repo",
    zone: "github",
    group: "yours",
    kind: "repo",
    name: "Your application repo",
    blurb: "What the server serves.",
    detail:
      "An ordinary repository of yours. The machine clones it on first boot. mov copies nothing onto the host, so there is no step where a file leaves your laptop.",
  },
  {
    id: "bootstrap",
    zone: "github",
    group: "yours",
    kind: "script",
    name: "scripts/bootstrap.sh",
    blurb: "What the host becomes.",
    detail:
      "One script, run as root once the packages are in. It is yours, not mov's. mov ships a starting point to copy and edit, and runs only what is in your repository.",
    evidence: {
      language: "text",
      text: "MOV_ENV       the environment that produced this host\nMOV_REPO      owner/name that was cloned\nMOV_REF       the branch or tag\nMOV_APP_DIR   where it landed",
    },
  },
  {
    id: "actions",
    zone: "github",
    group: "built",
    kind: "script",
    short: "Actions",
    name: "GitHub Actions",
    blurb: "Builds the image on a push.",
    detail:
      "A workflow in your repository builds the app's container image on every push that changes it and publishes it tagged with the commit. mov builds nothing: the profile names the image and the app pulls it.",
  },
  {
    id: "image",
    zone: "github",
    group: "built",
    kind: "release",
    short: "Container image",
    name: "ghcr.io/dev/acme-form:sha-5ea8ac3",
    blurb: "What the app runs.",
    detail:
      "Published on ghcr.io and public, so the environment pulls it with no registry credential. A new tag in the profile is a new revision of the app on the next up.",
  },
  {
    id: "releases",
    zone: "github",
    group: "upstream",
    kind: "release",
    name: "mov releases",
    blurb: "Where updates come from.",
    detail:
      "Each release carries a wheel: the tool and nothing else. No git history, no test suite, no docs. `mov update` fetches the newest and then checks the version actually changed.",
  },
  {
    id: "gh",
    zone: "github",
    group: "upstream",
    kind: "tool",
    name: "gh",
    blurb: "The credential you already have.",
    detail:
      "Downloads go through gh when it is present, so a private repository installs and updates exactly like a public one. No token to paste, no secret in a config file.",
  },

  /* ── Zone C — Azure ── */
  {
    id: "tenant",
    zone: "azure",
    group: "account",
    kind: "cloud",
    name: "Tenant",
    blurb: "The directory it all belongs to.",
    detail:
      "Identity lives here, above any subscription. Users and groups get their own lifecycle because deleting a resource group should not delete a person.",
  },
  {
    id: "subscription",
    zone: "azure",
    group: "account",
    kind: "cloud",
    name: "Subscription",
    blurb: "The one mov is pinned to.",
    detail:
      "Where resources live and what spend is measured against. The invoice itself is issued a level up. The one mov.workspace.json pins. Every command says which it is and points az at it before its first call. Each keeps its own deployments and its own catalogue, and one in another tenant is declared in the same workspace with its tenantId. What it carries on its own, whichever environment is up or none, is declared in subscription.json: its budget. mov subscription up puts that budget there, and mov down never touches it. What the offer allows, and how many cores and public addresses are left in the region, is what mov subscription show says: a free trial gets four and three, and no increases.",
  },
  {
    id: "billing",
    zone: "azure",
    group: "account",
    kind: "cost",
    name: "Billing account",
    blurb: "Who can actually pay.",
    detail:
      "The invoice is issued here, above the subscription. Billing roles are a third permission system, separate from Azure RBAC and from Entra directory roles. Owner on the subscription grants nothing over the bill. Global Administrator grants nothing over it either. Only somebody who already holds a billing role can hand one to anybody else, so it cannot be bootstrapped -- but it can be granted by command. mov declares who may see and pay in billing.json and applies it, and asks Azure what each identity may actually do rather than trusting a description of the role.",
    evidence: {
      language: "text",
      text: "mov billing matrix\n  spn-acme-norole   (nothing)                   none   Forbidden\n  spn-acme-reader   Billing account reader        18   yes\n  spn-acme-owner    Billing account owner         43   yes",
    },
  },
  {
    id: "entra",
    zone: "azure",
    group: "account",
    kind: "people",
    name: "Users and groups",
    blurb: "Tenant-scoped, kept apart.",
    detail:
      "mov creates Entra ID users and groups, and never removes them as part of tearing an environment down. Deleting a resource group is routine. Deleting a person is not. A person, group or service principal the tenant already has is named under `existing`, looked up, given roles, and never touched. Administrative units are made here too, for a role over some people and no one else.",
  },
  {
    id: "rg",
    zone: "azure",
    group: "environment",
    kind: "group",
    short: "Resource group",
    name: "rg-acme-selfhosted",
    blurb: "One environment, one group.",
    detail:
      "Everything an environment owns sits in one resource group. Teardown is a single act. The name came out of a pattern in naming.json.",
  },
  {
    id: "budget",
    zone: "azure",
    group: "environment",
    kind: "cost",
    short: "Budget",
    name: "budget-acme-selfhosted",
    blurb: "Alerts before the credit goes.",
    detail:
      "Thresholds at 50, 80 and 90 percent of actual spend, plus one on the forecast. A free-trial subscription stops itself when the credit runs out. These warn. They do not brake. This one belongs to the environment and goes with it. The subscription keeps its own, declared in subscription.json, and that one stays.",
  },
  {
    id: "vnet",
    zone: "azure",
    group: "network",
    kind: "network",
    short: "Virtual network",
    name: "vnet-acme",
    blurb: "The private address space.",
    detail:
      "10.20.0.0/16, straight from the profile. Nothing in Azure chose this range and nothing in mov's code knows it.",
  },
  {
    id: "subnet",
    zone: "azure",
    group: "network",
    kind: "network",
    short: "Subnet",
    name: "snet-acme-web",
    blurb: "The slice the machine sits in.",
    detail:
      "10.20.1.0/24. A profile can declare several, each with its own firewall and its own answer to whether anything outside may reach it.",
  },
  {
    id: "nsg",
    zone: "azure",
    group: "network",
    kind: "shield",
    short: "Security group",
    name: "nsg-acme-web",
    blurb: "Which ports, and to whom.",
    detail:
      "Three rules from the profile: 80 and 443 to the world, 22 from whatever admin.sshSource names, and @caller there means wherever mov is run from, asked afresh at every up. mov warns on every run while that source is still the whole internet. A hop or a bastion takes 22 off the internet entirely: the source becomes the management subnet or the bastion subnet.",
    evidence: {
      language: "json",
      text: '{ "name": "http",  "priority": 100, "ports": ["80"] }\n{ "name": "https", "priority": 110, "ports": ["443"] }\n{ "name": "ssh",   "priority": 120, "ports": ["22"],\n  "source": "${admin.sshSource}" }',
    },
  },
  {
    id: "pip",
    zone: "azure",
    group: "machine-c",
    kind: "network",
    short: "Public IP",
    name: "pip-acme-web",
    blurb: "The address on the internet.",
    detail:
      "Static, so the machine keeps it while stopped. Rebuild and you get a new address. Teardown removes the old ssh_config entry. Azure recycles addresses.",
  },
  {
    id: "nic",
    zone: "azure",
    group: "machine-c",
    kind: "network",
    short: "Network interface",
    name: "nic-acme-web",
    blurb: "Joins the machine to the network.",
    detail:
      "Puts the VM in the subnet and gives it the public address. Rarely interesting until it is the thing that failed.",
  },
  {
    id: "cloud-init",
    zone: "azure",
    group: "machine-c",
    kind: "script",
    short: "cloud-init",
    name: "cloud-init",
    blurb: "The machine's first instructions.",
    detail:
      "Runs once on first boot, before anyone logs in. It updates the OS, installs the packages the profile asked for, clones your repository and runs your bootstrap. mov hands it over at create time as part of the VM, so there is no moment where a laptop has to be reachable.",
    evidence: {
      language: "text",
      text: "package_update: true\npackage_upgrade: true\npackages:\n  - git\n  - nginx\nruncmd:\n  - git clone --depth 1 --branch master ...\n  - bash /opt/app/scripts/bootstrap.sh",
    },
  },
  {
    id: "vm",
    zone: "azure",
    group: "machine-c",
    kind: "server",
    short: "Virtual machine",
    name: "vm-acme-web",
    blurb: "Ubuntu 24.04, and the point of all this.",
    detail:
      "Created with your public key on it and cloud-init instructions to fetch its own content. Stopping deallocates the compute so it stops costing, and keeps the disk so starting again is quick. A VM with app set to false gets packages and updates and serves nothing, which is what a hop is.",
    evidence: {
      language: "text",
      text: "OK   web: http://20.240.236.41/ -> 200 in 37s",
    },
  },
  {
    id: "cae",
    zone: "azure",
    group: "apps",
    kind: "group",
    short: "Container Apps environment",
    name: "env-acme-selfhosted",
    blurb: "Where the apps run.",
    detail:
      "Given a subnet of its own and the apps the profile lists. Azure caps environments per region and per subscription, so preflight reads the slot, then puts the environment's own shape to Azure before anything is made: zone redundant or not, its workload profiles, its network. A region that refuses it is answered with the regions that take it, to pick at the terminal.",
    evidence: {
      language: "text",
      text: "OK   app environments: needs 1, 1 of 1 free in swedencentral\n· managedEnvironments env-acme-selfhosted: succeeded after 3m 55s",
    },
  },
  {
    id: "capp",
    zone: "azure",
    group: "apps",
    kind: "server",
    short: "Container App",
    name: "form-acme-selfhosted",
    blurb: "Its own name, down to zero.",
    detail:
      "Runs the image as the identity the profile names, scaled by its rules down to no replica at all. Its own name is bound to a certificate Azure issues and renews: the record at Cloudflare first, then the certificate, then the binding, each waited for.",
    evidence: {
      language: "text",
      text: "OK   certificate issued for acme-form.example.org\nOK   bound acme-form.example.org to its certificate\nOK   form: https://acme-form.example.org/health -> 200 in 1s",
    },
  },
  {
    id: "identity",
    zone: "azure",
    group: "access",
    kind: "key",
    short: "Managed identity",
    name: "id-acme-notify",
    blurb: "A workload's own sign-in.",
    detail:
      "What an app or a machine signs in as, with no secret anywhere. It can hold Microsoft Graph permissions of its own, granted and read back once it stands, and an app registration can trust it instead of holding a secret. A GitHub workflow signs in as it too, through a federated credential, with the ids it needs set as repository variables. It can hold an Entra directory role, over the tenant or one administrative unit.",
  },
  {
    id: "role",
    zone: "azure",
    group: "access",
    kind: "shield",
    short: "Role assignment",
    name: "Communication and Email Service Owner",
    blurb: "On exactly what it touches.",
    detail:
      "A principal, a role and a scope: the group, the storage account, one container, table or queue in it, or one resource of the resources block. Or another group in the subscription, whole or one resource in it, where the role is recorded by id and `down` deletes it. The principal is the environment's identity, or a person, group or service principal from the directory, made by mov or given to it. Each is named the way ARM names it, so mov knows its own from the rest. One the profile no longer declares is listed, and `--prune-roles` removes it once the new ones stand.",
    evidence: {
      language: "text",
      text: "· roleAssignments 9e9981eb-76b9-5ae3-8fee-5834ca4728de: succeeded after 5s",
    },
  },
  {
    id: "appreg",
    zone: "azure",
    group: "access",
    kind: "key",
    short: "App registration",
    name: "app-acme-selfhosted-signin",
    blurb: "A sign-in, consented.",
    detail:
      "Registered with the Microsoft Graph permissions a sign-in needs and admin consent, read back. Its client secret is stored once and not rotated by the next up. Or it holds none, and trusts a managed identity instead.",
    evidence: {
      language: "text",
      text: "OK   registered app-acme-selfhosted-signin\nOK   app-acme-selfhosted-signin: new registration, new secret stored as OAUTH_CLIENT_SECRET",
    },
  },
  {
    id: "generic",
    zone: "azure",
    group: "anytype",
    kind: "cloud",
    short: "Any Azure type",
    name: "acs-acme-selfhosted",
    blurb: "From the resources block.",
    detail:
      "Whatever the catalogue lists that no block covers deploys through the resources block, in Azure's own shape: one generated template, wired by @resourceId and @output, its outputs recorded as for any stage. Communication Services here. Private endpoints, DNS zones and a Function app go the same way.",
    evidence: {
      language: "text",
      text: "· communicationServices acs-acme-selfhosted: succeeded after 1m 14s",
    },
  },

  /* ── Zone D — Cloudflare ── */
  {
    id: "record",
    zone: "cloudflare",
    group: "edge",
    kind: "network",
    short: "DNS records",
    name: "acme-form.example.org",
    blurb: "The app's own name.",
    detail:
      "A CNAME to the address Azure gave the app, and the TXT Azure asks for to prove the name is yours. mov writes only names under its prefix, and mov down deletes what the run made, by id.",
    evidence: {
      language: "text",
      text: "record set: acme-form.example.org CNAME form-acme-selfhosted.quietriver-5d2a9c71.swedencentral.azurecontainerapps.io",
    },
  },
  {
    id: "tunnel",
    zone: "cloudflare",
    group: "edge",
    kind: "network",
    short: "Tunnel",
    name: "acme-selfhosted",
    blurb: "A machine with no open port.",
    detail:
      "The machine dials out to Cloudflare and nothing dials in: its security group keeps every port closed. The tunnel's token is a secret the run makes and delivers to the host.",
    evidence: {
      language: "text",
      text: "OK   tunnel acme-selfhosted made\nOK   acme-tickets.example.org -> tunnel acme-selfhosted",
    },
  },
  {
    id: "door",
    zone: "cloudflare",
    group: "edge",
    kind: "shield",
    short: "Sign-in door",
    name: "mov-selfhosted-signin",
    blurb: "Entra ID before the page.",
    detail:
      "Cloudflare Access in front of the tunnel's name. Nobody reaches the page without signing in through the app registration, whose secret the door holds.",
    evidence: {
      language: "text",
      text: "OK   sign-in in front of acme-tickets.example.org: mov-selfhosted-signin",
    },
  },
];

/* ─── ARCS ──────────────────────────────────────────
   `kind` drives colour and dash:
     causes  — configuration becoming infrastructure
     pulls   — something fetching for itself, rather than being given
     reports — what came back
     removes — what teardown takes with it
   ─────────────────────────────────────────────────── */
window.MOV.ARCS = [
  /* the machine, driving */
  { from: "shell", to: "mov", label: "runs", kind: "causes" },
  { from: "mov", to: "az", label: "drives", kind: "causes" },
  { from: "mov", to: "cf", label: "drives, for Cloudflare", kind: "causes" },
  { from: "az", to: "rg", label: "creates", kind: "causes" },
  { from: "subscription", to: "catalog", label: "az provider list", kind: "reports" },
  { from: "catalog", to: "profile", label: "mov new writes", kind: "causes" },
  { from: "workspace", to: "subscription", label: "pins", kind: "causes" },

  /* names, from patterns */
  { from: "naming", to: "rg", label: "names", kind: "causes" },
  { from: "naming", to: "vm", label: "names", kind: "causes" },
  { from: "naming", to: "nsg", label: "names", kind: "causes" },

  /* inherited, then specialised */
  { from: "defaults", to: "budget", label: "amount, thresholds", kind: "causes" },
  { from: "defaults", to: "vm", label: "size, image, admin user", kind: "causes" },
  { from: "profile", to: "vnet", label: "address space", kind: "causes" },
  { from: "profile", to: "subnet", label: "prefix", kind: "causes" },
  { from: "profile", to: "nsg", label: "rules and ports", kind: "causes" },
  { from: "profile", to: "vm", label: "which subnet", kind: "causes" },

  /* what contains what */
  { from: "tenant", to: "subscription", label: "contains", kind: "causes" },
  { from: "subscription", to: "rg", label: "contains", kind: "causes" },
  { from: "vnet", to: "subnet", label: "contains", kind: "causes" },
  { from: "nsg", to: "subnet", label: "protects", kind: "causes" },
  { from: "pip", to: "nic", label: "assigned to", kind: "causes" },
  { from: "nic", to: "vm", label: "attaches to", kind: "causes" },
  { from: "budget", to: "subscription", label: "watches spend on", kind: "causes" },
  { from: "billing", to: "subscription", label: "issues the invoice for", kind: "causes" },
  { from: "mov", to: "billing", label: "mov audit --full reads who can pay", kind: "pulls" },
  { from: "tenant", to: "entra", label: "holds", kind: "causes" },

  /* the secret, and where it ends up */
  { from: "keys", to: "vm", label: "authorised key", kind: "causes" },

  /* apps, their image and their name */
  { from: "app-repo", to: "actions", label: "a push runs", kind: "causes" },
  { from: "actions", to: "image", label: "builds and publishes", kind: "causes" },
  { from: "capp", to: "image", label: "pulls", kind: "pulls" },
  { from: "subnet", to: "cae", label: "delegated to", kind: "causes" },
  { from: "cae", to: "capp", label: "runs", kind: "causes" },
  { from: "profile", to: "capp", label: "image, scale, domain", kind: "causes" },
  { from: "cf", to: "record", label: "writes", kind: "causes" },
  { from: "record", to: "capp", label: "points at", kind: "causes" },

  /* who signs in as what, and may do what */
  { from: "capp", to: "identity", label: "runs as", kind: "causes" },
  { from: "role", to: "identity", label: "granted to", kind: "causes" },
  { from: "role", to: "generic", label: "scoped to", kind: "causes" },
  { from: "tenant", to: "appreg", label: "registers", kind: "causes" },
  { from: "appreg", to: "identity", label: "can trust instead of a secret", kind: "causes" },

  /* any type, and the machine behind a door */
  { from: "catalog", to: "generic", label: "type and version", kind: "causes" },
  { from: "cf", to: "tunnel", label: "makes", kind: "causes" },
  { from: "tunnel", to: "vm", label: "reaches, no port open", kind: "causes" },
  { from: "door", to: "tunnel", label: "guards", kind: "causes" },
  { from: "door", to: "appreg", label: "signs in through", kind: "causes" },

  /* the ones people do not expect */
  { from: "cloud-init", to: "app-repo", label: "clones on boot", kind: "pulls" },
  { from: "cloud-init", to: "bootstrap", label: "runs as root", kind: "pulls" },
  { from: "cloud-init", to: "vm", label: "first boot", kind: "causes" },
  { from: "defaults", to: "cloud-init", label: "packages, update, upgrade", kind: "causes" },
  { from: "mov", to: "releases", label: "mov update fetches", kind: "pulls" },
  { from: "gh", to: "releases", label: "authenticates", kind: "pulls" },

  /* what came back */
  { from: "rg", to: "state", label: "recorded", kind: "reports" },
  { from: "vm", to: "state", label: "address and outputs", kind: "reports" },
  { from: "az", to: "state", label: "every command, as a transcript", kind: "reports" },

  /* and what leaves with it */
  { from: "mov", to: "rg", label: "mov down deletes", kind: "removes" },
  { from: "mov", to: "budget", label: "and the budget with it", kind: "removes" },
  { from: "mov", to: "keys", label: "and the key", kind: "removes" },
  { from: "mov", to: "appreg", label: "and the registration", kind: "removes" },
];
