# How to make Flowcharts with Mermaid

Source: https://www.freecodecamp.org/news/use-mermaid-javascript-library-to-create-flowcharts/

Coding can be intense especially when you are knee-deep in debugging or trying to map complex projects. For many developers — novice and pros alike — it is not uncommon to spend hours staring at code, looking for answers that won’t come.

You may have tried every trick you know but still feel lost. But have you tried creating a visual representation of the problem so you can see how the code actually works?

I’m talking about using a flowchart.

In this article, you’ll learn how flowcharts work along with some common symbols and labels you can use in your flowcharts. We’ll also discuss some popular diagramming tools you can use to create flowcharts more easily. Finally, we’ll walk through how to actually build a flowchart so you can start using them in your projects.

---
## Table of Contents
- [What is a Flowchart?](#what-is-a-flowchart)
- [A Flowchart’s Symbology, the Limitations of Symbols, and Solutions](#a-flowcharts-symbology-the-limitations-of-symbols-and-solutions)
- [Common Symbols and Labels Used in Flowcharts](#common-symbols-and-labels-used-in-flowcharts)
- [How to Add Shapes to Your Flowchart: Generalization vs Refinement](#how-to-add-shapes-to-your-flowchart-generalization-vs-refinement)
- [Popular Diagramming Tools for Creating Flowcharts](#popular-diagramming-tools-for-creating-flowcharts)
- [Our Example: Using Mermaid.js](#our-example-using-mermaidjs)
- [How to Build a Flowchart – Methodology and Example](#how-to-build-a-flowchart--methodology-and-example)
  - [Step 1: Define Scope](#step-1-define-scope)
  - [Step 2: Find Start of Workflow](#step-2-find-start-of-workflow)
  - [Step 3: Trace Workflow with Generalization](#step-3-trace-workflow-with-generalization)
  - [Step 4–7: Refinement, Iteration, Enhancement, and Optional Extension](#step-47-refinement-iteration-enhancement-and-optional-extension)
- [Conclusion](#conclusion)

---

## What is a Flowchart?

Simply put, a flowchart is a diagrammatic representation of an algorithm. It’s called a flowchart because it not only represents the steps but also depicts the direction the “job” flows as tasks are transferred to the next entity.

In many cases, a flowchart is considered part of a larger family of diagrams, usually referred to as flow diagrams. And although both names are commonly used, we’ll stick to the use of flowcharts to represent algorithms for now.

Here’s an example of a flowchart:

> An example of a flow diagram from [Visual Paradigm Flowchart Tutorial](https://www.visual-paradigm.com/tutorials/flowchart-tutorial/)

You’ll notice that it uses certain different shapes and colors – we’ll discuss these further below.

### How Common Are Flowcharts These Days?

“Aren’t they from the time of, like, Cobol?” you might ask. Well, yes they are – and from even before that. Flow diagrams were quite popular from their introduction in the 1920’s all the way to the 1970’s. But their use started to fall off soon after that.

So you might wonder: are developers actually using flowcharts – or any kind of diagram – nowadays? I did some quick research across different developer community chats. I found that while not all devs say they use flowcharts, many of them mentioned that they were important in helping them sketch a visualization of the code or the system.

I also found that senior developers were less interested in the use of diagrams because they usually knew the algorithms or the codebase almost by heart. But newer developers who were exposed to a codebase for the first time, revisiting a forgotten algorithm, or those needing to share some code with others tended to use flowcharts more often.

### Why Do Devs Use Flowcharts?

Here are some of the most common reasons developers use flowcharts these days:

- **Focus:** A visual resource to help you think about a problem.
- **Planning:** Map out your steps before diving in.
- **Sharing standard processes:** As a tool to facilitate the reading of standard processes.
- **Communicating and teaching:** Explaining your code to both technical and non-technical people.
- **Documenting:** Keep track of your work in a way that’s easy to follow.
- **Analyzing existing code:** Break down your code and others’ to see what’s really going on.

---

## A Flowchart’s Symbology, the Limitations of Symbols, and Solutions

Earlier, I defined a flowchart as a diagram of sequences of steps, or workflow, of an algorithm. But we can also understand the flowchart as a “language”: when using a flowchart, we are translating the description of an algorithm from a verbal/textual language to a more symbolic one.

### How Symbols Work

Physically, our brain has to make more of an effort to extract meaning from either text or numbers than it does from visual attributes and shapes.  

For example, after some learning and under the relevant context, it is easy to get the meaning of this street sign:

> ![children crossing road sign](https://media-studies.com/triadic-model-semiotics/)

Visual attributes and shapes can refer to both concrete objects and abstract concepts.

#### Math Symbols Example

> ![Math arithmetic operators](https://onlinemathcenter.com/blog/math/math-symbols-and-their-meanings-part-i-arithmetic-operators/)

This process of conveying meaning through symbols is called **semiosis**.

> ![Semiotics Theory Model](https://opentext.wsu.edu/theoreticalmodelsforteachingandresearch/chapter/semiotic-theory/)

---

## Common Symbols and Labels Used in Flowcharts

When creating a flowchart, you can use custom symbols, but sticking to conventions ensures better communication.

### Most Common Shapes

- **Oval**: Start or End
- **Arrow**: Connector
- **Parallelogram**: Input/Output
- **Rectangle**: Process
- **Diamond**: Decision

---

### Flowchart Shapes Examples

**Oval (Start/End)**  
Marks the starting and ending points of a process.

**Arrow/Flowline**  
Represents connections and workflow direction.

**Process (Rectangle)**  
Represents a single step or sub-process.

**Decision (Diamond)**  
Represents a YES/NO or TRUE/FALSE test (like an IF/ELSE).

**Input/Output (Parallelogram)**  
Represents data input or output.

**Preparation (Hexagon)**  
Represents setup for the following steps, like initializing variables.

---

## How to Add Shapes to Your Flowchart: Generalization vs Refinement

### Placing Shapes

- Place shapes carefully to maintain readability.
- Reduce unnecessary shapes for clarity.

### Generalization

- Enclose multiple steps into fewer words/symbols.
- Use when audience can infer details or when step is minor.

### Refinement

- Add more detail and steps for clarity.
- Helps highlight complex processes but can risk noise if overdone.

---

## Popular Diagramming Tools for Creating Flowcharts

| Category | How | Examples (Free) |
|----------|-----|----------------|
| Drag and Drop | Shapes are manually dragged, connected, and labeled | draw.io |
| Scriptable | Script with syntax to render diagram | Mermaid, PlantUML |
| AI-based | Prompt/code translated into a diagram | codetoflow.ai, ChatGPT plugins |
| Parser | Maps code to graphical diagrams | drgarbagetools (Java), graphdracula (jQuery) |

Other general-purpose tools: PowerPoint, Google Slides, Figma, Miro, or even pen & paper.

---

### Our Example: Using Mermaid.js

Mermaid allows script-based flowchart creation that is easy to update.

---

## How to Build a Flowchart – Methodology and Example

### Step 1: Define Scope

```javascript
const character = "#";
const count = 8;
const rows = [];

for (let i = 0; i < count; i = i + 1) {
  rows.push(character.repeat(i + 1))
}

let result = ""

for (const row of rows) {
  result = result + row + "\n";
}

console.log(result);
````

Purpose: Understand the for-loops.

---

### Step 2: Find Start of Workflow

```mermaid
flowchart TD
start((start)) --> |variable declaration| varDeclaration{{"*character*(str) 
                                          *count*(num) 
                                          *rows*(list) 
                                          *result*(str)"}}
varDeclaration -.-> C["..."]
```

---

### Step 3: Trace Workflow with Generalization

```mermaid
flowchart TD
start((start)) --> |variable declaration| varDeclaration{{"*character*(str) 
                                          *count*(num) 
                                          *rows*(list) 
                                          *result*(str)"}}
varDeclaration -->|"Use *character* and *count* to fill the *rows* list through a for-loop with strings"| forloop01["for-loop01 with *count* as control: str.repeat(*character*) --> *rows*.push(str)"]
forloop01 --> |"Use the updated *rows* list to create a new *result* string"| forloop02["for-loop02 along *rows* items: 
*row* --> 
*result* = *result* + *row* + '\n'"]
forloop02 --print output to the console--> consolelog["console.log(*result*)"]
consolelog --> stop(((stop)))
```

---

### Step 4–7: Refinement, Iteration, Enhancement, and Optional Extension

#### First For-Loop Refinement

```mermaid
flowchart TD
    start((start)) --> |variable declaration| varDeclaration{{"`*character*(str)
    *count*(num)
    *rows*(list)
    *result*(str)`"}}
    varDeclaration --> |**Start First Loop**: entering initial values of *i* and *count*| inputToLoop01[/"`input: 
                                                                                                            *count* = 8
                                                                                                            *i* = 0
                                                                                                            `"/] 
    inputToLoop01 --> forLoop01{"`Is *i* < *count*?`"}
    forLoop01 -.NO: something happens..-> stop(((stop)))
    forLoop01 --> |YES| inputI[/"`input: *i*`"/]
    inputI --> |"`create strings of length (*i* + 1) from *character*`"| repeatStr["**new string** = character.repeat(i+1)"]
    repeatStr --> |"`add newly created string 
            at the end of *rows* list`"| pushToRows["`rows.push(**new string**)`"]
    pushToRows --> |"`bottom of the block: update *i*`"| updateI[/i = i+1/]
    updateI --> |evaluate condition| forLoop01
```

#### Second For-Loop Refinement

```mermaid
flowchart TD
    start((start)) --> |variable declaration| varDeclaration{{"`*character*(str)
    *count*(num)
    *rows*(list)
    *result*(str)`"}}
    varDeclaration --> |**Start Range-Based Loop**: entering initial values of *i* and *count*| forLoop01["Range-Based For-Loop"]
    forLoop01 -- enter Iterator-Based For-Loop --> inputToLoop02[/"`INPUT:
                                                                *rows* (list of str of size *count*)
                                                                *result* (empty str)`"/]
    inputToLoop02 --> forLoop02{"`Are there still *rows*' items?`"}
    forLoop02 --> |YES: get the current one| row[/"GET: *row* = currentItem(*rows*)"/]
    row --> |"concatenate the current *row* item plus a line (\n) to the current value of *result*"| newStr["**new string** = *result* + *row* + '\n'"]
    newStr --> |change the value of *result* for **new string**|newRes[*result* = **new string**]
    newRes --> |"`bottom of the block: move to next item`"| updateR[/"nextItem(*rows*)"/]
    updateR --> forLoop02
    forLoop02 --> |NO: we exhausted all the items| something
```

#### Full Flowchart with Styling

```mermaid
flowchart TD
    start((start)) --> |variable declaration| varDeclaration{{"`*character*(str)
    *count*(num)
    *rows*(list)
    *result*(str)`"}}
    varDeclaration --> |**Start Range-Based For-Loop**: entering initial values of *i* and *count*| inputToLoop01[/"`INPUT: 
                                                                                                            *count* = 8
                                                                                                            *i* = 0
                                                                                                     `"/]:::input 
    subgraph RANGE_BASED_LOOP
    inputToLoop01 --> forLoop01{"`Is *i* < *count*?`"}
    forLoop01 --> |YES| inputI[/"`GET: *i*`"/]:::get
    inputI --> |"`create strings of length (*i* + 1) from *character*`"| repeatStr["**new string** = character.repeat(i+1)"]
    repeatStr --> |"`add newly created string 
            at the end of *rows* list`"| pushToRows["`rows.push(**new string**)`"]
    pushToRows --> |"`bottom of the block: update *i*`"| updateI[/i = i+1/]:::input
    updateI --> |evaluate condition| forLoop01
    end
    forLoop01 -->|NO| outputRows[/"`OUTPUT: *rows* list of string items of size *count*`"/]:::output
    outputRows --> |**Start Iterator-Based For-Loop**: entering initial values of *rows* and *result*| inputToLoop02[/"`INPUT:
                                                                *rows* (list of str of size *count*)
                                                                *result* (empty str)`"/]:::input
    subgraph ITERATOR_BASED_LOOP
    inputToLoop02 --> forLoop02{"`Are there still *rows*' items?`"}
    forLoop02 --> |YES: get the current one| row[/"GET: *row* = currentItem(*rows*)"/]:::get
    row --> |"concatenate the current *row* item plus a line (\n) to the current value of *result*"| newStr["**new string** = *result* + *row* + '\n'"]
    newStr --> |change the value of *result* for **new string**|newRes[*result* = **new string**]
    newRes --> |"`bottom of the block: move to next item`"| updateR[/"nextItem(*rows*)"/]:::input
    updateR --> forLoop02
    end
    forLoop02 ---> |NO: we exhausted all the items| outputResult[/"`OUTPUT: *result* (str)`"/]:::output
    outputResult --> |"`display *result* on the console`"|displayResult[/"`console.log(*result*)
            fa:fa-display`"/]
    displayResult -->|finish| stop(((stop)))

    style start fill:black, color:#fff
    style displayResult fill: #DFFF73
    style stop fill:grey, color:#fff, stroke: white
    classDef input fill:#F8D192
    classDef get fill:#F8D062
    classDef output fill:#ECF892
```

---

## Conclusion

When making a flowchart, we are not looking to imitate our code. Rather, we’re looking to understand it. Properly used, flowcharts help reveal patterns, reduce overwhelm, and improve coding clarity.

Give flowcharts a try — they can make your coding more manageable.
