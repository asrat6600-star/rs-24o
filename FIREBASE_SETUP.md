# Аноним пікірлерді қосу

Сайт пікірлерді Firebase Cloud Firestore-та сақтайды. Пікір иесінің аты сайтта көрсетілмейді және пікір құжатына автордың ID-і жазылмайды. Firebase жүйесі анонимді кіруді қорғаныс ережелерін қолдану үшін пайдаланады; бұл толық техникалық анонимдікке кепіл емес. Жарияланған пікірлер барлығына көрінеді, сондықтан жеке немесе құпия мәлімет жазбаңыз.

## 1. Firebase жобасын дайындау

1. [Firebase Console](https://console.firebase.google.com/) ішінен жоба ашыңыз немесе бар жобаны таңдаңыз.
2. **Project settings → General → Your apps** бөлімінен Web app қосып, Firebase config мәндерін алыңыз.
3. **Authentication → Sign-in method** ішінен **Anonymous** әдісін қосыңыз.
4. **Firestore Database** бөлімінен дерекқор жасаңыз.

## 2. Сайтқа Web config енгізу

`firebase-config.js` ішіндегі бос мәндерді Firebase берген `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` және `appId` мәндерімен толтырыңыз. Бұл браузерге арналған config, сайтта жария болады. **Service account кілтін немесе басқа жеке сервер кілттерін бұл файлға салмаңыз.**

## 3. Firestore ережелерін жариялау

Firebase CLI орнатып, жобаға кіріңіз:

```sh
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules
```

`firebase use --add` кезінде жоғарыда config-те көрсетілген Firebase жобасын таңдаңыз. Ережелер `firestore.rules` файлында: пікірлерді оқу ашық, ал пікір қосу тек Firebase Anonymous Authentication арқылы рұқсат етіледі. Пікірлерді өзгерту/жою клиенттерге рұқсат етілмейді.

## Ескерту

Әзірге автоматты спам-сүзгі не модерация жоқ. Ережелер мәтінді 400 таңбамен шектейді және рұқсат етілген топ мүшелеріне ғана пікір жаздырады; жарияланған жағымсыз пікірді Firestore консолінен өшіруге болады. Firebase қосылмайынша сайтта пікір енгізу іске қосылмайды.
