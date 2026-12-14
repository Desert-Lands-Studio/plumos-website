# plumos-website

Сайт PlumOS: главная, состояние проекта, Release Notes, безопасность и Handbook, на двух языках.
Собирается mdBook, публикуется через GitHub Pages: `https://desert-lands-studio.github.io/plumos-website/`.

Репозиторий публичный. Исходный код самой PlumOS закрыт, здесь только документация.

The PlumOS website: home, project status, Release Notes, security and the Handbook, in Russian and English. Built with
mdBook, published on GitHub Pages. This repository is public; the PlumOS source code is not.

## Устройство

| Путь | Что |
|---|---|
| `book-ru/`, `book-en/` | книги mdBook, по одной на язык |
| `site-root/index.html` | выбор языка |
| `docs-whitelist.txt` | какие страницы берём из `plumdocs` |
| `scripts/sync-docs.sh` | копирует страницы из белого списка в `book-ru/src` |
| `theme/`, `scripts/sync-theme.sh` | тема mdBook (цвета, шрифты Frame-UI, переключатель языка) и её копии в книгах |
| `.github/workflows/pages.yml` | сборка, проверка на утечки, публикация |

## Правила

- Правки Handbook вносят в `plumdocs`, а сюда они попадают через `scripts/sync-docs.sh`. Скопированные страницы
  руками не правятся.
- Новая страница из `plumdocs` попадает в белый список только после чтения: нет путей, адресов, чужих материалов
  (материалов, которые нельзя распространять), внутренних аудитов.
- Сборка падает, если в исходниках видны пути `/home/…`, адреса `192.168.…` или похожее на ключи.

## Лицензии

Код сайта: MIT ([LICENSE](LICENSE)). Тексты: CC BY 4.0 ([LICENSE-DOCS](LICENSE-DOCS)).
