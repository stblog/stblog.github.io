document.addEventListener('DOMContentLoaded', function () {
	const header = document.querySelector('header');
	if (!header) return;

	const menu = header.querySelector('ul.h-menu');
	const branding = header.querySelector('.site-branding');
	if (!menu || !branding) return;

	// Создаем кнопку бургера, если её еще нет
	let toggleBtn = header.querySelector('.mobile-menu-toggle');
	if (!toggleBtn) {
		toggleBtn = document.createElement('button');
		toggleBtn.type = 'button';
		toggleBtn.className = 'mobile-menu-toggle';
		toggleBtn.setAttribute('aria-label', 'Открыть меню');
		toggleBtn.setAttribute('aria-expanded', 'false');
		toggleBtn.innerHTML =
			'<span class="mobile-menu-toggle__box" aria-hidden="true">' +
				'<span class="mobile-menu-toggle__line"></span>' +
			'</span>';

		branding.appendChild(toggleBtn);
	}

	function setMenuState(isOpen) {
		menu.classList.toggle('is-open', isOpen);
		toggleBtn.classList.toggle('is-active', isOpen);
		toggleBtn.setAttribute('aria-expanded', String(isOpen));
		toggleBtn.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
	}

	// Переключение по клику на бургер
	toggleBtn.addEventListener('click', function (e) {
		e.stopPropagation();
		const isOpen = !menu.classList.contains('is-open');
		setMenuState(isOpen);
	});

	// Закрытие при клике по ссылке внутри меню
	menu.addEventListener('click', function (e) {
		if (e.target.closest('a')) {
			setMenuState(false);
		}
	});

	// Закрытие при клике вне шапки
	document.addEventListener('click', function (e) {
		if (!header.contains(e.target) && menu.classList.contains('is-open')) {
			setMenuState(false);
		}
	});

	// Закрытие по клавише Escape
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && menu.classList.contains('is-open')) {
			setMenuState(false);
			toggleBtn.focus();
		}
	});

	// Сброс состояния при переходе на десктопную ширину
	window.addEventListener('resize', function () {
		if (window.innerWidth >= 768 && menu.classList.contains('is-open')) {
			setMenuState(false);
		}
	});
});
