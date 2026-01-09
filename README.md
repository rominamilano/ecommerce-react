# Ecommerce solution with React

This is a sample ecommerce solution with React.

## Table of contents

- [Overview](#overview)
  - [The goal](#the-goal)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The goal

Users should be able to:

- View the layout for the ecommerce site depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate through the different nav options
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshots

![Mobile Screenshot](./screenshots/sc1.png)
![Desktop Screenshot 1](./screenshots/sc2.png)
![Desktop Screenshot 2](./screenshots/sc3.png)
![Desktop Screenshot 3](./screenshots/sc4.png)

### Links

- Repo URL: [Github Repository](https://github.com/rominamilano/ecommerce-react)

## They process

### Built with

- Mobile-first workflow
- [Prop Types](https://www.npmjs.com/package/prop-types) - Prop Types for individual components
- [React](https://reactjs.org/) - JS library
- [ViteJS](https://vitejs.dev/) - Versatile Build Tool
- [Styled Components](https://styled-components.com/) - For styles

### What I learned

This project has the purpose to demostrate my skills in React. It was a great opportunity to put together the work done through the years.

#### Initializing with ViteJS was easy:

```git
 npm create vite@latest
```

to start the process and choosing React as the template for the project. I chose Vanilla Javascript instead of Typescript but in future project I will begin integrating Typescript to get more practice with it.

#### Using Styled Components:

```js
import styled from "styled-components"

const StyledComponent = styled.article`
  padding: 20px;
  margin: 0 auto;
  /* other styling you want! */
`
```

In particular the reusable components like the cart button was styled like so:

```js
const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  width: 100%;
  background-color: hsl(var(--orange));
  padding: 1.9rem;
  border-radius: 1rem;
  color: hsl(var(--white));
  font-size: 1.6rem;
  font-weight: 700;
`
```

### Continued development

The function to remove a cart product was crudely implented to clear out the cart's state in the global reducer, if I were to fully implement a specific product removal function I would use a filter function to target a specific item's id and remove it from the list.
I use a switch-case statement to specify what action I want to take.

```js
switch (action.type) {
  case "REMOVE_ITEM":
    const { id: itemId } = action.payload
    const newCart = state.cart.filter((product) => {
      return product.productId !== itemId
    })
    return { ...state, cart: [] }
}
```

## Author

Romina Milano https://www.linkedin.com/in/rominamilano/
# ecommerce-react
# ecommerce-react
