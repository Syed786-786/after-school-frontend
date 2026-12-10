# After-School Lessons Frontend

Vue frontend for the CST3144 after-school lessons coursework. Students and parents can browse courses, choose places, and book them through the Express API. [API repository](https://github.com/Syed786-786/after-school-backend)

## Run locally

You need Git, Node.js 24 with npm, and access to both repositories.

1. Set up the API in a separate folder, seed its Atlas database, and keep it running on port `3000`. Check `http://localhost:3000/lessons` before starting Vue. [API setup instructions](https://github.com/Syed786-786/after-school-backend#run-locally)
2. Open a second terminal. Clone this repo if needed. If you already have it, open its folder and start with `npm ci`.

   ```sh
   git clone https://github.com/Syed786-786/after-school-frontend.git
   cd after-school-frontend
   npm ci
   npm run dev
   ```

3. Open `http://localhost:5173` or the URL printed by Vite. Choose **Courses** and check that the lesson cards and teacher list load.

Vue uses `http://localhost:3000` as the API address by default. To use a different port or the hosted API, create `.env.local` in this repo with the API's address. Restart Vite after editing the file.

```dotenv
VITE_API_URL=https://your-service.onrender.com
```

Run `npm run build` to build the site into `dist/`. Run `npx vite preview` to open that build locally.

## Find your way around the code

| File or folder | Purpose |
| --- | --- |
| `index.html` and `src/main.js` | Provide the page container and start Vue. |
| `src/App.vue` | Switches pages and manages lessons, filters, cart quantities, and checkout. |
| `src/components/` | Contains the Vue components. A component with its own CSS loads a matching scoped `.css` file. |
| `src/api/` | Contains the functions that call Express through the browser's `fetch`. |
| `src/styles.css` | Holds shared styles such as colors, fonts, and buttons. |
| `.github/workflows/pages.yml` | Builds the site and publishes it to GitHub Pages. |

`LessonList.vue` uses `v-for` to create a `LessonCard.vue` for each result. `LessonControls.vue` sets the sort field and order. `App.vue` stores the cart quantity for each lesson. Each card shows the availability from Atlas minus the number of places already in the cart.

## Checkout flow

`CheckoutForm.vue` validates the name and phone with JavaScript. `App.vue` assigns the checkout an order reference, then `src/api/orders.js` sends the POST and PUT requests. The same reference is reused on a retry. After confirmation, `OrderConfirmation.vue` opens a dialog with the order reference. The app clears the cart and refreshes availability. Choose **Continue to courses** or press **Esc** to close the dialog.

## Pages

`HomePage.vue` renders the landing page. Its Browse courses link opens `#/courses`. Featured links open a specific course, and the cart uses `#/cart`. `App.vue` reads the URL hash and keeps the cart in memory when you move between pages.

The landing page's photo credits link to the source images. [Pexels license](https://www.pexels.com/license/)

## Search and teachers

`CourseFilters.vue` sends the search term and selected teacher ID to `App.vue`. The frontend passes them to the lesson API as query parameters. The API returns the matches, and the app keeps their IDs to decide which cards to show. Cart quantities still refer to the full lesson list, so filtering can hide a card while its places stay in the cart.

## Deploy on GitHub Pages

GitHub Free supports Pages from public repositories. Publishing from a private repo requires a GitHub plan that supports private GitHub Pages repositories. [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

1. Deploy the API first. On its Render HTTPS address, check `/health` and `/lessons`. Copy the origin, such as `https://your-service.onrender.com`, without `/lessons` on the end. [Render deployment steps](https://github.com/Syed786-786/after-school-backend#deploy-on-render-free)
2. In the Vue repository on GitHub, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. The workflow is already included. [Pages workflow](.github/workflows/pages.yml)
3. Open **Settings → Secrets and variables → Actions → Variables**. Choose **New repository variable**, use `VITE_API_URL` as the name, and paste the Render HTTPS origin as the value. This value is the public Express address. [GitHub repository variables](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables#creating-configuration-variables-for-a-repository)
4. Open **Actions**, select **Deploy Vue to GitHub Pages**, and choose **Run workflow** on `main`. Wait for the deploy job to finish. [Run a workflow manually](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
5. Open the site link from the deployment or **Settings → Pages**. The expected project URL for this repository is `https://syed786-786.github.io/after-school-frontend/`. Open **Courses** and check that it loads the hosted lessons and images.

The workflow sets the Vite base path from the repo name, runs `npm ci` and `npm run build`, then publishes `dist/`. To publish an update, push the source to `main` and run the workflow again. Changes to `VITE_API_URL` also take effect on the next build.
