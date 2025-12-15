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

### NODE TYPES
PartDefinition
Part
InterfacePoint
InterfaceBlock
RequirementDefinition
Requirement
ActionDefinition
StateDefinition
OccurrenceDefinition
SnapshotDefinition
TimeSliceDefinition
Constraint

### EDGE TYPES
specializes
decomposes
partOf
typedBy
connects
satisfies
verifies
performs
calls
occursAt
snapshotOf
timeSliceOf

## 5. MODELING RECIPES

### STRUCTURE
1. Create PartDefinitions
2. Decompose using decomposes
3. Instantiate using Part

### REQUIREMENTS
1. Define RequirementDefinition
2. Instantiate Requirement
3. Trace via satisfies / verifies

## 6. SYSML v2 → GRAPH PRIMITIVES
```
part def        -> Node
part            -> Node
port            -> Node
connect         -> Edge
satisfy         -> Edge
constraint      -> Node
```

## 7. MERMAID APPENDIX

NOTE:
Mermaid is NOT SysML v2.
These diagrams are semantic approximations using only known-safe syntax.

### 7.A v1-STYLE REQUIREMENTS

```
requirementDiagram

requirement req1 {
    id: R1
    text: "Vehicle mass <= 1800kg"
}

element vehicle {
    type: Vehicle
}

vehicle - satisfies -> req1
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
