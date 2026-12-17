# Landing Site w/ Svelte + TailwindCSS + Storybook

## [Check it live here](https://tuttiveloci.netlify.app/)

![Thumbnail](thumbnail.png)

A simple landing site made with Svelte + TailwindCSS + Storybook

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the project on a live system.

### Prerequisites

You need [Node.js](https://nodejs.org/) 22.12 or newer (the version in `.nvmrc` is recommended).

The contact links read the WhatsApp number and e-mail from environment variables. Copy `.env.example` to `.env` and fill in `T_PHONE` and `T_MAIL`.

### Installing

Clone the Repository and run

```
npm install
npm run dev
```

To develop UI components independent of your app

```
npm run stories
```

To check code style and lint rules

```
npm run lint
npm run format   # rewrites files with Prettier
```

## Deployment

To deploy simply run

```
npm run build
```

The site is written to `dist/`. On Netlify, `netlify.toml` sets the build command, the publish folder and the Node version; set `T_PHONE` and `T_MAIL` in the site's environment variables.

## Built With

- [Svelte](https://svelte.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Storybook](https://storybook.js.org/)

## Contributing

Please feel free to send pull request if you want to contribute!

## Authors

- **Carlos Amorós** - _Development_ - [Carlos Amorós](https://github.com/carlosz44)