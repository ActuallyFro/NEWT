SysML v1 → SysML v2 Consolidation & Graph-Mapping Cheat Sheet
====================================================

(For engineers trained in SysML v1, learning SysML v2)

TABLE OF CONTENTS
-----------------

1. [Executive Summary](#1-executive-summary)
2. [High-Level Comparison (v1 vs. v2)](#2-high-level-comparison-v1-v2)
3. [Full v1 → v2 Mapping (Comprehensive)](#3-full-v1--v2-mapping-comprehensive)
4. [Unified Graph Schema (Nodes, Edges, Constraints)](#4-unified-graph-schema-nodes-edges-constraints)
5. [Modeling Recipes](#5-modeling-recipes)
6. [SysML v2 Constructs → Graph Primitives Table](#6-sysml-v2-constructs--graph-primitives-table)
7. [Mermaid Appendix (v1-style diagrams)](#7-mermaid-appendix-v1-style-diagrams)
8. [Textual SysML v2 Examples](#8-textual-sysml-v2-examples)
9. [Migration Tips: v1 → v2](#9-migration-tips-v1--v2)
10. [Optional Graph DB Snippets](#10-optional-graph-db-snippets)
11. [References](#11-references)

## 1. EXECUTIVE SUMMARY

* **SysML v2 is fundamentally graph-based** — models = typed nodes + typed edges.
* **Views replace diagrams** — diagrams are *rendered visualizations*.
* **Textual notation is first-class** enabling automation, CI, and version control.
* **All constructs map cleanly to graph representations**:

  * Nodes: PartDefinition, Part, Requirement, ActionDefinition, InterfacePoint, etc.
  * Edges: specializes, satisfies, verifies, connects, typedBy, partOf, etc.
* **Ports must be typed** (InterfacePoint → InterfaceBlock).
* **Item flows are part of connection definitions** (no separate itemFlow objects).
* **Requirements are native** (not stereotypes).
* **Instance & lifecycle modeling is richer** (Occurrence, Snapshot, TimeSlice).


## 2. HIGH-LEVEL COMPARISON (v1 vs. v2)
| Topic          | SysML v1                          | SysML v2                                  | Notes                                        |
| -------------- | --------------------------------- | ----------------------------------------- | -------------------------------------------- |
| Representation | Diagrams (BDDs/IBDs)              | **Views**                                 | Gives consistent semantics across tools.     |
| Notation       | Graphical, stereotypes            | **Textual + graphical**                   | Textual = primary for precision.             |
| Blocks         | `block`                           | `part def`                                | Clarifies type vs. usage.                    |
| Parts          | PartProperty                      | `part`                                    | Instances/usages separated from definitions. |
| Ports          | Plain / flow ports                | **InterfacePoint**, typed                 | No untyped ports.                            |
| Connectors     | Connector + itemFlow              | **Connection includes itemFlow**          | Fewer steps, less ambiguity.                 |
| Requirements   | Stereotype «requirement»          | **requirement def / requirement**         | Native semantics.                            |
| Behavior       | Activity diagrams, state machines | `action def`, `state def`                 | Textual and structured.                      |
| Inheritance    | Generalization lines              | `specializes`                             | Cleaner reuse model.                         |
| Instances      | Limited                           | **Occurrence / Snapshot / TimeSlice**     | Temporal modeling.                           |
| Packages       | UML packages                      | `package`, `public/private import`, alias | More modu

## 3. FULL v1 → v2 MAPPING
### 3.1 Structural

| v1 Term         | v2 Term        | Notes                            |
| --------------- | -------------- | -------------------------------- |
| Block           | PartDefinition | Type definition                  |
| Part Property   | Part           | Instance/usage within definition |
| Interface Block | InterfaceBlock | Same semantic role               |
| Port            | InterfacePoint | Must be typed                    |
| Connector       | Connection     | Includes item flows              |

---

### 3.2 Behavioral

| v1 Term    | v2 Term           | Notes                     |
| ---------- | ----------------- | ------------------------- |
| Action     | ActionDefinition  | Textual semantics         |
| Activity   | Composite actions | Better structure          |
| State      | StateDefinition   | Textual representation    |
| Transition | transition        | Similar but more explicit |

---

### 3.3 Requirements

| v1 Term              | v2 Term               | Notes                 |
| -------------------- | --------------------- | --------------------- |
| «requirement» block  | RequirementDefinition | Native construct      |
| Requirement instance | Requirement           | First class           |
| satisfy              | satisfy               | Edge                  |
| verify               | verify                | Explicit relationship |

---

### 3.4 Connectors & Item Flows

| v1 Term   | v2 Term            | Notes                      |
| --------- | ------------------ | -------------------------- |
| Connector | Connection         | Connection is typed        |
| ItemFlow  | Embedded attribute | Eliminates separate entity |

---

### 3.5 Instances & Lifecycle

| v1 Term                | v2 Term              | Notes               |
| ---------------------- | -------------------- | ------------------- |
| Instance Specification | OccurrenceDefinition | Lifecycle metadata  |
| —                      | SnapshotDefinition   | State at an instant |
| —                      | TimeSliceDefinition  | Time interval       |



## 4. UNIFIED GRAPH SCHEMA

### **4.1 Node Types (Canonical / Complete)**

```
Package { id, name, visibility }

PartDefinition { id, name, attributes, operations }
Part { id, name, typeRef:PartDefinition, multiplicity, properties }

InterfaceBlock { id, name, signatures }
InterfacePoint { id, name, typedBy:InterfaceBlock }

Connection { id, name, connectionDefRef?, itemFlow?, attributes }

RequirementDefinition { id, name, attributes, constraint }
Requirement { id, name, defRef, subject }

ActionDefinition { id, name, inputs, outputs, controlFlow }
StateDefinition { id, name, substates... }

OccurrenceDefinition { id, timestamp, serialNo }
SnapshotDefinition { id, timeStamp, snapshotOf }
TimeSliceDefinition { id, startTime, endTime }

Constraint { id, expression }

Alias { id, name }
Import { id, name }
Library { id, name }
```

### **4.2 Edge Types (Canonical / Complete)**

```
contains       : Package -> Node                       // containment
imports        : Package -> Package|Library            // reuse / visibility
aliasOf        : Alias -> Node                         // alias binding

partOf         : Part -> PartDefinition                // usage->type mapping
decomposes     : PartDefinition -> PartDefinition      // structural hierarchy

typedBy        : InterfacePoint -> InterfaceBlock      // port typing
connects       : (Part|InterfacePoint) -> (Part|InterfacePoint)
                 {connectionId?, itemFlow?}            // connection edges

specializes    : PartDefinition -> PartDefinition      // inheritance
redefines      : Property -> Property                  // property redefinition

satisfies      : Element -> Requirement                // traceability
verifies       : Element -> Requirement

performs       : Part -> ActionDefinition              // behavior ownership
calls          : ActionDefinition -> ActionDefinition  // flow sequencing

occursAt       : OccurrenceDefinition -> Part|Action|State
snapshotOf     : SnapshotDefinition  -> Part|System
timeSliceOf    : TimeSliceDefinition -> Part|System
```

## **4.3 Constraints & Rules**

1. `InterfacePoint` **must** have a `typedBy` → `InterfaceBlock`.
2. `connects` edges **must carry `itemFlow` typing** when flow semantics are present.
3. Requirements are **first-class nodes**; use `satisfies` and `verifies` explicitly.
4. Specialization must be explicit (`specializes`).
5. Occurrence/Snapshot/TimeSlice nodes **must** link to structural nodes via `occursAt`, `snapshotOf`, or `timeSliceOf`.
6. If a `Connection` has identity/metadata, model it as a **node** with endpoint edges.
7. Packages form module graphs through `imports` and `contains`.
8. Constraint expressions should be attached to `Constraint` nodes or requirement defs.




## 5. MODELING RECIPES

### Structural decomposition

1. Create `PartDefinition` nodes.
2. Add `decomposes` edges (for block hierarchies).
3. Add `Part` usages under PartDefinitions via `partOf`.

### Ports & interfaces

1. Model all ports as `InterfacePoint` nodes.
2. Add `typedBy` edges.
3. Add `connects` edges for wiring.

### Requirements

1. Define `RequirementDefinition`.
2. Instantiate `Requirement`.
3. Add `satisfies` / `verifies`.

### Behavior

1. Create `ActionDefinition` nodes.
2. Connect using `calls`.
3. Bind to parts via `performs`.

### Temporal modeling

1. Create `OccurrenceDefinition` for events.
2. Create `SnapshotDefinition` for instantaneous state.
3. Link with `occursAt` / `snapshotOf`.

## 6. SYSML v2 → GRAPH PRIMITIVES

| SysML v2 Construct                | Graph Primitive   | Node / Edge                                                     |
| --------------------------------- | ----------------- | --------------------------------------------------------------- |
| part def / part                   | Node / Node       | PartDefinition / Part                                           |
| port / InterfacePoint             | Node              | InterfacePoint + typedBy                                        |
| interface block                   | Node              | InterfaceBlock                                                  |
| connection def / connection       | Edge or Node+Edge | connects / Connection node                                      |
| item flow                         | Edge attribute    | on connects                                                     |
| requirement def / requirement     | Node / Node       | RequirementDefinition / Requirement                             |
| satisfy / verify                  | Edge              | satisfies / verifies                                            |
| action def / action               | Node              | ActionDefinition                                                |
| state def / state                 | Node              | StateDefinition                                                 |
| occurrence / snapshot / timeslice | Node              | OccurrenceDefinition / SnapshotDefinition / TimeSliceDefinition |
| package / import / alias          | Node + edges      | Package, imports, aliasOf                                       |
| specializes                       | Edge              | specializes                                                     |
| decomposes                        | Edge              | structure                                                       |
| redefines                         | Edge              | property redefinition                                           |


## 7. MERMAID APPENDIX

NOTE:
Mermaid is NOT SysML v2.
These diagrams are semantic approximations using only known-safe syntax.

### 7.A v1-STYLE REQUIREMENTS

```
graph TD
    req1["Vehicle mass <= 1800kg"]
    vehicle[Vehicle]
    vehicle -->|satisfies| req1
```

### 7.B SYSML v2-STYLE DIAGRAMS (CORRECTED)

#### 7.B.1 PART DEFINITIONS & PARTS

```
classDiagram
    Vehicle <|-- VehiclePart
    Engine <|-- EnginePart
    FuelTank <|-- FuelTankPart
    Vehicle o-- Engine : has
    Vehicle o-- FuelTank : has

    class Vehicle {
        +mass : Real
        +wheels : Integer
    }

    class Engine {
        +power : Real
    }

    class FuelTank {
        +capacity : Real
        +fuelLevel : Real
    }

    class VehiclePart {
        <<part>>
    }

    class EnginePart {
        <<part>>
    }

    class FuelTankPart {
        <<part>>
    }
```

#### 7.B.2 INTERFACE POINTS & CONNECTIONS

```
classDiagram
    FuelTank o-- FuelPort : provides
    Vehicle o-- FuelPort : connects

    class FuelPort {
        <<InterfacePoint>>
        +flowRate : Real
    }

    class FuelTank
    class Vehicle
```

#### 7.B.3 REQUIREMENTS TRACEABILITY

```
classDiagram
    Vehicle --> MassRequirement : satisfies

    class Vehicle

    class MassRequirement {
        <<Requirement>>
        +limit : 1800kg
    }
```

#### 7.B.4 BEHAVIOR & STATE

```
stateDiagram-v2
    [*] --> Off
    Off --> Running : start
    Running --> Off : stop
```

#### 7.B.5 TEMPORAL MODELING

```
classDiagram
    Vehicle --> EngineStart : occursAt
    Vehicle --> EngineSnapshot : snapshotOf
    Vehicle --> OperationSlice : timeSliceOf

    class EngineStart {
        <<Occurrence>>
    }

    class EngineSnapshot {
        <<Snapshot>>
    }

    class OperationSlice {
        <<TimeSlice>>
    }

    class Vehicle
```

#### 7.B.6 CONSTRAINTS

```
classDiagram
    FuelTank --> MaxFuelConstraint

    class FuelTank

    class MaxFuelConstraint {
        <<Constraint>>
        fuelLevel <= capacity
    }
```

## **8. Textual SysML v2 Examples**

*(Extracted and adapted from SysML v2 cheat sheet)*

### Actions & State

```sysml
action def StartEngine {
    in ignitionSignal : Boolean;
    out status : EngineStatus;
}

action def Drive {
    action start : StartEngine;
    action accelerate : Accelerate;
    first start then accelerate;
}

state def EngineStates {
    initial Off;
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
    require constraint { massActual <= massLimit }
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

## **9. Migration Tips (SysML v1 → v2)**

1. Convert blocks → PartDefinitions.
2. Convert PartProperties → Parts.
3. Replace ports with InterfacePoints.
4. Move item flows into connection definitions.
5. Convert stereotype-based requirements to native requirements.
6. Use textual notation for authoritative definitions.
7. Replace generalization lines with explicit `specializes`.
8. Express decomposition with `decomposes`.
9. Ensure ports are always typed.
10. Use Occurrence/Snapshot/TimeSlice for instance history.

## **10. Optional Graph DB Snippets**

### Neo4j example

```cypher
CREATE (pd:PartDefinition {id:'PD1', name:'Vehicle'})
CREATE (p:Part {id:'P1', name:'vehicleInstance', typeRef:'PD1'})
CREATE (p)-[:partOf]->(pd)

CREATE (r:Requirement {id:'R1', text:'Vehicle mass <= 1800kg'})
CREATE (p)-[:satisfies]->(r)
```

## **11. References**

* SysML v2 Textual Notation Cheat Sheet (Sensmetry)
* Medium: “Key Differences Between SysML v1 and SysML v2”
* OMG SysML v2 Working Group
* Mermaid documentation
