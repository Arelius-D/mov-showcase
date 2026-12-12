/* ═══════════════════════════════════════════════════
   mov-showcase: the Stack view's data

   The cycle as mov's own commands, in the order a run takes them, and every
   layer mov reaches on each cloud: what it does there and the tool it does
   it through.

   Each sentence is held to what the code does at the version the Usage view
   was generated from. A layer one cloud lacks is absent from that cloud's
   list and named in its note.

   Data only. ladder.js draws it, and verify/check.py reads every string here
   for the house voice.
   ═══════════════════════════════════════════════════ */

window.MOV = window.MOV || {};

window.MOV.STACK = {
  azure: {
    lede:
      "One profile, every layer around an environment, and the whole cycle from the first name to the last thing taken down. Each layer says what mov does there, the tool it goes through and what a release proved in a real Azure tenant.",
    cycle: [
      {
        step: "Write",
        commands: ["mov new"],
        what: "A full-screen picker over the resource types the subscription offers, read from Azure. It writes the profile.",
      },
      {
        step: "Name",
        commands: ["mov names"],
        what: "Every name the environment will use, worked out from the workspace's convention before anything exists.",
      },
      {
        step: "Plan",
        commands: ["mov plan"],
        what: "Azure's what-if for every deployment stage, and Entra read for what what-if cannot see. Nothing is made.",
      },
      {
        step: "Check",
        commands: ["mov up"],
        what: "Before anything is made: free cores and size quotas, the sizes the region offers, names Azure holds unique, Entra ID P1 where the profile needs it, and a value for every secret.",
      },
      {
        step: "Build",
        commands: ["mov up"],
        what: "Stage by stage into one resource group, with the layers outside it. The record is written after every stage, and a stopped run resumes.",
      },
      {
        step: "Verify",
        commands: ["mov up"],
        what: "With verify among its stages, the run ends by asking each machine and Container App for its page and running the profile's checks on each machine. A machine owing a restart is restarted when the profile says so.",
      },
      {
        step: "Run",
        commands: ["mov status", "mov ssh", "mov stop", "mov start", "mov rebuild"],
        what: "What stands and what verify last saw. ssh from the workspace's own config, through a jump host or Azure Bastion.",
      },
      {
        step: "Read back",
        commands: ["mov audit"],
        what: "The tenant read without changing anything: subscriptions and who administers them, budgets, limits, groups, machines, disks, addresses and open ports. With --full, billing and cost.",
      },
      {
        step: "Take down",
        commands: ["mov down"],
        what: "Everything it will delete, outside the resource group too, named before it asks. The next mov down finishes one that stopped.",
      },
    ],
    layers: [
      {
        name: "Resources",
        what: "Any resource type a resource group holds, beside its own blocks for networks, storage, machines, Container Apps and their jobs.",
        through: "az · ARM deployments",
      },
      {
        name: "Identities",
        what: "User-assigned managed identities, attached to machines and apps by purpose, and federated credentials in place of a secret.",
        through: "az · ARM deployments",
      },
      {
        name: "Roles",
        what: "Role assignments on a group, on one resource or in another group, to mov's identities and to existing users, groups and service principals. A role granted by hand stays.",
        through: "az · ARM deployments",
      },
      {
        name: "App registrations",
        what: "Sign-in registrations with redirect URIs, claims and a secret or a trust in an identity. APIs with app roles. Graph permissions and directory roles for identities.",
        through: "az · Microsoft Graph",
      },
      {
        name: "Directory",
        what: "Entra users, groups and administrative units, with a plan, up and down of their own.",
        through: "az · Microsoft Graph",
      },
      {
        name: "Budgets and billing",
        what: "The environment's budget, budgets on the subscription, and billing identities holding roles on the billing account.",
        through: "az",
      },
      {
        name: "GitHub",
        what: "Repository secrets and variables, the identity's client id, the tenant and the subscription among them.",
        through: "gh",
      },
      {
        name: "Cloudflare",
        what: "DNS records, one pointing at a machine once its address is known, a tunnel for a host with no open port, and Access sign-in through the environment's registration.",
        through: "cf",
      },
      {
        name: "Hosts",
        what: "cloud-init clones the profile's repository and runs its script on first boot. ssh from the workspace's own config, through a jump host or Azure Bastion. Checks over ssh or run-command.",
        through: "ssh · cloud-init · az",
      },
    ],
    note: "Not in it yet: a cost estimate before deploying, and Cloudflare and GitHub in mov audit.",
  },

  aws: {
    lede:
      "One profile, every layer mov reaches on AWS, and the whole cycle from the first plan to the last thing taken down. Each layer says what mov does there, the tool it goes through and what a release proved in a real AWS account.",
    cycle: [
      {
        step: "Write",
        commands: ["mov new"],
        what: "A full-screen picker over the CloudFormation types the region offers. A machine pick brings its network along.",
      },
      {
        step: "Plan",
        commands: ["mov plan"],
        what: "A CloudFormation change set, read and deleted again. No stack is left.",
      },
      {
        step: "Check",
        commands: ["mov up"],
        what: "Before anything is made: the region open to the account, each image and instance type offered in a zone, ACL entries against the quota, every resource against its type's schema, and a value for every secret.",
      },
      {
        step: "Build",
        commands: ["mov up"],
        what: "One stack, followed event by event, with the layers outside it. The record is written after every stage, and a stopped run resumes.",
      },
      {
        step: "Verify",
        commands: ["mov up"],
        what: "With verify among its stages, the run ends by asking each machine for its page and running the profile's checks over ssh. A machine owing a restart is restarted through EC2 when the profile says so.",
      },
      {
        step: "Run",
        commands: ["mov status", "mov ssh", "mov rebuild"],
        what: "What stands and what verify last saw. ssh as mov's own admin user, from the workspace's own config.",
      },
      {
        step: "Read back",
        commands: ["mov audit"],
        what: "Every enabled region read without changing anything: machines, disks, addresses, NAT gateways, balancers, databases, clusters, EBS snapshots, stacks and open security groups, with buckets, IAM users and budgets. With --full, cost and forecast.",
      },
      {
        step: "Take down",
        commands: ["mov down"],
        what: "The stack with its buckets emptied, the final snapshot CloudFormation kept of a database, Cloudflare records, the budget, ssh entries and keys, named before it asks.",
      },
    ],
    layers: [
      {
        name: "Resources",
        what: "Any CloudFormation type the region offers, beside the VPC, subnets, route tables, network ACLs, security groups and machines.",
        through: "aws · CloudFormation",
      },
      {
        name: "Identities",
        what: "IAM roles for machines and Lambda functions, each trusting what its use says.",
        through: "aws · CloudFormation",
      },
      {
        name: "Policies",
        what: "Customer-managed policies with their versions, AWS managed policies by name, and permission boundaries. A policy attached by hand stays.",
        through: "aws · IAM",
      },
      {
        name: "Directory",
        what: "IAM users with a first console password, groups and memberships, with a plan, up and down of their own.",
        through: "aws · IAM",
      },
      {
        name: "Budgets",
        what: "The environment's budget with its alerts and cost allocation tags. An alert address AWS has not verified is named by plan and status.",
        through: "aws · Budgets",
      },
      {
        name: "Cloudflare",
        what: "DNS records: an A record at a machine and TXT records.",
        through: "cf",
      },
      {
        name: "Hosts",
        what: "Ubuntu or Amazon Linux, set up by cloud-init and reached as mov's own admin user with sudo. Checks over ssh.",
        through: "ssh · cloud-init · aws",
      },
    ],
    note: "Not on AWS yet: app registrations, GitHub secrets and variables, Cloudflare tunnels and Access, jump hosts and Bastion, billing roles, and mov names, stop, start and docs. A plan compares templates, and a change made outside mov does not show in it yet.",
  },
};
