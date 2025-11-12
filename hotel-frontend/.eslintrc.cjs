module.exports = {
    "extends": "eslint:recommended",
    "env": { "browser": true },
    "parserOptions": { ecmaVersion: 2021,"sourceType": "module" },

    "rules": {
        // enable additional rules
        "indent": ["error", 4],
        "linebreak-style": ["error", "unix"],
        "quotes": ["error", "double"],
        "semi": ["error", "always"],

        // override configuration set by extending "eslint:recommended"
        "no-empty": "warn",
        "no-cond-assign": ["error", "always"],

        // disable rules from base configurations
         "for-direction": "off",
         "react/react-in-jsx-scope": "off"
    }
}