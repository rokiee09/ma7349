MA7349 React Native UI (Login / Register / Welcome)

Tasarım referansı (kolay kopyalanabilir):
https://dribbble.com/shots/5581282-Login-Signup-UI

Kurulum (Expo)

```bash
npm i -g expo-cli
expo init ma7349-login --template blank-typescript
cd ma7349-login
expo install expo-linear-gradient
npm install @react-navigation/native @react-navigation/native-stack
expo install react-native-screens react-native-safe-area-context
```

Çalıştırma

```bash
npm start
```

iOS: i, Android: a, cihaz: Expo Go QR.

Ekranlar

- LoginScreen: Giriş alanları, SIGNUP/LOGIN segmenti. LOGIN → Welcome.
- RegisterScreen: Ad, email, şifre. Kayıt Ol → Welcome.
- WelcomeScreen: Ortada “Hoş Geldiniz”.

Navigasyon

`App.tsx` içinde React Navigation Native Stack kullanıldı; başlıklar gizlendi.

Not

Bu proje yalnızca UI amaçlıdır; backend bağlantısı yoktur.

