# Capacitor setup

```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add android
npx cap add ios
npm run build
npx cap sync
npx cap open android
```

Update cycle:

```bash
npm run build
npx cap copy
```
