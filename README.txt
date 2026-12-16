Katie Gundermann | Personal website

Open index.html in a browser for a local preview. No packages, build commands,
or external scripts are required. The website files are independent of the
older Bootstrap template.

Editing
  index.html         Bio, affiliations, project summaries, navigation and links
  css/style.css      Colors and width at the top, mobile layouts at the bottom
  js/site.js         Menu, navigation highlight, project controls and CSV reader
  data.csv           Publication list on a web server
  img/               Portrait, field photos, bird logo and contour pattern
  fonts/             Newsreader and DM Sans with their open font licenses

Keep a backup of your current site and CSV. To use the redesign on GitHub
Pages, put the contents of this folder in the directory GitHub Pages serves.
Keep the relative paths and capitalization as supplied. Merge any newer
publications into data.csv before replacing your existing file. You can keep
unrelated pages and assets, including snake.html, alongside this site.

The icon beside your name and the tab icon both use img/bird.svg.
Edit the color variables in :root in css/style.css to change the palette.
The SVG files keep their own fill and stroke colors for compatibility.
The design controls in the separate preview are excluded from this site.

To change the portrait, replace img/about-me.jpg and update the alt text in
index.html. The current field photo comes from img/IMG_2735 copy.JPG on the
earlier kpgund.github.io site. For a closer crop, use object-position in the
.portrait img rules. To add a project, copy a complete <details> block inside
the projects section. No changes to JavaScript are needed.

Publications
  Use one row per paper and keep the column names Author, Title, Journal,
  Year, Link. Column order does not matter. Save your spreadsheet as UTF-8 CSV.
  Full https links open the article. An empty Link leaves the title as text.
  The published page sorts by year and displays all rows with a title and year.
  Do not put private drafts into a public CSV. The old Progress column is ignored.

  When opened directly from a computer, browsers restrict local CSV requests.
  The page then uses the three citations in the HTML, as it does without JS.
  To refresh the offline list, edit the <li> elements under Selected publications.
  To test CSV changes locally, use a local web server such as VS Code Live Server.

Photo sources
  Field portrait and featured_1 through featured_4 from the previous site
  https://github.com/kpgund/kpgund.github.io
  Black-throated blue warbler by S. Maslowski, U.S. Fish and Wildlife Service
  https://commons.wikimedia.org/wiki/File:Dendroica_caerulescens1.jpg
  Barn owl by Thomas Barnes, U.S. Fish and Wildlife Service
  https://commons.wikimedia.org/wiki/File:Tyto_alba_Thomas_Barnes.jpg
  Both USFWS photographs are listed as public domain. The two bird photos
  illustrate the species and do not document a particular study site.
