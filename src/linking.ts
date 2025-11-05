const linking = {
    prefixes: ['myapp://'], // Must match the scheme you defined in AndroidManifest
    config: {
        screens: {
            blogdetails: 'blogdetails/:slug', // Ensure this path matches your navigation path
        },
    },
};

export default linking;
