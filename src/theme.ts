import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";

const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    50:  { value: "#e8f5e9" },
                    100: { value: "#c8e6c9" },
                    200: { value: "#a5d6a7" },
                    900: { value: "#1b5e20" },
                },
            },
        },
        semanticTokens: {
            colors: {
                // Background colors
                "bg.default": {
                    value: {
                        _light: "{colors.gray.200}",
                        _dark:  "{colors.gray.900}",
                    },
                },

                // Text colors
                "fg.default": {
                    value: {
                        _light: "{colors.gray.900}",
                        _dark:  "{colors.gray.50}",
                    },
                },

                // Border colors
                "border.default": {
                    value: {
                        _light: "{colors.gray.200}",
                        _dark:  "{colors.gray.700}",
                    },
                },
            },
        },
    },
    globalCss: {
        body: {
            bg:    "bg.default",
            color: "fg.default",
        },
    },
    preflight: true,
});

export const system = createSystem(defaultConfig, config);