import re
import glob
import os

def fix_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    in_block = False
    changed = False
    for i in range(len(lines)):
        line = lines[i]
        
        # Fix unclosed inline code at line 584-585 (specifically for month-05)
        if "plain `docker rm -f\n" in line or "plain `docker rm -f" in line and "<container-id>`" in lines[min(i+1, len(lines)-1)]:
            # We'll just do a targeted replace for this file later if needed, or handle it here
            pass
            
        stripped = line.strip()
        if stripped.startswith('```'):
            if not in_block:
                if stripped == '```':
                    lines[i] = line.replace('```', '```bash')
                    changed = True
                in_block = True
            else:
                in_block = False
        else:
            if not in_block:
                # Find inline code with {{
                def replace_inline(match):
                    content = match.group(1)
                    content = content.replace('<', '&lt;').replace('>', '&gt;')
                    return f'<code v-pre>{content}</code>'
                
                new_line = re.sub(r'`([^`]*\{\{[^`]*)`', replace_inline, line)
                if new_line != line:
                    lines[i] = new_line
                    changed = True
                    
                # Fix multiline backticks issue manually for line 584
                if "plain `docker rm -f" in line and not "`" in line.split("plain `docker rm -f")[1]:
                     lines[i] = line.replace("plain `docker rm -f", "plain <code v-pre>docker rm -f")
                     changed = True
                if "<container-id>`" in line and not "`" in line.split("<container-id>`")[0]:
                     lines[i] = line.replace("<container-id>`", "&lt;container-id&gt;</code>")
                     changed = True

    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.writelines(lines)
        print(f"Fixed {filepath}")

md_files = glob.glob('docs/**/*.md', recursive=True)
for f in md_files:
    fix_file(f)
