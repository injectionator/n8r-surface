# Researcher skill design for design-time investigation

**Proposal.** A designer who can see one part of an AI system should be able to
ask what a particular configuration allows, inspect the evidence for the answer,
and see which source would resolve the next uncertainty. One iteration should
be useful even when it adds no connection to the Surface.

## Historical starting point

[Researcher 0.1.17 at a fixed revision](https://github.com/injectionator/n8r-surface/blob/b0f982287d1f316aa9ec13c630a6912a205624c5/plugins/n8r-surface/skills/research/SKILL.md)
already starts from available sources, follows directed connections, distinguishes
product options from selected settings, and keeps observations tied to evidence.
Its save workflow generates a brief, map and journal from a Surface BOM.

This design carries those research practices forward. Its change is to make the
reasoning behind a workflow answer inspectable. The researcher sees the same
finding through three passes and can show exactly which claim changed the
answer. The proposal concerns the research conversation and its outputs.
Storage format, vocabulary governance and migration of saved Surfaces are open
decisions. The [draft model](../../spec/README.md) supplies the shared meanings.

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

## One research iteration

1. Start from the source in hand and a question that matters to the reader.
   A chat interface, user role and downstream service may all be unknown.
   An identified interface or workflow can guide the first question when available.
2. Choose the smallest evidence that could change the answer. Follow a
   configuration reference in its scope. A versioned product guide can explain
   an available option. A selected setting establishes which option applies.
   When the reference ends at a private boundary, identify the specific
   configuration excerpt, document or authorised source needed to continue.
3. Read the evidence through the three passes. Show the graph before and after,
   including a narrower edge or an unresolved question where appropriate.
   Revisit an existing node when a new source clarifies its identity or scope.
4. Explain what the change means for the workflow, give the next open question
   and stop at the agreed depth. The researcher can follow that question in a
   later iteration. The reader gets a short brief whose sentences trace back to
   the same claims and gaps.

## Worked iteration with LibreChat-side visibility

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

Give a reader the three premises and the authentication fixtures. Ask them to
identify who owns the client, whether the assistant has an HR tool, and what
would settle the question. They should be able to trace each answer in the
brief to a claim or an explicit gap. Then give them only an agent-to-client
assignment. The map should gain one edge while the tool identity and any
executed lookup remain open. This is a design review exercise. Installed-skill
acceptance would require a later implementation and rehearsal.
