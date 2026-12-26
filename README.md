# Splash Pool Umbrel app store

Community app store for [Umbrel](https://umbrel.com) with **Splash Monitor Agent**: the local agent for
[Splash Monitor](https://monitor.splashpool.us), a dashboard and alerts for your home Bitcoin miners.

## Add it to your Umbrel

1. Open the **App Store**, click **⋯** (top right) and choose **Community App Stores**.
2. Paste `https://github.com/SplashPool-US/splashpool-umbrel-store` and click **Add**.
3. Open the **Splash Pool** store and install **Splash Monitor Agent**.
4. Open the app, enter the password Umbrel shows for it, and paste an agent token from Monitor's Setup page ("Add a local agent").

The agent finds the miners on your home network and reads them once a minute. It never logs in to a miner,
and changes nothing on one unless you turn on Miner control (off by default; a LuxOS miner's hashrate split only). It uses host networking to find miners and opens no ports. The settings page is behind
your Umbrel login.

Source: [SplashPool-US/splash-monitor-agent](https://github.com/SplashPool-US/splash-monitor-agent) (MIT).
Community app stores aren't reviewed by Umbrel. Questions and problems:
[issues](https://github.com/SplashPool-US/splash-monitor-agent/issues).
