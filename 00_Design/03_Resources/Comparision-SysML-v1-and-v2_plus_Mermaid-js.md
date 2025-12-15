# SysML v1 → SysML v2 Consolidation & Graph-Mapping Cheat Sheet (for SysML v1-trained engineers)

> Audience: you — experienced in SysML v1 and learning SysML v2.
> Contents: complete, reference-style Markdown comparing v1 → v2, an explicit graph-schema (node/edge types + constraints), mapping tables, modeling rules, and full examples (textual SysML v2 snippets + Mermaid appendix at the end). Where I drew directly from your uploaded cheat sheet I cite it; where I used recent references or articles I cite those too.  ([Sensmetry][1])

---

## TL;DR — Executive summary

* **SysML v2 is a graph-first language**: models are native graph data (typed vertices and typed edges), not just collections of diagrams. This makes programmatic queries, reuse, and precise semantics much easier than v1. ([Object Management Group][2])
* **Views replace diagrams**: diagrams are *visualizations* of underlying model views; a view can include parts, parts-instances, connections, requirements, behaviors, etc. ([Medium][3])
* **Textual notation is first-class**: SysML v2 adds a formal textual syntax (used in tooling and exchange) in addition to graphical notation; use the textual forms for precise, shareable definitions. ([Sensmetry][1])
* **Everything can be represented as graph elements**: PartDefinition, PartUsage (instances), Requirement, ActionDefinition, Connection, InterfacePoint, etc. → become node *types*; relationships (specializes, satisfies, connection-end, performs, imports, etc.) → become typed edges. See formal-ish graph schema below. ([Object Management Group][2])

---

# Part A — High-level v1 vs v2 comparison (comprehensive)

> For each row: quick statement, what changed, practical impact for a SysML v1 user.

| Topic                          |                                             SysML v1 (short) | SysML v2 (short)                                                                                  | Practical effect for v1 users                                                                                             |
| ------------------------------ | -----------------------------------------------------------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Primary representation**     |                        Diagrams (BDDs, IBDs, SysML diagrams) | **Views** (diagram = one view of data)                                                            | Diagrams are visualizations of structured views; learn to query and produce views, not only draw diagrams. ([Medium][3])  |
| **Notation**                   | Primarily graphical; profiles & stereotypes for requirements | Graph + **textual notation** (first class)                                                        | Use textual notation for precise definitions, automation, code-gen, and CI. ([Sensmetry][1])                              |
| **Blocks / Parts**             |                          Block (type) / PartProperty (usage) | **PartDefinition** (type) / **Part** (usage/instance)                                             | Names changed and semantics clarified: part-vs-partdef distinction is explicit. See mapping table later. ([Sensmetry][1]) |
| **Ports**                      |                Plain UML ports / flow ports (can be untyped) | **InterfacePoint** (must be typed by InterfaceBlock)                                              | Ports are now **typed** by interface constructs — stricter contracts, less ambiguity. ([Medium][3])                       |
| **Connectors / Connections**   |                      Connectors + itemFlows (often separate) | **Connection** includes item flows as part of the connection                                      | Item flows become intrinsic to connections — fewer modeling steps, clearer semantics. ([Medium][3])                       |
| **Requirements**               |     Modeled via stereotypes and attributes on blocks/classes | **First-class Requirement entities** with native relationships (satisfy/verify)                   | Traceability improves: requirements are native and explicitly linkable. ([Sensmetry][1])                                  |
| **Behavior**                   |              Activity diagrams, state machines, interactions | Action-based and state-based retained; action textual syntax improved                             | Behaviors can be modeled textually and graphically with better tool support. ([Medium][4])                                |
| **Instances & lifecycle**      |        Instances are in diagrams; limited lifecycle metadata | Rich instance features: **OccurrenceDefinition**, **SnapshotDefinition**, **TimeSliceDefinition** | Better instance history, lifecycle traceability and analysis. ([Sensmetry][1])                                            |
| **Inheritance**                |             Generalization on blocks (implicit/diagrammatic) | Explicit generalization/specialization constructs                                                 | Reuse and traceability improved with clearer syntax for specialization. ([Sensmetry][1])                                  |
| **Extensibility / modularity** |                        Profiles, stereotypes (UML mechanism) | Capabilities, imports, packages, typed libraries                                                  | Better reuse, clearer visibility control (public/private imports, aliases). ([Sensmetry][1])                              |

*(This table is intentionally broad — later sections give exact names, syntax, and graph mappings.)*

---

# Part B — Full v1 → v2 mapping (alphabetical-ish, inclusive)

> Each entry: SysML v1 name → SysML v2 name(s) + short notes (and whether it maps to a node, edge, or both in graph terms).

* **Action (behavior)**

  * **v1**: Action nodes, activity nodes, behaviors (activity diagrams).
  * **v2**: `action def` (ActionDefinition), `action` usage, plus state defs.
  * **Graph**: *Node*: ActionDefinition (typed node). *Edges*: `performs` (between Part and Action), `calls`/`invokes` (behavior edges). ([Sensmetry][1])

* **Block (BDDs)**

  * **v1**: `block` (types) / Block Definition Diagrams.
  * **v2**: `part def` (PartDefinition) — types. `part` (usage / instance).
  * **Graph**: *Node*: PartDefinition (type node) and Part (usage/occurrence node). *Edge*: `specializes`/`generalizes` edges, `partOf`/`decomposes`. ([Sensmetry][1])

* **Connector / Connection**

  * **v1**: Connector + itemFlow (separate).
  * **v2**: `connection def` / `connection` includes item flows and attributes.
  * **Graph**: *Edge*: Connection typed edge (with attributes including itemFlow types). *Node(s)*: Connection may be represented as its own node when rich attributes or endpoints need identity. ([Sensmetry][1])

* **Interface / Port**

  * **v1**: Ports (plain/flow/standard), Interface Blocks.
  * **v2**: `port def` (PortDefinition) and **InterfacePoint** typed by InterfaceBlocks.
  * **Graph**: *Node*: InterfacePoint (port node), InterfaceBlock (type node). *Edge*: `typedBy` (port → interface block). ([Medium][3])

* **Item / Item Flow**

  * **v1**: ItemFlow applied on connectors.
  * **v2**: ItemFlow becomes an attribute of `connection` (integrated).
  * **Graph**: *Edge attribute* or *edge-type* (item type flows along connection edge). ([Medium][3])

* **Package / Import / Alias**

  * **v1**: UML packages & imports, visibility via profiles.
  * **v2**: `package` with `public import`, `private import`, and `alias`.
  * **Graph**: *Node*: Package; *Edges*: `contains` (package → elements), `imports` (package → package/library). ([Sensmetry][1])

* **Requirement**

  * **v1**: «requirement» stereotyped element or requirement diagrams.
  * **v2**: `requirement def` and `requirement` instances; native relationships like `satisfy`, `verify`.
  * **Graph**: *Node*: RequirementDefinition & Requirement instance. *Edges*: `satisfies`, `verifies`, `tracedTo`. ([Sensmetry][1])

* **State / StateMachine**

  * **v1**: StateMachine diagrams.
  * **v2**: `state def`, transitions, and improved instance/time slicing definitions.
  * **Graph**: *Nodes*: State nodes; *Edges*: transitions (typed). *Plus*: temporal nodes for snapshots/time slices. ([Sensmetry][1])

* **Instance features**

  * **v1**: Instances are shown in IBDs/diagrams but often lack native lifecycle metadata.
  * **v2**: `OccurrenceDefinition`, `SnapshotDefinition`, `TimeSliceDefinition`.
  * **Graph**: *Nodes*: Occurrence, Snapshot, TimeSlice (metadata nodes). *Edges*: `occursAt`, `snapshotOf`, `timeRangeOf`. ([Sensmetry][1])

*(This mapping is intentionally inclusive — if you want a dedicated CSV of every name→name mapping I can produce one.)*

---

# Part C — Formal-ish Graph Schema (typed heterogeneous graph) — **both** node & edge catalogs

> Goal: make it easy to export SysML v2 models into graph databases (Neo4j, JanusGraph, RDF/OWL, property graphs). Notation: `NodeType{keyAttrs}` and `EdgeType : (sourceType -> targetType){attributes}`

## Node types (canonical)

* `Package { id, name, visibility }`
* `PartDefinition { id, name, attributes, operations }`
* `Part { id, name, typeRef:PartDefinition, multiplicity, properties }`
* `InterfaceBlock { id, name, signatures }`
* `InterfacePoint { id, name, typedBy:InterfaceBlock }`
* `Connection { id, name, connectionDefRef? }` — *optionally modeled as node when connection has identity/attrs*
* `RequirementDefinition { id, name, attributes, constraint }`
* `Requirement { id, name, defRef, subject }`
* `ActionDefinition { id, name, inputs, outputs, controlFlow }`
* `StateDefinition { id, name, substates... }`
* `OccurrenceDefinition { id, timestamp, serialNo }`
* `SnapshotDefinition { id, timeStamp, snapshotOf }`
* `TimeSliceDefinition { id, startTime, endTime }`
* `Constraint { id, expression }`
* `Alias / Import / Library` (metadata nodes)

## Edge types (canonical)

* `contains : (Package -> Node)` — package containment
* `typedBy : (InterfacePoint -> InterfaceBlock)` — port typing
* `partOf : (Part -> PartDefinition)` — usage→type
* `decomposes : (PartDefinition -> PartDefinition)` — component hierarchy
* `connects : (Part|InterfacePoint -> Part|InterfacePoint){connectionId?, itemFlow?}` — connection edges (can carry flow typed info)
* `specializes : (PartDefinition -> PartDefinition)` — inheritance/generalization
* `satisfies : (Part|ActionDefinition -> Requirement)` — requirement traceability
* `performs : (Part -> ActionDefinition)` — ownership/behavior mapping
* `occursAt : (OccurrenceDefinition -> Part|Action|State)` — instance metadata link
* `snapshotOf : (SnapshotDefinition -> Part|System)` — temporal link
* `imports : (Package -> Package|Library)` — reuse and visibility
* `redefines : (Property -> Property)` — property redefinition semantics

## Constraints and rules (summary)

1. `InterfacePoint` **must** have a `typedBy` edge to an `InterfaceBlock` (no untyped ports). (Enforces v2 rule.) ([Medium][3])
2. `Connection` edges must carry `itemFlow` typing if flow semantics apply (v2 integrates item flows into connections). ([Medium][3])
3. `Requirement` is first-class: `satisfies` edges link requirements to elements that implement them; `verify` edges link to verification artifacts. ([Sensmetry][1])
4. Instances (Parts) can be linked to `OccurrenceDefinition` / `SnapshotDefinition` to record lifecycle events. ([Sensmetry][1])

---

# Part D — Mapping rules & modeling recipes (practical HOWTOs)

### Recipe: Representing a Block + Ports + Connection as graph

1. Create `PartDefinition` node for the block type.
2. Create `Part` node for each usage/instance and `partOf` → `PartDefinition`.
3. For each port create `InterfacePoint` node and `typedBy` → `InterfaceBlock`.
4. Create `connects` edge(s) between InterfacePoint nodes and annotate with `itemFlow` if data/material flows exist.

### Recipe: Requirements & satisfaction trace

1. Create `RequirementDefinition` node for requirement type and `Requirement` instances as nodes referencing that def.
2. Link model elements with `satisfies` edges. Use `verify` edges for verification artifacts/cases.

### Recipe: Behavior as nodes + control edges

* Model an `ActionDefinition` node per action. Link `performs` from owning part to action. Use `calls` or `controlFlow` edges between actions for sequencing (textual forms produce these edges automatically in toolchains).

---

# Part E — SysML v2 constructs → Graph primitives quick table

| SysML v2 Construct                |   Graph primitive | Node type / Edge type                                               |
| --------------------------------- | ----------------: | ------------------------------------------------------------------- |
| part def / part                   |       Node / Node | `PartDefinition` / `Part`                                           |
| connection def / connection       | Edge or Node+Edge | `connects` (edge), `Connection` node optionally                     |
| port def / InterfacePoint         |              Node | `InterfacePoint` node + `typedBy` edge                              |
| requirement def / requirement     |              Node | `RequirementDefinition`, `Requirement`                              |
| action def / action               |              Node | `ActionDefinition`                                                  |
| state def / state                 |              Node | `StateDefinition`                                                   |
| occurrence / snapshot / timeslice |              Node | `OccurrenceDefinition`, `SnapshotDefinition`, `TimeSliceDefinition` |
| package/import/alias              |      Node & edges | `Package` node + `imports`/`contains` edges                         |
| specialize / generalize           |              Edge | `specializes`                                                       |

---

# Part F — Notes about Mermaid.js compatibility (SysML v1 overlap)

* Mermaid supports **requirement diagrams**, class diagrams, flowcharts, state diagrams — so many SysML v1 diagrams can be *visualized* in Mermaid (e.g., requirement diagrams, simple block/class diagrams, state machines). See Mermaid requirement diagram docs. ([Mermaid][5])
* **Limitations**:

  * Mermaid is a diagramming syntax, not a full modeling language; it lacks textual semantics (typed attributes, multiplicities, constraint languages) and lifecycle metadata (occurrences, snapshots) that SysML v2 provides. Use Mermaid for documentation/visualization only. ([Swimm][6])
  * Item flows integrated into v2 connections are not a native Mermaid concept — you can annotate edges but not model them as first-class typed edge attributes.

---

# Part G — Full textual SysML v2 examples (from the Sensmetry cheat sheet and SysMLv2 textual notation sources)

> **All textual examples collected and adapted from the uploaded cheat sheet** and SysML v2 textual notation references. Use these examples in your tooling or to seed a model repo.  ([Sensmetry][1])

### 1) Actions & state

```sysml
action def StartEngine {
    in ignitionSignal : Boolean;
    out status : EngineStatus;
}

action def Drive {
    action accelerate : Accelerate;
    first start then accelerate;
}

state def EngineStates {
    state Off;
    state Running;
}
```

### 2) Parts, constraints, requirements

```sysml
constraint def IsFull {
    in tank : FuelTank;
    tank.fuelLevel == tank.maxFuelLevel;
}

part def Vehicle {
    part fuelTank : FuelTank;
    constraint tankIsFull : IsFull {
        in tank = fuelTank;
    }
}

requirement def MassRequirement {
    subject vehicle : Vehicle;
    attribute massActual : ISQ::MassValue;
    attribute massLimit  : ISQ::MassValue;
    require constraint { massActual <= massLimit }
}

requirement <R1> vehicleMass : MassRequirement {
    attribute :>> massActual = vehicle.mass;
    attribute :>> massLimit  = 1800 [kg];
}

satisfy R1 by vehicle;
```

### 3) Connections & ports

```sysml
connection def DeviceConn {
    end part hub : Hub;
    end part device : Device;
    attribute bandwidth : Real;
}

connection connection : DeviceConn {
    end part hub ::> mainSwitch;
    end part device ::> sensorFeed;
}

port def FuelingPort {
    attribute flowRate : Real;
    out fuelOut : Fuel;
    in fuelIn : Fuel;
}

port fuelTankPort : FuelingPort;
```

*(More examples from the cheat sheet available in the uploaded PDF.)* 

---

# Part H — Mermaid appendix (v1-style diagrams & examples at the end — for documentation)

> These are **visualization-only** examples you can paste into Mermaid-enabled markdown viewers.

### Requirement diagram (Mermaid)

```mermaid
requirementDiagram
    req1: "R1: Vehicle mass <= 1800kg"
    comp1: "Vehicle"
    comp1 --|> req1
```

### Class/Block-like diagram (Mermaid classDiagram)

```mermaid
classDiagram
    class Vehicle {
        +int wheels
        +float mass
    }
    class Engine
    Vehicle o-- Engine : contains
```

### State diagram (Mermaid)

```mermaid
stateDiagram-v2
    [*] --> Off
    Off --> Running : start
    Running --> Off : stop
```

*(Mermaid is great for quick docs. For correct SysML semantics use SysML v2 textual forms and tooling; Mermaid diagrams can be generated from the graph model for visualization.)* ([Mermaid][5])

---

# Part I — Practical migration tips (from v1 to v2)

1. **Capture canonical libraries**: Convert frequently-used block types into `PartDefinition` libraries and expose via `public import`/aliases. ([Sensmetry][1])
2. **Replace stereotype-based requirements**: Migrate stereotyped requirement blocks into `RequirementDefinition` entities to exploit native `satisfy`/`verify` semantics. ([Sensmetry][1])
3. **Ensure ports are typed**: Replace plain UML ports with InterfacePoints typed by InterfaceBlocks to avoid untyped contract holes. ([Medium][3])
4. **Model connections as first-class edges**: When migrating connectors, carry itemFlow/type info into the connection definition. ([Medium][3])
5. **Leverage textual notation for CI**: Keep textual model fragments in source control; generate views/diagrams from them for docs. ([GitHub][7])

---

# Part J — Quick reference snippets (node / edge examples for graph DB ingestion)

```cypher
// Example (Neo4j-ish): create a PartDefinition and a Part instance
CREATE (pd:PartDefinition {id:'PD1', name:'Vehicle', wheels:0})
CREATE (p:Part {id:'P1', name:'vehicleInstance', typeRef:'PD1'})
CREATE (p)-[:partOf {multiplicity:'1'}]->(pd)

// Add a requirement node and satisfy edge
CREATE (r:Requirement {id:'R1', text:'Vehicle mass <= 1800kg'})
CREATE (p)-[:satisfies]->(r)
```

---

## Sources & further reading

* Sensmetry — *SysML v2 Textual Notation Cheat Sheet* (your uploaded PDF). 
* Sensmetry site (online copy of cheat sheet). ([Sensmetry][1])
* Medium article: “Key Differences Between SysML v1 and SysML v2” (concise mapping). ([Medium][3])
* OMG / research notes: SysML v2 is graph-based — design rationale and visualization working group. ([OMG Wiki][8])
* Mermaid requirement diagram docs and examples (for v1-style visual docs). ([Mermaid][5])
