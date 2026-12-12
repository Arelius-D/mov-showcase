# mov-showcase

<img src="brand/lockup.png" alt="mov, one profile, one command" width="620">

**Live: [mov-cli.duckdns.org](https://mov-cli.duckdns.org)**

mov takes a cloud environment from one JSON profile to running infrastructure
on Azure or AWS, checks that it answers, and takes it down again with
everything it made. Between the first name and the last thing taken down it
reaches past the resources into the layers around them: identities, roles and
policies, the directory, budgets, DNS at Cloudflare and the machines
themselves, and on Azure also Entra app registrations and GitHub repository
secrets and variables.

It drives the clouds' own tools, az, aws, gh, ssh and Cloudflare's cf, and
deploys through the clouds' own engines, Azure Resource Manager and
CloudFormation. It runs on Windows, macOS and Linux.

## The cycle

| | Command | What happens |
|---|---|---|
| Write | `mov new` | A full-screen picker over the resource types the subscription or account offers, read from the cloud. It writes the profile. |
| Name | `mov names` | Every name the environment will use, worked out from the workspace's naming convention before anything exists. Azure for now. |
| Plan | `mov plan` | Azure's what-if or a CloudFormation change set. Nothing is made and nothing is left behind. |
| Check | `mov up` | Before anything is made, what the cloud would refuse. On Azure: free cores and size quotas, the sizes the region offers, names Azure holds unique, Entra ID P1 where the profile needs it, and a value for every secret. On AWS: the region, each image and instance type, the ACL quota, every resource against its type's schema, and every secret. |
| Build | `mov up` | Stage by stage, into one resource group or one CloudFormation stack, with the layers outside it. The record is written after every stage, and a stopped run resumes. |
| Verify | `mov up` | With `verify` among its stages, the run ends by asking each machine, and on Azure each Container App, for its page, then runs the profile's checks on each machine. A machine owing a restart is restarted when the profile says so. |
| Run | `mov status`, `mov ssh`, `mov rebuild`, `mov stop`, `mov start` | What stands and what verify last saw. ssh from the workspace's own config, and on Azure through a jump host or Azure Bastion. `stop` and `start` are Azure's for now. |
| Read back | `mov audit` | The whole tenant or account, read without changing anything. |
| Take down | `mov down` | Everything it will delete, outside the resource group or stack too, named before it asks. The next `mov down` finishes one that stopped. |

## The layers

| Layer | Azure | AWS |
|---|---|---|
| Resources | Any resource type a resource group holds, beside mov's own blocks for networks, storage, machines, Container Apps and their jobs | Any CloudFormation type the region offers, beside the VPC, subnets, route tables, network ACLs, security groups and machines |
| Identities | User-assigned managed identities, and federated credentials in place of a secret | IAM roles for machines and Lambda functions |
| Roles and policies | Role assignments on a group, on one resource or in another group, to mov's identities and to existing users, groups and service principals | Customer-managed and AWS managed policies, with permission boundaries |
| App registrations | Sign-in registrations with a secret or a trust, APIs with app roles, Graph permissions and directory roles for identities | |
| Directory | Entra users, groups and administrative units | IAM users and groups |
| Budgets and billing | The environment's budget, budgets on the subscription, billing identities and their roles | The environment's budget, with alert addresses AWS has not verified named |
| GitHub | Repository secrets and variables | |
| Cloudflare | DNS records, tunnels and Access sign-in | DNS records |
| Hosts | cloud-init with the profile's repository, ssh through a jump host or Azure Bastion, checks over ssh or run-command | cloud-init on Ubuntu or Amazon Linux, ssh, checks over ssh, a restart through EC2 |

An empty cell is something mov does not do on that cloud yet. A profile that
asks for it there is refused before anything is made.

## Built on the clouds' own engines

mov's deployments are Azure Resource Manager deployments and CloudFormation
stacks, and `mov templates export` copies the templates and parameter files
that were actually deployed. The layers outside a deployment, Entra, the
directory, GitHub, Cloudflare and the machines, mov reaches through az (with
`az rest` for the Azure and Graph calls az has no command for), aws, gh, cf and
ssh.

## Not yet

- On AWS: app registrations, GitHub secrets and variables, Cloudflare tunnels
  and Access, jump hosts and Bastion, billing roles, and `mov names`, `stop`,
  `start` and `docs`.
- On AWS, `mov plan` compares templates, and a change made outside mov does not
  show in it yet.
- On Azure, `mov plan` lists repository secrets and variables as it would set
  them, without comparing them with what stands.
- No cost estimate before deploying, on either cloud.
- `mov audit` does not read Cloudflare or GitHub.

## In detail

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

mov works out every resource's name from the workspace's naming convention
before anything exists, and refuses a name that breaks the convention's rule
for it, never quietly shortening it into something that happens to deploy. On
Azure, `mov names` prints them all, and `mov new` holds each picked type's name
to Azure's published rule.

`mov plan` shows what a run would change, through Azure's what-if or an AWS
change set, and leaves nothing behind. For what the deployments hold it counts
only real differences, so a plan right after a deployment says there are no
changes. On AWS it compares templates, not the live resources.

Before `mov up` makes anything on Azure, it checks the region's free cores,
size-family quotas and public addresses, that the region offers each size, that
names Azure holds unique worldwide are free, Entra ID P1 where the profile needs
it, and that every secret has a value. A refusal names the reason and the way
on. When a region has no room, mov names other regions where the same
deployment has been validated, gives the command that runs there and, at a
terminal, asks which one to take. On AWS it checks that the region is open to
the account, that each image and instance type is offered in a zone, the ACL
entries against the account's quota, each resource against its type's schema,
and every secret.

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

With `verify` among its stages, the run ends by asking each machine, and on
Azure each Container App, for its page until it answers as the profile says. On
Azure a machine without a public address is asked on the machine itself. The
profile's checks then run on each machine, over ssh or, on Azure, through
run-command, and each check's whole answer is compared, never a part of it.
When an update leaves a machine owing a restart, mov restarts it if the profile
says so and checks everything again. A machine that cannot be reached is
reported differently from one that answered wrong.

After that, `mov status` shows what stands and what verify last saw, and
`mov ssh` connects to a machine directly, and on Azure through a jump host or
through Azure Bastion. The keys, the ssh configuration and the known hosts live
in the workspace, never in the user's own ssh folder. `mov rebuild` takes the
environment down and builds it again, and on Azure `mov stop` and `mov start`
pause and resume its machines.

Once an environment stands, mov keeps it where it was made. A profile that would
now put it in another resource group or region, or a second environment of the
same name in another subscription, is refused rather than built twice.

`mov down` lists everything a yes would delete, including what sits outside the
resource group or stack, such as app registrations, DNS records, tunnels, ssh
entries, keys and budgets, and asks first. Outside the resource group or stack
it deletes only what mov made and recorded by id. On AWS it empties the stack's
buckets and deletes the final snapshot CloudFormation kept of a database.
Whatever cannot be deleted stays recorded, so the next `mov down` can finish
the job.

### Around the environments

Some things outlive every environment, and each has its own commands that
`mov down` never touches. `mov directory` manages people and groups: Entra ID
users, groups and administrative units on Azure, and IAM users, groups and
policies on AWS. On Azure, `mov subscription` puts budgets on the subscription
itself and grants roles to the groups that work there, and `mov billing` creates
billing identities, grants roles on the billing account and measures what each
identity can actually reach.

A profile can also cover what an environment needs outside the cloud's own
resources. On Azure, mov registers applications in Entra ID, with a stored
secret or with a federated trust so that no secret exists at all, and gives an
API app roles that identities hold. It sets repository secrets and variables on
GitHub, the identity's client id, the tenant and the subscription among them,
for workflows that sign in to Azure. At Cloudflare it makes DNS records, and on
Azure tunnels and Access sign-in doors too. It runs Container Apps with custom
domains and managed certificates, and grants roles at any scope from a whole
resource group down to a single storage container.

Beyond the blocks mov knows by name, a profile can declare any resource type a
resource group or stack can hold. mov checks each one against the cloud's own
published schema before anything is sent, and lets one resource refer to
another's id, to a deployment output or to a secret.

`mov new` builds a profile without writing JSON by hand. It opens a full-screen
picker over the resource types the subscription or account actually offers, read
from the cloud rather than from a list shipped with mov, and works in four
steps: pick, configure, name and review. What a pick cannot exist without comes
along with the reason shown, and what it could merely use is suggested, never
added. On Azure every resource name is shown before the file is written,
together with any rule it breaks and whether a name that must be unique
worldwide is already taken. Nothing is written until the review, and nothing
deploys until the user then chooses to plan and to deploy.

`mov audit` works in the other direction. It reads a whole tenant or account
back from the top without changing anything. On Azure: subscriptions, owners,
limits, budgets, resource groups, machines, disks, addresses and open ports,
and with `--full` billing and cost too. On AWS: every enabled region's machines,
disks, addresses, gateways, balancers, databases, clusters, snapshots, stacks
and open security groups, with buckets, IAM users and budgets, and with
`--full` cost and forecast. It prints to the terminal or writes Markdown or
JSON.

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

An AWS profile is written in the same profile language as an Azure one. The
blocks AWS has go under the same keys, each in AWS's terms, and plan, up, status
and down print in the same layout on both clouds. What one cloud cannot do is
refused by name rather than approximated.

No region, machine size, image, API version or port is written into mov's code.
Every such value comes from schema-checked data, and the test suite fails if one
appears in the code.

Every command can answer in JSON with `--json`. A command that would need to ask
a question then refuses instead and says to add `-y`.

## See it

[The Stack view](https://mov-cli.duckdns.org/#stack) sets out the cycle as
mov's own commands in order, and every layer mov reaches on the cloud the page
shows, each with the tool it goes through and the release that proved it live.

[The map](https://mov-cli.duckdns.org/#map) lays out every place mov works in:
your machine, GitHub, the cloud and Cloudflare. It shows what sits in each and
what passes between them, from the profile that becomes infrastructure to what a
teardown takes with it.

[The CLI view](https://mov-cli.duckdns.org/#cli) plays one session: a profile
written, planned and deployed, each step its own decision.

[The TUI view](https://mov-cli.duckdns.org/#tui) is mov's full-screen picker,
one screen at a time, from the search to the file it writes.

[The Usage view](https://mov-cli.duckdns.org/#usage) lists every command and its
help as mov prints them.

Each view shows Azure or AWS, switched at the top of the page, and shows only
what mov does on that cloud. The sessions, screens and help are mov's own: every
line, label and key binding, in mov's own spelling, with values from real runs
in an Azure subscription and an AWS account, each taken down again afterwards.
The build refuses a line mov does not print. Only the budget alert address and
the AWS account id are replaced.

## Licence

AGPL-3.0-only.
