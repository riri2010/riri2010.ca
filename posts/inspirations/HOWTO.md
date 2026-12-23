# Adding a game from a phone

You need to be signed in to GitHub in the phone's browser. It remembers you after the first time.

## Just the words (about a minute)

1. Open riri2010.ca/posts/inspirations and scroll to the bottom. Tap **Add one**. GitHub opens the list, ready to type in.
2. Find the line `-->`. It ends the note at the top.
3. Under it, leave an empty line and type:

       ## Name of the game
       A sentence about it.

4. Tap the green **Commit changes...** button, above the text on the right.
5. A box asks for a message. Leave it as it is. Keep **Commit directly to the main branch** chosen and tap **Commit changes**.
6. The page updates by itself, usually in a minute or two. Reload it.

That's all it needs. It doesn't need a picture. You can add one later.

## With a picture

Upload the picture first, then name it in the list.

1. At the bottom of the page, tap **Pictures go in here**. (Or on GitHub: open the `posts/inspirations` folder, then **Add file**, **Upload files**.)
2. Tap **choose your files** and pick the picture. Wait until its name shows on the page. Remember that name.
3. Scroll down. Keep **Commit directly to the main branch** chosen and tap the green **Commit changes**.
4. Go back and tap **Add one**. Under the game's name, add a line with the picture's name and a few words:

       ## Name of the game
       Picture: skis.jpg, A good hill.
       A sentence about it.

5. Save it the same way as before.

To replace a placeholder picture, change the name on its `Picture:` line. The old file can stay.

**Photos from the camera can carry the place they were taken, and anyone can read it from the file.** GitHub doesn't remove it. The easy fix: open the photo full screen, take a screenshot of it, and upload the screenshot. It's a smaller file too, so the page stays quick. (GitHub's web page takes files up to 25 MB, but under 1 MB is kinder.)

## The other lines, if you want them

    ## Name of the game
    Facts: who made it, the year
    Picture: skis.jpg, a few words about the picture
    See it: https://address-of-a-page

    As much as you like here. An empty line starts a new paragraph.
    **Two stars** make bold, *one star* slants.

- Only the `##` line matters. The rest can be left out, or put in any order.
- Capitals, extra spaces and extra empty lines don't matter.
- If a picture's name is wrong, the page shows an empty frame, the book leaves it out, and nothing else breaks.
- To remove a game, delete its lines, from its `##` to the next one.
- The words after the single `#` at the very top are the title, and the lines under them are the introduction.

## If something looks off

- **A page says you need to fork, or asks for a "pull request":** you're signed in with another account, or not at all.
- **Add file is missing on the phone:** use the **Pictures go in here** link, or turn on "Desktop site" in the browser's menu.
- **It hasn't changed:** wait two minutes and reload. The repository's **Actions** tab shows if it's still publishing.
- **You broke it:** open `post.md` on GitHub, tap **History**, and copy the older version back.

To write a whole new post, see [the other HOWTO](../HOWTO.md).
