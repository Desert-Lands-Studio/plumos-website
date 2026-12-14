<div class="plum-home">
<div class="plum-hero">
<div class="plum-hero-text">
<div class="plum-eyebrow">Операционная система на Rust</div>
<h1 class="plum-h1">Небольшое ядро. Драйверы в отдельных процессах.</h1>
<p class="plum-lead">PlumOS написана с нуля: собственный ABI, форматы исполняемых файлов и пакетов, менеджер пакетов <code>ppm</code>, магазин и графический стек. Проект делает студия Desert Lands Studio, исходный код пока закрыт.</p>
<div class="plum-actions"><a class="plum-btn plum-btn-primary" href="status.html">Состояние проекта</a><a class="plum-btn" href="handbook/">Handbook</a></div>
<div class="plum-pill"><span class="plum-dot"></span>Официальных выпусков пока нет · снимок 0.1.0-dev.1</div>
</div>
<div class="plum-card"><div class="plum-card-title">Вызов ядра на x86_64</div><pre class="plum-code">rax = 2        ; номер вызова: open
rdi = path     ; аргументы: rdi rsi rdx r10 r8 r9
syscall
; rax &lt; 0 это код ошибки, например -2 (нет файла)</pre><p class="plum-card-note">259 системных вызовов, ABI 1.0.0. Описание: <a href="handbook/reference/abi.html">ABI PlumOS</a>.</p></div>
</div>
<h2 class="plum-h2">Как устроена</h2>
<div class="plum-tiles"><div class="plum-tile"><span class="plum-num">01</span><b>Гибридное ядро</b><p>Малое ядро. Всё, что можно, вынесено в службы и драйверы вне ядра.</p></div><div class="plum-tile"><span class="plum-num">02</span><b>Драйверы-процессы</b><p>Драйверы работают в отдельных процессах. Сбой драйвера не должен приводить к отказу всей системы. Доступ к ресурсам контролируется правами.</p></div><div class="plum-tile"><span class="plum-num">03</span><b>Свой ABI</b><p>Собственный ABI с 259 системными вызовами. Спецификация описывает интерфейсы PlumOS и числа, заимствованные у FreeBSD и Linux.</p></div><div class="plum-tile"><span class="plum-num">04</span><b>Проверка подписей</b><p>Ядро определяет уровень доверия по подписи. Неподписанный код запускается только в песочнице. Пакеты ставит <code>ppm</code>.</p></div></div>
<h2 class="plum-h2">Состояние на 14 декабря 2026</h2>
<p class="plum-lead2">К первой версии система пока не готова. Цель 0.1: консольный профиль <code>server</code> на x86_64.</p>
<div class="plum-status"><div class="plum-card"><div class="plum-card-title">Проверено в QEMU</div><div class="plum-chips"><span class="plum-chip plum-ok">загрузка и вход</span><span class="plum-chip plum-ok">обрыв питания</span><span class="plum-chip plum-ok">установка с ISO</span><span class="plum-chip plum-ok">обновление A/B</span><span class="plum-chip plum-ok">Recovery</span><span class="plum-chip plum-ok">права пользователей</span><span class="plum-chip plum-ok">сеть и ppm</span><span class="plum-chip plum-ok">рабочий стол</span></div></div><div class="plum-card"><div class="plum-card-title">Запланировано и не сделано</div><div class="plum-chips"><span class="plum-chip plum-warn">физическое оборудование</span><span class="plum-chip plum-warn">длительное тестирование</span><span class="plum-chip plum-warn">выпускная подпись</span><span class="plum-chip plum-warn">шифрование диска</span><span class="plum-chip plum-warn">полный набор команд</span></div></div></div>
<h2 class="plum-h2">Разделы</h2>
<div class="plum-tiles"><a class="plum-tile plum-link" href="download.html"><b>Скачать</b><p>Образы и подписи. Выпусков пока нет.</p></a><a class="plum-tile plum-link" href="release-notes.html"><b>Release Notes</b><p>Изменения и известные проблемы.</p></a><a class="plum-tile plum-link" href="hardware.html"><b>Hardware Notes</b><p>На каком оборудовании проверено.</p></a><a class="plum-tile plum-link" href="security.html"><b>Безопасность</b><p>Как сообщить об уязвимости.</p></a></div>
<p class="plum-foot">Документация распространяется по лицензии <a href="https://creativecommons.org/licenses/by/4.0/legalcode.ru">CC BY 4.0</a>.</p>
</div>
