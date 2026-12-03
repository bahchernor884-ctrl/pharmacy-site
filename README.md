# City Stars Pharmacy Website

A responsive website for City Stars Pharmacy where customers can browse products, build a cart, order through WhatsApp, and leave reviews with star ratings.

**Live site:** [https://bahchernor884-ctrl.github.io/pharmacy-site/]

## Features

- **Multi-page site:** Home, About, Services, Products, Reviews and Contact pages with shared navigation
- **Shopping cart:** add products, change quantities and see the running total
- **WhatsApp ordering:** sends an itemized order message with prices to the pharmacy in one click
- **Customer reviews:** submit a name, star rating and comment, with an average rating shown at the top
- **Saved reviews:** reviews stay after a page refresh using the browser's `localStorage`
- **Input safety:** review text is added as plain text, so typed code can't run on the page

## Built with

- HTML5
- CSS3
- JavaScript (vanilla, no frameworks)

## What I learned

- Finding and changing page elements with the DOM (`getElementById`, `createElement`, `appendChild`)
- Handling events like form submits and button clicks
- Saving and loading data with `localStorage` and `JSON`
- Working with arrays using `map`, `filter` and `reduce`
- Debugging real errors with the browser console, including fixing a `null` error caused by code running on pages that didn't have the element

## Project structure

```
index.html
about.html
services.html
product.html
reviews.html
contact.html
css/style.css
js/main.js
```

## Notes

- Reviews are stored in each visitor's own browser, so they are not shared between visitors. A real version would need a backend and database.
- The sample review on the reviews page is for demonstration only.

## Author
Chernor Bah, web developer in training, Freetown, Sierra Leone
LinkedIn: https://www.linkedin.com/in/chernor-bah-ab9014407