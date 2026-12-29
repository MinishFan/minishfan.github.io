# The Minish Road

[Visit the fan site](https://minishfan.github.io/) · [Play here](https://minishfan.github.io/MinishCap/) · [Game source](https://github.com/MinishFan/MinishCap)

This is the unofficial fan website for a 3D browser remake of *The Legend of Zelda: The Minish Cap*. The game and this site are independent of Nintendo.

[Read the walkthrough](https://minishfan.github.io/walkthrough/) · [Browse its Markdown files](walkthrough/) · [Go to END](https://minishfan.github.io/walkthrough/END.html)

GitHub Pages turns the Markdown files in `walkthrough/` into HTML using Jekyll and `_layouts/guide.html`. Edit the [guide index](walkthrough/index.md) and the relevant chapter or quest file together. Each file’s `position` sets its place in the navigation. The chapter picker uses the story pages’ chapter ranges and the Inventory names in `_data/chapters.json`.

The homepage is static HTML. To preview the entire site locally with the `github-pages` gem installed, run `jekyll serve` at the repository root and visit `http://localhost:4000/walkthrough/`.

The walkthrough screenshots come from the running game at saved checkpoints. Some scenes were staged in game to show a particular switch or encounter.

The woodland cover is an AI-generated illustration. The gallery shows scenes rendered in the game. The original game, characters, artwork and audio belong to their respective owners.

The site hosts [Cinzel](fonts/cinzel-OFL.txt) and [Nunito Sans](fonts/nunitosans-OFL.txt) under the SIL Open Font License.
