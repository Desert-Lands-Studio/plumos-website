# PlumOS SDK <span class="st ex">Экспериментальное</span>

Набор для сборки программ под PlumOS: заголовки и библиотеки, файлы для CMake, шаблоны и утилита `plumsdk`.
Версия 0.1.0. **Скачать его пока нельзя:** он собирается из закрытого кода, готового архива на сайте нет.

## Что можно создать

| Что | Язык | Команда |
|---|---|---|
| Приложение | C | `plumsdk new app Имя` |
| Игра | C, движок Prism | `plumsdk new game Имя` |
| Драйвер | Rust | `plumsdk new driver Имя` |
| Служба | Rust | `plumsdk new service Имя` |

## Сборка приложения

```sh
cmake -S templates/hello-game -B build \
    -DCMAKE_TOOLCHAIN_FILE=$PLUM_SDK/cmake/PlumOS-x86_64.toolchain.cmake \
    -DCMAKE_BUILD_TYPE=Release
cmake --build build
```

Получается бандл `build/Имя.plm`: описание `Info.plconf` и программа в `Contents/App`.

## Ограничения

- Программы на C и Rust собираются только под `x86_64-plumos`; aarch64 путь для C пока не поддерживается.
- `plumsdk pack` делает бандл `.plm`, а для публикации нужен пакет `.plpkg`. Автоматического перехода между ними пока нет.

См. также [справочник ABI](handbook/reference/abi.md) и [страницу для разработчиков](developers.md).
