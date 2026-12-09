<p align="center">
    <img
        alt="logo"
        src="https://user-images.githubusercontent.com/18553678/233882657-0ee4d8ea-2492-4af7-8db5-32430689c131.png"
        width="200px"
    />
    <h1 align="center">
        <a href="https://github.com/ReDeathmatch/ReDeathmatch_AMXX">
            ReDeathmatch_AMXX
        </a>
        Documentation
        <br>
        <a href="https://github.com/ReDeathmatch/ReDeathmatch.github.io/actions/workflows/mkdocs.yml">
            <img
                src="https://img.shields.io/github/actions/workflow/status/ReDeathmatch/ReDeathmatch.github.io/mkdocs.yml?branch=master&style=flat-square&logo=github&logoColor=white"
                alt="Build status"
        ></a> 
        <a href="https://squidfunk.github.io/mkdocs-material/">
            <img src="https://img.shields.io/badge/Material_for_MkDocs-526CFE?style=for-the-badge&logo=MaterialForMkDocs&logoColor=white"
            alt="Built with Material for MkDocs"
        ></a> 
    </h1>
</p>

You've found the ReDeathmatch_AMXX documentation GitHub repository, which contains the content for the [ReDeathmatch_AMXX documentation](https://redeathmatch.github.io/).

If you are looking for the ReDeathmatch_AMXX product GitHub repository, you can find it [here](https://github.com/ReDeathmatch/ReDeathmatch_AMXX).

## Documentation Issues

To enter documentation bugs, please create a [new GitHub issue](https://github.com/ReDeathmatch/ReDeathmatch.github.io/issues). Please check if there is an existing issue first.

If you think the issue is with the ReDeathmatch_AMXX product itself, please enter issues in the ReDeathmatch_AMXX product repo [here](https://github.com/ReDeathmatch/ReDeathmatch_AMXX/issues).

## Workflow
- For small changes, use the "Edit" button on each page to edit the Markdown file directly on GitHub.
- If you plan to make significant changes or preview the Markdown files in VS Code, clone the repo to edit and preview the files directly in VS Code.
![Alt text](assets/image.png)

### Manual with Python
1. [Install Python and deps for MkDocs](https://squidfunk.github.io/mkdocs-material/getting-started/)
2. Activate python virtual env

    ```bash
    source venv/Scripts/activate
    ```

3. [Previewing as you write](https://squidfunk.github.io/mkdocs-material/creating-your-site/?h=serve#previewing-as-you-write)

    ```bash
    mkdocs serve
    ```

### or Docker [image use](https://hub.docker.com/r/squidfunk/mkdocs-material/)

```bash
docker run --rm -it -p 8000:8000 -v /${PWD}:/docs squidfunk/mkdocs-material
```

Now you can open local MkDocs server: http://127.0.0.1:8000/
## Astro Starlight

Use Node.js 24 and run `npm ci`, then `npm run dev` for local preview or `npm run build` for the verified static site. The original bilingual articles remain in `docs/`. Astro content is generated from them, not duplicated in Git.

The production URL remains https://redeathmatch.github.io/. Generated compatibility pages preserve the old case-sensitive URLs and their heading anchors. Starlight uses Pagefind for local search and builds the canonical sitemap; the build also exports raw Markdown and an `llms.txt` index. The former MkDocs feeds are kept as historical snapshots. The original `gh-pages` branch is kept as a rollback target.

The GitHub Pages publishing source must be **GitHub Actions** for the deploy job. The previous branch-based source can be retained while checking the PR. After CI passes and Pages switches to Actions, run the workflow on `master` and verify the site. Leave the existing GA4 and Metrika counters connected to the same hostname.
