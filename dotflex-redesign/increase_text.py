import os
import re

DIR = './src'

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    new_content = ""
    i = 0
    in_heading_tag = False
    
    # We will just parse character by character for simplicity, but regex is faster.
    # Let's tokenize by <, >, and text classes.
    
    # A regex to match tags, or text classes
    # Actually, let's just use re.sub with a function, but we need state.
    
    # We can split by < and > to easily track if we are inside a tag and what tag it is.
    # Better yet, let's use a regex that finds opening tags and their contents up to >
    # e.g., <tagName ... >
    
    def tag_replacer(match):
        tag_full = match.group(0)
        # Check if it's a heading tag
        if re.match(r'^<\s*(h[1-6]|motion\.h[1-6])\b', tag_full, re.IGNORECASE):
            return tag_full # don't modify heading opening tags
        
        # Otherwise, scale text-[...] and leading-[...]
        def scale_class(m):
            prefix = m.group(1)
            val = float(m.group(2))
            new_val = val * 1.3
            # Format nicely, remove trailing zeros
            formatted = f"{new_val:.4f}".rstrip('0').rstrip('.')
            return f"{prefix}[{formatted}rem]"
            
        scaled_tag = re.sub(r'(text-|leading-)\[([0-9.]+)rem\]', scale_class, tag_full)
        
        # Also scale fixed pixel sizes if any? The prompt just said "rest text size"
        # Only [rem] arbitrary values were reduced previously, and standard ones were converted to arbitrary rems.
        # So everything is now text-[Xrem]
        
        return scaled_tag

    # Match anything that looks like an opening HTML/JSX tag with attributes
    # < followed by tag name, attributes, and optionally ending in / >
    # This regex is careful not to match across tags.
    tag_regex = r'<[a-zA-Z0-9_.-]+\s+[^>]*>'
    
    new_content = re.sub(tag_regex, tag_replacer, content)
    
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(DIR):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.css') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
