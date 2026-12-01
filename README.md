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

## View the lesson catalogue

Start the Express API on port 3000 before opening Vue. The optional `VITE_API_URL` setting changes the API address when running or building the frontend.

`App.vue` requests lessons through `src/api/lessons.js`. `LessonList.vue` loops over the results with `v-for`, and `LessonCard.vue` shows the details and image for each lesson.

`LessonControls.vue` sends the selected sort field and order to `App.vue`. `App.vue` stores the cart quantity for each lesson ID. The number on a card is the Atlas availability minus the quantity in the cart. `ShoppingCart.vue` lists the selected places and sends removal events back to `App.vue`.

## Checkout flow

`CheckoutForm.vue` validates the name and phone with JavaScript. `App.vue` assigns the checkout an order reference, then `src/api/orders.js` sends the POST and PUT requests. The same reference is reused on a retry. After confirmation, the app clears the cart and fetches the latest availability.
