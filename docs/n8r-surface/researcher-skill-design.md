# Researcher skill design for design-time investigation

**Proposal.** The user gives the n8r-surface Researcher one entry point: a
LibreChat repository. At intake, the researcher knows where to look. The actors,
workflows and external neighbours of LibreChat are all unknown. The first map
can show LibreChat as the subject under investigation and the repository as its
source. It has no evidenced external edges yet.

The user and researcher explore the graph together. They can go wide to follow
a connection beyond LibreChat, or deep to understand a configuration item inside
it. Each iteration answers a question or records where the evidence ran out,
what was asked and what could reopen that path.

## Historical starting point

[Researcher 0.1.17 at a fixed revision](https://github.com/injectionator/n8r-surface/blob/b0f982287d1f316aa9ec13c630a6912a205624c5/plugins/n8r-surface/skills/research/SKILL.md)
already starts from available sources, follows directed connections, distinguishes
product options from selected settings, and keeps observations tied to evidence.
Its save workflow generates a brief, map and journal from a Surface BOM.

The proposed skill makes that reasoning inspectable. A reader can see which
finding changed an answer and how it applies to a workflow. The
[draft AI Surface Model](../../spec/README.md) supplies the shared meanings.
Vocabulary governance, detailed encoding of new claim types and migration of
saved Surfaces remain open design choices.

## One graph of sourced claims

The **knowledge graph** describes this particular Surface. Give an entity a
stable local identity even when all we know is its label. The **taxonomy**
classifies entities, for example an installation, agent definition, endpoint,
configured client, tool or interaction. The **ontology** defines what those
kinds and their relationships mean. For instance, a client registration
identifies an integration at the host. A tool is an operation that can be
exposed through it. Availability relates a particular agent to an operation
the model may request during a turn.

The proposed **claim schema** records the subject, relationship and object,
the source and location supporting that statement, and the revision and scope
to which it applies. Record the evidence basis as well, such as an illustrative
premise, product documentation, selected configuration or dated observation.
A source can support several claims. An unknown revision stays explicit.
If sources disagree, retain both claims and their scopes for reconciliation.
Later findings can refine an identity or supersede a claim while preserving
the revision on which an earlier answer depended.

An open question belongs alongside the claims it concerns. Record which artifact
could settle it. A missing source leaves the answer unknown. An explicit
exclusion or a complete effective list can establish absence within its scope.

## Map perspectives and artifacts

Each perspective answers a different question about the same investigation.
The researcher can produce a focused artifact when it helps the user. An
artifact identifies the Surface revision it describes and refers back to the
relevant entities, claims or definitions.

| Perspective | Question it answers | Example artifact |
| --- | --- | --- |
| Knowledge graph | What specific things and sourced claims have we found here? | An evidence map with stable entity IDs and inspectable claims. |
| Taxonomy | How are the things we found classified? | A classified inventory grouping MCP clients and exposed tools under their respective kinds. |
| Ontology | What does each kind or relationship mean, and which subjects and objects can it connect? | A glossary defining client registration, tool exposure and agent availability. |
| Schema | What must a claim record so another researcher can interpret and check it? | An annotated claim template showing subject, relationship, object, source location, revision and scope. |
| Topology | What connects to what, in which direction, across which boundary? | A diagram with a collapsed LibreChat node that expands to show its internal configuration. |
| Semantics | What could happen under the evidenced conditions? | A conditional interaction account with evidence for each step and explicit gaps. |

The **Surface Model artifact** is the authoritative saved description of this
Surface revision. It uses CycloneDX SBOM format. The existing
[Surface profile](skill-cyclonedx.md) uses a CycloneDX 1.7 BOM for inventory
and selected dependencies, with additional records for evidence and other
relationships. The proposed perspective artifacts and reader brief draw on
that one record. A glossary may define “tool” before any tool has been
identified in this Surface. New relationships and interaction nodes will need
an explicit mapping before the skill can claim to save them faithfully.

## Three passes over the same evidence

| Pass | Researcher's question | Visible result |
| --- | --- | --- |
| Ontology | Which things does this source distinguish, and what do its terms mean here? | Named entities, their kinds, relationship meanings and unresolved labels. |
| Topology | Who owns, selects, calls or exposes what? At which scope? | Directed claims with their sources. Containment can be expanded to show an agent inside its host. A call and its returning data can travel in opposite directions. |
| Semantics | Under which conditions could an interaction occur, and what could it exchange? | A conditional workflow account. Give an evidenced design-time interaction its own node so claims about participants, inputs, outputs and conditions can refer to it. A particular occurrence needs a distinct record and its own evidence. |

One topology may support several sequences. In a tool-using design, the agent
definition supplies configuration, the model may request an operation and the
host decides how to dispatch the request and handle the result. A prompt can
establish intended use. The tool contract can establish what it returns.
Whether the host includes that result in a later inference request depends on
its result-handling design. Resolving any one of these questions need not
resolve the others.

## Exploring width and depth with the user

Start by identifying the supplied repository revision and inspecting the
LibreChat configuration declarations relevant to the user's question. If the
user has no workflow in mind, ask which part of LibreChat they want to understand
and show the first evidenced configuration item or connection they could follow.

- **Depth** follows an internal edge relative to the node being explored.
  For example, a selected configuration might lead from a LibreChat installation
  to its MCP client registration labelled “HR”. Inspecting who owns that
  registration and which agent selects a tool adds detail inside LibreChat.
  A sample configuration can instead establish that this option exists.
- **Width** follows an external edge beyond that boundary. If the registration
  identifies an MCP server, show the connection to that server at the scope the
  source establishes. If evidence there identifies a separate HR App, extend
  the map from the server to the app. An unresolved “HR” label leaves the
  external identity open. The same width and depth choices apply at each
  newly identified node.

At each step, answer the user's current question as far as the sources allow.
Show what was inspected, what changed on the map, what that means for a possible
workflow and which question to pursue next. Offer a concrete choice when two
directions are useful. The user can ask a new question, answer one, redirect the
researcher, defer a branch or stop. Record a user's explanation with its scope
so the next reader can distinguish it from a finding in a file.

For example, after finding an HR registration the skill might ask:

> Would you like to find out which agent can use this connection, or where the
> connection leads? For the first question, could you share the agent's tool
> configuration file? For the second, you could mount the integration's source
> folder, provide its documentation URL, or guide a search by naming the
> service and the source you want me to look in.

Inspect the resource the user makes available and revisit the same graph.
A product guide may explain an option; establishing its selection requires
evidence applicable to this installation. If the resource is unavailable, mark
the question unanswered, keep the last supported edge visible and let the user
choose another branch. A user role or workflow enters the map when a source
identifies it.

For a case drawn from our own research, the [LibreChat reference architecture](librechat-reference-architecture.md)
follows the UC01 endpoint selection and saved-memory question through these steps.

## Worked iteration with LibreChat-side visibility

This example starts **after intake**. Suppose the user supplies three premises
during exploration. They illustrate a later research question. Finding them in
a real LibreChat repository would require independent evidence.

**Question.** Does installation A make a tool from the client labelled “HR”
available to its HR Assistant? If so, which one?

**Before.** Each row has the same source (the illustrative scenario), evidence
basis (premise) and configuration revision (unknown). The endpoint and client
labels leave their underlying identities unresolved.

| Claim | Subject | Relationship | Object | Scope |
| --- | --- | --- | --- | --- |
| A | LibreChat installation A | defines agent | HR Assistant | Installation A |
| B | HR Assistant | selects endpoint | Endpoint labelled “Codex” | This agent in A |
| C | LibreChat installation A | has MCP client | Client labelled “HR” | Installation A |

**Evidence and scope.** The [two LibreChat fixtures](../../examples/README.md)
describe a synthetic authentication path. Neither supplies the agent's effective
tool list or the client registration for this scenario. A decisive source would
show a tool assigned to this agent and map its identifier to the HR registration
in the same configuration revision. For inherited availability, inspect both
the rule and the setting that makes it applicable.

**After.** A, B and C stand as premises. The assignment question stays open,
with the missing evidence identified. If a later source assigns the client to
the agent, add that narrower relationship. If it identifies an available tool T
and its registration, add T and the two claims “HR Assistant has available tool
T” and “T is available through HR client.” That would support a design-time
interaction in which the model can request T during a turn of this agent.
Tool purpose, caller permissions, returned data and any actual invocation each
require further evidence.

**Next question.** Which identifiers in this agent's effective tool list, if
any, resolve to this installation's HR client registration?

**Reader brief.** In the example, LibreChat has an HR connection (C) and
defines an HR Assistant (A). Whether the assistant can use an HR tool is still
open. The assistant's tool list and the matching client registration would
settle it.

## Review criterion

First give a reader only the repository entry point. Ask what they can draw.
Expect LibreChat, its source and open questions about its neighbours, actors
and workflows. Ask for a depth question, a width question and the resource
that would answer each. Then give the reader the three premises and the authentication fixtures. Ask them to
identify who owns the client, whether the assistant has an HR tool, and what
would settle the question. They should be able to trace each answer in the
brief to a claim or an explicit gap. Then give them only an agent-to-client
assignment. The map should gain one edge while the tool identity and any
executed lookup remain open. This is a design review exercise. Installed-skill
acceptance would require a later implementation and rehearsal.
