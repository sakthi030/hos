
import re

file_path = r'c:\Users\HP\OneDrive\Desktop\finalaee\src\pages\Dashboard.jsx'

with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

corrupted_lines = []
for i, line in enumerate(lines):
    # Search for something like " 123: " that isn't at the very start (because our tools might add that)
    # Actually, our tools add "123: " at the very start of every line in view_file.
    # If the file itself has "123: " then it's corrupted.
    if re.search(r'\b\d+:\s+', line):
        corrupted_lines.append((i + 1, line.strip()))

if corrupted_lines:
    print(f"Found {len(corrupted_lines)} potentially corrupted lines:")
    for num, content in corrupted_lines[:20]:
        print(f"Line {num}: {content}")
else:
    print("No corruption found.")
