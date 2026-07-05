import os
import re

DIR = './src'

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Match <p ... > or <motion.p ... >
    tag_regex = r'<[a-zA-Z0-9_.-]+\s+[^>]*>'
    
    def tag_replacer(match):
        tag_full = match.group(0)
        # Check if it's a paragraph tag
        if re.match(r'^<\s*(p|motion\.p)\b', tag_full, re.IGNORECASE):
            def scale_class(m):
                prefix = m.group(1)
                val = float(m.group(2))
                new_val = val * 1.3
                formatted = f"{new_val:.4f}".rstrip('0').rstrip('.')
                return f"{prefix}[{formatted}rem]"
                
            return re.sub(r'(text-|leading-)\[([0-9.]+)rem\]', scale_class, tag_full)
        return tag_full
    
    new_content = re.sub(tag_regex, tag_replacer, content)
    
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(DIR):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.css') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
