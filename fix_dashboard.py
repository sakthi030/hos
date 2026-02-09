
import re

file_path = r'c:\Users\HP\OneDrive\Desktop\finalaee\src\pages\Dashboard.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for i, line in enumerate(lines):
    # Lines 305 to 358 are corrupted (0-indexed: 304 to 357)
    if 304 <= i <= 357:
        # Match pattern like "  305:   " and remove it
        cleaned_line = re.sub(r'^\s*\d+:\s*', '', line)
        new_lines.append(cleaned_line)
    else:
        new_lines.append(line)

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("File fixed successfully")
