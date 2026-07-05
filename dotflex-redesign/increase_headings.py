import os
import re

def scale_value(match):
    prefix = match.group('prefix')
    val = float(match.group('val'))
    unit = match.group('unit')
    
    new_val = val * 1.3
    
    if unit == 'px':
        new_val = round(new_val)
    else:
        new_val = round(new_val, 4)
        
    return f"{prefix}{new_val}{unit}]"

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    def repl_tag(tag_match):
        tag_str = tag_match.group(0)
        new_tag_str = re.sub(r'(?P<prefix>(?:sm:|md:|lg:|xl:|2xl:)?(?:text|leading)-\[)(?P<val>[\d.]+)(?P<unit>rem|px)\]', scale_value, tag_str)
        return new_tag_str
        
    new_content = re.sub(r'<(?:motion\.)?h[1-6]\b[^>]*>', repl_tag, content)
    
    if new_content != content:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts', '.jsx', '.js')):
            process_file(os.path.join(root, file))
