# Nodes and Edges Web Tool - Universal Graph Schema
## Node & Edge Metadata Specification

**Version:** 1.0  
**Purpose:** A flattened, SchrÃ¶dinger-style schema for modeling SysML v1, SysML v2, and Mermaid.js constructs as generic graph nodes and edges with comprehensive metadata tags.

## TABLE OF CONTENTS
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


## Core Philosophy

This schema treats all modeling elements as **universal nodes and edges** with metadata tags. Any node can simultaneously be:
- A SysML v2 `part`, `requirement`, `state`, `action`, `constraint`
- A SysML v1 `block`, `activity`, `use case`, `requirement`
- A Mermaid.js renderable element (`flowchart node`, `class`, `state`, `entity`)

### Core Node Properties

```yaml
id: string                    # Unique identifier (user-defined or generated)
label: string                 # Human-readable display name
description: string           # Optional detailed description
```

### Core Edge Properties

```yaml
id: string                   # Unique edge identifier
sourceId: string             # Source node ID
targetId: string             # Target node ID
label: string                # Edge label (optional)
description: string          # Optional detailed description
```

### Universal Attributes

```yaml
# Display Properties
color: string                # Visual color (hex or named)
strokeColor: string          # Border/stroke color
fillColor: string            # Fill color
strokeWidth: number          # Border width
shape: string                # Shape identifier (for rendering)
icon: string                 # Icon identifier or URL
fontSize: number             # Font size
fontFamily: string           # Font family

# Semantic Properties
stereotype: string[]         # UML/SysML stereotypes (e.g., <<block>>)
tags: string[]               # Custom user tags
keywords: string[]           # Associated keywords
aliases: string[]            # Alternative names
documentation: string        # Extended documentation text
notes: string[]              # Informal notes

# Structural Properties
parent: string               # Parent node ID (for hierarchies)
children: string[]           # Child node IDs
level: number                # Hierarchy depth level
namespace: string            # Package/namespace path

# Quantitative Properties
value: number                # Numeric value (for parametrics, pie charts)
unit: string                 # Unit of measurement
min: number                  # Minimum value
max: number                  # Maximum value
```


### Universal Edge Attributes

```yaml
# Visual Properties
lineStyle: string            # solid, dotted, dashed, thick
lineColor: string            # Line color
lineWidth: number            # Line width
arrowType: string            # arrow, open, cross, diamond, none
arrowSize: number            # Arrow size

# Semantic Properties
relationshipType: string     # Relationship type name
stereotype: string[]         # Stereotypes
multiplicity: string         # Cardinality (e.g., "1..*", "0..1")
role: string                 # Role name
tags: string[]               # Custom tags
documentation: string        # Documentation

# Directional Properties
isDirected: boolean          # True if directional, false if bidirectional
sourceMultiplicity: string   # Source end multiplicity
targetMultiplicity: string   # Target end multiplicity
sourceRole: string           # Source role name
targetRole: string           # Target role name

# Behavioral Properties
guard: string                # Guard condition (for transitions)
weight: number               # Weight/priority
probability: number          # Probability (0-1)

# Constraints
constraints: string[]        # Constraint expressions
```

### Example Node Instance

```json
{
  "id": "engine-001",
  "label": "Engine",
  "description": "Main propulsion engine",
  
  // SysML v2 tags
  "part": true,
  "partDef": false,
  "item": true,
  
  // SysML v1 tags
  "block": true,
  
  // Mermaid tags
  "flowchartNode": true,
  "rectangleShape": true,
  "class": true,
  
  // Attributes
  "parent": "vehicle-001",
  "stereotype": ["mechanical"],
  "tags": ["propulsion", "critical"],
  "color": "#4A90E2",
  "value": 200,
  "unit": "kW"
}
```

### Example Edge Instance

```json
{
  "id": "edge-engine-vehicle",
  "sourceId": "engine-001",
  "targetId": "vehicle-001",
  "label": "powers",
  
  // SysML v2 tags
  "partOf": true,
  "flow": true,
  
  // SysML v1 tags
  "composition": true,
  
  // Mermaid tags
  "solidArrow": true,
  "inheritance": false,
  
  // Attributes
  "lineStyle": "solid",
  "multiplicity": "1",
  "relationshipType": "composition",
  "stereotype": ["mechanical-link"],
  "lineColor": "#333333"
}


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


## 2. HIGH-LEVEL COMPARISON (SysML v1 vs. SysML v2)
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

## 3. FULL SysML v1 → SysML v2 MAPPING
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

### 3.6 SysML v2 Node Tags

#### Structural Tags
```yaml
# Definition vs Usage Pattern
isDefinition: boolean         # True if this is a definition (e.g., part def)
isUsage: boolean             # True if this is a usage/occurrence (e.g., part)

# Core Structural Types
part: boolean                # Part (physical/logical component)
partDef: boolean             # Part Definition
attribute: boolean           # Attribute (exists outside space/time)
attributeDef: boolean        # Attribute Definition
item: boolean                # Item (spatial occurrence, can be transferred)
itemDef: boolean             # Item Definition
port: boolean                # Port (interaction point)
portDef: boolean             # Port Definition
occurrence: boolean          # Generic occurrence (4D space-time)
occurrenceDef: boolean       # Occurrence Definition
```

#### Behavioral Tags
```yaml
action: boolean              # Action (behavioral occurrence)
actionDef: boolean           # Action Definition
state: boolean               # State (behavioral configuration)
stateDef: boolean            # State Definition
perform: boolean             # Performance of an action
calc: boolean                # Calculation
calcDef: boolean             # Calculation Definition
```

#### Requirements & Analysis Tags
```yaml
requirement: boolean         # Requirement
requirementDef: boolean      # Requirement Definition
constraint: boolean          # Constraint
constraintDef: boolean       # Constraint Definition
assume: boolean              # Assumption in requirement
require: boolean             # Required condition
```

#### Connection Tags
```yaml
connection: boolean          # Connection (link between parts)
connectionDef: boolean       # Connection Definition
interface: boolean           # Interface (connection with ports)
interfaceDef: boolean        # Interface Definition
binding: boolean             # Binding connector
flow: boolean                # Flow connection
```

#### View & Organization Tags
```yaml
view: boolean                # View
viewDef: boolean             # View Definition
viewpoint: boolean           # Viewpoint
package: boolean             # Package (namespace)
useCase: boolean             # Use Case
useCaseDef: boolean          # Use Case Definition
```

#### Modifiers & Qualifiers
```yaml
abstract: boolean            # Abstract element
variation: boolean           # Variation element
readonly: boolean            # Read-only element
ref: boolean                 # Reference (not owned)
individual: boolean          # Individual (snapshot at point in time)
```

#### Direction/Flow Qualifiers
```yaml
in: boolean                  # Input direction
out: boolean                 # Output direction
inout: boolean               # Bidirectional
```

### 3.7 SysML v1 Node Tags

#### Structure Tags
```yaml
block: boolean               # Block (SysML v1 structural unit)
valueType: boolean           # Value Type
constraintBlock: boolean     # Constraint Block
associationBlock: boolean    # Association Block
partProperty: boolean        # Part Property (composition)
referenceProperty: boolean   # Reference Property (shared)
proxyPort: boolean           # Proxy Port
flowSpecification: boolean   # Flow Specification
```

#### Behavior Tags
```yaml
activity: boolean            # Activity
activityAction: boolean      # Action within Activity
controlFlow: boolean         # Control Flow (note: typically an edge)
objectFlow: boolean          # Object Flow (note: typically an edge)
decisionNode: boolean        # Decision Node
forkNode: boolean            # Fork Node
joinNode: boolean            # Join Node
swimlane: boolean            # Swimlane (partition)
```

#### Interaction Tags
```yaml
lifeline: boolean            # Lifeline (sequence diagram)
message: boolean             # Message (note: typically an edge)
interaction: boolean         # Interaction
executionSpecification: boolean  # Execution Specification
```

#### State Machine Tags
```yaml
stateMachine: boolean        # State Machine
stateNode: boolean           # State (v1 state machine)
transition: boolean          # Transition (note: typically an edge)
event: boolean               # Event
guard: boolean               # Guard Condition
entryAction: boolean         # Entry Action
exitAction: boolean          # Exit Action
```

#### Requirements Tags (SysML v1)
```yaml
requirementV1: boolean       # Requirement (v1 notation)
derive: boolean              # Derive relationship
verify: boolean              # Verify relationship
refine: boolean              # Refine relationship
trace: boolean               # Trace relationship
copy: boolean                # Copy relationship
```

#### Use Case Tags
```yaml
useCaseV1: boolean           # Use Case (v1)
actor: boolean               # Actor
include: boolean             # Include relationship
extend: boolean              # Extend relationship
```

#### Parametric Tags
```yaml
constraintProperty: boolean  # Constraint Property
bindingConnector: boolean    # Binding Connector (note: typically an edge)
```

## 4. UNIFIED GRAPH SCHEMA

### 1.1 Core Node Properties

```yaml
id: string                    # Unique identifier (user-defined or generated)
label: string                 # Human-readable display name
description: string           # Optional detailed description
```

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

### **4.3 Constraints & Rules**

1. `InterfacePoint` **must** have a `typedBy` → `InterfaceBlock`.
2. `connects` edges **must carry `itemFlow` typing** when flow semantics are present.
3. Requirements are **first-class nodes**; use `satisfies` and `verifies` explicitly.
4. Specialization must be explicit (`specializes`).
5. Occurrence/Snapshot/TimeSlice nodes **must** link to structural nodes via `occursAt`, `snapshotOf`, or `timeSliceOf`.
6. If a `Connection` has identity/metadata, model it as a **node** with endpoint edges.
7. Packages form module graphs through `imports` and `contains`.
8. Constraint expressions should be attached to `Constraint` nodes or requirement defs.

### 4.4 Universal Tags

#### 4.4.1 Node Attributes

```yaml
# Display Properties
color: string                # Visual color (hex or named)
strokeColor: string          # Border/stroke color
fillColor: string            # Fill color
strokeWidth: number          # Border width
shape: string                # Shape identifier (for rendering)
icon: string                 # Icon identifier or URL
fontSize: number             # Font size
fontFamily: string           # Font family

# Semantic Properties
stereotype: string[]         # UML/SysML stereotypes (e.g., <<block>>)
tags: string[]               # Custom user tags
keywords: string[]           # Associated keywords
aliases: string[]            # Alternative names
documentation: string        # Extended documentation text
notes: string[]              # Informal notes

# Structural Properties
parent: string               # Parent node ID (for hierarchies)
children: string[]           # Child node IDs
level: number                # Hierarchy depth level
namespace: string            # Package/namespace path

# Quantitative Properties
value: number                # Numeric value (for parametrics, pie charts)
unit: string                 # Unit of measurement
min: number                  # Minimum value
max: number                  # Maximum value
```

#### 4.4.2 Edge Attributes
```yaml
# Visual Properties
lineStyle: string            # solid, dotted, dashed, thick
lineColor: string            # Line color
lineWidth: number            # Line width
arrowType: string            # arrow, open, cross, diamond, none
arrowSize: number            # Arrow size

# Semantic Properties
relationshipType: string     # Relationship type name
stereotype: string[]         # Stereotypes
multiplicity: string         # Cardinality (e.g., "1..*", "0..1")
role: string                 # Role name
tags: string[]               # Custom tags
documentation: string        # Documentation

# Directional Properties
isDirected: boolean          # True if directional, false if bidirectional
sourceMultiplicity: string   # Source end multiplicity
targetMultiplicity: string   # Target end multiplicity
sourceRole: string           # Source role name
targetRole: string           # Target role name

# Behavioral Properties
guard: string                # Guard condition (for transitions)
weight: number               # Weight/priority
probability: number          # Probability (0-1)

# Constraints
constraints: string[]        # Constraint expressions
```

### 4.5 Possible Tag Reference

#### 4.5.1 Alphabetical Node Tag List

```yaml
abstract, action, actionDef, actor, actorSequence, activity, activityAction, 
aggregation, alias, associationBlock, attribute, attributeDef, 
binding, bindingConnector, block, boundary, 
c4Container, c4Person, c4System, calc, calcDef, choiceState, class, 
classAbstract, classAttribute, classInterface, classMethod, collections, 
compositeState, composition, connection, connectionDef, constraint, 
constraintBlock, constraintDef, constraintProperty, control, controlFlow, copy, 
database, databaseShape, decisionNode, derive, description, diamondShape, 
entity, entityAttribute, event, executionSpecification, exitAction, extend, 
flow, flowSpecification, flowchartNode, forkNode, forkState, 
ganttActive, ganttCrit, ganttDone, ganttMilestone, ganttSection, ganttTask, 
gitBranch, gitCommit, guard, 
hexagonShape, historyState, 
in, include, individual, inout, interaction, interface, interfaceDef, item, itemDef, 
joinNode, joinState, journeyActor, journeySection, journeyTask, 
lifeline, 
message, mindmapNode, 
objectFlow, occurrence, occurrenceDef, out, 
package, parallelogramShape, part, partDef, partProperty, perform, pieSegment, 
port, portDef, proxyPort, 
quadrantPoint, queue, 
readonly, rectangleShape, ref, referenceProperty, refine, require, requirement, 
requirementDef, requirementV1, roundedShape, 
sankeyNode, state, stateDef, stateMachine, stateNode, subroutineShape, swimlane, 
timelineEvent, timelinePeriod, trace, transition, trapezoidShape, 
useCase, useCaseDef, useCaseV1, 
valueType, variation, verify, view, viewDef, viewpoint
```

#### 4.5.2 Alphabetical Edge Tag List

```yaml
after, aggregation, allocate, allocation, asynchronousMessage, association, 
asyncCall, assume, 
bidirectional, bindingConnector, 
composition, concerns, connect, controlFlow, copy, createMessage, crossArrow, 
dependency, derive, destroyMessage, dottedArrow, dottedLine, 
exposes, extend, 
flow, 
generalization, 
include, inheritance, invokes, 
link, 
manyToMany, message, 
objectFlow, oneToMany, oneToOne, openArrow, 
partOf, performs, 
realization, redefines, references, refine, reply, require, returnMessage, 
satisfy, solidArrow, solidLine, specializes, subsets, succession, 
synchronousMessage, syncCall, 
thickArrow, trace, transition, triggers, 
verify, 
zeroOrMany, zeroOrOne
```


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

### 6.1 Flowchart from Schema

#### **Schema Data:**
```json
{
  "nodes": [
    {"id": "A", "label": "Start", "flowchartNode": true, "stadiumShape": true},
    {"id": "B", "label": "Process", "flowchartNode": true, "rectangleShape": true},
    {"id": "C", "label": "Decision", "flowchartNode": true, "diamondShape": true},
    {"id": "D", "label": "End", "flowchartNode": true, "stadiumShape": true}
  ],
  "edges": [
    {"sourceId": "A", "targetId": "B", "solidArrow": true},
    {"sourceId": "B", "targetId": "C", "solidArrow": true},
    {"sourceId": "C", "targetId": "D", "label": "Yes", "solidArrow": true},
    {"sourceId": "C", "targetId": "B", "label": "No", "dottedArrow": true}
  ]
}
```

#### **Generated Mermaid:**
```mermaid
flowchart TD
    A([Start])
    B[Process]
    C{Decision}
    D([End])
    A --> B
    B --> C
    C -->|Yes| D
    C -.->|No| B
```

### 6.2 Class Diagram from Schema

**Schema Data:**
```json
{
  "nodes": [
    {"id": "Vehicle", "label": "Vehicle", "class": true, "classAbstract": true},
    {"id": "Car", "label": "Car", "class": true},
    {"id": "Engine", "label": "Engine", "class": true}
  ],
  "edges": [
    {"sourceId": "Car", "targetId": "Vehicle", "inheritance": true},
    {"sourceId": "Car", "targetId": "Engine", "composition": true}
  ]
}
```

**Generated Mermaid:**
```mermaid
classDiagram
    class Vehicle {
        <>
    }
    class Car
    class Engine
    
    Vehicle <|-- Car
    Car *-- Engine
```

## 7. MERMAID APPENDIX

NOTE:
Mermaid is NOT SysML v2.
These diagrams are semantic approximations using only known-safe syntax.

### 7.1 SysML v2 versus SysML v1 Mermaid Mapping

| **SysML v2** | **SysML v1** | **Mermaid Type** | **Use Case** |
|--------------|--------------|------------------|--------------|
| `part` / `partDef` | `block` | `flowchart` / `class` | Structural components |
| `attribute` | `valueType` | `class` attribute | Properties |
| `action` / `actionDef` | `activity` / `activityAction` | `flowchart` node | Behaviors |
| `state` / `stateDef` | `stateNode` | `stateDiagram` | State machines |
| `requirement` | `requirementV1` | `flowchart` (stadium) | Requirements |
| `port` | `port` / `proxyPort` | `flowchart` node | Interaction points |
| `connection` | `connector` | `flowchart` edge | Connections |
| `flow` | `objectFlow` | `flowchart` edge | Flows |
| `satisfy` | `satisfy` | dotted arrow | Requirement links |

### 7.2 Edge Relationship Quick Guide

| **Relationship** | **Symbol (Mermaid)** | **SysML v2 Tag** | **SysML v1 Tag** |
|------------------|----------------------|------------------|------------------|
| Composition | `*--` | `composedOf` | `composition` |
| Aggregation | `o--` | N/A | `aggregation` |
| Association | `--` | `references` | `association` |
| Inheritance | `<\|--` | `specializes` | `generalization` |
| Dependency | `<..` | N/A | `dependency` |
| Satisfies | `-.->` | `satisfy` | `satisfy` |
| Flow | `-->` | `flow` | `objectFlow` |
| Control | `-->` | `succession` | `controlFlow` |

### 7.3 Mermaid.js Rendering Tags

#### Flowchart Shape Tags
```yaml
flowchartNode: boolean       # Generic flowchart node
rectangleShape: boolean      # Rectangle []
roundedShape: boolean        # Rounded ()
stadiumShape: boolean        # Stadium ([])
subroutineShape: boolean     # Subroutine [[]]
databaseShape: boolean       # Database [()]
circleShape: boolean         # Circle (())
diamondShape: boolean        # Diamond {}
hexagonShape: boolean        # Hexagon {{}}
parallelogramShape: boolean  # Parallelogram [//]
trapezoidShape: boolean      # Trapezoid [\/]
```

#### Class Diagram Tags
```yaml
class: boolean               # Class
classInterface: boolean      # Interface
classAttribute: boolean      # Has attributes
classMethod: boolean         # Has methods
classAbstract: boolean       # Abstract class
inheritance: boolean         # Part of inheritance (note: edge relationship)
composition: boolean         # Part of composition (note: edge relationship)
aggregation: boolean         # Part of aggregation (note: edge relationship)
```

#### State Diagram Tags
```yaml
stateNode: boolean           # State in state diagram
compositeState: boolean      # Composite state (contains sub-states)
choiceState: boolean         # Choice pseudo-state
forkState: boolean           # Fork pseudo-state
joinState: boolean           # Join pseudo-state
historyState: boolean        # History pseudo-state
```

#### ER Diagram Tags
```yaml
entity: boolean              # Entity (ER diagram)
entityAttribute: boolean     # Entity has attributes
```

#### Sequence Diagram Tags
```yaml
participant: boolean         # Participant
actorSequence: boolean       # Actor (sequence)
boundary: boolean            # Boundary
control: boolean             # Control
database: boolean            # Database
collections: boolean         # Collections
queue: boolean               # Queue
```

#### Gantt Chart Tags
```yaml
ganttTask: boolean           # Task in Gantt chart
ganttSection: boolean        # Section in Gantt
ganttMilestone: boolean      # Milestone
ganttActive: boolean         # Active task
ganttDone: boolean           # Completed task
ganttCrit: boolean           # Critical task
```

#### Journey Diagram Tags
```yaml
journeyActor: boolean        # Actor in journey
journeyTask: boolean         # Task in journey
journeySection: boolean      # Section in journey
```

#### Specialized Diagram Tags
```yaml
pieSegment: boolean          # Pie chart segment
timelineEvent: boolean       # Timeline event
timelinePeriod: boolean      # Timeline period
gitCommit: boolean           # Git commit
gitBranch: boolean           # Git branch
mindmapNode: boolean         # Mind map node
quadrantPoint: boolean       # Quadrant chart point
sankeyNode: boolean          # Sankey diagram node
c4System: boolean            # C4 system
c4Person: boolean            # C4 person
c4Container: boolean         # C4 container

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

## **8. SysML v2 Textual Notation Examples**

*(Extracted and adapted from SysML v2 cheat sheet)*

### 8.1 - Actions & State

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

### 8.2 - Parts, Requirements, Constraints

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

### 8.3 - Connections & Ports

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
