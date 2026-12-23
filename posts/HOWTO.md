# Writing a post from a phone

A post is a folder with your words and your pictures, and one line in a list. Both the book on the shelf and the plain page come from them. You need to be signed in to GitHub in the phone's browser.

## 1. The words

1. Open **https://github.com/riri2010/riri2010.ca/new/main/posts**
2. In the box for the name, type a short name for the post, then `/post.md`. Small letters, numbers and dashes only:

       winter-trails/post.md

3. Type or paste your words:

       # Winter trails
       A line or two about the whole thing.

       ## The first part
       As much as you like. An empty line starts a new paragraph.

       ## The next part
       And so on.

4. Tap the green **Commit changes...**, keep **Commit directly to the main branch**, and tap **Commit changes**.

## 2. The pictures

1. Open the post's folder: **https://github.com/riri2010/riri2010.ca/upload/main/posts/winter-trails** (with your post's name at the end).
2. Tap **choose your files**, pick the pictures, wait until their names show, and tap the green **Commit changes**. Remember the names.
3. Open the post again and put a line where each picture should go:

       Picture: skis.jpg, A few words about it.

**Photos from the camera can carry the place they were taken, and anyone can read it from the file.** GitHub doesn't remove it. The easy fix: open the photo full screen, take a screenshot of it, and upload the screenshot. Under 1 MB is kinder to people on phones.

## 3. The line in the list

This is what puts the book on the shelf.

1. Open **https://github.com/riri2010/riri2010.ca/edit/main/posts/list.json**
2. Copy a line, paste it under the last one, and change the words. Every line but the last one ends with a comma:

       {"slug":"inspirations", "title":"The games behind the cabin", "spine":"Inspirations"},
       {"slug":"winter-trails", "title":"Winter trails"}

3. Save it the same way. Give it a minute or two, then reload the cabin.

- `slug` is the folder's name. `title` is what the shelf calls it when you point at it.
- `spine` is a shorter title for the back of the book, if the title is long. About 14 letters fit on one line, and about 26 on two.
- `look` changes the colour of the binding: red, green, teal, blue, brown, black, purple, orange, yellow, tan, cream or grey. Without it, the book keeps the colour it has.
- The books stand in the list's order, from the left. There's room for twelve; the ones after that are only on **riri2010.ca/posts**.
- A mistake in one line only costs that one book. The others stay.

## What you can type in a post

    # The title, once, at the top
    ## A part
    ### A smaller heading
    **Two stars** make bold, *one star* slants.
    [Words to tap](https://address-of-a-page)
    - a list
    - of things
    > something somebody said
    Picture: skis.jpg, A few words about it.

And if a part is about one thing, like a game: `Facts: who made it, the year` and `See it: https://address-of-a-page`.

## Where it is

- As a book: `riri2010.ca/#post-winter-trails`
- As a plain page, good for sharing: `riri2010.ca/posts/winter-trails/`

The plain page works right away. Search engines and link previews only pick it up the next time the site itself is built.

## Changing or removing one

Open **posts**, then the post's folder, then `post.md`, and tap the pencil. To take a book off the shelf, delete its line from `list.json`. Its folder can stay. If something broke, open the file on GitHub, tap **History**, and copy the older version back.
