# A Example Webpage with Mermaid

## Obtaining the Minified Version of Mermaid
`cdnjs` is a free and open-source software (FOSS) content delivery network (CDN) hosted by Cloudflare [Source](https://en.wikipedia.org/wiki/Cdnjs)

Mermaid page: [https://cdnjs.com/libraries/mermaid](https://cdnjs.com/libraries/mermaid)

Download Command: `wget https://cdnjs.cloudflare.com/ajax/libs/mermaid/11.12.0/mermaid.min.js`

Other Example SysML v2 Tools: https://www.omg.org/sysml/sysmlv2/sysml-tool/

## SVG/PNG Export and PowerPoint compatibility

This viewer includes two export options located in the bottom-left controls: `Export SVG` and `Export PNG`.

- `Export SVG` now produces a serialized SVG with an XML prolog, the proper SVG namespaces, a `version` attribute, and a small `<metadata>` element containing a timestamp and user agent. Additionally, the viewer inlines computed styles (font-family, font-size, fill, stroke, etc.) for `text` and `tspan` elements so that consumers such as PowerPoint have a better chance of rendering text correctly.
- `Export PNG` serializes the SVG (also with inlined text style and metadata), then rasterizes at the device pixel ratio for high-DPI output.

If PowerPoint does not render text from the SVG, try these steps:

1. Make sure the font used in your Mermaid diagram is installed on the system where PowerPoint is running, as PowerPoint substitutes fonts when a particular font isn't available.
2. Export as PNG (which rasterizes text) if you only need a picture that matches the viewer exactly.
3. If you need an editable vector file with exact visual appearance and PowerPoint is not rendering the text, consider converting text to outlines (paths) using a tool such as Inkscape, or enabling font embedding in your SVG (note that proper font embedding involves licensing and increases file size).

If you'd like, I can add a checkbox to the UI that converts text to paths at export time using a provided font file or a webfont; let me know which option you'd prefer.

## SVG Rendering Issues in PowerPoint
* https://github.com/mermaid-js/mermaid/issues/2102
* https://github.com/mermaid-js/mermaid/issues/2102#issuecomment-3413619626
* 4 Year Bug closed -- 
```
I am closing this item as it is being discussed in multiple places, and I will be combining these.

The root issue is that mermaid uses a browser based SVG renderer, so when trying to paste that SVG into an environment that doesnt use a browser based solution you will lose things like text, etc.
This cannot be addressed without completely changing how the SVG is being generated/rendered

Main issue: #2485

SVG Conformence: #1845
Canvas/SVG Renderer: #2169
Replace foreign object with standard SVG #2688

#2564
#6395
#6816
#6915
#7021
```