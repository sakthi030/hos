
css_path = r'c:\Users\HP\OneDrive\Desktop\finalaee\src\pages\Dashboard.css'

with open(css_path, 'r', encoding='utf-8') as f:
    content = f.read()

old_block = """.stat-card {
    padding: 8px 10px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 120px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    background: white;
    border: 1px solid var(--border-color);
}

.stat-card:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.06);
    transform: translateY(-1px);
}

.icon-container {
    padding: 8px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.stat-info {
    display: flex;
    flex-direction: column;
}

.stat-label {
    font-size: 10px;
    color: var(--text-muted);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.2px;
}

.stat-value {
    font-size: 16px;
    font-weight: 800;
    color: var(--text-main);
    line-height: 1.2;
}"""

new_block = """.stat-card {
    padding: 16px;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    flex: 1;
    min-width: 140px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    background: white;
    border: 1px solid var(--border-color);
}

.stat-card-main {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.trend-badge {
    font-size: 11px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 10px;
}

.stat-card:hover {
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.06);
    transform: translateY(-1px);
}

.icon-container {
    padding: 8px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.stat-info-vertical {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: left;
}

.stat-label-large {
    font-size: 11px;
    color: var(--text-muted);
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.stat-value-large {
    font-size: 20px;
    font-weight: 900;
    color: var(--text-main);
    line-height: 1;
}"""

# Use replacement with normalized line endings
content = content.replace(old_block, new_block)

# If it didn't find it, try with CRLF
if new_block not in content:
    content = content.replace(old_block.replace('\\n', '\\r\\n'), new_block.replace('\\n', '\\r\\n'))

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("CSS updated successfully")
