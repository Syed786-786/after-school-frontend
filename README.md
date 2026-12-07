# After-School Lessons Frontend

Vue frontend for the CST3144 after-school lessons coursework.

## Run locally

Tested with Node.js 24. Run these commands in this folder.

```sh
npm ci
npm run dev
```

Open http://localhost:5173 in your browser. Run `npm run build` to build the site into `dist/`.

`index.html` provides the page container. `src/main.js` starts Vue and mounts `src/App.vue` into that container.

Shared styles live in `src/styles.css`. Each component with its own styles loads a matching scoped `.css` file from `src/components/`.

## View the lesson catalogue

Start the Express API on port 3000 before opening Vue. The optional `VITE_API_URL` setting changes the API address when running or building the frontend.

`App.vue` requests lessons through `src/api/lessons.js`. `LessonList.vue` loops over the results with `v-for`, and `LessonCard.vue` shows the details and image for each lesson.

`LessonControls.vue` sends the selected sort field and order to `App.vue`. `App.vue` stores the cart quantity for each lesson ID. The number on a card is the Atlas availability minus the quantity in the cart. `ShoppingCart.vue` lists the selected places and sends removal events back to `App.vue`.

## Checkout flow

`CheckoutForm.vue` validates the name and phone with JavaScript. `App.vue` assigns the checkout an order reference, then `src/api/orders.js` sends the POST and PUT requests. The same reference is reused on a retry. After confirmation, `OrderConfirmation.vue` opens a dialog with the order reference. The app clears the cart and refreshes availability. Choose **Continue to courses** or press **Esc** to close the dialog.

## Pages

`HomePage.vue` renders the landing page. Its Browse courses link opens `#/courses`. Featured links open a specific course, and the cart uses `#/cart`. `App.vue` reads the URL hash and keeps the cart in memory when you move between pages.

The landing photos illustrate example subjects and use the [Pexels license](https://www.pexels.com/license/). The source links are in the landing page's photo credits.

## Search and teachers

`CourseFilters.vue` sends the search term and selected teacher ID to `App.vue`. The frontend passes them to the lesson API as query parameters. The API returns the matches, and the app keeps their IDs to decide which cards to show. Cart quantities still refer to the full lesson list, so filtering can hide a card while its places stay in the cart.

## GitHub Pages

Set the Pages source to **GitHub Actions** and add the HTTPS address of the Render service as the Actions variable `VITE_API_URL`. Run **Deploy Vue to GitHub Pages** in the Actions tab. The workflow builds the site under the repository's base path and deploys `dist/`.
