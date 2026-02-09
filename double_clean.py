
import re

file_path = r'c:\Users\HP\OneDrive\Desktop\finalaee\src\pages\Dashboard.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    # Remove any occurrence of "123: " at the start of the line or after spaces
    # But be careful not to remove valid code that might look like this (unlikely in this file)
    # Actually, let's only target lines that have a number followed by a colon and then more spaces or code.
    # We'll use a pattern that specifically targets the observed corruption: "  356:  "
    cleaned_line = re.sub(r'^\s*(\d+:\s+)+', '', line)
    # If the line was empty but now has content (or vice versa), be careful.
    # Let's also check if there are multiple occurrences in the middle (just in case)
    # Actually the corruption was: "  356:   356:  ". My regex above (\d+:\s+)+ handles this.
    new_lines.append(cleaned_line)

with open(file_path, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print("Double-clean successful")
