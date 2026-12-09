SABA HASSAN PORTFOLIO

Project structure
- src/App.jsx: page layout and React interactions.
- src/data.js: editable text, navigation, skills, contact details, and project information/images.
- src/styles.css: all visual styling, spacing, responsive layout, and navbar sizing.
- public/projects/: project preview images (JPG/JPEG).
- public/saba.jpg: profile photo.
- public/Saba_Hassan_CV.pdf: downloadable resume.

Easy updates
1. To change project titles, descriptions, links, categories, or preview images, edit the projects and featured arrays in src/data.js.
2. Put replacement JPG/JPEG files in public/projects/ and update the matching image path in src/data.js.
3. To adjust overall left/right page spacing, change --gutter at the top of src/styles.css.
4. To adjust navbar height, change min-height and vertical padding in the .nav rule in src/styles.css.
5. Edit section appearance in src/styles.css. Keep the existing class names in App.jsx so the design remains consistent.

The portfolio is a single-page React website with separate content and styling files. Its existing design, sections, links, and interactions have been retained.
