# One person's LibreChat investigation in Codex

This paper walkthrough records the proposed experience. All settings, labels,
times and replies below are illustrative. Bundled skill 0.1.17 still generates
artifacts on save. Live acceptance of this design remains open.

The [incremental release plan](../researcher-release-plan.md) stages this journey.
Read-only vocabulary exploration is R1; persistence is R2, installation binding R3,
comparison R4, workflow interpretation R5, selected exchange R6 and cleanup R7.
This paper journey does not expand the first release's acceptance boundary.

## Set up a private folder

> Use the n8r-surface research skill. Set up my chosen private research folder
> and use the LibreChat checkout I selected as the source. Stop after setup.

The reply gives the folder, the repo and a suggested first question:
“What can you tell me about LibreChat from this repo?” Discovery starts when
the user asks. A new workspace needs no empty map or discovery dashboard.

## Discover the product and question an arrow

> Show me how a chat message reaches a model and where agents and MCP fit.
> Which connections can you support from this revision?

The first map might show chat UI → server → model endpoint, with an agent
path and an MCP client path where the source supports them. Label these as
product capabilities at the inspected revision. The installation starts with
zero asserted connections.

> Show me why the map says an agent can be assigned an MCP tool.

Show short excerpts and links to the inspected lines at the identified
revision. Trace how an MCP tool identifier enters the lookup used by the agent's
tool selection. Explain the handoff in one sentence. If the source only shows
two independent features, leave their connection open. Prior model knowledge
can guide the search. Every arrow needs a sourced finding or a visible premise.

## Go wide from LibreChat to hr-app

> Our LibreChat connects to hr-app over MCP. Add that and tell me which
> settings would let you verify it.

Initially the single arrow says **reported by you**. Ask which installation,
which LibreChat registration, transport and endpoint, and which hr-app setting
identifies the service at that endpoint. Request only relevant nonsecret fields.

> These excerpts describe staging. LibreChat registration HR selects
> streamable-http and targets `https://hr-staging.example/mcp`.
> The hr-app staging route declares its MCP endpoint at
> `https://hr-staging.example/mcp`. Update the wide map.

```mermaid
flowchart LR
    LC["LibreChat staging"] -->|"MCP · configured · inferred from two settings"| HR["hr-app staging"]
```

> Show me the evidence for that arrow.

Reveal the matching endpoint and the short excerpts from each supplied setting.
Link back to each excerpt and identify the user's staging attribution. One
setting establishes a target URL. Both settings together support the service
attribution. Reachability and actual use remain open.

## Go deep into an agent

> Which hr-app tools are assigned to People Ops in staging?

Ask for the agent ID and relevant tool-selection entries, including registration
names, aliases or group references as written. Suppose the user supplies this
normalized excerpt from a staging export:

```text
Agent: people-ops (People Ops)
Tool selection: HR / lookup_policy
                HR / find_hr_contact
```

```mermaid
flowchart LR
    Agent["People Ops agent"] -->|"assigned"| Policy["HR / lookup_policy"]
    Agent -->|"assigned"| Contact["HR / find_hr_contact"]
```

Each arrow cites the export. Attribution to hr-app also uses the two staging
settings. If the export selects “all tools from HR”, retain that selection
verbatim and leave individual assignments open. Research uses static sources,
settings and permitted inspection of what an API or MCP server exposes. A tool
listing describes the named connection, inspecting identity and inspection
time. Agent availability additionally depends on applicable selection and
filtering rules. Actual invocation remains a separate question.

## Save, reopen and inspect the findings

> Save this map privately. Defer “Has People Ops used either tool?” and give
> me the Surface reference to reopen in a fresh chat.

Return the reference, saved revision and save time. In a fresh Codex chat the
user needs only that reference:

> Reopen this Surface: [paste saved Surface reference here].

Show the current wide and agent maps above, the **last discovery time**
(14:18 UTC in this example), and the **open questions**: what the connection
advertises to its inspecting identity, which tools are effectively available
to People Ops, and “Has People Ops used either tool?” marked **deferred by you**.

> Show me the findings journal and the map before and after I supplied the
> settings. Let me inspect the ontology, topology, knowledge graph, semantics
> and schema behind the current map here in chat.

| Journal time (UTC, same illustrative day) | What the reader sees |
| --- | --- |
| 13:50 | Product capability from the repo, with linked source locations. |
| 14:03 | Connection to hr-app reported by the user. |
| 14:10 | Configured connection inferred from two settings bound to staging. |
| 14:18 | Two explicit People Ops assignments from the staging export. |
| 14:25 | User deferral and save. The last discovery time is still 14:18. |

Show each timestamped discovery with its sources. A later finding updates the
examined detail within its scope and preserves the earlier discovery. Reopening
recovers the same saved revision. An unavailable source has an unverified
current citation check and retains its historical receipt.

From that revision the reader can inspect:

- **Ontology:** the exact pinned vocabulary, relevant terms, definitions and
  permitted relationship endpoints.
- **Topology:** the component and connection map at the requested depth.
- **Knowledge graph:** the two setting claims, their scope and citations, and
  the derived connection linking back to both inputs.
- **Semantics:** what configured, assigned, effective and observed mean for
  this agent and connection.
- **Schema:** the pinned claim structure beside the saved relationship record,
  including its provenance and derivation. See the [draft schema](claim.schema.json).

## Preview and choose what to share

> From this revision, preview an ELI5 bottom line, a high-level technical
> explanation and a detailed interpretation. Show them here so I can choose.

The depth names (including “level 100” or “level 400”) are placeholders. For
this snapshot the previews might read:

- **Plain-language bottom line:** People Ops has two HR tools listed in its
  settings. The settings point to hr-app. Whether either tool works for this
  assistant or has been used is still open.
- **Technical overview:** The wide diagram shows the staging MCP connection
  inferred from matching settings. The agent export assigns the two named
  tools through HR. Effective availability is unresolved.
- **Detailed interpretation:** Show the endpoint match, scope attribution,
  direct agent assignments and inferred service identity with claim references.
  Name the missing evidence for effective availability and actual use.

> Prepare one document with the bottom line and the wide diagram. Leave out
> the endpoint, private evidence links and agent detail. Show me exactly what
> the recipient would see.

Preview the selected text and diagram from the same saved revision. Render
Mermaid where supported and make its source copyable. If the destination shows
only text, explain the limitation in the preview and offer a rendered image.
Report “Prepared privately” and give the user the selected document. Sharing
requires the user's choice of artifact and destination. Other previews stay
private. An SBOM, ontology extract or schema export each needs its own request.

## Review storage growth

> How many files and how much space is this workspace using? Show me anything
> old that I could clean up, without deleting it yet.

Show measured totals, the configured count/size/age thresholds and whether the
scan completed. Offer a preview of generated views that can be rebuilt, with
exact paths, dates, sizes and remaining protected totals. Age does not make
saved research disposable. See the [illustrative larger-workspace report](housekeeping.md#preview-a-cleanup);
its figures are not measurements of this walkthrough.

> Keep the research and evidence. Remove only the generated views in the plan
> I have just approved.

The host records approval for that exact plan. Recheck it, remove only the
unchanged listed generated files and report the result and remaining warnings.
The journal head, deferred question and last discovery time stay unchanged.
Reopening still recovers the map; requesting a deleted view rebuilds it from
its snapshot. If trusted confirmation is unavailable, explain the blocker and
retain the preview without deleting. “Keep everything” or a reminder date also
leaves the files untouched. This remains a proposed interaction.
