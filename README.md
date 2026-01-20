# 🚀 SysML v2 Simple Architecture Webtool

This project is a lightweight, browser-based **Enterprise Architecture (EA)** tool designed to simplify the creation of preliminary system models. It combines the ease of use of a graphical editor with the rigor of **SysML v2 Textual Notation** export, bridging the gap between high-level modeling and formal specification.

The primary goal is to provide a low-friction environment for architects and engineers to quickly draft systems (nodes and links) which can then be exported into a format ready for import into dedicated SysML v2 tools.

-----

## ✨ Key Features

This project is being developed in four planned sprints. The current status covers Sprints 1 and 2, providing a functional foundation for editing and persistence.

### Current Features (Sprints 1 & 2 Complete)

  * **Simple Graph Editor:** Intuitive single-tab interface for adding, editing, and deleting **Nodes** (Elements) and **Links** (Edges).
  * **Hybrid Interaction:** Supports **Left-Click**, **Double-Click**, and **Right-Click** on diagram nodes to open the Settings Modal. A dedicated toolbar button is available to add new nodes.
  * **Visual Rendering:** Diagrams are automatically rendered using **Mermaid.js**, leveraging its auto-layout capabilities (Top-Down, `TD`, by default).
  * **Data Persistence:** The graph data is automatically saved to the browser's **Local Storage** between sessions.
  * **JSON I/O:** Functionality to **Import** and **Export** the graph's internal JSON structure (`nodes` and `edges`) for sharing and backup.
  * **Metadata Tagging:** Nodes support properties for `type` (e.g., Block, Action, Requirement) and generic `meta` data for future UAF/SysML deep-dive tagging.

### Planned Features (Sprints 3 & 4)

  * **Views Tab (Sprint 3):** Implement the "Views / Data" tab to allow filtering and displaying subsets of the model data based on node/edge metadata, aligning to DoDAF/UAF/Mission Engineering perspectives.
  * **SysML v2 Textual Export (Sprint 4):** Full implementation of the logic to convert the internal JSON graph model into valid **SysML v2 Textual Notation** syntax.

-----

## 🛠️ Technology Stack

| Component | Purpose | Details |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | Simple, dependency-free client-side application. |
| **Diagramming** | **Mermaid.js** | Used for reliable, auto-layout rendering from text (MMD). |
| **State Management** | Vanilla JavaScript Object / Browser `localStorage` | In-memory JSON graph (`nodes`, `edges`) is the single source of truth. |
| **Styling** | Custom CSS | Clean, modern web application layout. |

-----

## 📂 File Structure

The project uses a standard web application structure. Note the custom file names specified for the project configuration:

```
/project-root
├── index.html                  <-- The main application page
├── css
│   └── app-style.css           <-- Project-specific CSS styles
└── scripts
    ├── app.js                  <-- Core application logic, state management, rendering, I/O
    └── mermaid.min.js          <-- Mermaid library (can be replaced with CDN)
```

-----

## 🏃 Getting Started (Local Usage)

This tool is a static web application and requires no build steps or backend server.

1.  **Clone the Repository:**
    ```bash
    git clone [repository-link]
    cd [repository-name]
    ```
2.  **Ensure Dependencies:** Ensure `mermaid.min.js` is placed in the `./scripts/` directory (or update `index.html` to use the CDN).
3.  **Run:** Open the `index.html` file directly in your web browser (e.g., Chrome, Firefox).

### Key Interactions

| Action | Location | Result |
| :--- | :--- | :--- |
| **Add Node** | `+ Add Node` button (Top Header) | Creates a new generic node on the canvas. |
| **Edit Node** | Double-Click or Right-Click on any Node | Opens the **Node Settings Modal** to change label, type, and manage outgoing links. |
| **I/O & Export** | **Settings Icon** (Gear $\rightarrow$ Top Right) | Accesses the modal for JSON Import/Export, Clear Graph, and SysML v2 Export. |