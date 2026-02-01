# Happy 4th Anniversary Website

## How to Add Your Photos

1.  **Create the `assets` folder**:
    Inside the `anniversary_site` folder, create a new folder named `assets`.

2.  **Prepare your 20 Photos**:
    - Rename your photos to numbers: `1.jpg`, `2.jpg`, `3.jpg`, ... up to `20.jpg`.
    - **Note**: The code expects `.jpg` files. If you have `.png`, please rename them or convert them.

3.  **Place them in the folder**:
    - Drag and drop these 20 files into the `assets` folder you created.

4.  **View the Website**:
    - Double-click `index.html` to open it.
    - The website will automatically look for `assets/1.jpg`, `assets/2.jpg`, etc.
    - If a photo is missing or named incorrectly, it will show a placeholder image instead.

## Customizing Messages
To change the captions (e.g., "Memory 1") to something more personal:
1.  You will need to edit `index.html` or `script.js`.
2.  Open `script.js` and look for the line `<div class="caption">Memory ${i}</div>`.
3.  You can replace this with an array of messages if you like editing code!
