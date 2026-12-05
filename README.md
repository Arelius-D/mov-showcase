# mov-showcase

<img src="brand/lockup.png" alt="mov, one profile, one command" width="620">

**Live: [mov-cli.duckdns.org](https://mov-cli.duckdns.org)**

## What mov is

mov is a command-line tool for Azure and AWS. It takes a cloud environment from
a description in JSON to running infrastructure, proves that it works, and takes
it down again with everything it made. It does the same for what lives around
environments: people and groups, billing access, budgets, DNS, sign-in doors and
repository secrets. It does not replace the clouds' own command-line tools. It
drives them, az and aws, gh and git, ssh and Cloudflare's cf, and makes them
behave as one tool, so the profiles, the commands and the output have the same
shape whichever cloud is underneath. It runs on Windows, macOS and Linux.

### A workspace and its profiles

Everything starts in a workspace, a folder bound to an Azure tenant and
subscription or to an AWS account and region. It holds the workspace's naming
convention, its defaults and one profile per environment. A profile can extend
another, and any value can be overridden for a single run. mov merges them into
one document, checks it against a strict schema before acting on it, and can say
which file supplied each value.

Setup asks for every value and suggests one only where it can derive it
honestly, and mov never makes up a naming convention or a region of its own. The
workspace belongs outside any repository, and its keys and state are kept out of
git so that a private key cannot be committed by accident.

Every command opens with one line that says where it acts, and mov points the
cloud's CLI there before anything runs. On Azure a workspace can cover several
subscriptions, in different tenants too, with one of them pinned as the default.

### The life of an environment

mov names every resource from the workspace's patterns before anything exists
and checks each name against its resource type's own rules. A name that breaks a
rule is an error, never quietly shortened into something that happens to deploy.
On Azure, `mov names` prints them all.

`mov plan` shows what a run would change, through Azure's what-if or an AWS
change set, and leaves nothing behind. It counts only real differences, so a
plan right after a deployment says there are no changes.

Before `mov up` makes anything, it checks quotas, free cores, machine sizes,
whether the region accepts the deployment, names that must be unique worldwide,
licences and secrets that still lack a value. A refusal names the reason and the
way on. When a region has no room, mov names other regions where the same
deployment has been validated, gives the command that runs there and, at a
terminal, asks which one to take.

Then it deploys stage by stage, as ARM deployments into one resource group on
Azure or as one CloudFormation stack on AWS, and prints each resource as it
starts and finishes. The stages run in a fixed order, so that whatever a step
needs exists before it runs, and a stage runs only when the profile lists it and
describes what it builds. A stage that is listed but not described is an error,
not a silent skip. The record is written after every stage, failures and
interruptions included, so a stopped run can resume from where it stopped and
`mov down` still knows everything that exists.

On first boot, each machine clones the profile's repository at a pinned branch
or tag and runs the user's own provisioning script. Nothing is uploaded from the
workstation, and mov ships no host script of its own.

The run ends with the verify stage, which asks each machine and app for its page
and asks a machine without a public address on the machine itself. It runs the
profile's checks on the hosts over ssh or through the cloud's own command
channel and compares each whole answer, never a part of it. When an update
leaves a machine owing a restart, mov restarts it if the profile says so and
checks everything again. A machine that cannot be reached is reported
differently from one that answered wrong.

After that, `mov status` shows what stands and what verify last saw, and
`mov ssh` connects to a machine directly, through a jump host or through Azure
Bastion. The keys, the ssh configuration and the known hosts live in the
workspace, never in the user's own ssh folder. `mov rebuild` takes the
environment down and builds it again, and on Azure `mov stop` and `mov start`
pause and resume its machines.

Once an environment stands, mov keeps it where it was made. A profile that would
now put it in another resource group or region, or a second environment of the
same name in another subscription, is refused rather than built twice.

`mov down` lists everything a yes would delete, including what sits outside the
resource group or stack, such as app registrations, DNS records, tunnels, ssh
entries, keys and budgets, and asks first. It deletes only what mov made and
recorded by id. Whatever cannot be deleted stays recorded, so the next
`mov down` can finish the job.

### Around the environments

Some things outlive every environment, and each has its own commands that
`mov down` never touches. `mov directory` manages people and groups: Entra ID
users, groups and administrative units on Azure, and IAM users, groups and
policies on AWS. On Azure, `mov subscription` puts budgets on the subscription
itself and grants roles to the groups that work there, and `mov billing` creates
billing identities, grants roles on the billing account and measures what each
identity can actually reach.

A profile can also cover what an environment needs outside the cloud's own
resources. mov registers applications in Entra ID, with a stored secret or with
a federated trust so that no secret exists at all. It sets repository secrets
and variables on GitHub so that workflows can sign in to Azure. It makes DNS
records, tunnels and Access sign-in doors at Cloudflare. It runs Container Apps
with custom domains and managed certificates, and grants roles at any scope from
a whole resource group down to a single storage container.

Beyond the blocks mov knows by name, a profile can declare any resource type the
cloud offers. mov checks each one against the cloud's own published schema
before anything is sent, and lets one resource refer to another's id, to a
deployment output or to a secret.

`mov new` builds a profile without writing JSON by hand. It opens a full-screen
picker over the resource types the subscription or account actually offers, read
from the cloud rather than from a list shipped with mov, and works in four
steps: pick, configure, name and review. What a pick cannot exist without comes
along with the reason shown, and what it could merely use is suggested, never
added. Every resource name is shown before the file is written, together with
any rule it breaks and, on Azure, whether a name that must be unique worldwide
is already taken. Nothing is written until the review, and nothing deploys until
the user then chooses to plan and to deploy.

`mov audit` works in the other direction. It reads a whole tenant or account
back from the top without changing anything: subscriptions, owners, limits,
budgets, groups, machines, disks, addresses and open ports, and with `--full`
billing and cost too. It prints to the terminal or writes Markdown or JSON.

### What mov holds itself to

A group, user, record or registration of the same name that mov did not create
is refused and named, never adopted, and a role someone granted by hand is left
in place.

A stage that fails or is interrupted keeps what it held, so nothing mov made
drops out of its record before `mov down` has deleted it.

In a profile, `@secret:NAME` stands where a secret's value belongs, and the
value comes from the environment or from a file in the workspace that git
ignores. Every missing value is named in one error before the run starts.
Secrets never appear on a command line, in a kept file or in a transcript. They
reach the cloud as hidden parameters and reach the machines over ssh once they
have booted.

mov records every cloud command it runs. `mov docs` prints the commands an Azure
run made as copyable Markdown, kept after `mov down` and marked as taken down,
and `mov templates export` copies the templates and parameter files that were
actually deployed, not a reconstruction of them.

On AWS mov never works as the root user. Root signs in once during setup to
create the workspace's own identity and is signed out again.

An AWS profile is written with the same blocks as an Azure one, and plan, up,
status and down print the same lines on both clouds. What one cloud cannot do is
refused by name rather than approximated.

No region, machine size, image, API version or port is written into mov's code.
Every such value comes from schema-checked data, and the test suite fails if one
appears in the code.

Every command can answer in JSON with `--json`. A command that would need to ask
a question then refuses instead and says to add `-y`.

## See it

[The map](https://mov-cli.duckdns.org/#map) lays out every place mov works in:
your machine, GitHub, the cloud and Cloudflare. It shows what sits in each and
what passes between them, from the profile that becomes infrastructure to what a
teardown takes with it.

[The CLI view](https://mov-cli.duckdns.org/#cli) plays one session from start to
finish: a profile written, planned and deployed, each step its own decision.

[The TUI view](https://mov-cli.duckdns.org/#tui) is mov's full-screen picker,
one screen at a time, from the search to the file it writes.

[The Usage view](https://mov-cli.duckdns.org/#usage) lists every command and its
help as mov prints them.

Each view shows Azure or AWS, switched at the top of the page, and shows only
what mov does on that cloud. Everything on it is mov's own: every line, label,
note and key binding, in mov's own spelling, with values from real runs in an
Azure subscription and an AWS account, each taken down again afterwards. Only
the budget alert address and the AWS account id are replaced.

## Licence

AGPL-3.0-only.
