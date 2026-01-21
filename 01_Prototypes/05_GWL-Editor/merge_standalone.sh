#!/bin/bash

# Configuration
INPUT_HTML="SPA.html"
MERMAID_JS="scripts/mermaid.min.js"
OUTPUT_HTML="SPA-FULL.html"

# Ensure we are in the right directory or files exist
if [ ! -f "$INPUT_HTML" ]; then
    echo "Error: $INPUT_HTML not found. Please run this script from the SPA-Version directory."
    exit 1
fi

if [ ! -f "$MERMAID_JS" ]; then
    echo "Error: $MERMAID_JS not found."
    exit 1
fi

echo "Reading files..."

# Python script to handle the merge safely
python3 -c "
import os

input_html = '$INPUT_HTML'
mermaid_js = '$MERMAID_JS'
output_html = '$OUTPUT_HTML'

try:
    with open(input_html, 'r', encoding='utf-8') as f:
        html = f.read()

    with open(mermaid_js, 'r', encoding='utf-8') as f:
        js = f.read()

    # The exact tag to replace. 
    # Note: We match the specific script tag used in the source file.
    search_str = '<script src=\"scripts/mermaid.min.js\"></script>'
    
    if search_str not in html:
        print(f'Warning: script tag match not found exactly as: {search_str}')
        # Fallback: try finding it with flexible whitespace if needed, 
        # but for now we stick to exact match from the known file.
    
    # Construct replacement: <script> ... js code ... </script>
    replacement = f'<script>\\n{js}\\n</script>'
    
    new_html = html.replace(search_str, replacement)
    
    with open(output_html, 'w', encoding='utf-8') as f:
        f.write(new_html)
        
    print(f'Successfully generated {output_html} ({len(new_html)} bytes)')

except Exception as e:
    print(f'Error during merge: {e}')
    exit(1)
"

# Make the output file executable (optional, but good for some workflows? No, it's HTML)
# chmod +x $OUTPUT_HTML 

echo "Done."
