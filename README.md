# ArbReader

A modern, visual editor for Flutter ARB (Application Resource Bundle) files, designed to simplify the translation management process for developers.

![ArbReader Screenshot](public/screenshot.png)

## 🚀 The Problem

Managing ARB files manually in a text editor is tedious and error-prone. Developers often face issues such as:
-   **Syntax Errors**: One missing comma in a JSON file can break the build.
-   **Missing Keys**: It's hard to track which keys are missing in which language file.
-   **Lack of Context**: Editing raw JSON doesn't provide a good overview of all translations for a specific key.
-   **Merge Conflicts**: working on large translation files often leads to messy git conflicts.

## ✨ The Solution

**ArbReader** solves these problems by providing a clean, table-like interface for your translations.
-   **Visual Editing**: See all translations for a key side-by-side.
-   **Validation**: The app handles the JSON structure, preventing syntax errors.
-   **Management**: easily add new keys and languages with built-in validation.
-   **Search**: Instantly find keys or values across all loaded files.
-   **Import/Export**: detailed control over importing existing files and exporting the results as valid ARB files or a ZIP bundle.

## 📚 Features

-   📂 **Drag & Drop Upload**: Easily load multiple ARB files at once.
-   ea **Stacked View**: Clean card-based layout for editing keys.
-   ➕ **Add Language**: Quickly add support for new locales.
-   🔑 **Add Key**: specialized modal for adding new keys with validation.
-   💾 **Export**: Download individual files or a ZIP of all languages.
-   🔍 **Search**: Real-time filtering of keys and values.

## 🛠 Built With

This project was built using modern web technologies to ensure performance and a great developer experience:

-   **[React](https://react.dev/)**: For building the user interface.
-   **[Vite](https://vitejs.dev/)**: For fast tooling and bundling.
-   **Vanilla CSS**: Custom styling with CSS variables for a premium, glassmorphism look.
-   **[Lucide React](https://lucide.dev/)**: For beautiful, consistent icons.
-   **[JSZip](https://stuk.github.io/jszip/)**: For generating ZIP archives of translation files.

## 👤 About the Author

**ArbReader** was built by **Aymen Masmoudi** especially for the Flutter community, to make the localization workflow smoother and more enjoyable.

---
&copy; 2026 ArbReader. All rights reserved.
