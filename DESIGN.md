# Design System - CRM Dashboard

This file defines the visual identity and design tokens for the CRM Dashboard.

## Alasan Menggunakan DESIGN.md
1. **Single Source of Truth**: Memastikan konsistensi warna dan gaya di seluruh komponen website (HTML/CSS/JS).
2. **AI-Driven Development**: Memudahkan asisten AI untuk memahami batasan desain dan menerapkan gaya yang sesuai secara otomatis.
3. **Kemudahan Maintenance**: Perubahan tema atau palet warna cukup dilakukan di satu tempat (Design Tokens) tanpa menyentuh logika kode.
4. **Kolaborasi Tim**: Dokumentasi yang jelas membantu pengembang lain memahami alasan di balik pemilihan warna dan elemen UI.

## Themes & Color Palettes

Semua tema diimplementasikan menggunakan CSS Variables (`:root`).

### 1. Light (Default)
- **Primary**: `#2563eb` (Blue)
- **Background**: `#ffffff`
- **Surface**: `#f8fafc`
- **Text**: `#1e293b`

### 2. Dark
- **Primary**: `#3b82f6`
- **Background**: `#0f172a`
- **Surface**: `#1e293b`
- **Text**: `#f8fafc`

### 3. Oceanic Trust
- **Primary**: `#0891b2` (Cyan/Teal)
- **Background**: `#f0f9ff`
- **Surface**: `#ffffff`
- **Text**: `#164e63`
- **Accent**: `#0e7490`

### 4. Emerald Growth
- **Primary**: `#059669` (Emerald Green)
- **Background**: `#ecfdf5`
- **Surface**: `#ffffff`
- **Text**: `#064e3b`
- **Accent**: `#10b981`

### 5. Vibrant Sunset
- **Primary**: `#f97316` (Orange)
- **Background**: `#fff7ed`
- **Surface**: `#ffffff`
- **Text**: `#7c2d12`
- **Accent**: `#d946ef` (Purple accent)

### 6. Minimalist Slate
- **Primary**: `#475569` (Slate)
- **Background**: `#f1f5f9`
- **Surface**: `#ffffff`
- **Text**: `#0f172a`
- **Accent**: `#64748b`

## Typography
- **Font Family**: `'Inter', system-ui, -apple-system, sans-serif`
- **Heading Weight**: 700
- **Body Weight**: 400

## Components Style
- **Cards**: Border radius `12px`, subtle shadow `0 4px 6px -1px rgb(0 0 0 / 0.1)`.
- **Transitions**: `0.3s ease-in-out` untuk perubahan tema.
