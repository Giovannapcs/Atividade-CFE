// Versão em jQuery das funções de login/cadastro (mais alinhada com tutoriais em vídeo)

function showMessage(containerId, message, type = 'info') {
	const $el = $('#' + containerId);
	if (!$el.length) return;
	$el.html(`<div class="alert alert-${type}" role="alert">${message}</div>`);
}

function getUsuarios() {
	const raw = localStorage.getItem('usuarios');
	return raw ? JSON.parse(raw) : [];
}

function setUsuarios(list) {
	localStorage.setItem('usuarios', JSON.stringify(list));
}

$(document).ready(function () {
	// Esconder o formulário de cadastro inicialmente
	$('#form-cadastrar').hide();

	// Abrir / fechar cadastro
	$('#btn-abrir-cadastro').on('click', function () {
		$('#form-cadastrar').slideDown();
	});
	$('#bt-fechar-cadastro').on('click', function () {
		$('#form-cadastrar').slideUp();
	});

	// Permitir enviar com Enter (opcional)
	$('#form-login').on('submit', function (e) { e.preventDefault(); login(); });
	$('#form-cadastro').on('submit', function (e) { e.preventDefault(); cadastro(); });
});

function cadastro() {
	const usuario = $.trim($('#cad-usuario').val() || '');
	const email = $.trim($('#cad-email').val() || '');
	const senha = $('#cad-senha').val() || '';

	if (!usuario || !email || !senha) {
		showMessage('cad-msg', 'Preencha todos os campos.', 'warning');
		return;
	}
	if (senha.length < 6) {
		showMessage('cad-msg', 'A senha precisa ter pelo menos 6 caracteres.', 'warning');
		return;
	}

	const usuarios = getUsuarios();
	if (usuarios.some(u => (u.usuario || '').toLowerCase() === usuario.toLowerCase())) {
		showMessage('cad-msg', 'Já existe um usuário com esse nome.', 'danger');
		return;
	}
	if (usuarios.some(u => (u.email || '').toLowerCase() === email.toLowerCase())) {
		showMessage('cad-msg', 'Esse e-mail já está em uso.', 'danger');
		return;
	}

	usuarios.push({ usuario, email, senha });
	setUsuarios(usuarios);
	showMessage('cad-msg', 'Cadastro realizado com sucesso! Você já pode entrar.', 'success');
	setTimeout(() => {
		$('#form-cadastrar').slideUp();
	}, 1200);
}

function login() {
	const usuario = $.trim($('#login-usuario').val() || '');
	const senha = $('#login-senha').val() || '';

	if (!usuario || !senha) {
		showMessage('login-msg', 'Preencha usuário e senha.', 'warning');
		return;
	}

	const usuarios = getUsuarios();
	const user = usuarios.find(u => ((u.usuario || '').toLowerCase() === usuario.toLowerCase() || (u.email || '').toLowerCase() === usuario.toLowerCase()) && u.senha === senha);
	if (!user) {
		showMessage('login-msg', 'Usuário ou senha inválidos.', 'danger');
		return;
	}

	showMessage('login-msg', `Bem-vindo, ${user.usuario}! Redirecionando...`, 'success');
	localStorage.setItem('usuarioLogado', JSON.stringify({ usuario: user.usuario, email: user.email }));
	setTimeout(() => {
		window.location.href = 'index.html';
	}, 900);
}
