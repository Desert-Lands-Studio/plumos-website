# Дорожная карта

Состояние на 14 декабря 2026. Дат здесь нет: выпуск выходит, когда закрыты все обязательные пункты, а не по календарю.
Подробности по каждому пункту в [состоянии проекта](status.md), известные проблемы в [Release Notes](release-notes.md).

## Как предполагается выпускать версии

<div class="gantt" role="img" aria-label="Этапы выпуска: сейчас идут снимки разработки, дальше заморозка, теги, сборка и выпуск 0.1.0">
<div class="g-col dev now"><span class="g-phase">Разработка</span><i class="g-bar"></i><span class="g-label">Снимок</span></div>
<div class="g-col prep"><span class="g-phase">Подготовка выпуска</span><i class="g-bar"></i><span class="g-label">Заморозка</span></div>
<div class="g-col prep"><span class="g-phase">&nbsp;</span><i class="g-bar"></i><span class="g-label">Манифест и теги</span></div>
<div class="g-col prep"><span class="g-phase">&nbsp;</span><i class="g-bar"></i><span class="g-label">Сборка и подпись</span></div>
<div class="g-col rel"><span class="g-phase">Выпуск</span><i class="g-bar"></i><span class="g-label">0.1.0</span></div>
</div>
<p class="rm-note">Выделен этап, на котором проект сейчас. Номера системных вызовов на всех этапах не меняются.</p>

<ol class="rm-steps">
<li class="on"><b>Снимок</b><small>Тег <code>v0.1.0-dev.N</code> на всех репозиториях. Сейчас: <code>0.1.0-dev.1</code>.</small></li>
<li><b>Заморозка</b><small><code>main</code> замораживается, когда закрыты обязательные пункты.</small></li>
<li><b>Манифест и теги</b><small>Таблица «репозиторий = коммит» и тег <code>v0.N.P</code> на каждом репозитории.</small></li>
<li><b>Сборка и подпись</b><small>Образ собирается и подписывается выпускным ключом, считаются контрольные суммы.</small></li>
<li><b>Выпуск</b><small>Публикация с Release Notes, подписями и ключом проверки.</small></li>
</ol>

## Версии

<ol class="rm-tl">
<li class="done">
<div class="rm-head"><span class="rm-ver">0.1.0-dev.1</span><span class="rm-title">Снимок</span><span class="rm-tag">Реализовано</span></div>
<p>Тег на всех 40 репозиториях и манифест состава. Это не выпуск: образа для скачивания нет.</p>
</li>
<li class="now">
<div class="rm-head"><span class="rm-ver">0.1.0</span><span class="rm-title">Первая версия: консоль <code>server</code>, x86_64</span><span class="rm-tag">Частично реализовано</span></div>
<p>Зелёное проверено в QEMU. Для выпуска остаётся то, что выделено жёлтым.</p>
<ul class="rm-chips">
<li class="ok">загрузка и вход</li><li class="ok">данные после обрыва питания</li><li class="ok">установка с ISO на диск</li><li class="ok">обновление A/B</li><li class="ok">Recovery</li><li class="ok">права пользователей</li><li class="ok">скрипты оболочки</li><li class="ok">сеть и <code>ppm</code></li>
<li class="no">релизная сборка и подпись</li><li class="no">проверка на физическом оборудовании</li><li class="no">работа под нагрузкой часами</li><li class="no">полный набор команд</li>
</ul>
</li>
<li>
<div class="rm-head"><span class="rm-ver">вне 0.1</span><span class="rm-title">Дополнительный прогресс</span><span class="rm-tag">Экспериментальное</span></div>
<p>Рабочий стол не входит в цель первой версии. Образ профиля Desktop уже загружается в QEMU до рабочего стола.</p>
</li>
<li>
<div class="rm-head"><span class="rm-ver">после 0.1</span><span class="rm-title">Защита Recovery</span><span class="rm-tag">Запланировано</span></div>
<p>Ключ восстановления, который установщик показывает один раз. Шифрование тома данных: сейчас диск читается с любой установочной флешки. Подтверждение владельца с телефона без сети.</p>
</li>
<li>
<div class="rm-head"><span class="rm-ver">платформы</span><span class="rm-title">Другое оборудование</span><span class="rm-tag">Частично реализовано</span></div>
<p>Первая версия целится только в x86_64. Что запускалось на других платформах и что проверено, описано в <a href="hardware.html">Hardware Notes</a>.</p>
</li>
</ol>

<p class="rm-note">Порядок выпуска предложен 2026-12-13 и может измениться. Статусы значат то же, что в остальных разделах сайта: «реализовано» работает, «частично реализовано» работает не везде, «запланировано» ещё не начато.</p>
