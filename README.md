# Splash Pool Umbrel app store

Community app store for [Umbrel](https://umbrel.com) with **Splash Monitor Agent**: the local agent for
[Splash Monitor](https://monitor.splashpool.us), a free dashboard and alerts for your home Bitcoin miners.

## Add it to your Umbrel

1. Open the **App Store**, click **⋯** (top right) and choose **Community App Stores**.
2. Paste `https://github.com/bryceeshelman-beep/splashpool-umbrel-store` and click **Add**.
3. Open the **Splash Pool** store and install **Splash Monitor Agent**.
4. Open the app and paste an agent token from Monitor's Setup page ("Add a local agent").

The agent finds the miners on your home network and reads them once a minute, read-only: it never logs in to a
miner or changes anything. It uses host networking to find miners and opens no ports. The settings page is behind
your Umbrel login.

Source: [bryceeshelman-beep/splash-monitor-agent](https://github.com/bryceeshelman-beep/splash-monitor-agent) (MIT).
Community app stores aren't reviewed by Umbrel. Questions and problems:
[issues](https://github.com/bryceeshelman-beep/splash-monitor-agent/issues).
