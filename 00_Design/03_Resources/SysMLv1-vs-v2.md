# SysML v1 → SysML v2 Consolidation & Graph-Mapping Cheat Sheet

*(For engineers trained in SysML v1, learning SysML v2)*

---

## Table of Contents

* [1. Executive Summary](#1-executive-summary)
* [2. High-Level Comparison (v1 vs. v2)](#2-high-level-comparison-v1-v2)
* [3. Full v1 → v2 Mapping (Comprehensive)](#3-full-v1--v2-mapping-comprehensive)
* [4. Graph Schema (Nodes, Edges, Constraints)](#4-graph-schema-nodes-edges-constraints)
* [5. Modeling Recipes (How to Apply the Mapping)](#5-modeling-recipes-how-to-apply-the-mapping)
* [6. SysML v2 Constructs → Graph Primitives](#6-sysml-v2-constructs--graph-primitives)
* [7. Mermaid Appendix (v1-style diagrams)](#7-mermaid-appendix-v1-style-diagrams)
* [8. Textual SysML v2 Examples](#8-textual-sysml-v2-examples)
* [9. Migration Tips: SysML v1 → v2](#9-migration-tips-sysml-v1--v2)
* [10. Optional: Graph DB Snippets](#10-optional-graph-db-snippets)
* [11. References](#11-references)

---

## 1. Executive Summary

* **SysML v2 is fundamentally graph-based**:
  The language is built on typed nodes and edges. Diagrams in tools are *visualizations*, not the model itself.
* **Views replace diagrams**:
  A diagram = a rendered view of underlying model elements.
* **Textual notation is first-class**:
  SysML v2 has a full textual syntax usable for automation, CI, and exchange formats.
* **All constructs map cleanly to graph elements**:
  *PartDefinition, Part, ActionDefinition, Requirement, InterfacePoint, Connection,* etc. → nodes.
  *specializes, satisfies, typedBy, connects,* etc. → edges.
* **Requirement modeling is native** (no stereotypes).
* **Ports must be typed** (InterfacePoints must reference InterfaceBlocks).
* **Item flows are now part of connection definitions**.

---

## 2. High-Level Comparison (v1 vs. v2)

| Topic                      | SysML v1                         | SysML v2                                     | Notes                                |
| -------------------------- | -------------------------------- | -------------------------------------------- | ------------------------------------ |
| **Primary representation** | Diagrams (BDDs, IBDs)            | **Views** (diagrams are renderings of views) | More flexible, structured.           |
| **Notation**               | Graphical; stereotypes           | **Textual + graphical**                      | Textual is precise and CI-friendly.  |
| **Blocks**                 | Block / PartProperty distinction | **PartDefinition / Part**                    | Clarifies type vs. usage.            |
| **Ports**                  | Plain/flow/UML ports             | **InterfacePoints** (must be typed)          | Eliminates untyped ports.            |
| **Connectors & Flows**     | Connector + itemFlow (separate)  | **Connection includes item flows**           | Integrated, reduces inconsistencies. |
| **Requirements**           | Stereotyped blocks               | **Native requirement entities**              | Better traceability.                 |
| **Inheritance**            | Generalization (diagrammatic)    | **Explicit specializes syntax**              | More maintainable.                   |
| **Instances & lifecycle**  | Limited                          | **Occurrence/Snapshot/TimeSlice**            | Deep temporal modeling.              |
| **Packages**               | UML imports                      | **Public/private import, alias**             | More modular.                        |

---

## 3. Full v1 → v2 Mapping (Comprehensive)

Each mapping includes:
**v1 → v2 name**, semantic differences, and its **graph representation**.

---

### 3.1 Blocks, Parts, Interfaces

#### Block

* **v1:** `block`
* **v2:** `part def` (PartDefinition)
* **Graph:** Node: `PartDefinition`

#### Part Property

* **v1:** part property inside a block
* **v2:** `part` (usage/instance)
* **Graph:** Node: `Part`; Edge: `partOf` → PartDefinition

#### Interface / Port

* **v1:** UML ports (plain/flow)
* **v2:** `port def`, `port`, **InterfacePoint**
* **Graph:** Node: `InterfacePoint`; Edge: `typedBy` → InterfaceBlock

---

### 3.2 Connections & Flows

#### Connector

* **v1:** connector between parts
* **v2:** `connection` / `connection def`
* **Graph:** Edge: `connects` (optionally with a `Connection` node carrying attributes)

#### Item Flow

* **v1:** separate element applied to connector
* **v2:** **embedded inside connection definition**
* **Graph:** itemFlow = property / attribute of the connecting edge

---

### 3.3 Requirements

#### Requirement

* **v1:** stereotyped element «Requirement»
* **v2:** `requirement def`, `requirement`
* **Graph:** Nodes: RequirementDefinition, Requirement; Edges: `satisfies`, `verifies`

#### Satisfy / Verify

* **v1:** relationships
* **v2:** keywords `satisfy`, `verify`
* **Graph:** typed edges `satisfies`, `verifies`

---

### 3.4 Behavior

#### Actions / Activities

* **v1:** Activity nodes, action pins, etc.
* **v2:** `action def`, `action` usage
* **Graph:** Node: ActionDefinition; Edges: `performs`, `calls`, `flowsTo`, etc.

#### States / StateMachines

* **v1:** state machine diagram
* **v2:** `state def`
* **Graph:** Nodes: states; Edges: transitions

---

### 3.5 Instances & Lifecycle

#### Instance specification

* **v1:** informal, diagram-based
* **v2:** `OccurrenceDefinition`, `SnapshotDefinition`, `TimeSliceDefinition`
* **Graph:** Node: Occurrence/Snapshot/TimeSlice; Edges: temporal relationships

---

### 3.6 Packages & Imports

#### Package

* **v1:** UML package
* **v2:** `package` with imports & aliasing
* **Graph:** Node: Package; Edges: `contains`, `imports`

---

## 4. Graph Schema (Nodes, Edges, Constraints)

> SysML v2 can be represented as a **typed heterogeneous graph**.

---

### 4.1 Node Types

* `Package { id, name }`
* `PartDefinition { id, name }`
* `Part { id, name, typeRef }`
* `InterfaceBlock { id, name }`
* `InterfacePoint { id, name }`
* `Connection { id, itemFlow, attributes... }`
* `RequirementDefinition { id, name }`
* `Requirement { id, name }`
* `ActionDefinition { id, name }`
* `StateDefinition { id, name }`
* `OccurrenceDefinition { id, timestamp }`
* `SnapshotDefinition { id, timestamp }`
* `TimeSliceDefinition { id, start, end }`
* `Constraint { id, expr }`

---

### 4.2 Edge Types

* `contains : Package → Element`
* `typedBy : InterfacePoint → InterfaceBlock`
* `partOf : Part → PartDefinition`
* `connects : InterfacePoint/Part → InterfacePoint/Part`
  *Attributes: itemFlow, bandwidth, etc.*
* `specializes : PartDefinition → PartDefinition`
* `satisfies : Element → Requirement`
* `verifies : Element → Requirement`
* `performs : Part → ActionDefinition`
* `calls : ActionDefinition → ActionDefinition`
* `occursAt : OccurrenceDefinition → Part/Action/State`
* `snapshotOf : SnapshotDefinition → Part/System`
* `imports : Package → Package`

---

### 4.3 Core Constraints

1. **InterfacePoints must be typed** (`typedBy` required).
2. **Connections can be represented as edges with attributes** or as nodes with endpoint edges.
3. **Requirements are first-class nodes**, not stereotypes.
4. **Specialization is explicit**, always via `specializes` edges.
5. **Temporal modeling** uses nodes (`Occurrence`, `Snapshot`, `TimeSlice`) with edges linking them to structural nodes.

---

## 5. Modeling Recipes (How to Apply the Mapping)

#### Represent a Block + Ports + Connection

1. Make a `PartDefinition` node.
2. Add `Part` nodes and connect with `partOf`.
3. Add `InterfacePoint` nodes for ports.
4. Add `typedBy` edges to InterfaceBlocks.
5. Add `connects` edge(s) for connections.
6. Add itemFlow as a property on the connection.

---

#### Represent a Requirement Trace

1. Create `RequirementDefinition` + `Requirement`.
2. Add `satisfies` from design element → requirement.
3. Add `verify` for tests or validation actions.

---

#### Represent Behavior

* Each `action def` → `ActionDefinition` node.
* Use `performs` from Part → ActionDefinition.
* Use `calls` edges for sequencing.

---

## 6. SysML v2 Constructs → Graph Primitives

| Construct             | Graph Primitive                |
| --------------------- | ------------------------------ |
| part def              | Node: PartDefinition           |
| part                  | Node: Part + Edge: partOf      |
| port / InterfacePoint | Node + typedBy edge            |
| connection            | Edge: connects (or node+edges) |
| connection def        | Node: ConnectionDefinition     |
| item flow             | Edge attribute                 |
| requirement def       | Node                           |
| requirement           | Node                           |
| satisfy / verify      | Edge                           |
| action def            | Node                           |
| action                | Node + performs edge           |
| state def             | Node                           |
| specialization        | Edge: specializes              |
| package               | Node                           |
| import                | Edge                           |

---

## 7. Mermaid Appendix (v1-Style Diagrams)

> These are **documentation helpers only** (not full SysML models).

### Requirement Diagram

```mermaid
requirementDiagram
    req1: "R1: Vehicle mass <= 1800kg"
    comp1: "Vehicle"
    comp1 --|> req1
```

### Block/Class Diagram

```mermaid
classDiagram
    class Vehicle {
        +int wheels
        +float mass
    }
    class Engine
    Vehicle o-- Engine : has
```

### State Machine

```mermaid
stateDiagram-v2
    [*] --> Off
    Off --> Running : start
    Running --> Off : stop
```

---

## 8. Textual SysML v2 Examples

### Actions & State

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

### Parts, Requirements, Constraints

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
    require constraint {massActual <= massLimit}
}

requirement <R1> vehicleMass : MassRequirement {
    attribute :>> massActual = vehicle.mass;
    attribute :>> massLimit  = 1800 [kg];
}

satisfy R1 by vehicle;
```

### Connections & Ports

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

---

## 9. Migration Tips: SysML v1 → v2

1. **Turn Blocks → PartDefinitions**, PartProperties → Parts.
2. **Replace Ports with InterfacePoints** and ensure each is typed.
3. **Pull item flows into the connection definition**.
4. **Convert stereotyped requirements to requirement defs**.
5. **Move diagrams to views**, not as primary artifacts.
6. **Use textual notation as the source of truth** in CI/CD.
7. **Adopt explicit inheritance** using `specializes`.

---

## 10. Optional: Graph DB Snippets

### Neo4j Example

```cypher
CREATE (pd:PartDefinition {id:'PD1', name:'Vehicle'})
CREATE (p:Part {id:'P1', name:'vehicleInstance'})
CREATE (p)-[:partOf]->(pd)

CREATE (r:Requirement {id:'R1', text:'Vehicle mass <= 1800kg'})
CREATE (p)-[:satisfies]->(r)
```

---

## 11. References

* **SysML v2 Textual Notation Cheat Sheet** (Sensmetry, 2025)
* Medium: *Key Differences Between SysML v1 and SysML v2*
* OMG SysML v2 Working Group
* Mermaid documentation (requirement diagrams, class diagrams, state machines)
