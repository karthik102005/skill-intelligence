module.exports = ({ config }) => {
  const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  const schemeClientId = iosClientId || googleWebClientId;
  const googlePlugins = schemeClientId
    ? [
        [
          'react-native-nitro-google-signin',
          {
            iosUrlScheme: `com.googleusercontent.apps.${schemeClientId.replace(/\.apps\.googleusercontent\.com$/, '')}`,
          },
        ],
      ]
    : [];

  return {
    ...config,
    plugins: [...(config.plugins || []), ...googlePlugins],
  };
};
