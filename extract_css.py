import re

with open('printlab-pune.jsx', 'r') as f:
    content = f.read()

# Find the CSS content
css_match = re.search(r's\.textContent = `\n(.*?)\n    `;', content, re.DOTALL)
if css_match:
    css = css_match.group(1)
    # Replace the dynamic vars
    css = css.replace('${heroImage}', './assets/printlab-hero.png')
    css = css.replace('${categoryImage}', './assets/category-showcase.png')
    
    with open('src/index.css', 'w') as f:
        f.write(css)
    print("CSS extracted successfully")
else:
    print("Failed to find CSS")
