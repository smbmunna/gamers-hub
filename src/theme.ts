import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";

const config= defineConfig({
    theme: {}, 
    globalCss: {},
    preflight: true
}); 

export const system= createSystem(defaultConfig, config); 
