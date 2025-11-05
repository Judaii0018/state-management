module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@': './', // now "@/components" will map to "project-root/components"
          },
        },
      ],
    ],
  };
};
