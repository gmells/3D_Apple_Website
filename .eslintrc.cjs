module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
    "plugin:@react-three/recommended",
  ],
  ignorePatterns: ["dist", ".eslintrc.cjs"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  settings: { react: { version: "18.3" } },
  plugins: ["react-refresh", "@react-three"],
  rules: {
    "react/jsx-no-target-blank": "off",
    // Plain JavaScript project: props are not typed with PropTypes.
    "react/prop-types": "off",
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],
  },
  overrides: [
    {
      // react-three-fiber JSX uses three.js props (position, intensity, args...)
      // that the DOM-only rule doesn't know.
      files: ["src/components/IPhone.jsx", "src/components/Lights.jsx", "src/components/ModelView.jsx", "src/components/Model.jsx"],
      rules: { "react/no-unknown-property": "off" },
    },
    {
      files: ["vite.config.js"],
      env: { node: true },
    },
  ],
};
