# LibreChat reference architecture from Surface UC01

Surface UC01 investigated a running LibreChat installation. It gives the
[Researcher skill design](researcher-skill-design.md) a real case: starting
from LibreChat, which evidence lets us draw its neighbours, and how far does
that evidence let us explain a chat turn?

The strongest answer concerns configuration. Investigators identified a running
LibreChat application and connector, read the application's endpoint selection,
and confirmed its database binding. Whether a particular turn reached the model,
read a saved memory or wrote a conversation remains open. This account uses the
public UC01 research pinned below. UC01 used the historical save format. Its authoritative
record is the private CycloneDX BOM, revision 013. The diagram selects the parts needed to
answer this question. [UC01 investigation record][journal]

## Connections around LibreChat

| From | Relationship | To | What UC01 established |
| --- | --- | --- | --- |
| Deployment host | runs | LibreChat and private connector containers | Repeated inspection identified both containers as running and healthy. The LibreChat container filesystem reported v0.8.8. [Deployment readback][handoff] |
| LibreChat | selects an inference endpoint served by | Private connector | The mounted endpoint configuration identifies the selected connector and a default model label. A label alone leaves model availability open. [Endpoint readback][handoff] |
| Private connector | can start | Codex worker | The mounted connector code describes how it starts a worker for generation. This provides a possible path onwards to the managed service. Upstream entitlement and successful inference were unverified. [Connector trace][handoff] |
| LibreChat | has a database binding to | MongoDB Atlas | Process-start comparisons established the configured target and principal. Research left record reads and writes unexercised. [Binding confirmation][binding] |
| LibreChat | mounts | Writable local storage | Deployment inspection identified storage for uploads, images and other application files. Contents and successful persistence were outside the readback. [Storage findings][handoff] |

```text
LibreChat installation
  ├─ selects endpoint → private connector ─ can start → Codex worker
  │                                                     └─ possible inference → managed service
  ├─ database binding → MongoDB Atlas
  └─ mounts → writable local storage
```

The arrows describe different relationships. To follow one turn through this
map would require evidence connecting that turn to the relevant operations.
Container health alone cannot answer where a message went.

## How one question changes the map

**Where could a message go?** Go **deep** into LibreChat and inspect its selected
endpoint configuration. Go **wide** by following that selection to the connector.
Its source then explains how a worker could receive instructions. This is where
the map can acquire a new node and a qualified edge without claiming that
anyone submitted a prompt. [UC01 component and connection findings][handoff]

**Could the model receive a saved memory?** The research found an enabled
preference in the signed-in UI. Going deeper into the application source showed
that inclusion also depends on the applicable permission and resolved server
configuration. If those conditions hold, retrieved memory can join the
instructions passed onwards. UC01 left those two gates unresolved for the
actor and captured no transfer. A researcher can therefore answer the design
question conditionally and ask for the effective permission and configuration
for that actor and revision. [Saved-memory trace and final readback][journal]

## How to use this reference in design review

Start with only the LibreChat repository. Attribute supported paths to the
inspected product revision and keep the target installation unevidenced.
Then introduce the documented mounted configuration and ask which external
connection can now be marked configured for this installation. Finally introduce the UI preference and
ask whether it settles the memory question. A useful researcher view identifies
the configured connector and both outstanding gates for effective memory
inclusion. Observing the preference establishes what the UI displayed. An
observed transfer would need evidence from a particular turn.

The HR Assistant and HR MCP client in the skill design belong to a separate
illustrative exercise. UC01 supplies no premise for adding them to this map.
The [portable reference package proposal][package] tracks a future distributable
SBOM and supporting sources. This architecture can be reviewed directly against
the public summaries while that work remains open.

[journal]: https://github.com/injectionator/n8r-surface/blob/28cd91347a06249e929c319f5ae6d0779951cf6b/docs/use-cases/01-lab-discovery/README.md
[handoff]: https://github.com/injectionator/n8r-surface/blob/28cd91347a06249e929c319f5ae6d0779951cf6b/docs/use-cases/01-lab-discovery/uc11-handoff.md
[binding]: https://github.com/injectionator/n8r-surface/blob/28cd91347a06249e929c319f5ae6d0779951cf6b/docs/use-cases/01-lab-discovery/README.md#bounded-binding-confirmation-and-llm-focus
[package]: https://github.com/injectionator/n8r-surface/issues/98
