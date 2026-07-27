# Pulse AI

Современный одностраничный лендинг для мини-приложения **Pulse AI** — AI-платформы персональной продуктивности и планирования дня. Тёмная тема, градиенты, glassmorphism, плавные анимации при скролле.

## Установка

```bash
git clone https://github.com/fann31-code/pulse-ai.git
cd pulse-ai
npm install
```

## Запуск локально

```bash
npm run dev
```

Откройте http://localhost:5173 в браузере.

## Сборка для продакшена

```bash
npm run build
npm run preview
```

## Технологии

- **React 18** + **TypeScript**
- **Vite 6** — сборка и dev-сервер
- **Tailwind CSS 3** — стилизация
- **Framer Motion 11** — анимации (fade-up, hover scale, animated blobs)
- **Lucide React** — иконки

## Структура

```
src/
├── main.tsx              — точка входа
├── App.tsx               — корневой компонент
├── index.css             — глобальные стили + утилиты Tailwind
└── components/
    ├── Header.tsx        — фиксированный навбар с blur-эффектом
    ├── HeroSection.tsx   — главный экран с анимированным фоном и карточкой дашборда
    ├── FeaturesSection.tsx — 3 карточки фич с hover-glow
    ├── DemoSection.tsx   — mock-дашборд с тасками, привычками и AI-подсказкой
    ├── PricingSection.tsx — 2 тарифных плана (Free / Pro)
    └── Footer.tsx        — подвал с ссылками
```
